<script>
	/**
	 * Groups related `AtlButton` elements into a connected horizontal or vertically
	 * stacked button group (`AtlButtonGroup`).
	 *
	 * @component
	 * @slot default - Composed `<AtlButton>` children.
	 */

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
</script>

<div
	bind:this={ref}
	{...$$restProps}
	class={[
		"atl-button-group",
		stacked && "atl-button-group--stacked",
		$$restProps.class,
	]
		.filter(Boolean)
		.join(" ")}
	role="group"
	aria-label={ariaLabel || undefined}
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

		& :global(> *) {
			border-radius: 0;
		}

		& :global(> *:not(:last-child)) {
			border-inline-end: var(--border-width-1) solid var(--border-color-subtle);
		}

		& :global(> *:first-child) {
			border-start-start-radius: var(--border-radius-4);
			border-end-start-radius: var(--border-radius-4);
			margin-inline-start: 0;
		}

		& :global(> *:last-child) {
			border-start-end-radius: var(--border-radius-4);
			border-end-end-radius: var(--border-radius-4);
		}

		& :global(> *:hover),
		& :global(> *:focus-visible) {
			position: relative;
			z-index: 1;
		}

		&.atl-button-group--stacked {
			flex-direction: column;

			& :global(> *) {
				width: 100%;
				border-radius: 0;
			}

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
	}
</style>
