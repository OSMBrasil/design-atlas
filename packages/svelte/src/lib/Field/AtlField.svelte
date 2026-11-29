<script>
	/**
	 * Form field wrapper (`AtlField`).
	 *
	 * Wraps any form control (TextInput, TextArea, Select, Checkbox/Radio
	 * groups, ToggleSwitch, etc.) with an accessible label, optional
	 * description, help text, and an inline validation message. It is a pure
	 * wrapper: it does not render an input itself. Field state (`id`,
	 * `aria-describedby`, `disabled`, `required`, and validation `status`) is
	 * shared with descendant controls through Svelte context (`"atl-field"`),
	 * so controls wired to the field pick it up automatically.
	 *
	 * Set `isFieldset={true}` for a group of inputs: the wrapper becomes a
	 * semantic `<fieldset>` with a `<legend>` instead of a `<div>` + `<label>`.
	 * Fields can be nested (outer fieldset + inner fields); nested fields
	 * inherit `disabled` from the parent and use a regular-weight label.
	 *
	 * @component
	 * @slot label - Custom label markup (falls back to the `label` prop).
	 * @slot description - Custom helper description below the label (falls back to the `labelDescription` prop).
	 * @slot default - The form control or group of controls. Receives `{ fieldId, describedBy, disabled, required, status }` slot props for manual wiring.
	 * @slot helpText - Supplementary guidance below the control (accepts markup, e.g. a character counter).
	 * @slot error - Rich error message content (used when `status` is `"error"`; falls back to `messages.error`).
	 * @slot warning - Rich warning message content (used when `status` is `"warning"`; falls back to `messages.warning`).
	 * @slot success - Rich success message content (used when `status` is `"success"`; falls back to `messages.success`).
	 */
	import { setContext } from "svelte";
	import { writable } from "svelte/store";
	import AtlLabel from "../Label/AtlLabel.svelte";
	import AtlMessage from "../Message/AtlMessage.svelte";
	import { createIdScope } from "../utils/id-scope.js";
	import {
		ATL_FIELD_CONTEXT_KEY,
		getFieldContext,
	} from "../utils/field-context.js";

	/**
	 * Unique ID base for the field (auto-generated via `createIdScope` when
	 * omitted). Used for the control `id`/`label for` association and as the
	 * prefix for description, help-text, and message IDs.
	 * @type {string}
	 */
	export let id = "";

	/**
	 * Plain-text label rendered via `<AtlLabel>` when the `label` slot is not provided.
	 * @type {string}
	 */
	export let label = "";

	/**
	 * Optional decorative icon from `@design-atlas/ms-icons` rendered before the
	 * label text. Avoid when the wrapped control already shows a start icon.
	 * @type {import("@design-atlas/ms-icons").IconDefinition | string | null}
	 */
	export let labelIcon = "";

	/**
	 * Plain-text helper description below the label when the `description` slot
	 * is not provided. Linked to the control via `aria-describedby`.
	 * @type {string}
	 */
	export let labelDescription = "";

	/**
	 * Displays the localized optional indicator next to the label. Fields are
	 * assumed required by default; only optional fields are flagged.
	 * @type {boolean}
	 */
	export let optional = false;

	/**
	 * Custom text for the optional indicator (falls back to the active locale
	 * default, `"(optional)"`).
	 * @type {string}
	 */
	export let optionalLabel = "";

	/**
	 * Visually hides the label and description (`.sr-only`) while keeping them
	 * available to screen readers.
	 * @type {boolean}
	 */
	export let hideLabel = false;

	/**
	 * Wraps the field in a semantic `<fieldset>` + `<legend>` (for a group of
	 * inputs) instead of a `<div>` + `<label>`.
	 * @type {boolean}
	 */
	export let isFieldset = false;

	/**
	 * Disables the whole field and propagates disabled state to descendant
	 * controls (and nested fields).
	 * @type {boolean}
	 */
	export let disabled = false;

	/**
	 * Marks the field as required and propagates `required` to descendant
	 * controls for native validation. No visual asterisk is shown (fields are
	 * assumed required by default; flag optional fields with `optional`).
	 * @type {boolean}
	 */
	export let required = false;

	/**
	 * Validation status of the field. Controls which validation message is
	 * shown and propagates error styling to descendant controls. Inputs do not
	 * display a visual warning or success state—only the message appears.
	 * @type {"default" | "error" | "warning" | "success"}
	 */
	export let status = "default";

	/**
	 * Validation message text keyed by status. The message matching the current
	 * `status` is displayed (overridden by the matching named slot).
	 * @type {{ error?: string, warning?: string, success?: string }}
	 */
	export let messages = {};

	/**
	 * Bindable reference to the root `<div>` (or `<fieldset>` when `isFieldset`).
	 * @type {HTMLDivElement | HTMLFieldSetElement | null}
	 */
	export let ref = null;

	const parentField = getFieldContext();
	const parentDisabledStore = parentField?.disabled;

	const baseId = createIdScope(id || undefined, "field");

	$: resolvedId = id || baseId;
	$: resolvedDisabled =
		disabled || (parentDisabledStore ? $parentDisabledStore : false);
	$: resolvedStatus = ["error", "warning", "success"].includes(status)
		? status
		: "default";
	$: isNested = Boolean(parentField);

	$: hasLabel = Boolean($$slots.label) || Boolean(label);
	$: hasDescription =
		Boolean($$slots.description) || Boolean(labelDescription);
	$: descriptionId =
		hasLabel && hasDescription ? `${resolvedId}-description` : "";
	$: hasHelpText = Boolean($$slots.helpText);
	$: helpTextId = hasHelpText ? `${resolvedId}-help-text` : "";
	$: messageText =
		resolvedStatus !== "default" ? messages[resolvedStatus] || "" : "";
	$: hasStatusSlot =
		resolvedStatus === "error"
			? Boolean($$slots.error)
			: resolvedStatus === "warning"
				? Boolean($$slots.warning)
				: resolvedStatus === "success"
					? Boolean($$slots.success)
					: false;
	$: hasMessage =
		resolvedStatus !== "default" && (Boolean(messageText) || hasStatusSlot);
	$: messageId = hasMessage ? `${resolvedId}-message` : "";
	$: describedBy =
		[descriptionId, helpTextId, messageId].filter(Boolean).join(" ") || "";

	const fieldIdStore = writable(resolvedId);
	const describedByStore = writable(describedBy);
	const disabledStore = writable(resolvedDisabled);
	const requiredStore = writable(required);
	const statusStore = writable(resolvedStatus);

	$: fieldIdStore.set(resolvedId);
	$: describedByStore.set(describedBy);
	$: disabledStore.set(resolvedDisabled);
	$: requiredStore.set(required);
	$: statusStore.set(resolvedStatus);

	setContext(ATL_FIELD_CONTEXT_KEY, {
		fieldId: fieldIdStore,
		describedBy: describedByStore,
		disabled: disabledStore,
		required: requiredStore,
		status: statusStore,
		isFieldset,
	});

	$: resolvedClasses = [
		isFieldset ? "atl-fieldset" : "atl-field",
		isNested && "atl-field--nested",
		resolvedDisabled && "atl-field--disabled",
		$$restProps.class,
	]
		.filter(Boolean)
		.join(" ");
