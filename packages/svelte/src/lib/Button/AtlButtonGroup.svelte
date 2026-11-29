<script lang="ts">
	/**
	 * Groups related `<AtlButton>` elements into a connected action bar or an
	 * interactive segmented switch/selector (`AtlButtonGroup`).
	 *
	 * Supports `primary`, `outline`, and `ghost` visual styles (propagated to
	 * child `<AtlButton>` elements via context), `none` / `single` / `multiple`
	 * selection modes, `stacked` vertical layout, and arrow-key roving focus.
	 *
	 * @component
	 */
	import { setContext, type Snippet } from "svelte";

	type AtlButtonGroupKind = "primary" | "outline" | "ghost";
	type AtlButtonGroupMode = "none" | "single" | "multiple";

	interface AtlButtonGroupProps {
		/**
		 * Visual style propagated to child `<AtlButton>` elements.
		 * @default "primary"
		 * @since 0.1.0
		 */
		kind?: AtlButtonGroupKind;
		/**
		 * Selection behavior for child buttons with a `value` prop.
		 * @default "none"
		 * @since 0.1.0
		 */
		selectionMode?: AtlButtonGroupMode;
		/**
		 * Currently selected value (single mode) or array of values (multiple mode).
		 * @bindable
		 * @since 0.1.0
		 */
		selected?: unknown;
		/**
		 * Stacks buttons vertically instead of horizontally.
		 * @default false
		 * @since 0.1.0
		 */
		stacked?: boolean;
		/**
		 * Accessible label for the button group container.
		 * @default ""
		 * @since 0.1.0
		 */
		ariaLabel?: string;
		/**
		 * Reference to the root `<div>` element.
		 * @bindable
		 * @default null
		 * @since 0.1.0
		 */
		ref?: HTMLDivElement | null;
		/**
		 * Additional CSS classes merged onto the root element.
		 * @default ""
		 * @since 0.1.0
		 */
		class?: string;
		/**
		 * Fired when the group selection changes.
		 * @since 0.1.0
		 */
		onchange?: (detail: { selected: unknown; value: unknown }) => void;
		/**
		 * Fired on keyboard navigation inside the group.
		 * @since 0.1.0
		 */
		onkeydown?: (event: KeyboardEvent) => void;
		/**
		 * Child `<AtlButton>` elements.
		 * @since 0.1.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	const VALID_KINDS = new Set<string>(["primary", "outline", "ghost"]);
	const VALID_MODES = new Set<string>(["none", "single", "multiple"]);

	let {
		kind = "primary",
		selectionMode = "none",
		selected = $bindable(undefined),
		stacked = false,
		ariaLabel = "",
		ref = $bindable(null),
		class: className = "",
		onchange = undefined,
		onkeydown = undefined,
		children,
		...restProps
	}: AtlButtonGroupProps = $props();

	const activeKind = $derived(VALID_KINDS.has(kind) ? kind : "primary");
	const activeMode = $derived(
		VALID_MODES.has(selectionMode) ? selectionMode : "none",
	);
	const rootClass = $derived(
		[
			"atl-button-group",
			`atl-button-group--${activeKind}`,
			stacked && "atl-button-group--stacked",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);

	function toggle(value: unknown): void {
		if (value === undefined || activeMode === "none") return;

		if (activeMode === "single") {
			if (selected === value) return;
			selected = value;
			onchange?.({ selected });
			return;
		}

		const current = Array.isArray(selected) ? selected : [];
		const next = current.includes(value)
			? current.filter((item) => item !== value)
			: [...current, value];
		selected = next;
		onchange?.({ selected: next });
	}

	setContext("atl-button-group", {
		get kind() {
			return activeKind;
		},
		get selectionMode() {
			return activeMode;
		},
		get selected() {
			return selected;
		},
		toggle,
	});

	function handleKeyDown(event) {
		onkeydown?.(event);
		if (event.defaultPrevented || !ref) return;
		const buttons = Array.from(
			ref.querySelectorAll(
				":scope > button:not(:disabled), :scope > a:not([aria-disabled='true'])",
			),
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

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
	bind:this={ref}
	{...restProps}
	class={rootClass}
	role="group"
	aria-label={ariaLabel || undefined}
	onkeydown={handleKeyDown}
>
	{@render children?.()}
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
