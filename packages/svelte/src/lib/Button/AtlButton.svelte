<script>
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
	 * @slot default - Visible button label (omitted visually when `iconOnly` is `true`).
	 */
	import { createEventDispatcher, getContext } from "svelte";
	import AtlIcon from "../AtlIcon.svelte";

	const dispatch = createEventDispatcher();
	const groupContext = getContext("atl-button-group");
	const groupKindStore = groupContext?.kind;
	const groupSelectionModeStore = groupContext?.selectionMode;
	const groupSelectedStore = groupContext?.selected;

	/**
	 * Visual style variant of the button. When omitted inside `<AtlButtonGroup>`,
	 * inherits the group's `kind` (defaulting to `"primary"` standalone).
	 * @type {"primary" | "outline" | "ghost" | "danger" | undefined}
	 */
	export let kind = undefined;

	/**
	 * Native HTML button type (ignored when `href` is provided).
	 * @type {"button" | "submit" | "reset"}
	 */
	export let type = "button";

	/**
	 * Disables interaction on the button or anchor element.
	 * @type {boolean}
	 */
	export let disabled = false;

	/**
	 * Optional value identifier used when inside a selectable `<AtlButtonGroup>`.
	 * @type {string | undefined}
	 */
	export let value = undefined;

	/**
	 * Selected/pressed state for standalone toggle buttons (automatically synced when inside a selectable `<AtlButtonGroup>`).
	 * @type {boolean}
	 */
	export let selected = false;

	/**
	 * Optional icon from `@design-atlas/ms-icons` (`IconDefinition` or icon name).
	 * @type {import("@design-atlas/ms-icons").IconDefinition | string | null}
	 */
	export let icon = null;

	/**
	 * Placement of the icon relative to the label (adapts automatically in RTL).
	 * @type {"start" | "end"}
	 */
	export let iconPosition = "start";

	/**
	 * Renders a square icon-only button. Always provide `iconDescription` (or `aria-label`) for accessibility.
	 * @type {boolean}
	 */
	export let iconOnly = false;

	/**
	 * Accessible label (and native tooltip) used when `iconOnly` is `true`.
	 * @type {string}
	 */
	export let iconDescription = "";

	/**
	 * When provided, renders an `<a>` element styled as a button instead of `<button>`.
	 * @type {string | undefined}
	 */
	export let href = undefined;

	/**
	 * Bindable reference to the underlying `<button>` or `<a>` element.
	 * @type {HTMLButtonElement | HTMLAnchorElement | null}
	 */
	export let ref = null;

	const VALID_KINDS = new Set(["primary", "outline", "ghost", "danger"]);

	$: inheritedKind = groupKindStore ? $groupKindStore : undefined;
	$: rawKind = kind ?? inheritedKind ?? "primary";
	$: activeKind = VALID_KINDS.has(rawKind) ? rawKind : "primary";

	$: groupSelectionMode = groupSelectionModeStore
		? $groupSelectionModeStore
		: "none";
	$: isGroupSelectable =
		Boolean(groupContext) &&
		groupSelectionMode !== "none" &&
		value !== undefined;
	$: groupSelectedValue = groupSelectedStore ? $groupSelectedStore : undefined;
	$: isSelected = isGroupSelectable
		? groupSelectionMode === "multiple"
			? Array.isArray(groupSelectedValue) && groupSelectedValue.includes(value)
			: groupSelectedValue === value
		: selected;

	$: hasIcon = Boolean(icon);
	$: resolvedClasses = [
		"atl-button",
		`atl-button--${activeKind}`,
		hasIcon && !iconOnly && "atl-button--with-icon",
		iconOnly && "atl-button--icon-only",
		isSelected && "atl-button--selected",
		disabled && "atl-button--disabled",
		$$restProps.class,
	]
		.filter(Boolean)
		.join(" ");
	$: resolvedAriaLabel =
		$$restProps["aria-label"] ??
		(iconOnly && iconDescription ? iconDescription : undefined);
	$: resolvedTitle =
		$$restProps.title ??
		(iconOnly && iconDescription ? iconDescription : undefined);
	$: resolvedAriaPressed =
		$$restProps["aria-pressed"] ??
		(isGroupSelectable ? (isSelected ? "true" : "false") : undefined);

	function handleClick(event) {
		if (disabled) return;
		if (isGroupSelectable) {
			groupContext.toggle(value);
		}
		dispatch("click", event);
	}
</script>

{#if href}
	<a
		bind:this={ref}
		{...$$restProps}
		href={disabled ? undefined : href}
		class={resolvedClasses}
		aria-label={resolvedAriaLabel}
		aria-disabled={disabled ? "true" : undefined}
		tabindex={disabled ? -1 : $$restProps.tabindex}
		title={resolvedTitle}
		on:click={handleClick}
		on:focus
		on:blur
		on:mouseenter
		on:mouseleave
		on:mouseover
	>
		{#if hasIcon && (iconOnly || iconPosition === "start")}
			<AtlIcon {icon} size="20px" />
		{/if}
		{#if !iconOnly}
			<span class="atl-button__label"><slot /></span>
		{/if}
		{#if hasIcon && !iconOnly && iconPosition === "end"}
			<AtlIcon {icon} size="20px" />
		{/if}
	</a>
{:else}
	<button
		bind:this={ref}
		{...$$restProps}
		class={resolvedClasses}
		{type}
		{disabled}
		aria-label={resolvedAriaLabel}
		aria-pressed={resolvedAriaPressed}
		title={resolvedTitle}
		on:click={handleClick}
		on:focus
		on:blur
		on:mouseenter
		on:mouseleave
		on:mouseover
	>
		{#if hasIcon && (iconOnly || iconPosition === "start")}
			<AtlIcon {icon} size="20px" />
		{/if}
		{#if !iconOnly}
			<span class="atl-button__label"><slot /></span>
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
