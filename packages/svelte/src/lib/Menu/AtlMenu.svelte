<script lang="ts">
	import type { Snippet } from "svelte";
	import { setContext } from "svelte";
	import { chevronRight, type IconDefinition } from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";
	import AtlTooltip from "../Tooltip/AtlTooltip.svelte";
	import { getAtlLocale } from "../i18n/messages.js";

	const ATL_MENU_CONTEXT_KEY = Symbol.for("design-atlas:menu");

	export interface MenuItem {
		label: string;
		href?: string;
		icon?: IconDefinition | string;
		tiptext?: string;
		tipicon?: string;
		tipdirection?:
			| "top"
			| "top-start"
			| "top-end"
			| "bottom"
			| "bottom-start"
			| "bottom-end"
			| "left"
			| "left-start"
			| "left-end"
			| "right"
			| "right-start"
			| "right-end";
		badgeNumber?: number;
		chevron?: boolean;
		disabled?: boolean;
		danger?: boolean;
		shortcut?: string;
		target?: "_blank" | "_self" | "_parent" | "_top";
		rel?: string;
		onclick?: (event: MouseEvent) => void;
	}

	/**
	 * Props for AtlMenu.
	 */
	export interface AtlMenuProps {
		/**
		 * Declarative list of menu items. Can be omitted when composing with `AtlMenuItem` children.
		 * @default []
		 * @since 0.1.0
		 */
		items?: MenuItem[];
		/**
		 * Accessible label for badge counts over 99. Falls back to `AtlLocaleProvider` (`menu.moreThan99Items`).
		 * @default ""
		 * @since 0.2.0
		 */
		moreThan99ItemsText?: string;
		/**
		 * Accessible label for badge counts over 99.
		 * @default ""
		 * @deprecated Use `moreThan99ItemsText` instead.
		 * @since 0.1.0
		 */
		moreThan99ItemsLabel?: string;
		/**
		 * Formatter for accessible badge count labels. Falls back to `AtlLocaleProvider` (`menu.itemsCount`).
		 * @default undefined
		 * @since 0.1.0
		 */
		itemsCountLabel?: (count: number) => string;
		/**
		 * Kept for backwards compatibility; visible item labels are announced directly.
		 * @default ""
		 * @deprecated Visible item labels are announced directly.
		 * @since 0.1.0
		 */
		linkAriaLabel?: string;
		/**
		 * Additional CSS classes applied to the root `<div role="menu">`.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the root `<div role="menu">` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLDivElement | null;
		/**
		 * Called when the user presses `Escape` or selects an item to request closing the menu.
		 * @since 0.2.0
		 */
		onclose?: () => void;
		/**
		 * Compositional menu content (`AtlMenuItem`, `AtlMenuDivider`).
		 * @since 0.2.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	let {
		items = [],
		moreThan99ItemsText = "",
		moreThan99ItemsLabel = "",
		/** @type {((count: number) => string) | undefined} */
		itemsCountLabel = undefined,
		linkAriaLabel = "",
		class: className = "",
		ref = $bindable<HTMLDivElement | null>(null),
		/** @type {(() => void) | undefined} */
		onclose,
		/** @type {import("svelte").Snippet | undefined} */
		children,
		...restProps
	}: AtlMenuProps = $props();

	const atlLocale = getAtlLocale();

	const resolvedMoreThan99 = $derived(
		moreThan99ItemsText || moreThan99ItemsLabel || atlLocale.messages.menu.moreThan99Items,
	);
	const formatItemsCount = $derived(itemsCountLabel || atlLocale.messages.menu.itemsCount);

	let activeIndex = $state(0);

	$effect(() => {
		void linkAriaLabel;
		const firstEnabled = items.findIndex((item) => !item.disabled);
		activeIndex = firstEnabled >= 0 ? firstEnabled : 0;
	});

	function getFocusableItems(): HTMLElement[] {
		if (!ref) return [];
		return Array.from(
			ref.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"]):not(:disabled)'),
		);
	}

	function handleMenuKeydown(event: KeyboardEvent) {
		const focusable = getFocusableItems();
		if (focusable.length === 0) return;

		const currentEl = document.activeElement as HTMLElement | null;
		const currentPos = currentEl ? focusable.indexOf(currentEl) : -1;

		switch (event.key) {
			case "ArrowDown": {
				event.preventDefault();
				const nextPos = currentPos >= 0 ? (currentPos + 1) % focusable.length : 0;
				focusable[nextPos]?.focus();
				break;
			}
			case "ArrowUp": {
				event.preventDefault();
				const prevPos =
					currentPos >= 0
						? (currentPos - 1 + focusable.length) % focusable.length
						: focusable.length - 1;
				focusable[prevPos]?.focus();
				break;
			}
			case "Home": {
				event.preventDefault();
				focusable[0]?.focus();
				break;
			}
			case "End": {
				event.preventDefault();
				focusable[focusable.length - 1]?.focus();
				break;
			}
			case "Escape": {
				event.preventDefault();
				currentEl?.blur();
				onclose?.();
				break;
			}
		}
	}

	setContext(ATL_MENU_CONTEXT_KEY, {
		requestClose: (): void => {
			onclose?.();
		},
	});

	function handleItemClick(event: MouseEvent, item: MenuItem) {
		if (item.disabled) {
			event.preventDefault();
			return;
		}
		item.onclick?.(event);
		onclose?.();
	}
</script>

<div
	{...restProps}
	bind:this={ref}
	class="atl-menu {className}"
	role="menu"
	tabindex="-1"
	onkeydown={handleMenuKeydown}
