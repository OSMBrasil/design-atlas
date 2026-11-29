<script lang="ts">
	import type { Snippet } from "svelte";
	import { setContext } from "svelte";
	import type { IconDefinition } from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";
	import { getAtlLocale } from "../i18n/messages.js";
	import { useId } from "../utils/id-scope.js";

	const ATL_TABS_CONTEXT_KEY = Symbol.for("design-atlas:tabs");

	export interface TabItem {
		label: string;
		href?: string;
		icon?: IconDefinition | string;
		disabled?: boolean;
		selected?: boolean;
		id?: string;
	}

	/**
	 * Props for AtlTabs.
	 */
	export interface AtlTabsProps {
		/**
		 * Declarative list of tab items. Omit when composing `AtlTab` children.
		 * @default []
		 * @since 0.1.0
		 */
		items?: TabItem[];
		/**
		 * Zero-based index of the currently selected tab.
		 * @default 0
		 * @bindable
		 * @since 0.2.0
		 */
		selected?: number;
		/**
		 * Accessible label for the tablist. Falls back to `AtlLocaleProvider` (`tabs.navigationLabel`).
		 * @default ""
		 * @since 0.1.0
		 */
		ariaLabel?: string;
		/**
		 * Additional CSS classes applied to the root wrapper.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the `role="tablist"` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLDivElement | null;
		/**
		 * Called when the active tab index changes.
		 * @since 0.2.0
		 */
		onchange?: (detail: { selected: number }) => void;
		/**
		 * Compositional `AtlTab` children.
		 * @since 0.2.0
		 */
		children?: Snippet;
		/**
		 * Optional `AtlTabContent` panels associated with the tabs.
		 * @since 0.2.0
		 */
		content?: Snippet;
		[key: string]: unknown;
	}

	let {
		items = [],
		selected = $bindable(0),
		ariaLabel = "",
		class: className = "",
		ref = $bindable<HTMLDivElement | null>(null),
		/** @type {((detail: { selected: number }) => void) | undefined} */
		onchange,
		/** @type {import("svelte").Snippet | undefined} */
		children,
		/** @type {import("svelte").Snippet | undefined} */
		content,
		...restProps
	}: AtlTabsProps = $props();

	const uid = $props.id();
	const baseId: string = useId("tabs", uid);
	const atlLocale = getAtlLocale();
	const resolvedAriaLabel = $derived(ariaLabel || atlLocale.messages.tabs.navigationLabel);

	let tabCount = 0;
	let panelCount = 0;

	$effect(() => {
		if (items.length > 0) {
			const foundIndex = items.findIndex((item) => item.selected);
			if (foundIndex >= 0) {
				selected = foundIndex;
			}
		}
	});

	function selectTab(index: number) {
		if (selected !== index) {
			selected = index;
			onchange?.({ selected: index });
		}
	}

	function isRtl(el: HTMLElement | null): boolean {
		if (typeof window === "undefined" || !el) {
			return atlLocale.dir === "rtl";
		}
		return window.getComputedStyle(el).direction === "rtl";
	}

	function handleTablistKeydown(event: KeyboardEvent) {
		if (!ref) return;
		const focusable = Array.from(
			ref.querySelectorAll<HTMLElement>('[role="tab"]:not([aria-disabled="true"]):not(:disabled)'),
		);
		if (focusable.length === 0) return;

		const currentEl = document.activeElement as HTMLElement | null;
		const currentPos = currentEl ? focusable.indexOf(currentEl) : -1;
		const rtl = isRtl(ref);
		const nextKey = rtl ? "ArrowLeft" : "ArrowRight";
		const prevKey = rtl ? "ArrowRight" : "ArrowLeft";

		let targetEl: HTMLElement | undefined;
		if (event.key === nextKey) {
			event.preventDefault();
			const nextPos = currentPos >= 0 ? (currentPos + 1) % focusable.length : 0;
			targetEl = focusable[nextPos];
		} else if (event.key === prevKey) {
			event.preventDefault();
			const prevPos =
				currentPos >= 0
					? (currentPos - 1 + focusable.length) % focusable.length
					: focusable.length - 1;
			targetEl = focusable[prevPos];
		} else if (event.key === "Home") {
			event.preventDefault();
			targetEl = focusable[0];
		} else if (event.key === "End") {
			event.preventDefault();
			targetEl = focusable[focusable.length - 1];
		}

		if (targetEl) {
			const idxAttr = targetEl.dataset.tabIndex;
			if (idxAttr !== undefined) {
				selectTab(Number(idxAttr));
			}
			targetEl.focus();
		}
	}

	function handleDeclarativeClick(event: MouseEvent, index: number) {
		if (items[index]?.disabled) {
			event.preventDefault();
			return;
		}
		if (items[index]?.href === "#") {
			event.preventDefault();
		}
		selectTab(index);
	}

	setContext(ATL_TABS_CONTEXT_KEY, {
		baseId,
		getSelected: (): number => selected,
		select: (index: number): void => selectTab(index),
		registerTab: (): number => tabCount++,
		registerPanel: (): number => panelCount++,
	});
