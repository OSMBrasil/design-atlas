<script lang="ts">
	import type { Snippet } from "svelte";
	import { tick } from "svelte";
	import { keyboardArrowDown, type IconDefinition } from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";
	import AtlMenu, { type MenuItem } from "./AtlMenu.svelte";
	import { useId } from "../utils/id-scope.js";

	export type MenuButtonAlign = "start" | "end";
	export type MenuButtonDirection = "bottom" | "top";

	/**
	 * Props for AtlMenuButton (unifies MenuButton, OverflowMenu, and ComboButton patterns).
	 */
	export interface AtlMenuButtonProps {
		/**
		 * Visible label on the trigger button (required for MenuButton and ComboButton).
		 * @default ""
		 * @since 0.2.0
		 */
		label?: string;
		/**
		 * Renders an icon-only overflow trigger (pair with `aria-label` for accessibility).
		 * @default false
		 * @since 0.2.0
		 */
		iconOnly?: boolean;
		/**
		 * Optional icon definition or name for the trigger button (e.g., `"more_vert"` for OverflowMenu).
		 * @default null
		 * @since 0.2.0
		 */
		icon?: IconDefinition | string | null;
		/**
		 * Declarative menu items. Omit when composing `AtlMenuItem` / `AtlMenuDivider` as `children`.
		 * @default []
		 * @since 0.2.0
		 */
		items?: MenuItem[];
		/**
		 * Controls whether the menu popup is open.
		 * @default false
		 * @bindable
		 * @since 0.2.0
		 */
		open?: boolean;
		/**
		 * Disables the menu button.
		 * @default false
		 * @since 0.2.0
		 */
		disabled?: boolean;
		/**
		 * Horizontal alignment of the popup menu relative to the trigger.
		 * @default "start"
		 * @since 0.2.0
		 */
		align?: MenuButtonAlign;
		/**
		 * Vertical opening direction of the popup menu.
		 * @default "bottom"
		 * @since 0.2.0
		 */
		direction?: MenuButtonDirection;
		/**
		 * Accessible label for the dropdown toggle in ComboButton (split) mode.
		 * @default "More actions"
		 * @since 0.2.0
		 */
		menuToggleLabel?: string;
		/**
		 * Primary action handler. When provided alongside `label`, renders a split ComboButton (primary action + menu toggle).
		 * @since 0.2.0
		 */
		onaction?: (event: MouseEvent) => void;
		/**
		 * Additional CSS classes applied to the root wrapper.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the menu trigger `<button>` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLButtonElement | null;
		/**
		 * Compositional menu items (`AtlMenuItem`, `AtlMenuDivider`).
		 * @since 0.2.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	let {
		label = "",
		iconOnly = false,
		/** @type {import("@design-atlas/ms-icons").IconDefinition | string | null} */
		icon = null,
		items = [],
		open = $bindable(false),
		disabled = false,
		align = "start",
		direction = "bottom",
		menuToggleLabel = "More actions",
		/** @type {((event: MouseEvent) => void) | undefined} */
		onaction,
		class: className = "",
		ref = $bindable<HTMLButtonElement | null>(null),
		/** @type {import("svelte").Snippet | undefined} */
		children,
		...restProps
	}: AtlMenuButtonProps = $props();

	const uid = $props.id();
	const menuId = useId("menu-button", uid);
	let wrapperRef = $state<HTMLDivElement | null>(null);
	let menuRef = $state<HTMLDivElement | null>(null);

	const isSplit = $derived(Boolean(onaction) && !iconOnly);

	async function openMenu() {
		if (disabled) return;
		open = true;
		await tick();
		const firstItem = menuRef?.querySelector<HTMLElement>(
			'[role="menuitem"]:not([aria-disabled="true"]):not(:disabled)',
		);
		firstItem?.focus();
	}

	function closeMenu(restoreFocus = false) {
		open = false;
		if (restoreFocus) {
			ref?.focus();
		}
	}

	function toggleMenu() {
		if (open) {
			closeMenu(false);
		} else {
			openMenu();
		}
	}

	function handleTriggerKeydown(event: KeyboardEvent) {
		if (disabled) return;
		if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
			if (!open) {
				event.preventDefault();
				openMenu();
			}
		} else if (event.key === "Escape" && open) {
			event.preventDefault();
			closeMenu(true);
		}
	}

	function handleClickOutside(event: MouseEvent) {
		if (open && wrapperRef && !wrapperRef.contains(event.target as Node)) {
			closeMenu(false);
		}
	}