</script>

<svelte:element
	this={isFieldset ? "fieldset" : "div"}
	bind:this={ref}
	{...$$restProps}
	class={resolvedClasses}
	disabled={isFieldset ? resolvedDisabled : undefined}
>
	{#if hasLabel}
		{#if $$slots.label && $$slots.description}
			<AtlLabel
				inputId={resolvedId}
				{descriptionId}
				icon={labelIcon}
				{optional}
				{optionalLabel}
				isLegend={isFieldset}
				disabled={resolvedDisabled}
				visuallyHidden={hideLabel}
			>
				<slot name="label" />
				<svelte:fragment slot="description">
					<slot name="description" />
				</svelte:fragment>
			</AtlLabel>
		{:else if $$slots.label}
			<AtlLabel
				inputId={resolvedId}
				{descriptionId}
				icon={labelIcon}
				{optional}
				{optionalLabel}
				isLegend={isFieldset}
				disabled={resolvedDisabled}
				visuallyHidden={hideLabel}
				description={labelDescription}
			>
				<slot name="label" />
			</AtlLabel>
		{:else if $$slots.description}
			<AtlLabel
				inputId={resolvedId}
				{descriptionId}
				icon={labelIcon}
				{optional}
				{optionalLabel}
				isLegend={isFieldset}
				disabled={resolvedDisabled}
				visuallyHidden={hideLabel}
				{label}
			>
				<svelte:fragment slot="description">
					<slot name="description" />
				</svelte:fragment>
			</AtlLabel>
		{:else}
			<AtlLabel
				inputId={resolvedId}
				{descriptionId}
				icon={labelIcon}
				{optional}
				{optionalLabel}
				isLegend={isFieldset}
				disabled={resolvedDisabled}
				visuallyHidden={hideLabel}
				{label}
				description={labelDescription}
			/>
		{/if}
	{/if}

	<div class="atl-field__control">
		<slot
			fieldId={resolvedId}
			describedBy={describedBy || undefined}
			disabled={resolvedDisabled}
			{required}
			status={resolvedStatus}
		/>
	</div>

	{#if hasHelpText}
		<div id={helpTextId} class="atl-field__help-text">
			<slot name="helpText" />
		</div>
	{/if}

	{#if hasMessage}
		<div id={messageId} class="atl-field__validation-message">
			<AtlMessage inline kind={resolvedStatus} subtitle={messageText}>
				{#if resolvedStatus === "error"}
					<slot name="error">{messageText}</slot>
				{:else if resolvedStatus === "warning"}
					<slot name="warning">{messageText}</slot>
				{:else if resolvedStatus === "success"}
					<slot name="success">{messageText}</slot>
				{/if}
			</AtlMessage>
		</div>
	{/if}
</svelte:element>

<style>
	.atl-field,
	.atl-fieldset {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
		width: 100%;
		min-width: var(--size-272);
		max-width: var(--size-416);
		border: none;
		padding: 0;
		margin: 0;
		font-family: var(--font-family-sans-serif);
	}

	.atl-field--disabled {
		opacity: var(--opacity-50);
		pointer-events: none;
	}

	.atl-field__control {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
	}

	.atl-field__help-text {
		font-size: var(--font-size-12);
		font-weight: var(--font-weight-regular);
		line-height: var(--line-height-paragraph);
		color: var(--color-base);
	}

	.atl-field--nested {
		min-width: 0;
		max-width: none;
		margin-block-start: 0;
	}

	.atl-field--nested :global(.atl-label__text) {
		font-weight: var(--font-weight-regular);
	}
</style>