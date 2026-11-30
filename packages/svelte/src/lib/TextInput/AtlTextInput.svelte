<script lang="ts">
	import * as msIcons from "@design-atlas/ms-icons";
	import {
		infoFill,
		checkCircleFill,
		warningFill,
		reportFill,
		close as closeIcon,
		person,
	} from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";
	import AtlCloseButton from "../Button/AtlCloseButton.svelte";
	import { getAtlLocale } from "../i18n/messages.js";
	import { getFieldContext } from "../utils/field-context.js";
	import { useId } from "../utils/id-scope.js";

	/**
	 * Props for AtlTextInput.
	 */
	export interface AtlTextInputProps {
		/**
		 * Custom id for the input element. Auto-generated when omitted and not inside AtlField.
		 * @default ""
		 * @since 0.1.0
		 */
		id?: string;
		/**
		 * Name attribute for form submission.
		 * @default ""
		 * @since 0.1.0
		 */
		name?: string;
		/**
		 * Native HTML input type (e.g., "text", "email", "password", "search", "url").
		 * @default "text"
		 * @since 0.2.0
		 */
		type?: string;
		/**
		 * Native HTML input type.
		 * @default ""
		 * @deprecated Use `type` instead.
		 * @since 0.1.0
		 */
		inputType?: string;
		/**
		 * Current input value.
		 * @default ""
		 * @bindable
		 * @since 0.1.0
		 */
		value?: string;
		/**
		 * Placeholder text displayed when the input is empty.
		 * @default ""
		 * @since 0.1.0
		 */
		placeholder?: string;
		/**
		 * Leading icon name ("info" | "success" | "warning" | "error" | "close" | "person") or SVG path data.
		 * @default ""
		 * @since 0.1.0
		 */
		startIcon?: string;
		/**
		 * Trailing icon name ("info" | "success" | "warning" | "error" | "close" | "person") or SVG path data.
		 * @default ""
		 * @since 0.1.0
		 */
		endIcon?: string;
		/**
		 * Whether to display a clear button when the input has a value.
		 * @default false
		 * @since 0.1.0
		 */
		clearable?: boolean;
		/**
		 * Accessible label for the clear button. Falls back to `AtlLocaleProvider` (`textInput.clear`).
		 * @default ""
		 * @since 0.2.0
		 */
		clearText?: string;
		/**
		 * Accessible label for the clear button.
		 * @default ""
		 * @deprecated Use `clearText` instead.
		 * @since 0.1.0
		 */
		clearButtonLabel?: string;
		/**
		 * Marks the input as invalid (`aria-invalid="true"`).
		 * @default false
		 * @since 0.2.0
		 */
		invalid?: boolean;
		/**
		 * Inline error message displayed below the input when `invalid` is `true` and used standalone (suppressed inside `AtlField`).
		 * @default ""
		 * @since 0.2.0
		 */
		invalidText?: string;
		/**
		 * Visual validation status. Prefer `invalid` for error state; `"success"` remains supported.
		 * @default "default"
		 * @since 0.1.0
		 */
		status?: "default" | "error" | "success";
		/**
		 * Disables the input.
		 * @default false
		 * @since 0.1.0
		 */
		disabled?: boolean;
		/**
		 * Makes the input read-only.
		 * @default false
		 * @since 0.1.0
		 */
		readonly?: boolean;
		/**
		 * Marks the input as required.
		 * @default false
		 * @since 0.1.0
		 */
		required?: boolean;
		/**
		 * Maximum character count. Sets `maxlength` and displays a live character counter.
		 * @default undefined
		 * @since 0.2.0
		 */
		maxCount?: number;
		/**
		 * Native `autocomplete` hint (e.g., `"email"`, `"username"`, `"off"`).
		 * @default undefined
		 * @since 0.2.0
		 */
		autocomplete?: string;
		/**
		 * Native `inputmode` hint for virtual keyboards (e.g., `"numeric"`, `"email"`, `"tel"`).
		 * @default undefined
		 * @since 0.2.0
		 */
		inputmode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
		/**
		 * Regular expression pattern for native constraint validation.
		 * @default undefined
		 * @since 0.2.0
		 */
		pattern?: string;
		/**
		 * Minimum value for numeric/date/time input types.
		 * @default undefined
		 * @since 0.2.0
		 */
		min?: string | number;
		/**
		 * Maximum value for numeric/date/time input types.
		 * @default undefined
		 * @since 0.2.0
		 */
		max?: string | number;
		/**
		 * Step granularity for numeric/date/time input types.
		 * @default undefined
		 * @since 0.2.0
		 */
		step?: string | number;
		/**
		 * Minimum character length for native constraint validation.
		 * @default undefined
		 * @since 0.2.0
		 */
		minlength?: number;
		/**
		 * Maximum character length (overridden by `maxCount` when set).
		 * @default undefined
		 * @since 0.2.0
		 */
		maxlength?: number;
		/**
		 * Associates the input with a `<form>` element by its `id`.
		 * @default ""
		 * @since 0.2.0
		 */
		form?: string;
		/**
		 * Space-separated IDs of elements describing the input.
		 * @default ""
		 * @deprecated Pass `aria-describedby` directly instead.
		 * @since 0.1.0
		 */
		ariaDescribedby?: string;
		/**
		 * Additional CSS classes applied to the root wrapper element.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the underlying `<input>` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLInputElement | null;
		/**
		 * Called on every input event with the current value and original DOM event.
		 * @since 0.2.0
		 */
		oninput?: (detail: { value: string; originalEvent: Event }) => void;
		/**
		 * Called when the input value is committed (native `change` event).
		 * @since 0.2.0
		 */
		onchange?: (detail: { value: string; originalEvent: Event }) => void;
		/**
		 * Called when the clear button is clicked.
		 * @since 0.2.0
		 */
		onclear?: () => void;
		[key: string]: unknown;
	}

	let {
		id = "",
		name = "",
		type = "text",
		inputType = "",
		value = $bindable(""),
		placeholder = "",
		startIcon = "",
		endIcon = "",
		clearable = false,
		clearText = "",
		clearButtonLabel = "",
		invalid = false,
		invalidText = "",
		status = "default",
		disabled = false,
		readonly = false,
		required = false,
		/** @type {number | undefined} */
		maxCount = undefined,
		/** @type {string | undefined} */
		autocomplete = undefined,
		/** @type {"none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search" | undefined} */
		inputmode = undefined,
		/** @type {string | undefined} */
		pattern = undefined,
		/** @type {string | number | undefined} */
		min = undefined,
		/** @type {string | number | undefined} */
		max = undefined,
		/** @type {string | number | undefined} */
		step = undefined,
		/** @type {number | undefined} */
		minlength = undefined,
		/** @type {number | undefined} */
		maxlength = undefined,
		form = "",
		ariaDescribedby = "",
		class: className = "",
		ref = $bindable<HTMLInputElement | null>(null),
		/** @type {((detail: { value: string; originalEvent: Event }) => void) | undefined} */
		oninput,
		/** @type {((detail: { value: string; originalEvent: Event }) => void) | undefined} */
		onchange,
		/** @type {(() => void) | undefined} */
		onclear,
		...restProps
	}: AtlTextInputProps = $props();

	const uid = $props.id();
	const atlLocale = getAtlLocale();
	const fieldContext = getFieldContext();

	let ctxFieldId = $state("");
	let ctxDisabled = $state(false);
	let ctxRequired = $state(false);
	let ctxStatus = $state("default");
	let ctxDescribedBy = $state("");

	$effect(() => {
		if (!fieldContext) return;
		const unsubs: Array<() => void> = [];
		if (fieldContext.fieldId) {
			unsubs.push(fieldContext.fieldId.subscribe((v) => (ctxFieldId = v)));
		}
		if (fieldContext.disabled) {
			unsubs.push(fieldContext.disabled.subscribe((v) => (ctxDisabled = Boolean(v))));
		}
		if (fieldContext.required) {
			unsubs.push(fieldContext.required.subscribe((v) => (ctxRequired = Boolean(v))));
		}
		if (fieldContext.status) {
			unsubs.push(fieldContext.status.subscribe((v) => (ctxStatus = v)));
		}
		if (fieldContext.describedBy) {
			unsubs.push(fieldContext.describedBy.subscribe((v) => (ctxDescribedBy = v)));
		}
		return () => unsubs.forEach((u) => u());
	});

	const namedIcons: Record<string, string> = {
		info: infoFill,
		success: checkCircleFill,
		warning: warningFill,
		error: reportFill,
		close: closeIcon,
		person,
	};

	const iconRegistry = msIcons as unknown as Record<string, string>;

	function resolveInputIcon(val: string): string | null {
		if (!val) return null;
		if (typeof val === "string") {
			if (namedIcons[val]) return namedIcons[val];
			if (typeof iconRegistry[val] === "string") return iconRegistry[val];
			if (import.meta.env?.DEV && /^M[\d\s.,-]+/i.test(val.trim())) {
				console.warn(
					"[AtlTextInput] Passing raw SVG path data to startIcon/endIcon is deprecated. Pass an icon name from @design-atlas/ms-icons instead.",
				);
			}
		}
		return val;
	}

	const fallbackId = useId("text-input", uid);
	const resolvedType = $derived(inputType || type || "text");
	const resolvedClearLabel = $derived(
		clearText || clearButtonLabel || atlLocale.messages.textInput.clear,
	);
	const resolvedId = $derived(
		id || (fieldContext && !fieldContext.isFieldset && ctxFieldId ? ctxFieldId : "") || fallbackId,
	);
	const resolvedDisabled = $derived(disabled || ctxDisabled);
	const resolvedRequired = $derived(required || ctxRequired);
	const inheritedStatus = $derived(ctxStatus === "error" ? "error" : "default");
	const resolvedStatus = $derived(
		invalid ? "error" : status !== "default" ? status : inheritedStatus,
	);
	const isSuccess = $derived(resolvedStatus === "success");
	const isError = $derived(resolvedStatus === "error");
	const resolvedStartIcon = $derived(resolveInputIcon(startIcon));
	const resolvedEndIcon = $derived(resolveInputIcon(endIcon));
	const currentLength = $derived(String(value ?? "").length);
	const isAtLimit = $derived(maxCount !== undefined && currentLength >= maxCount);
	const counterId = $derived(maxCount !== undefined ? `${resolvedId}-counter` : "");
	const showOwnInvalidText = $derived(!fieldContext && isError && Boolean(invalidText));
	const invalidId = $derived(showOwnInvalidText ? `${resolvedId}-error` : "");

	const describedBy = $derived(
		[
			typeof restProps["aria-describedby"] === "string"
				? restProps["aria-describedby"]
				: "",
			ariaDescribedby,
			ctxDescribedBy,
			counterId,
			invalidId,
		]
			.filter(Boolean)
			.join(" ") || undefined,
	);

	function handleInput(event: Event) {
		const target = event.currentTarget as HTMLInputElement;
		value = target.value;
		oninput?.({ value, originalEvent: event });
	}

	function handleChange(event: Event) {
		const target = event.currentTarget as HTMLInputElement;
		value = target.value;
		onchange?.({ value, originalEvent: event });
	}

	function clearInput() {
		value = "";
		onclear?.();
		ref?.focus();
	}