</script>

<div class="atl-tabs-wrapper {className}">
	<div
		{...restProps}
		bind:this={ref}
		class="atl-tabs"
		role="tablist"
		aria-label={resolvedAriaLabel}
		tabindex="-1"
		onkeydown={handleTablistKeydown}
	>
		{#if children}
			{@render children()}
		{:else}
			{#each items as item, index}
				<a
					id={`${baseId}-tab-${index}`}
					href={item.disabled ? undefined : item.href || "#"}
					role="tab"
					data-tab-index={index}
					aria-selected={selected === index}
					aria-disabled={item.disabled || undefined}
					aria-controls={item.id || `${baseId}-panel-${index}`}
					tabindex={item.disabled ? -1 : selected === index ? 0 : -1}
					class="atl-tabs__tab"
					class:atl-tabs__tab--selected={selected === index}
					class:atl-tabs__tab--disabled={item.disabled}
					onclick={(event) => handleDeclarativeClick(event, index)}
				>
					{#if item.icon}
						<span class="atl-tabs__icon" aria-hidden="true">
							<AtlIcon icon={item.icon} size="20px" />
						</span>
					{/if}
					{item.label}
				</a>
			{/each}
		{/if}
	</div>

	{#if content}
		<div class="atl-tabs__panels">
			{@render content()}
		</div>
	{/if}
</div>

<style>
	.atl-tabs-wrapper {
		display: flex;
		flex-direction: column;
	}

	.atl-tabs {
		width: fit-content;
		font-family: var(--font-family-sans-serif);
		font-size: var(--font-size-16);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-label);
		display: flex;
		flex-direction: row;
	}

	.atl-tabs :global(.atl-tabs__tab) {
		display: inline-flex;
		align-items: center;
		gap: var(--spacing-4);
		padding: var(--spacing-8) var(--spacing-16);
		border: none;
		background: transparent;
		font-family: inherit;
		font-size: inherit;
		font-weight: inherit;
		line-height: inherit;
		border-start-start-radius: var(--border-radius-4);
		border-start-end-radius: var(--border-radius-4);
		color: var(--color-base);
		text-decoration: var(--text-decoration-none);
		border-bottom: var(--border-width-2) solid var(--border-color-subtle);
		margin: 0;
		cursor: var(--cursor-pointer);

		&:hover:not(.atl-tabs__tab--disabled) {
			background-color: var(--bgn-surface-hover);
			color: var(--color-base-hover);
		}

		&:focus-visible {
			outline: 2px solid var(--border-color-focus);
			outline-offset: -2px;
			border-radius: var(--border-radius-4);
		}

		&.atl-tabs__tab--selected {
			color: var(--color-accent);
			border-bottom: var(--border-width-2) solid var(--border-color-accent);

			&:hover {
				background-color: var(--bgn-foreground);
				color: var(--color-accent-hover);
			}
		}

		&.atl-tabs__tab--disabled {
			pointer-events: none;
			color: var(--color-disable);
			border-bottom: var(--border-width-2) solid var(--border-color-disable);
			cursor: var(--cursor-not-allowed);
		}
	}

	.atl-tabs :global(.atl-tabs__icon) {
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
	}
</style>
