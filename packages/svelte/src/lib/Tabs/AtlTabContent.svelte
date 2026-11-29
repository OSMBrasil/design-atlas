<script lang="ts">
	import type { Snippet } from "svelte";
	import { getContext } from "svelte";

	const ATL_TABS_CONTEXT_KEY = Symbol.for("design-atlas:tabs");

	interface TabsContext {
		baseId: string;
		getSelected: () => number;
		registerPanel: () => number;
	}

	/**
	 * Props for AtlTabContent.
	 */
	export interface AtlTabContentProps {
		/**
		 * Removes default padding inside the tab panel.
		 * @default false
		 * @since 0.2.0
		 */
		flush?: boolean;
		/**
		 * Additional CSS classes applied to the panel element.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the underlying `<div role="tabpanel">` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLDivElement | null;
		/**
		 * Panel body content.
		 * @since 0.2.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	let {
		flush = false,
		class: className = "",
		ref = $bindable<HTMLDivElement | null>(null),
		/** @type {import("svelte").Snippet | undefined} */
		children,
		...restProps
	}: AtlTabContentProps = $props();

	const ctx = getContext<TabsContext | undefined>(ATL_TABS_CONTEXT_KEY);
	const panelIndex = ctx ? ctx.registerPanel() : 0;
	const baseId = ctx ? ctx.baseId : "atl-tabs";
	const isSelected = $derived(ctx ? ctx.getSelected() === panelIndex : true);
</script>

<div
	{...restProps}
	bind:this={ref}
	id={`${baseId}-panel-${panelIndex}`}
	role="tabpanel"
	aria-labelledby={`${baseId}-tab-${panelIndex}`}
	hidden={!isSelected}
	class="atl-tabs__panel {className}"
	class:atl-tabs__panel--flush={flush}
>
	{@render children?.()}
</div>

<style>
	.atl-tabs__panel {
		padding-block: var(--spacing-16);
		font-family: var(--font-family-sans-serif);
		color: var(--color-base);

		&.atl-tabs__panel--flush {
			padding: 0;
		}
	}
</style>
