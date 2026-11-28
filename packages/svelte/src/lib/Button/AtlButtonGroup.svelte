<script>
	/**
	 * Groups related `<AtlButton>` elements into a connected action bar or an
	 * interactive segmented switch/selector (`AtlButtonGroup`).
	 *
	 * Supports `primary`, `outline`, and `ghost` visual styles (propagated to
	 * child `<AtlButton>` elements via context), `none` / `single` / `multiple`
	 * selection modes, `stacked` vertical layout, and arrow-key roving focus.
	 *
	 * @component
	 * @slot default - Composed `<AtlButton>` children (provide `value` on each child when `selectionMode` is `"single"` or `"multiple"`).
	 * @event {CustomEvent<{ selected: string | string[] | undefined }>} change - Dispatched when selection changes in `"single"` or `"multiple"` mode.
	 */
	import { createEventDispatcher, setContext } from "svelte";
	import { writable } from "svelte/store";

	const dispatch = createEventDispatcher();
	const VALID_KINDS = new Set(["primary", "outline", "ghost"]);
	const VALID_MODES = new Set(["none", "single", "multiple"]);

	/**
	 * Visual style applied to the group container and inherited by child `<AtlButton>` elements.
	 * @type {"primary" | "outline" | "ghost"}
	 */
	export let kind = "primary";

	/**
	 * Selection behavior of the group:
	 * - `"none"`: standard action button group
	 * - `"single"`: segmented switch where one button is selected at a time
	 * - `"multiple"`: multi-toggle group where any number of buttons can be selected
	 * @type {"none" | "single" | "multiple"}
	 */
	export let selectionMode = "none";

	/**
	 * Currently selected value (string in `"single"` mode, string array in `"multiple"` mode). Bindable via `bind:selected`.
	 * @type {string | string[] | undefined}
	 */
	export let selected = undefined;

	/**
	 * Stacks the grouped buttons vertically instead of placing them side-by-side.
	 * @type {boolean}
	 */
	export let stacked = false;

	/**
	 * Accessible label for the button group (`role="group"`).
	 * @type {string}
	 */
	export let ariaLabel = "";

	/**
	 * Bindable reference to the root `<div>` element.
	 * @type {HTMLDivElement | null}
	 */
	export let ref = null;

	$: activeKind = VALID_KINDS.has(kind) ? kind : "primary";
	$: activeMode = VALID_MODES.has(selectionMode) ? selectionMode : "none";

	const kindStore = writable(activeKind);
	const selectionModeStore = writable(activeMode);
	const selectedStore = writable(selected);

	$: kindStore.set(activeKind);
	$: selectionModeStore.set(activeMode);
	$: selectedStore.set(selected);

	function toggle(value) {
		if (value === undefined || activeMode === "none") return;

		if (activeMode === "single") {
			if (selected === value) return;
			selected = value;
			dispatch("change", { selected });
			return;
		}

		const current = Array.isArray(selected) ? selected : [];
		const next = current.includes(value)
			? current.filter((item) => item !== value)
			: [...current, value];
		selected = next;
		dispatch("change", { selected: next });
	}

	setContext("atl-button-group", {
		kind: kindStore,
		selectionMode: selectionModeStore,
		selected: selectedStore,
		toggle,
	});

	function handleKeyDown(event) {
		if (!ref) return;
		const buttons = Array.from(
			ref.querySelectorAll(":scope > button:not(:disabled), :scope > a:not([aria-disabled='true'])"),
		);
		if (buttons.length < 2) return;

		const currentIndex = buttons.indexOf(document.activeElement);
		if (currentIndex === -1) return;

		const isRtl =
			typeof getComputedStyle === "function" &&
			getComputedStyle(ref).direction === "rtl";
		const nextKey = stacked ? "ArrowDown" : isRtl ? "ArrowLeft" : "ArrowRight";
		const prevKey = stacked ? "ArrowUp" : isRtl ? "ArrowRight" : "ArrowLeft";

		let targetIndex = -1;
		if (event.key === nextKey) {
			targetIndex = (currentIndex + 1) % buttons.length;
		} else if (event.key === prevKey) {
			targetIndex = (currentIndex - 1 + buttons.length) % buttons.length;
		} else if (event.key === "Home") {
			targetIndex = 0;
		} else if (event.key === "End") {
			targetIndex = buttons.length - 1;
		}

		if (targetIndex !== -1) {
			event.preventDefault();
			buttons[targetIndex]?.focus();
		}
	}
