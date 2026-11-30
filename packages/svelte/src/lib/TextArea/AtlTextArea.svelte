<script lang="ts">
	import { onMount } from "svelte";
	import AtlLabel from "../Label/AtlLabel.svelte";
	import { getFieldContext } from "../utils/field-context.js";
	import { useId } from "../utils/id-scope.js";

	export type TextAreaStatus = "default" | "success" | "error";
	export type TextAreaResize = "none" | "vertical" | "horizontal" | "both";

	/**
	 * Props for AtlTextArea.
	 */
	export interface AtlTextAreaProps {
		/**
		 * Current textarea value.
		 * @default ""
		 * @bindable
		 * @since 0.1.0
		 */
		value?: string;
		/**
		 * Placeholder text displayed when the textarea is empty.
		 * @default ""
		 * @since 0.1.0
		 */
		placeholder?: string;
		/**
		 * Disables the textarea.
		 * @default false
		 * @since 0.1.0
		 */
		disabled?: boolean;
		/**
		 * Makes the textarea read-only.
		 * @default false
		 * @since 0.1.0
		 */
		readonly?: boolean;
		/**
		 * Marks the textarea as invalid (`aria-invalid="true"`).
		 * @default false
		 * @since 0.2.0
		 */
		invalid?: boolean;
		/**
		 * Inline error message displayed below the textarea when `invalid` is `true` and used standalone (suppressed inside `AtlField`).
		 * @default ""
		 * @since 0.2.0
		 */
		invalidText?: string;
		/**
		 * Visual validation status. Prefer `invalid` for error state; `"success"` remains supported.
		 * @default "default"
		 * @since 0.1.0
		 */
		status?: TextAreaStatus;
		/**
		 * Whether the user can resize the textarea.
		 * @default true
		 * @since 0.1.0
		 */
		resizable?: boolean;
		/**
		 * CSS resize direction when `resizable` is `true` and `autosize` is `false`.
		 * @default "both"
		 * @since 0.1.0
		 */
		resize?: TextAreaResize;
		/**
		 * Visible number of text rows.
		 * @default 3
		 * @since 0.1.0
		 */
		rows?: number;
		/**
		 * Optional max-width in pixels.
		 * @default undefined
		 * @since 0.1.0
		 */
		width?: number;
		/**
		 * Fixed height in pixels when `useRowsHeight` is `false` and `autosize` is `false`.
		 * @default 208
		 * @since 0.1.0
		 */
		height?: number;
		/**
		 * Automatically grows the textarea height to fit its content.
		 * @default false
		 * @since 0.1.0
		 */
		autosize?: boolean;
		/**
		 * When `true`, calculates initial height from `rows`; when `false`, uses `height` in pixels.
		 * @default true
		 * @since 0.1.0
		 */
		useRowsHeight?: boolean;
		/**
		 * Maximum character count. Sets `maxlength` and displays a live character counter.
		 * @default undefined
		 * @since 0.2.0
		 */
		maxCount?: number;
		/**
		 * Custom id for the textarea element. Auto-generated when omitted.
		 * @default ""
		 * @since 0.1.0
		 */
		id?: string;
		/**
		 * Name attribute for native form submission.
		 * @default ""
		 * @since 0.2.0
		 */
		name?: string;
		/**
		 * Native `autocomplete` hint (e.g., `"off"`, `"street-address"`).
		 * @default undefined
		 * @since 0.2.0
		 */
		autocomplete?: string;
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
		 * Associates the textarea with a `<form>` element by its `id`.
		 * @default ""
		 * @since 0.2.0
		 */
		form?: string;
		/**
		 * Label text rendered when used standalone (suppressed inside `AtlField`).
		 * @default ""
		 * @since 0.1.0
		 */
		label?: string;
		/**
		 * Marks the standalone label as optional.
		 * @default false
		 * @since 0.1.0
		 */
		optional?: boolean;
		/**
		 * Custom optional suffix text forwarded to `AtlLabel`.
		 * @default ""
		 * @since 0.2.0
		 */
		optionalText?: string;
		/**
		 * Visually hides the standalone label while keeping it accessible to screen readers.
		 * @default false
		 * @since 0.1.0
		 */
		visuallyHidden?: boolean;
		/**
		 * Renders the standalone label as a `<legend>` element.
		 * @default false
		 * @since 0.1.0
		 */
		isLegend?: boolean;
		/**
		 * Marks the textarea as required.
		 * @default false
		 * @since 0.1.0
		 */
		required?: boolean;
		/**
		 * Helper description rendered below the standalone label.
		 * @default ""
		 * @since 0.1.0
		 */
		description?: string;
		/**
		 * Additional CSS classes applied to the root wrapper element.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the underlying `<textarea>` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLTextAreaElement | null;
		/**
		 * Called on every input event with the current value and original DOM event.
		 * @since 0.2.0
		 */
		oninput?: (detail: { value: string; originalEvent: Event }) => void;
		/**
		 * Called when the textarea value is committed (native `change` event).
		 * @since 0.2.0
		 */
		onchange?: (detail: { value: string; originalEvent: Event }) => void;
		[key: string]: unknown;
	}

	let {
		value = $bindable(""),
		placeholder = "",
		disabled = false,
		readonly = false,
		invalid = false,
		invalidText = "",
		status = "default",
		resizable = true,
		resize = "both",
		rows = 3,
		/** @type {number | undefined} */
		width = undefined,
		height = 208,
		autosize = false,
		useRowsHeight = true,
		/** @type {number | undefined} */
		maxCount = undefined,
		id = "",
		name = "",
		/** @type {string | undefined} */
		autocomplete = undefined,
		/** @type {number | undefined} */
		minlength = undefined,
		/** @type {number | undefined} */
		maxlength = undefined,
		form = "",
		label = "",
		optional = false,
		optionalText = "",
		visuallyHidden = false,
		isLegend = false,
		required = false,
		description = "",
		class: className = "",
		ref = $bindable<HTMLTextAreaElement | null>(null),
		/** @type {((detail: { value: string; originalEvent: Event }) => void) | undefined} */
		oninput,
		/** @type {((detail: { value: string; originalEvent: Event }) => void) | undefined} */
		onchange,
		...restProps
	}: AtlTextAreaProps = $props();

	const uid = $props.id();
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
			unsubs.push(
				fieldContext.fieldId.subscribe((v) => (ctxFieldId = v)),
			);
		}
		if (fieldContext.disabled) {
			unsubs.push(
				fieldContext.disabled.subscribe(
					(v) => (ctxDisabled = Boolean(v)),
				),
			);
		}
		if (fieldContext.required) {
			unsubs.push(
				fieldContext.required.subscribe(
					(v) => (ctxRequired = Boolean(v)),
				),
			);
		}
		if (fieldContext.status) {
			unsubs.push(fieldContext.status.subscribe((v) => (ctxStatus = v)));
		}
		if (fieldContext.describedBy) {
			unsubs.push(
				fieldContext.describedBy.subscribe((v) => (ctxDescribedBy = v)),
			);
		}
		return () => unsubs.forEach((u) => u());
	});

	let baseHeight = $state(0);
	let minThreeRowsHeight = $state(0);

	const fallbackId = useId("textarea", uid);
	const showOwnLabel = $derived(Boolean(label) && !fieldContext);
	const textareaId = $derived(
		id ||
			(fieldContext && !fieldContext.isFieldset && ctxFieldId
				? ctxFieldId
				: "") ||
			fallbackId,
	);
	const resolvedDisabled = $derived(disabled || ctxDisabled);
	const resolvedRequired = $derived(required || ctxRequired);
	const inheritedStatus = $derived(
		ctxStatus === "error" ? "error" : "default",
	);
	const resolvedStatus = $derived(
		invalid ? "error" : status !== "default" ? status : inheritedStatus,
	);
	const descriptionId = $derived(
		description && showOwnLabel ? `${textareaId}-description` : "",
	);
	const currentLength = $derived(String(value ?? "").length);
	const isAtLimit = $derived(
		maxCount !== undefined && currentLength >= maxCount,
	);
	const counterId = $derived(
		maxCount !== undefined ? `${textareaId}-counter` : "",
	);

	const isSuccess = $derived(resolvedStatus === "success");
	const isError = $derived(resolvedStatus === "error");
	const showOwnInvalidText = $derived(
		!fieldContext && isError && Boolean(invalidText),
	);
	const invalidId = $derived(showOwnInvalidText ? `${textareaId}-error` : "");

	const describedBy = $derived(
		[
			typeof restProps["aria-describedby"] === "string"
				? restProps["aria-describedby"]
				: "",
			descriptionId,
			ctxDescribedBy,
			counterId,
			invalidId,
		]
			.filter(Boolean)
			.join(" ") || undefined,
	);

	function calculateBaseHeight() {
		if (!ref) return;
		const currentValue = ref.value;
		ref.value = "";
		ref.style.height = "auto";

		const minRowsText = Array(3).fill("A").join("\n");
		ref.value = minRowsText;
		minThreeRowsHeight = ref.scrollHeight;

		const effectiveRows = Math.max(rows, 3);
		const testText = Array(effectiveRows).fill("A").join("\n");
		ref.value = testText;

		baseHeight = Math.max(ref.scrollHeight, minThreeRowsHeight);

		ref.value = currentValue;
	}

	function resizeToFit() {
		if (!ref) return;

		if (autosize) {
			ref.style.height = "auto";
			const newHeight = Math.max(ref.scrollHeight, baseHeight);
			ref.style.height = `${newHeight}px`;
		} else if (baseHeight) {
			ref.style.height = `${baseHeight}px`;
		}
	}

	function handleInput(event: Event) {
		const target = event.currentTarget as HTMLTextAreaElement;
		value = target.value;
		if (autosize) {
			resizeToFit();
		}
		oninput?.({ value, originalEvent: event });
	}

	function handleChange(event: Event) {
		const target = event.currentTarget as HTMLTextAreaElement;
		value = target.value;
		onchange?.({ value, originalEvent: event });
	}

	onMount(() => {
		if (useRowsHeight) {
			calculateBaseHeight();
			resizeToFit();
		}
	});

	$effect(() => {
		if (ref && rows && useRowsHeight) {
			calculateBaseHeight();
			resizeToFit();
		}
	});
