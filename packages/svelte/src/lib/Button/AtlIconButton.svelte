<script lang="ts">
	import { getContext } from "svelte";
	import type { IconDefinition } from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";

	export type AtlIconButtonKind = "primary" | "outline" | "ghost" | "danger";

	interface AtlButtonGroupContext {
		readonly kind: AtlIconButtonKind;
		readonly selectionMode: "none" | "single" | "multiple";
		readonly selected: unknown;
		toggle: (value: unknown) => void;
	}

	/**
	 * Props for AtlIconButton.
	 */
	export interface AtlIconButtonProps {
		/**
		 * Icon definition or name from `@design-atlas/ms-icons`.
		 * @default null
		 * @since 0.2.0
		 */
		icon?: IconDefinition | string | null;
		/**
		 * Accessible label (`aria-label`) and tooltip `title` describing the icon action.
		 * @default ""
		 * @since 0.2.0
		 */
		label?: string;
		/**
		 * Visual style variant. Inherits from `<AtlButtonGroup>` when omitted.
		 * @default "primary"
		 * @since 0.2.0
		 */
		kind?: AtlIconButtonKind;
		/**
		 * Native button `type` attribute (ignored when `href` is set).
		 * @default "button"
		 * @since 0.2.0
		 */
		type?: "button" | "submit" | "reset";
		/**
		 * Disables pointer and keyboard interaction.
		 * @default false
		 * @since 0.2.0
		 */
		disabled?: boolean;
		/**
		 * Option value used when coordinated by `<AtlButtonGroup>`.
		 * @default undefined
		 * @since 0.2.0
		 */
		value?: unknown;
		/**
		 * Standalone pressed/selected visual state.
		 * @default false
		 * @since 0.2.0
		 */
		selected?: boolean;
		/**
		 * Renders an `<a>` anchor element instead of `<button>` when provided.
		 * @default undefined
		 * @since 0.2.0
		 */
		href?: string;
		/**
		 * Reference to the underlying `<button>` or `<a>` element.
		 * @bindable
		 * @default null
		 * @since 0.2.0
		 */
		ref?: HTMLButtonElement | HTMLAnchorElement | null;
		/**
		 * Additional CSS classes merged onto the root element.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Fired when the button is clicked (not called when `disabled`).
		 * @since 0.2.0
		 */
		onclick?: (event: MouseEvent) => void;
		[key: string]: unknown;
	}

	const groupContext = getContext<AtlButtonGroupContext | undefined>("atl-button-group");
	const VALID_KINDS = new Set<string>(["primary", "outline", "ghost", "danger"]);

	let {
		/** @type {import("@design-atlas/ms-icons").IconDefinition | string | null} */
		icon = null,
		label = "",
		/** @type {AtlIconButtonKind | undefined} */
		kind = undefined,
		type = "button",
		disabled = false,
		/** @type {unknown} */
		value = undefined,
		selected = false,
		/** @type {string | undefined} */
		href = undefined,
		ref = $bindable<HTMLButtonElement | HTMLAnchorElement | null>(null),
		class: className = "",
		/** @type {((event: MouseEvent) => void) | undefined} */
		onclick = undefined,
		...restProps
	}: AtlIconButtonProps = $props();

	const rawKind = $derived(kind ?? groupContext?.kind ?? "primary");
	const activeKind = $derived(VALID_KINDS.has(rawKind) ? rawKind : "primary");

	const groupSelectionMode = $derived(groupContext?.selectionMode ?? "none");
	const isGroupSelectable = $derived(
		Boolean(groupContext) && groupSelectionMode !== "none" && value !== undefined,
	);
	const isSelected = $derived(
		isGroupSelectable
			? groupSelectionMode === "multiple"
				? Array.isArray(groupContext?.selected) && groupContext.selected.includes(value)
				: groupContext?.selected === value
			: selected,
	);

	const resolvedClasses = $derived(
		[
			"atl-icon-button",
			`atl-icon-button--${activeKind}`,
			isSelected && "atl-icon-button--selected",
			disabled && "atl-icon-button--disabled",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);

	const resolvedAriaLabel = $derived(
		(restProps["aria-label"] as string | undefined) ?? (label || undefined),
	);
	const resolvedTitle = $derived((restProps.title as string | undefined) ?? (label || undefined));
	const resolvedAriaPressed = $derived(
		restProps["aria-pressed"] ??
			(isGroupSelectable ? (isSelected ? "true" : "false") : undefined),
	);

	function handleClick(event: MouseEvent) {
		if (disabled) return;
		if (isGroupSelectable) {
			groupContext?.toggle(value);
		}
		onclick?.(event);
	}
</script>

{#if href}
	<a
		bind:this={ref}
		{...restProps}
		href={disabled ? undefined : href}
		class={resolvedClasses}
		aria-label={resolvedAriaLabel}
		aria-disabled={disabled ? "true" : undefined}
		tabindex={disabled ? -1 : (restProps.tabindex as number | undefined)}
		title={resolvedTitle}
		onclick={handleClick}
	>
		{#if icon}
			<AtlIcon {icon} size="20px" />
		{/if}
	</a>
{:else}
	<button
		bind:this={ref}
		{...restProps}
		class={resolvedClasses}
		{type}
		{disabled}
		aria-label={resolvedAriaLabel}
		aria-pressed={resolvedAriaPressed}
		title={resolvedTitle}
		onclick={handleClick}
	>
		{#if icon}
			<AtlIcon {icon} size="20px" />
		{/if}
	</button>
{/if}

<style>
	.atl-icon-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--dimension-36);
		height: var(--dimension-36);
		padding: 0;
		background-color: var(--bgn-accent);
		color: var(--color-inverse);
		border: none;
		border-radius: var(--border-radius-4);
		text-decoration: none;
		cursor: var(--cursor-pointer);
		box-sizing: border-box;
		flex-shrink: 0;

		&:hover {
			background-color: var(--bgn-accent-hover);
		}

		&:active,
		&.atl-icon-button--selected {
			background-color: var(--bgn-accent-active);
		}

		&:focus-visible {
			outline: 2px solid var(--border-color-focus);
			outline-offset: 2px;
		}

		&.atl-icon-button--danger {
			background-color: var(--bgn-danger);

			&:hover {
				background-color: var(--bgn-danger-hover);
			}

			&:active,
			&.atl-icon-button--selected {
				background-color: var(--bgn-danger-active);
			}
		}

		&.atl-icon-button--ghost {
			color: var(--color-base);
			background-color: transparent;

			&:hover,
			&:active {
				background-color: var(--bgn-surface-hover);
				color: var(--color-base-hover);
			}

			&.atl-icon-button--selected {
				background-color: var(--bgn-foreground);
				color: var(--color-accent);
			}
		}

		&.atl-icon-button--outline {
			background-color: transparent;
			border: var(--border-style-accent);
			color: var(--color-accent);

			&:hover,
			&:active,
			&.atl-icon-button--selected {
				background-color: var(--bgn-accent);
				color: var(--color-inverse);
			}
		}

		&:disabled,
		&.atl-icon-button--disabled {
			background-color: var(--bgn-disable);
			color: var(--color-disabled);
			cursor: var(--cursor-not-allowed);
			pointer-events: none;
		}

		&.atl-icon-button--outline:disabled,
		&.atl-icon-button--outline.atl-icon-button--disabled {
			background-color: transparent;
			border-color: var(--border-color-disable);
			color: var(--color-disabled);
		}

		&.atl-icon-button--ghost:disabled,
		&.atl-icon-button--ghost.atl-icon-button--disabled {
			background-color: transparent;
			color: var(--color-disabled);
		}
	}
</style>
