import { getContext, setContext } from "svelte";

const ID_SCOPE_KEY = Symbol("atl-id-scope");

/**
 * Legacy fallback counter used ONLY when an out-of-scope component calls
 * `createIdScope` / `useId` without passing Svelte 5's SSR-safe `$props.id()`.
 * All migrated runes components pass `$props.id()` so no module-level state
 * is touched during SSR or client hydration.
 */
let legacyFallbackCounter = 0;

/**
 * Establishes a deterministic, SSR-safe scoped ID generator in Svelte context
 * for child components.
 *
 * Decision: Svelte 5.20+ provides `$props.id()`, which produces deterministic,
 * hydration-safe IDs per component instance without module-level counters.
 * Pass `$props.id()` as `instanceId` (or an explicit `baseId` prop) so SSR
 * HTML and client hydration always generate identical IDs.
 *
 * @param {string | undefined} baseId - Optional explicit base ID from the parent.
 * @param {string} prefix - Prefix when `baseId` is not provided.
 * @param {string} [instanceId] - Deterministic per-instance ID from Svelte 5 `$props.id()`.
 * @returns {string}
 */
export function createIdScope(baseId, prefix, instanceId) {
	const scopeId =
		baseId ||
		(instanceId
			? `atl-${prefix}-${instanceId}`
			: `atl-${prefix}-${++legacyFallbackCounter}`);
	let localCounter = 0;

	setContext(ID_SCOPE_KEY, {
		next(/** @type {string} */ itemPrefix) {
			localCounter += 1;
			return `${scopeId}-${itemPrefix}-${localCounter}`;
		},
	});

	return scopeId;
}

/**
 * Generates a unique, SSR-safe ID using the nearest `createIdScope` context
 * when present, or the component's `$props.id()` (`instanceId`) when standalone.
 *
 * @param {string} prefix
 * @param {string} [instanceId] - Deterministic per-instance ID from Svelte 5 `$props.id()`.
 * @returns {string}
 */
export function useId(prefix, instanceId) {
	/** @type {{ next: (p: string) => string } | undefined} */
	const scope = getContext(ID_SCOPE_KEY);
	if (scope) {
		return scope.next(prefix);
	}
	if (instanceId) {
		return `atl-${prefix}-${instanceId}`;
	}
	legacyFallbackCounter += 1;
	return `atl-${prefix}-${legacyFallbackCounter}`;
}