</script>

<div class="atl-textarea {resolvedStatus} {className}">
	{#if showOwnLabel || maxCount !== undefined}
		<div class="atl-textarea__header">
			{#if showOwnLabel}
				<AtlLabel
					inputId={textareaId}
					{descriptionId}
					{label}
					{optional}
					{optionalText}
					{visuallyHidden}
					{isLegend}
					disabled={resolvedDisabled}
					{description}
				/>
			{/if}

			{#if maxCount !== undefined}
				<span
					id={counterId}
					class="atl-textarea__counter"
					class:atl-textarea__counter--limit={isAtLimit}
					aria-live="polite"
				>
					{currentLength}/{maxCount}
				</span>
			{/if}
		</div>
	{/if}

	<textarea
		{...restProps}
		id={textareaId}
		name={name || undefined}
		class="atl-textarea__input"
		class:success={isSuccess}
		class:error={isError}
		class:autosize
		bind:this={ref}
		bind:value
		{placeholder}
		disabled={resolvedDisabled}
		{readonly}
		required={resolvedRequired}
		{rows}
		autocomplete={autocomplete as any}
		{minlength}
		maxlength={maxCount ?? maxlength}
		form={form || undefined}
		aria-invalid={isError || undefined}
		aria-describedby={describedBy}
		oninput={handleInput}
		onchange={handleChange}
		style="
			resize: {autosize ? 'vertical' : resizable ? resize : 'none'};
			{width ? `max-width: ${width}px;` : ''}
			{minThreeRowsHeight
			? `min-height: ${minThreeRowsHeight}px;`
			: 'min-height: calc(3 * 1.5em + 16px);'}
			{useRowsHeight
			? autosize
				? 'height: auto;'
				: baseHeight
					? `height: ${baseHeight}px;`
					: ''
			: autosize
				? 'height: auto;'
				: `height: ${height}px;`}
		"></textarea>

	{#if showOwnInvalidText}
		<p id={invalidId} class="atl-textarea__error" role="alert">
			{invalidText}
		</p>
	{/if}
</div>

<style>
	.atl-textarea {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
		width: 100%;
		max-width: 600px;

		& .atl-textarea__header {
			display: flex;
			align-items: baseline;
			justify-content: space-between;
			gap: var(--spacing-8);
		}

		& .atl-textarea__counter {
			margin-inline-start: auto;
			flex-shrink: 0;
			font-family: var(--font-family-sans-serif);
			font-size: var(--font-size-12);
			line-height: 1;
			color: var(--color-base);
			font-variant-numeric: tabular-nums;
		}

		& .atl-textarea__counter--limit {
			color: var(--border-color-error);
		}

		& .atl-textarea__input {
			box-sizing: border-box;
			width: 100%;
			max-width: 600px;
			border: var(--border-width-1) solid var(--border-color-base);
			border-radius: var(--border-radius-4);
			background-color: transparent;
			color: var(--color-base-hover);
			font-size: var(--font-size-16);
			font-family: var(--font-family-sans-serif);
			line-height: var(--line-height-label);
			padding: var(--spacing-8) var(--spacing-12);
			transition: border-color 0.2s;
			overflow-y: auto;

			&::placeholder {
				color: var(--color-disable);
			}

			&.autosize {
				overflow-y: hidden;
			}

			&:not(:disabled):not(:read-only):not(.success):not(.error):hover {
				border-color: var(--border-color-accent);
			}

			&:focus {
				border-color: var(--border-color-focus);
				outline: none;
			}

			&:focus-visible {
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

			&:disabled {
				background: var(--bgn-base);
				cursor: not-allowed;
			}
		}

		& .atl-textarea__error {
			margin: 0;
			font-family: var(--font-family-sans-serif);
			font-size: var(--font-size-12);
			line-height: var(--line-height-label);
			color: var(--border-color-error);
		}
	}
</style>
