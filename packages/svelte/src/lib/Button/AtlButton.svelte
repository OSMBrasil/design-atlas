<script lang="ts">
	/**
	 * Primary interactive action trigger (`AtlButton`).
	 *
	 * Supports four visual kinds (`primary`, `outline`, `ghost`, `danger`),
	 * optional leading or trailing `@design-atlas/ms-icons` icons, `iconOnly`
	 * mode with accessible `iconDescription`, toggle/switch selection (standalone
	 * or coordinated by `<AtlButtonGroup>`), and link rendering when `href` is
	 * provided.
	 *
	 * @component
	 */
	import { getContext, type Snippet } from "svelte";
	import AtlIcon from "../AtlIcon.svelte";

	type AtlButtonKind = "primary" | "outline" | "ghost" | "danger";

	interface AtlButtonGroupContext {
		readonly kind: AtlButtonKind;
		readonly selectionMode: "none" | "single" | "multiple";
		readonly selected: unknown;
		toggle: (value: unknown) => void;
	}

	interface AtlButtonProps {
		/**
		 * Visual style variant. Inherits from `<AtlButtonGroup>` when omitted.
		 * @default "primary"
		 * @since 0.1.0
		 */
		kind?: AtlButtonKind;
		/**
		 * Native button `type` attribute (ignored when `href` is set).
		 * @default "button"
		 * @since 0.1.0
		 */
		type?: "button" | "submit" | "reset";
		/**
		 * Disables pointer and keyboard interaction.
		 * @default false
		 * @since 0.1.0
		 */
		disabled?: boolean;
		/**
		 * Option value used when coordinated by `<AtlButtonGroup>`.
		 * @since 0.1.0
		 */
		value?: unknown;
		/**
		 * Standalone pressed/selected visual state.
		 * @default false
		 * @since 0.1.0
		 */
		selected?: boolean;
		/**
		 * Optional icon definition from `@design-atlas/ms-icons`.
		 * @default null
		 * @since 0.1.0
		 */
		icon?: unknown;
		/**
		 * Placement of the icon relative to the label.
		 * @default "start"
		 * @since 0.1.0
		 */
		iconPosition?: "start" | "end";
		/**
		 * Renders a compact square icon-only button; requires `iconDescription` or `aria-label`.
		 * @default false
		 * @since 0.1.0
		 */
		iconOnly?: boolean;
		/**
		 * Accessible label and tooltip title for `iconOnly` buttons.
		 * @default ""
		 * @since 0.1.0
		 */
		iconDescription?: string;
		/**
		 * Renders an `<a>` anchor element instead of `<button>` when provided.
		 * @since 0.1.0
		 */
		href?: string;
		/**
		 * Reference to the underlying `<button>` or `<a>` element.
		 * @bindable
		 * @default null
		 * @since 0.1.0
		 */
		ref?: HTMLButtonElement | HTMLAnchorElement | null;
		/**
		 * Additional CSS classes merged onto the root element.
		 * @default ""
		 * @since 0.1.0
		 */
		class?: string;
		/**
		 * Fired when the button is clicked (not called when `disabled`).
		 * @since 0.1.0
		 */
		onclick?: (event: MouseEvent) => void;
		/**
		 * Button label content.
		 * @since 0.1.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	const groupContext = getContext<AtlButtonGroupContext | undefined>(
		"atl-button-group",
	);
	const VALID_KINDS = new Set<string>(["primary", "outline", "ghost", "danger"]);

	let {
		kind = undefined,
		type = "button",
		disabled = false,
		value = undefined,
		selected = false,
		icon = null,
		iconPosition = "start",
		iconOnly = false,
		iconDescription = "",
		href = undefined,
		ref = $bindable(null),
		class: className = "",
		onclick = undefined,
		children,
		...restProps
	}: AtlButtonProps = $props();

	const rawKind = $derived(kind ?? groupContext?.kind ?? "primary");
	const activeKind = $derived(VALID_KINDS.has(rawKind) ? rawKind : "primary");

	const groupSelectionMode = $derived(groupContext?.selectionMode ?? "none");
	const isGroupSelectable = $derived(
		Boolean(groupContext) &&
			groupSelectionMode !== "none" &&
			value !== undefined,
	);
	const isSelected = $derived(
		isGroupSelectable
			? groupSelectionMode === "multiple"
				? Array.isArray(groupContext?.selected) &&
					groupContext.selected.includes(value)
				: groupContext?.selected === value
			: selected,
	);

	const hasIcon = $derived(Boolean(icon));
	const resolvedClasses = $derived(
		[
			"atl-button",
			`atl-button--${activeKind}`,
			hasIcon && !iconOnly && "atl-button--with-icon",
			iconOnly && "atl-button--icon-only",
			isSelected && "atl-button--selected",
			disabled && "atl-button--disabled",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);
	const resolvedAriaLabel = $derived(
		restProps["aria-label"] ??
			(iconOnly && iconDescription ? iconDescription : undefined),
	);
	const resolvedTitle = $derived(
		restProps.title ??
			(iconOnly && iconDescription ? iconDescription : undefined),
	);
	const resolvedAriaPressed = $derived(
		restProps["aria-pressed"] ??
			(isGroupSelectable ? (isSelected ? "true" : "false") : undefined),
	);

	function handleClick(event: MouseEvent) {
		if (disabled) return;
		if (isGroupSelectable) {
			groupContext.toggle(value);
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
		tabindex={disabled ? -1 : restProps.tabindex}
		title={resolvedTitle}
		onclick={handleClick}
	>
		{#if hasIcon && (iconOnly || iconPosition === "start")}
			<AtlIcon {icon} size="20px" />
		{/if}
		{#if !iconOnly}
			<span class="atl-button__label">{@render children?.()}</span>
		{/if}
		{#if hasIcon && !iconOnly && iconPosition === "end"}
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
		{#if hasIcon && (iconOnly || iconPosition === "start")}
			<AtlIcon {icon} size="20px" />
		{/if}
		{#if !iconOnly}
			<span class="atl-button__label">{@render children?.()}</span>
		{/if}
		{#if hasIcon && !iconOnly && iconPosition === "end"}
			<AtlIcon {icon} size="20px" />
		{/if}
	</button>
{/if}

<style>
	.atl-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: fit-content;
		background-color: var(--bgn-accent);
		color: var(--color-inverse);
		padding-block: 0;
		padding-inline: var(--spacing-32);
		border: none;
		gap: var(--spacing-4);
		border-radius: var(--border-radius-4);
		font-family: var(--font-family-sans-serif);
		font-weight: var(--font-weight-regular);
		font-size: var(--font-size-16);
		line-height: 1;
		text-decoration: none;
		cursor: var(--cursor-pointer);
		height: var(--dimension-36);
		box-sizing: border-box;
		flex-shrink: 0;

		& .atl-button__label {
			display: inline-block;
			line-height: 1;
			text-box-trim: trim-both;
			text-box-edge: cap alphabetic;
		}

		&:hover {
			background-color: var(--bgn-accent-hover);
		}

		&:active,
		&.atl-button--selected {
			background-color: var(--bgn-accent-active);
		}

		&:focus-visible {
			outline: 2px solid var(--border-color-focus);
			outline-offset: 2px;
		}

		&.atl-button--danger {
			background-color: var(--bgn-danger);

			&:hover {
				background-color: var(--bgn-danger-hover);
			}

			&:active,
			&.atl-button--selected {
				background-color: var(--bgn-danger-active);
			}
		}

		&.atl-button--ghost {
			padding-inline: var(--spacing-16);
			color: var(--color-base);
			background-color: transparent;
			font-weight: var(--font-weight-semibold, 600);

			&:hover {
				background-color: var(--bgn-surface-hover);
				color: var(--color-base-hover);
			}

			&:active {
				background-color: var(--bgn-surface-hover);
				color: var(--color-base-hover);
			}

			&.atl-button--selected {
				background-color: var(--bgn-foreground);
				color: var(--color-accent);
			}
		}

		&.atl-button--outline {
			background-color: transparent;
			border: var(--border-style-accent);
			font-weight: var(--font-weight-semibold, 600);
			color: var(--color-accent);

			&:hover {
				background-color: var(--bgn-accent);
				color: var(--color-inverse);
			}

			&:active,
			&.atl-button--selected {
				background-color: var(--bgn-accent);
				color: var(--color-inverse);
			}
		}

		&.atl-button--with-icon {
			padding-inline: var(--spacing-24);
		}

		&.atl-button--icon-only {
			width: var(--dimension-36);
			padding: 0;
		}

		&:disabled,
		&.atl-button--disabled {
			background-color: var(--bgn-disable);
			color: var(--color-disabled);
			cursor: var(--cursor-not-allowed);
			pointer-events: none;
		}

		&.atl-button--outline:disabled,
		&.atl-button--outline.atl-button--disabled {
			background-color: transparent;
			border-color: var(--border-color-disable);
			color: var(--color-disabled);
		}

		&.atl-button--ghost:disabled,
		&.atl-button--ghost.atl-button--disabled {
			background-color: transparent;
			color: var(--color-disabled);
		}
	}
</style>