</script>

<svelte:window onclick={handleClickOutside} />

<div
	bind:this={wrapperRef}
	class="atl-menu-button {className}"
	class:atl-menu-button--split={isSplit}
>
	{#if isSplit}
		<button
			type="button"
			class="atl-menu-button__primary"
			{disabled}
			onclick={(e) => onaction?.(e)}
		>
			{#if icon}
				<AtlIcon {icon} size="18px" />
			{/if}
			<span>{label}</span>
		</button>
		<button
			{...restProps}
			bind:this={ref}
			type="button"
			class="atl-menu-button__trigger atl-menu-button__trigger--split"
			{disabled}
			aria-label={menuToggleLabel}
			aria-haspopup="menu"
			aria-expanded={open}
			aria-controls={open ? menuId : undefined}
			onclick={toggleMenu}
			onkeydown={handleTriggerKeydown}
		>
			<AtlIcon icon={keyboardArrowDown} size="20px" />
		</button>
	{:else}
		<button
			{...restProps}
			bind:this={ref}
			type="button"
			class="atl-menu-button__trigger"
			class:atl-menu-button__trigger--icon-only={iconOnly}
			{disabled}
			aria-haspopup="menu"
			aria-expanded={open}
			aria-controls={open ? menuId : undefined}
			onclick={toggleMenu}
			onkeydown={handleTriggerKeydown}
		>
			{#if icon}
				<AtlIcon {icon} size="20px" />
			{/if}
			{#if !iconOnly && label}
				<span>{label}</span>
			{/if}
			{#if !iconOnly}
				<span class="atl-menu-button__chevron" class:atl-menu-button__chevron--open={open} aria-hidden="true">
					<AtlIcon icon={keyboardArrowDown} size="20px" />
				</span>
			{/if}
		</button>
	{/if}

	{#if open}
		<div
			class="atl-menu-button__popup"
			class:atl-menu-button__popup--end={align === "end"}
			class:atl-menu-button__popup--top={direction === "top"}
		>
			<AtlMenu
				bind:ref={menuRef}
				id={menuId}
				{items}
				onclose={() => closeMenu(true)}
			>
				{@render children?.()}
			</AtlMenu>
		</div>
	{/if}
</div>

<style>
	.atl-menu-button {
		position: relative;
		display: inline-flex;
		align-items: center;
		font-family: var(--font-family-sans-serif);
	}

	.atl-menu-button__trigger,
	.atl-menu-button__primary {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--spacing-8);
		min-height: var(--size-40);
		padding: var(--spacing-8) var(--spacing-12);
		border: var(--border-width-1) solid var(--border-color-base);
		border-radius: var(--border-radius-4);
		background-color: var(--bgn-surface);
		color: var(--color-base);
		font-family: var(--font-family-sans-serif);
		font-size: var(--font-size-16);
		line-height: var(--line-height-label);
		cursor: var(--cursor-pointer);
		transition: background-color 0.2s, border-color 0.2s;

		&:hover:not(:disabled) {
			background-color: var(--bgn-surface-hover);
			border-color: var(--border-color-accent);
		}

		&:focus-visible {
			outline: 2px solid var(--border-color-focus);
			outline-offset: 2px;
		}

		&:disabled {
			opacity: var(--opacity-50);
			cursor: var(--cursor-not-allowed);
		}
	}

	.atl-menu-button__trigger--icon-only {
		width: var(--size-40);
		padding: 0;
	}

	.atl-menu-button--split {
		& .atl-menu-button__primary {
			border-start-end-radius: 0;
			border-end-end-radius: 0;
			border-inline-end: none;
		}

		& .atl-menu-button__trigger--split {
			border-start-start-radius: 0;
			border-end-start-radius: 0;
			padding-inline: var(--spacing-8);
		}
	}

	.atl-menu-button__chevron {
		display: inline-flex;
		align-items: center;
		transition: transform 0.2s ease;

		&.atl-menu-button__chevron--open {
			transform: rotate(180deg);
		}
	}

	.atl-menu-button__popup {
		position: absolute;
		inset-block-start: calc(100% + var(--spacing-4));
		inset-inline-start: 0;
		z-index: 1000;

		&.atl-menu-button__popup--end {
			inset-inline-start: auto;
			inset-inline-end: 0;
		}

		&.atl-menu-button__popup--top {
			inset-block-start: auto;
			inset-block-end: calc(100% + var(--spacing-4));
		}
	}
</style>