</script>

<div
	class="atl-text-input {resolvedStatus} {className}"
	class:success={isSuccess}
	class:error={isError}
	class:disabled={resolvedDisabled}
	class:readonly
>
	{#if resolvedStartIcon}
		<span class="atl-text-input__icon atl-text-input__icon--start" aria-hidden="true">
			<AtlIcon icon={resolvedStartIcon} size="20px" />
		</span>
	{/if}

	<input
		{...restProps}
		bind:this={ref}
		id={resolvedId}
		name={name || undefined}
		type={resolvedType}
		class="atl-text-input__input"
		{value}
		oninput={handleInput}
		onchange={handleChange}
		{placeholder}
		disabled={resolvedDisabled}
		{readonly}
		required={resolvedRequired}
		autocomplete={autocomplete as any}
		{inputmode}
		{pattern}
		{min}
		{max}
		{step}
		{minlength}
		maxlength={maxCount ?? maxlength}
		form={form || undefined}
		aria-invalid={isError || undefined}
		aria-describedby={describedBy}
	/>

	{#if maxCount !== undefined}
		<span
			id={counterId}
			class="atl-text-input__counter"
			class:atl-text-input__counter--limit={isAtLimit}
			aria-live="polite"
		>
			{currentLength}/{maxCount}
		</span>
	{/if}

	{#if clearable && value && !readonly && !resolvedDisabled}
		<AtlCloseButton
			class="atl-text-input__clear"
			closeText={resolvedClearLabel}
			enterDelayMs={1400}
			onclick={clearInput}
		/>
	{/if}

	{#if resolvedEndIcon}
		<span class="atl-text-input__icon atl-text-input__icon--end" aria-hidden="true">
			<AtlIcon icon={resolvedEndIcon} size="20px" />
		</span>
	{/if}
</div>

{#if showOwnInvalidText}
	<p id={invalidId} class="atl-text-input__error" role="alert">{invalidText}</p>
{/if}

<style>
	.atl-text-input {
		display: inline-flex;
		align-items: center;
		gap: var(--spacing-8);
		width: 100%;
		max-width: var(--size-416);
		height: var(--size-40);
		padding-inline: var(--spacing-12);
		box-sizing: border-box;
		border: var(--border-width-1) solid var(--border-color-base);
		border-radius: var(--border-radius-4);
		background-color: transparent;
		transition: border-color 0.2s;

		&:not(.disabled):not(.readonly):not(.success):not(.error):hover {
			border-color: var(--border-color-accent);
		}

		&:focus-within:not(.disabled) {
			border-color: var(--border-color-focus);
			outline: 2px solid var(--border-color-focus);
			outline-offset: -1px;
		}

		&.success {
			border-color: var(--border-color-success);
		}

		&.error {
			border-color: var(--border-color-error);
		}

		&.disabled {
			background-color: var(--bgn-base);
			cursor: not-allowed;

			& .atl-text-input__input {
				cursor: not-allowed;
			}

			& .atl-text-input__icon {
				opacity: var(--opacity-30);
			}
		}

		&.readonly {
			& .atl-text-input__icon {
				opacity: var(--opacity-50);
			}
		}

		& .atl-text-input__input {
			flex: 1 1 auto;
			min-width: 0;
			width: 100%;
			height: 100%;
			padding: 0;
			border: none;
			background: transparent;
			font-family: var(--font-family-sans-serif);
			font-size: var(--font-size-16);
			line-height: var(--line-height-label);
			color: var(--color-base-hover);
			outline: none;

			&::placeholder {
				color: var(--color-disable);
			}
		}

		& .atl-text-input__counter {
			flex-shrink: 0;
			font-family: var(--font-family-sans-serif);
			font-size: var(--font-size-12);
			line-height: 1;
			color: var(--color-base);
			font-variant-numeric: tabular-nums;
		}

		& .atl-text-input__counter--limit {
			color: var(--border-color-error);
		}

		& .atl-text-input__icon {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			flex-shrink: 0;
			width: var(--size-24);
			height: var(--size-24);
			color: var(--color-base);
			pointer-events: none;
		}

		& .atl-text-input__clear {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			flex-shrink: 0;
			width: var(--size-24);
			height: var(--size-24);
			padding: 0;
			border: none;
			border-radius: var(--border-radius-4);
			background: transparent;
			color: var(--color-base);
			cursor: pointer;

			&:hover {
				opacity: var(--opacity-80);
			}

			&:focus-visible {
				outline: 2px solid var(--border-color-focus);
				outline-offset: 1px;
			}
		}
	}

	.atl-text-input__error {
		margin: var(--spacing-4) 0 0;
		font-family: var(--font-family-sans-serif);
		font-size: var(--font-size-12);
		line-height: var(--line-height-label);
		color: var(--border-color-error);
	}
</style>
