<script lang="ts">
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
	 * semantic `<fieldset>` with a `<legend>` instead of a `<div>` + `<label>`,
	 * and receives `aria-describedby` for group-level description, help text,
	 * and validation messages. Fields can be nested (outer fieldset + inner
	 * fields); nested fields inherit `disabled` from the parent and use a
	 * regular-weight label.
	 *
	 * @component
	 */
	import { setContext, type Snippet } from "svelte";
	import { writable } from "svelte/store";
	import AtlLabel from "../Label/AtlLabel.svelte";
	import AtlMessage from "../Message/AtlMessage.svelte";
	import { createIdScope } from "../utils/id-scope.js";
	import {
		ATL_FIELD_CONTEXT_KEY,
		getFieldContext,
	} from "../utils/field-context.js";

	type AtlFieldStatus = "default" | "error" | "warning" | "success";

	/**
	 * Props for `AtlField`.
	 * Provides `"atl-field"` context (`fieldId`, `describedBy`, `disabled`, `required`, `status`, `isFieldset`) to descendant controls.
	 */
	interface AtlFieldProps {
		/**
		 * Base ID for the field and its associated control; auto-generated via `$props.id()` when omitted.
		 * @default ""
		 * @since 0.1.0
		 */
		id?: string;
		/**
		 * Visible label or legend text for the field.
		 * @default ""
		 * @since 0.1.0
		 */
		label?: string;
		/**
		 * Optional leading icon passed to `<AtlLabel>`.
		 * @default ""
		 * @since 0.1.0
		 */
		labelIcon?: unknown;
		/**
		 * Plain-text description below the label (overridden by `description`).
		 * @default ""
		 * @since 0.1.0
		 */
		labelDescription?: string;
		/**
		 * Helper description string or snippet rendered below the label.
		 * @since 0.1.0
		 */
		description?: string | Snippet;
		/**
		 * Displays the localized optional indicator next to the label.
		 * @default false
		 * @since 0.1.0
		 */
		optional?: boolean;
		/**
		 * Custom optional indicator text; defaults to `AtlLocaleProvider` (`label.optional`).
		 * @default ""
		 * @since 0.1.0
		 */
		optionalText?: string;
		/**
		 * Custom optional indicator text.
		 * @deprecated Use `optionalText` instead.
		 * @default ""
		 * @since 0.1.0
		 */
		optionalLabel?: string;
		/**
		 * Visually hides the label while preserving screen-reader access.
		 * @default false
		 * @since 0.1.0
		 */
		hideLabel?: boolean;
		/**
		 * Renders a `<fieldset>` with `<legend>` instead of `<div>` + `<label>`.
		 * @default false
		 * @since 0.1.0
		 */
		isFieldset?: boolean;
		/**
		 * Disables the field and propagates disabled state to descendant controls.
		 * @default false
		 * @since 0.1.0
		 */
		disabled?: boolean;
		/**
		 * Marks the field as required and propagates required state via context.
		 * @default false
		 * @since 0.1.0
		 */
		required?: boolean;
		/**
		 * Validation status of the field; `"error"` propagates invalid state to controls.
		 * @default "default"
		 * @since 0.1.0
		 */
		status?: AtlFieldStatus;
		/**
		 * Map of inline validation message strings keyed by status (`error`, `warning`, `success`).
		 * @default {}
		 * @since 0.1.0
		 */
		messages?: Partial<Record<"error" | "warning" | "success", string>>;
		/**
		 * Supplementary help text displayed below the form control.
		 * @default ""
		 * @since 0.1.0
		 */
		helpText?: string;
		/**
		 * Custom snippet rendered when `status === "error"`.
		 * @since 0.1.0
		 */
		error?: Snippet;
		/**
		 * Custom snippet rendered when `status === "warning"`.
		 * @since 0.1.0
		 */
		warning?: Snippet;
		/**
		 * Custom snippet rendered when `status === "success"`.
		 * @since 0.1.0
		 */
		success?: Snippet;
		/**
		 * Reference to the root `<div>` or `<fieldset>` element.
		 * @bindable
		 * @default null
		 * @since 0.1.0
		 */
		ref?: HTMLDivElement | HTMLFieldSetElement | null;
		/**
		 * Additional CSS classes merged onto the root element.
		 * @default ""
		 * @since 0.1.0
		 */
		class?: string;
		/**
		 * Form control content rendered inside the field.
		 * @since 0.1.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	let {
		id = "",
		label = "",
		labelIcon = "",
		labelDescription = "",
		description = undefined,
		optional = false,
		optionalText = "",
		optionalLabel = "",
		hideLabel = false,
		isFieldset = false,
		disabled = false,
		required = false,
		status = "default",
		messages = {},
		helpText = "",
		error = undefined,
		warning = undefined,
		success = undefined,
		ref = $bindable(null),
		class: className = "",
		children,
		...restProps
	}: AtlFieldProps = $props();

	const uid = $props.id();
	const parentField = getFieldContext();
	const baseId = createIdScope(id || undefined, "field", uid);

	let parentDisabled = $state(false);

	$effect(() => {
		if (!parentField?.disabled) {
			parentDisabled = false;
			return;
		}
		return parentField.disabled.subscribe((value) => {
			parentDisabled = Boolean(value);
		});
	});

	const resolvedId = $derived(id || baseId);
	const resolvedDisabled = $derived(disabled || parentDisabled);
	const resolvedStatus = $derived(
		["error", "warning", "success"].includes(status) ? status : "default",
	);
	const isNested = $derived(Boolean(parentField));

	const hasLabel = $derived(Boolean(label));
	const resolvedDescription = $derived(description ?? labelDescription);
	const hasDescription = $derived(Boolean(resolvedDescription));
	const descriptionId = $derived(
		hasLabel && hasDescription ? `${resolvedId}-description` : "",
	);
	const hasHelpText = $derived(Boolean(helpText));
	const helpTextId = $derived(hasHelpText ? `${resolvedId}-help-text` : "");
	const messageText = $derived(
		resolvedStatus !== "default" ? messages[resolvedStatus] || "" : "",
	);
	const statusSnippet = $derived(
		resolvedStatus === "error"
			? error
			: resolvedStatus === "warning"
				? warning
				: resolvedStatus === "success"
					? success
					: undefined,
	);
	const hasMessage = $derived(
		resolvedStatus !== "default" &&
			(Boolean(messageText) || Boolean(statusSnippet)),
	);
	const messageId = $derived(hasMessage ? `${resolvedId}-message` : "");
	const describedBy = $derived(
		[descriptionId, helpTextId, messageId].filter(Boolean).join(" ") || "",
	);

	const fieldIdStore = writable("");
	const describedByStore = writable("");
	const disabledStore = writable(false);
	const requiredStore = writable(false);
	const statusStore = writable("default");

	$effect(() => {
		fieldIdStore.set(resolvedId);
		describedByStore.set(describedBy);
		disabledStore.set(resolvedDisabled);
		requiredStore.set(required);
		statusStore.set(resolvedStatus);
	});

	setContext(ATL_FIELD_CONTEXT_KEY, {
		fieldId: fieldIdStore,
		describedBy: describedByStore,
		disabled: disabledStore,
		required: requiredStore,
		status: statusStore,
		isFieldset,
	});

	const resolvedClasses = $derived(
		[
			isFieldset ? "atl-fieldset" : "atl-field",
			isNested && "atl-field--nested",
			resolvedDisabled && "atl-field--disabled",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);
</script>

<svelte:element
	this={isFieldset ? "fieldset" : "div"}
	bind:this={ref}
	{...restProps}
	class={resolvedClasses}
	disabled={isFieldset ? resolvedDisabled : undefined}
	aria-describedby={isFieldset && describedBy ? describedBy : undefined}
>
	{#if hasLabel}
		<AtlLabel
			inputId={resolvedId}
			{descriptionId}
			icon={labelIcon}
			{optional}
			optionalText={optionalText || optionalLabel}
			isLegend={isFieldset}
			disabled={resolvedDisabled}
			visuallyHidden={hideLabel}
			label={typeof label === "string" ? label : ""}
			description={resolvedDescription}
		>
			{#if typeof label === "function"}
				{@render label()}
			{:else}
				{label}
			{/if}
		</AtlLabel>
	{/if}

	<div class="atl-field__control">
		{@render children?.({
			fieldId: resolvedId,
			describedBy: describedBy || undefined,
			disabled: resolvedDisabled,
			required,
			status: resolvedStatus,
		})}
	</div>

	{#if hasHelpText}
		<div id={helpTextId} class="atl-field__help-text">
			{#if typeof helpText === "function"}
				{@render helpText()}
			{:else}
				{helpText}
			{/if}
		</div>
	{/if}

	{#if hasMessage}
		<div id={messageId} class="atl-field__validation-message">
			<AtlMessage inline kind={resolvedStatus} subtitle={messageText}>
				{#if typeof statusSnippet === "function"}
					{@render statusSnippet()}
				{:else}
					{messageText}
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
