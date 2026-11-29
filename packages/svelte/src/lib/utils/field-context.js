import { getContext } from "svelte";

/**
 * Context key used by `AtlField` to share field state with descendant form
 * controls (id, aria-describedby, disabled, required, and validation status).
 */
export const ATL_FIELD_CONTEXT_KEY = "atl-field";

/**
 * Reads the nearest `AtlField` context, or `undefined` when the component is
 * not inside a field.
 *
 * The returned object exposes Svelte stores (`fieldId`, `describedBy`,
 * `disabled`, `required`, `status`) plus a static `isFieldset` boolean.
 * Controls should only adopt `fieldId` as their own id when `isFieldset` is
 * `false` (a fieldset names a group, not a single control).
 *
 * @returns {{
 *   fieldId: import("svelte/store").Writable<string>,
 *   describedBy: import("svelte/store").Writable<string>,
 *   disabled: import("svelte/store").Writable<boolean>,
 *   required: import("svelte/store").Writable<boolean>,
 *   status: import("svelte/store").Writable<"default" | "error" | "warning" | "success">,
 *   isFieldset: boolean,
 * } | undefined}
 */
export function getFieldContext() {
	return getContext(ATL_FIELD_CONTEXT_KEY);
}