</script>

<!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
<div
	bind:this={ref}
	{...$$restProps}
	class={[
		"atl-button-group",
		`atl-button-group--${activeKind}`,
		stacked && "atl-button-group--stacked",
		$$restProps.class,
	]
		.filter(Boolean)
		.join(" ")}
	role="group"
	aria-label={ariaLabel || undefined}
	on:keydown={handleKeyDown}
>
	<slot />
</div>

<style>
	.atl-button-group {
		display: inline-flex;
		align-items: stretch;
		width: fit-content;
		border-radius: var(--border-radius-4);
		margin-block: var(--spacing-4);
		box-sizing: border-box;

		& :global(> *) {
			border-radius: 0;
		}

		& :global(> *:hover),
		& :global(> *:focus-visible) {
			position: relative;
			z-index: 1;
		}

		/* Primary connected group */
		&.atl-button-group--primary {
			overflow: hidden;

			& :global(> *:not(:last-child)) {
				border-inline-end: var(--border-width-1) solid var(--border-color-subtle);
			}

			& :global(> *:first-child) {
				border-start-start-radius: var(--border-radius-4);
				border-end-start-radius: var(--border-radius-4);
			}

			& :global(> *:last-child) {
				border-start-end-radius: var(--border-radius-4);
				border-end-end-radius: var(--border-radius-4);
			}
		}

		/* Outline connected group (single 1px outer border and crisp 1px internal dividers) */
		&.atl-button-group--outline {
			border: var(--border-style-accent);
			overflow: hidden;

			& :global(> *) {
				border: none;
			}

			& :global(> *:not(:last-child)) {
				border-inline-end: var(--border-width-1) solid var(--border-color-accent);
			}

			& :global(> *:first-child) {
				border-start-start-radius: calc(var(--border-radius-4) - 1px);
				border-end-start-radius: calc(var(--border-radius-4) - 1px);
			}

			& :global(> *:last-child) {
				border-start-end-radius: calc(var(--border-radius-4) - 1px);
				border-end-end-radius: calc(var(--border-radius-4) - 1px);
			}
		}

		/* Ghost segmented group (switch track look) */
		&.atl-button-group--ghost {
			background-color: var(--bgn-base);
			padding: var(--spacing-4);
			gap: var(--spacing-4);

			& :global(> *) {
				border-radius: var(--border-radius-4);
			}

			& :global(> *.atl-button--selected) {
				background-color: var(--bgn-surface);
				color: var(--color-accent);
				box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
			}
		}

		/* Stacked vertical layout */
		&.atl-button-group--stacked {
			flex-direction: column;

			& :global(> *) {
				width: 100%;
			}

			&.atl-button-group--primary {
				& :global(> *:not(:last-child)) {
					border-inline-end: none;
					border-block-end: var(--border-width-1) solid var(--border-color-subtle);
				}

				& :global(> *:first-child) {
					border-start-start-radius: var(--border-radius-4);
					border-start-end-radius: var(--border-radius-4);
					border-end-start-radius: 0;
				}

				& :global(> *:last-child) {
					border-end-start-radius: var(--border-radius-4);
					border-end-end-radius: var(--border-radius-4);
					border-start-end-radius: 0;
				}
			}

			&.atl-button-group--outline {
				& :global(> *:not(:last-child)) {
					border-inline-end: none;
					border-block-end: var(--border-width-1) solid var(--border-color-accent);
				}

				& :global(> *:first-child) {
					border-start-start-radius: calc(var(--border-radius-4) - 1px);
					border-start-end-radius: calc(var(--border-radius-4) - 1px);
					border-end-start-radius: 0;
				}

				& :global(> *:last-child) {
					border-end-start-radius: calc(var(--border-radius-4) - 1px);
					border-end-end-radius: calc(var(--border-radius-4) - 1px);
					border-start-end-radius: 0;
				}
			}
		}
	}
</style>
