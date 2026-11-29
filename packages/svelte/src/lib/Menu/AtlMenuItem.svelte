<script lang="ts">
	import type { Snippet } from "svelte";
	import { getContext } from "svelte";
	import { chevronRight, type IconDefinition } from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";
	import { getAtlLocale } from "../i18n/messages.js";

	const ATL_MENU_CONTEXT_KEY = Symbol.for("design-atlas:menu");

	/**
	 * Props for AtlMenuItem.
	 */
	export interface AtlMenuItemProps {
		/**
		 * Visible label text when `children` snippet is not provided.
		 * @default ""
		 * @since 0.2.0
		 */
		label?: string;
		/**
		 * Optional URL. When provided, renders an `<a>` element; otherwise renders a `<button type="button">`.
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
		 * Optional numeric badge displayed on the trailing edge.
		 * @default undefined
		 * @since 0.2.0
		 */
		badgeNumber?: number;
		/**
		 * Displays a trailing chevron indicator.
		 * @default false
		 * @since 0.2.0
		 */
		chevron?: boolean;
		/**
		 * Optional visual keyboard shortcut hint (e.g., `"Ctrl+S"`).
		 * @default ""
		 * @since 0.2.0
		 */
		shortcut?: string;
		/**
		 * Disables the menu item.
		 * @default false
		 * @since 0.2.0
		 */
		disabled?: boolean;
		/**
		 * Applies destructive/danger styling for irreversible actions (e.g., Delete).
		 * @default false
		 * @since 0.2.0
		 */
		danger?: boolean;
		/**
		 * Link target attribute (used when `href` is set).
		 * @default undefined
		 * @since 0.2.0
		 */
		target?: "_blank" | "_self" | "_parent" | "_top";
		/**
		 * Link rel attribute (used when `href` is set).
		 * @default undefined
		 * @since 0.2.0
		 */
		rel?: string;
		/**
		 * Additional CSS classes applied to the menu item element.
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
		 * Called when the menu item is activated.
		 * @since 0.2.0
		 */
		onclick?: (event: MouseEvent) => void;
		/**
		 * Custom label content.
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
		/** @type {number | undefined} */
		badgeNumber = undefined,
		chevron = false,
		shortcut = "",
		disabled = false,
		danger = false,
		/** @type {"_blank" | "_self" | "_parent" | "_top" | undefined} */
		target = undefined,
		/** @type {string | undefined} */
		rel = undefined,
		class: className = "",
		ref = $bindable<HTMLAnchorElement | HTMLButtonElement | null>(null),
		/** @type {((event: MouseEvent) => void) | undefined} */
		onclick,
		/** @type {import("svelte").Snippet | undefined} */
		children,
		...restProps
	}: AtlMenuItemProps = $props();

	const atlLocale = getAtlLocale();
	const menuCtx = getContext<{ requestClose?: () => void } | undefined>(ATL_MENU_CONTEXT_KEY);

	function handleClick(event: MouseEvent) {
		if (disabled) {
			event.preventDefault();
			return;
		}
		onclick?.(event);
		menuCtx?.requestClose?.();
	}
</script>

{#if href}
	<a
		{...restProps}
		bind:this={ref}
		href={disabled ? undefined : href}
		target={disabled ? undefined : target}
		rel={disabled ? undefined : rel}
		role="menuitem"
		aria-disabled={disabled || undefined}
		tabindex={disabled ? -1 : 0}
		class="atl-menu__item {className}"
		class:atl-menu__item--disabled={disabled}
		class:atl-menu__item--danger={danger}
		onclick={handleClick}
	>
		{#if icon}
			<span class="atl-menu__icon" aria-hidden="true">
				<AtlIcon {icon} size="20px" />
			</span>
		{/if}

		<span class="atl-menu__label">
			{#if children}
				{@render children()}
			{:else}
				{label}
			{/if}
		</span>

		{#if shortcut}
			<span class="atl-menu__shortcut" aria-hidden="true">{shortcut}</span>
		{/if}

		{#if badgeNumber && badgeNumber > 0}
			<span
				class="atl-menu__badge"
				role="status"
				aria-label={badgeNumber > 99
					? atlLocale.messages.menu.moreThan99Items
					: atlLocale.messages.menu.itemsCount(badgeNumber)}
			>
				{badgeNumber > 99 ? "99+" : badgeNumber}
			</span>
		{/if}

		{#if chevron}
			<span class="atl-menu__chevron" aria-hidden="true">
				<AtlIcon icon={chevronRight} size="20px" />
			</span>
		{/if}
	</a>
{:else}
	<button
		{...restProps}
		bind:this={ref}
		type="button"
		role="menuitem"
		{disabled}
		aria-disabled={disabled || undefined}
		tabindex={disabled ? -1 : 0}
		class="atl-menu__item {className}"
		class:atl-menu__item--disabled={disabled}
		class:atl-menu__item--danger={danger}
		onclick={handleClick}
	>
		{#if icon}
			<span class="atl-menu__icon" aria-hidden="true">
				<AtlIcon {icon} size="20px" />
			</span>
		{/if}

		<span class="atl-menu__label">
			{#if children}
				{@render children()}
			{:else}
				{label}
			{/if}
		</span>

		{#if shortcut}
			<span class="atl-menu__shortcut" aria-hidden="true">{shortcut}</span>
		{/if}

		{#if badgeNumber && badgeNumber > 0}
			<span
				class="atl-menu__badge"
				role="status"
				aria-label={badgeNumber > 99
					? atlLocale.messages.menu.moreThan99Items
					: atlLocale.messages.menu.itemsCount(badgeNumber)}
			>
				{badgeNumber > 99 ? "99+" : badgeNumber}
			</span>
		{/if}

		{#if chevron}
			<span class="atl-menu__chevron" aria-hidden="true">
				<AtlIcon icon={chevronRight} size="20px" />
			</span>
		{/if}
	</button>
{/if}