>
	{#if children}
		{@render children()}
	{:else}
		{#each items as item, index}
			{#if item.href}
				<a
					href={item.disabled ? undefined : item.href}
					target={item.disabled ? undefined : item.target || "_self"}
					rel={item.disabled ? undefined : item.rel || undefined}
					role="menuitem"
					aria-disabled={item.disabled || undefined}
					tabindex={item.disabled ? -1 : index === activeIndex ? 0 : -1}
					class="atl-menu__item"
					class:atl-menu__item--disabled={item.disabled}
					class:atl-menu__item--danger={item.danger}
					onfocus={() => {
						if (!item.disabled) activeIndex = index;
					}}
					onclick={(event) => handleItemClick(event, item)}
				>
					{#if item.icon}
						<span class="atl-menu__icon" aria-hidden="true">
							<AtlIcon icon={item.icon} size="20px" />
						</span>
					{/if}

					<span class="atl-menu__label">{item.label}</span>

					{#if item.tiptext}
						<AtlTooltip text={item.tiptext} direction={item.tipdirection || "right"} />
					{/if}

					{#if item.shortcut}
						<span class="atl-menu__shortcut" aria-hidden="true">{item.shortcut}</span>
					{/if}

					{#if item.badgeNumber && item.badgeNumber > 0}
						<span
							class="atl-menu__badge"
							role="status"
							aria-label={item.badgeNumber > 99
								? resolvedMoreThan99
								: formatItemsCount(item.badgeNumber)}
						>
							{item.badgeNumber > 99 ? "99+" : item.badgeNumber}
						</span>
					{/if}

					{#if item.chevron}
						<span class="atl-menu__chevron" aria-hidden="true">
							<AtlIcon icon={chevronRight} size="20px" />
						</span>
					{/if}
				</a>
			{:else}
				<button
					type="button"
					role="menuitem"
					disabled={item.disabled}
					aria-disabled={item.disabled || undefined}
					tabindex={item.disabled ? -1 : index === activeIndex ? 0 : -1}
					class="atl-menu__item"
					class:atl-menu__item--disabled={item.disabled}
					class:atl-menu__item--danger={item.danger}
					onfocus={() => {
						if (!item.disabled) activeIndex = index;
					}}
					onclick={(event) => handleItemClick(event, item)}
				>
					{#if item.icon}
						<span class="atl-menu__icon" aria-hidden="true">
							<AtlIcon icon={item.icon} size="20px" />
						</span>
					{/if}

					<span class="atl-menu__label">{item.label}</span>

					{#if item.shortcut}
						<span class="atl-menu__shortcut" aria-hidden="true">{item.shortcut}</span>
					{/if}

					{#if item.badgeNumber && item.badgeNumber > 0}
						<span
							class="atl-menu__badge"
							role="status"
							aria-label={item.badgeNumber > 99
								? resolvedMoreThan99
								: formatItemsCount(item.badgeNumber)}
						>
							{item.badgeNumber > 99 ? "99+" : item.badgeNumber}
						</span>
					{/if}

					{#if item.chevron}
						<span class="atl-menu__chevron" aria-hidden="true">
							<AtlIcon icon={chevronRight} size="20px" />
						</span>
					{/if}
				</button>
			{/if}
		{/each}
	{/if}
</div>

<style>
	.atl-menu {
		width: fit-content;
		min-width: var(--dimension-144);
		background-color: var(--bgn-surface);
		border: var(--border-width-04) solid var(--border-color-subtle);
		border-radius: var(--border-radius-4);
		padding-block: var(--spacing-8);
		box-shadow: var(--shadow-md);
		font-family: var(--font-family-sans-serif);
	}

	.atl-menu :global(.atl-menu__item) {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--spacing-8);
		width: 100%;
		box-sizing: border-box;
		border: none;
		background: transparent;
		text-align: start;
		font-family: var(--font-family-sans-serif);
		padding-block: var(--spacing-8);
		padding-inline: var(--spacing-12) var(--spacing-16);
		color: var(--color-base);
		font-size: var(--font-size-16);
		line-height: var(--line-height-label);
		text-decoration: var(--text-decoration-none);
		border-radius: var(--border-radius-4);
		cursor: var(--cursor-pointer);

		&:hover:not(.atl-menu__item--disabled) {
			background-color: var(--bgn-surface-hover);
		}

		&:focus-visible {
			outline: 2px solid var(--border-color-focus);
			outline-offset: -2px;
		}

		&.atl-menu__item--danger {
			color: var(--border-color-error);
		}

		&.atl-menu__item--disabled {
			pointer-events: none;
			color: var(--color-disable);
			cursor: var(--cursor-not-allowed);
		}
	}

	.atl-menu :global(.atl-menu__icon) {
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
	}

	.atl-menu :global(.atl-menu__label) {
		flex: 1 1 auto;
	}

	.atl-menu :global(.atl-menu__shortcut) {
		margin-inline-start: var(--spacing-12);
		font-size: var(--font-size-12);
		color: var(--color-subtle);
	}

	.atl-menu :global(.atl-menu__badge) {
		margin-inline-start: var(--spacing-4);
		padding-block: 0;
		padding-inline: var(--spacing-4);
		background-color: var(--bgn-danger);
		color: var(--color-inverse);
		border-radius: var(--border-radius-4);
		font-size: var(--font-size-12);
		font-weight: var(--font-weight-bold);
		line-height: var(--line-height-label);
		min-width: var(--dimension-32);
		min-height: var(--size-20);
		text-align: center;
		justify-content: center;
		align-items: center;
		display: inline-flex;
		flex-shrink: 0;
	}

	.atl-menu :global(.atl-menu__chevron) {
		margin-inline-start: auto;
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
	}
</style>
