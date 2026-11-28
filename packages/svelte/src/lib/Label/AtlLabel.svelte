<script>
	/**
	 * Accessible form label or fieldset legend (`AtlLabel`).
	 *
	 * Renders a `<div class="atl-label">` containing a `<label for={...}>` by
	 * default, or a semantic `<legend class="atl-label">` (with no `for`
	 * attribute) when `isLegend` is `true`. Supports an optional leading icon
	 * from `@design-atlas/ms-icons`, localized `(optional)` indicator via
	 * `AtlLocaleProvider`, required visual asterisk, visually-hidden `.sr-only`
	 * mode, and helper description text or slotted markup.
	 *
	 * @component
	 * @slot default - Custom label markup inside `<label>` or `<legend>` (falls back to the `label` prop).
	 * @slot description - Custom helper description markup rendered below the label (falls back to the `description` prop).
	 */
	import AtlIcon from "../AtlIcon.svelte";
	import { getAtlLocale } from "../i18n/messages.js";

	const atlLocale = getAtlLocale();

	/**
	 * Fallback ID used for the `<label>` `for` attribute when `inputId` is not provided.
	 * Not applied as a DOM `id` on the root wrapper so controls can safely pass their own ID.
	 * @type {string}
	 */
	export let id = "";

	/**
	 * ID of the associated form control, mapped to `<label for={...}>` (ignored when `isLegend` is `true`).
	 * @type {string}
	 */
	export let inputId = "";

	/**
	 * ID applied to `.atl-label__description` so the associated control can reference it via `aria-describedby`.
	 * @type {string}
	 */
	export let descriptionId = "";

	/**
	 * Plain-text label content displayed when the `default` slot is not provided.
	 * @type {string}
	 */
	export let label = "Label";

	/**
	 * Optional decorative icon from `@design-atlas/ms-icons` (`IconDefinition` or icon name) rendered before the label text.
	 * @type {import("@design-atlas/ms-icons").IconDefinition | string | null}
	 */
	export let icon = "";

	/**
	 * Displays the optional indicator next to the label text.
	 * @type {boolean}
	 */
	export let optional = false;

	/**
	 * Custom text for the optional indicator when `optional` is `true`. Omit to use the active locale default (`"(optional)"`).
	 * @type {string}
	 */
	export let optionalLabel = "";

	/**
	 * Visually hides the label and description (`.sr-only`) while keeping them available to screen readers.
	 * @type {boolean}
	 */
	export let visuallyHidden = false;

	/**
	 * Renders a semantic `<legend>` element (with no `for` attribute) instead of `<div>` + `<label>` for use inside a `<fieldset>`.
	 * @type {boolean}
	 */
	export let isLegend = false;

	/**
	 * Applies disabled styling (reduced opacity and not-allowed cursor) to match a disabled form control.
	 * @type {boolean}
	 */
	export let disabled = false;

	/**
	 * Displays a decorative required asterisk (`*`, `aria-hidden="true"`) next to the label text.
	 * @type {boolean}
	 */
	export let required = false;

	/**
	 * Plain-text helper description displayed below the label when the `description` slot is not provided.
	 * @type {string}
	 */
	export let description = "";

	/**
	 * Bindable reference to the root `<div>` element (or `<legend>` when `isLegend` is `true`).
	 * @type {HTMLDivElement | HTMLLegendElement | null}
	 */
	export let ref = null;

	$: resolvedOptionalLabel = optionalLabel || atlLocale.messages.label.optional;
	$: resolvedFor = inputId || id || undefined;
	$: hasDescription = Boolean($$slots.description) || Boolean(description);
</script>

{#if isLegend}
	<legend
		bind:this={ref}
		{...$$restProps}
		class="atl-label{$$restProps.class ? ` ${$$restProps.class}` : ''}"
		class:disabled
		class:sr-only={visuallyHidden}
	>
		<span class="atl-label__text">
			{#if icon}
				<span class="atl-label__icon" aria-hidden="true"><AtlIcon {icon} size="1rem" /></span>
			{/if}
			<slot>{label}</slot>
			{#if required}
				<span aria-hidden="true" class="atl-label__required">*</span>
			{/if}
			{#if optional}
				<span class="atl-label__optional">{resolvedOptionalLabel}</span>
			{/if}
		</span>

		{#if hasDescription}
			<span id={descriptionId || undefined} class="atl-label__description">
				<slot name="description">{description}</slot>
			</span>
		{/if}
	</legend>
{:else}
	<div
		bind:this={ref}
		{...$$restProps}
		class="atl-label{$$restProps.class ? ` ${$$restProps.class}` : ''}"
		class:disabled
		class:sr-only={visuallyHidden}
	>
		<label class="atl-label__text" for={resolvedFor}>
			{#if icon}
				<span class="atl-label__icon" aria-hidden="true"><AtlIcon {icon} size="1rem" /></span>
			{/if}
			<slot>{label}</slot>
			{#if required}
				<span aria-hidden="true" class="atl-label__required">*</span>
			{/if}
			{#if optional}
				<span class="atl-label__optional">{resolvedOptionalLabel}</span>
			{/if}
		</label>

		{#if hasDescription}
			<div id={descriptionId || undefined} class="atl-label__description">
				<slot name="description">{description}</slot>
			</div>
		{/if}
	</div>
{/if}

<style>
	.atl-label {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-4);
		width: fit-content;
		color: var(--color-emphasized);
		padding: 0;
		margin: 0;
		border: 0;

		&.disabled {
			opacity: var(--opacity-50);
			cursor: not-allowed;
		}

		&.sr-only {
			position: absolute;
			width: 1px;
			height: 1px;
			padding: 0;
			margin: -1px;
			overflow: hidden;
			clip: rect(0, 0, 0, 0);
			clip-path: inset(50%);
			border: 0;
			white-space: nowrap;
		}

		& .atl-label__text {
			display: inline-flex;
			align-items: center;
			gap: var(--spacing-4);
			font-size: var(--font-size-16);
			font-weight: var(--font-weight-semibold);
			line-height: var(--line-height-label);
			color: var(--color-emphasized);
		}

		& .atl-label__icon {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			width: var(--size-16);
			height: var(--size-16);
			flex-shrink: 0;
		}

		& .atl-label__required {
			color: var(--color-error);
			margin-inline-start: var(--spacing-4);
		}

		& .atl-label__optional {
			color: var(--color-base);
			font-weight: var(--font-weight-regular);
			line-height: var(--line-height-label);
			margin-inline-start: var(--spacing-4);
		}

		& .atl-label__description {
			font-size: var(--font-size-12);
			font-weight: var(--font-weight-regular);
			line-height: var(--line-height-paragraph);
			color: var(--color-base);
		}
	}
</style>
