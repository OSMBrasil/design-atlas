<script lang="ts">
	import type { Snippet } from "svelte";
	import { getContext } from "svelte";
	import type { IconDefinition } from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";

	const ATL_TABS_CONTEXT_KEY = Symbol.for("design-atlas:tabs");

	interface TabsContext {
		baseId: string;
		getSelected: () => number;
		select: (index: number) => void;
		registerTab: () => number;
	}

	/**
	 * Props for AtlTab.
	 */
	export interface AtlTabProps {
		/**
		 * Visible tab label when `children` snippet is omitted.
		 * @default ""
		 * @since 0.2.0
		 */
		label?: string;
		/**
		 * Optional URL. Renders `<a>` when provided; otherwise renders `<button type="button">`.
		 * @default undefined
		 * @since 0.2.0
		 */
		href?: string;
		/**
		 * Optional leading icon definition or name from `@design-atlas/ms-icons`.
		 * @default null
		 * @since 0.2.0
		 */
		icon?: IconDefinition | string | null;
		/**
		 * Disables the tab.
		 * @default false
		 * @since 0.2.0
		 */
		disabled?: boolean;
		/**
		 * Additional CSS classes applied to the tab element.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the underlying `<a>` or `<button>` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLAnchorElement | HTMLButtonElement | null;
		/**
		 * Custom tab label content.
		 * @since 0.2.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	let {
		label = "",
		/** @type {string | undefined} */
		href = undefined,
		/** @type {import("@design-atlas/ms-icons").IconDefinition | string | null} */
		icon = null,
		disabled = false,
		class: className = "",
		ref = $bindable<HTMLAnchorElement | HTMLButtonElement | null>(null),
		/** @type {import("svelte").Snippet | undefined} */
		children,
		...restProps
	}: AtlTabProps = $props();

	const ctx = getContext<TabsContext | undefined>(ATL_TABS_CONTEXT_KEY);
	const tabIndex = ctx ? ctx.registerTab() : 0;
	const baseId = ctx ? ctx.baseId : "atl-tabs";
	const isSelected = $derived(ctx ? ctx.getSelected() === tabIndex : false);

	function handleClick(event: MouseEvent) {
		if (disabled) {
			event.preventDefault();
			return;
		}
		if (href === "#") {
			event.preventDefault();
		}
		ctx?.select(tabIndex);
	}
</script>

{#if href}
	<a
		{...restProps}
		bind:this={ref}
		id={`${baseId}-tab-${tabIndex}`}
		href={disabled ? undefined : href}
		role="tab"
		data-tab-index={tabIndex}
		aria-selected={isSelected}
		aria-disabled={disabled || undefined}
		aria-controls={`${baseId}-panel-${tabIndex}`}
		tabindex={disabled ? -1 : isSelected ? 0 : -1}
		class="atl-tabs__tab {className}"
		class:atl-tabs__tab--selected={isSelected}
		class:atl-tabs__tab--disabled={disabled}
		onclick={handleClick}
	>
		{#if icon}
			<span class="atl-tabs__icon" aria-hidden="true">
				<AtlIcon {icon} size="20px" />
			</span>
		{/if}
		{#if children}
			{@render children()}
		{:else}
			{label}
		{/if}
	</a>
{:else}
	<button
		{...restProps}
		bind:this={ref}
		type="button"
		id={`${baseId}-tab-${tabIndex}`}
		role="tab"
		data-tab-index={tabIndex}
		aria-selected={isSelected}
		aria-disabled={disabled || undefined}
		{disabled}
		aria-controls={`${baseId}-panel-${tabIndex}`}
		tabindex={disabled ? -1 : isSelected ? 0 : -1}
		class="atl-tabs__tab {className}"
		class:atl-tabs__tab--selected={isSelected}
		class:atl-tabs__tab--disabled={disabled}
		onclick={handleClick}
	>
		{#if icon}
			<span class="atl-tabs__icon" aria-hidden="true">
				<AtlIcon {icon} size="20px" />
			</span>
		{/if}
		{#if children}
			{@render children()}
		{:else}
			{label}
		{/if}
	</button>
{/if}
