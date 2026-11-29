<script>
	/**
	 * Single radio button option (`AtlRadio`).
	 *
	 * Designed for composition inside `<AtlRadioGroup>` via Svelte context
	 * (`"atl-radio-group"`), and also supports standalone usage with
	 * `bind:checked`. Supports `disabled`, focusable `readonly`
	 * (`aria-readonly="true"` with click, Space, and Arrow-key guards),
	 * `error` + `errorMessage` (exempted when disabled or read-only),
	 * `labelPosition` (`"end" | "start"`), helper `description`, and
	 * `hideLabel` / `visuallyHidden` `.sr-only` labels.
	 *
	 * @component
	 * @slot default - Label text or markup for the radio option (falls back to the `label` prop).
	 * @slot description - Helper description markup below the option (falls back to the `description` prop).
	 * @event {CustomEvent<string | number | boolean>} select - Dispatched when this radio option is selected, with its `value` (or `checked` boolean when `value` is omitted).
	 * @event {Event} change - Dispatched after user selection with the native change event.
	 */
	import { createEventDispatcher, getContext } from "svelte";
	import { reportFill } from "@design-atlas/ms-icons";
	import AtlIcon from "../AtlIcon.svelte";
	import { useId } from "../utils/id-scope.js";
	import { splitAriaNaming } from "../utils/aria-naming.js";

	const dispatch = createEventDispatcher();
	const groupContext = getContext("atl-radio-group");
	const groupSelectedStore = groupContext?.selectedStore;
	const groupNameStore = groupContext?.nameStore;
	const groupDisabledStore = groupContext?.disabledStore;
	const groupReadonlyStore = groupContext?.readonlyStore;
	const groupErrorStore = groupContext?.errorStore;
	const groupRequiredStore = groupContext?.requiredStore;
	const groupLabelPositionStore = groupContext?.labelPositionStore;

	const fallbackId = useId("radio");

	/**
	 * Option value associated with this radio button inside `<AtlRadioGroup>` or native form submission.
	 * @type {string | number | undefined}
	 */
	export let value = undefined;

	/**
	 * Checked state for standalone usage. Bindable via `bind:checked`.
	 * Ignored when inside `<AtlRadioGroup>` with a defined `value`.
	 * @type {boolean}
	 */
	export let checked = false;

	/**
	 * Plain-text label fallback rendered when the `default` slot is not provided.
	 * @type {string}
	 */
	export let label = "";

	/**
	 * Plain-text helper description displayed below the radio option when the `description` slot is not provided.
	 * @type {string}
	 */
	export let description = "";

	/**
	 * Disables interaction and removes the radio button from tab order.
	 * @type {boolean}
	 */
	export let disabled = false;

	/**
	 * Makes the radio button read-only (`aria-readonly="true"`): remains focusable, but blocks user selection.
	 * @type {boolean}
	 */
	export let readonly = false;

	/**
	 * Marks the `<input type="radio">` as required (inherits from `<AtlRadioGroup>` when omitted).
	 * @type {boolean}
	 */
	export let required = false;

	/**
	 * Applies error styling and sets `aria-invalid="true"` (exempted when `disabled` or `readonly`).
	 * @type {boolean}
	 */
	export let error = false;

	/**
	 * Inline validation message displayed below the radio option when error state is active, linked via `aria-describedby`.
	 * @type {string}
	 */
	export let errorMessage = "";

	/**
	 * Placement of the label relative to the radio circle (inherits from `<AtlRadioGroup>` when omitted).
	 * @type {"end" | "start" | undefined}
	 */
	export let labelPosition = undefined;

	/**
	 * Visually hides the `<label>` element with `.sr-only` while keeping its accessible name active.
	 * @type {boolean}
	 */
	export let hideLabel = false;

	/**
	 * Alias for `hideLabel`: visually hides the `<label>` element with `.sr-only`.
	 * @type {boolean}
	 */
	export let visuallyHidden = false;

	/**
	 * Unique ID for the `<input type="radio">` element (auto-generated via `useId("radio")` when omitted).
	 * @type {string}
	 */
	export let id = "";

	/**
	 * Native `name` attribute for the `<input type="radio">` element (inherits from `<AtlRadioGroup>` when omitted).
	 * @type {string}
	 */
	export let name = "";

	/**
	 * Bindable reference to the underlying `<input type="radio">` element.
	 * @type {HTMLInputElement | null}
	 */
	export let ref = null;

	$: ({
		ariaLabel: restAriaLabel,
		ariaLabelledBy,
		ariaDescribedBy,
		rest: wrapperProps,
	} = splitAriaNaming($$restProps));

	$: resolvedId = id || fallbackId;
	$: isDisabled = disabled || Boolean(groupDisabledStore && $groupDisabledStore);
	$: isReadonly = readonly || Boolean(groupReadonlyStore && $groupReadonlyStore);
	$: isRequired = required || Boolean(groupRequiredStore && $groupRequiredStore);
	$: rawError = error || Boolean(groupErrorStore && $groupErrorStore);
	$: isError = !isDisabled && !isReadonly && rawError;

	$: isGrouped = Boolean(groupContext) && value !== undefined;
	$: isChecked = isGrouped ? $groupSelectedStore === value : checked;

	$: resolvedLabelPosition =
		labelPosition === "start" || labelPosition === "end"
			? labelPosition
			: groupLabelPositionStore
				? $groupLabelPositionStore
				: "end";

	$: isLabelHidden = hideLabel || visuallyHidden;
	$: hasLabel = Boolean($$slots.default) || Boolean(label);
	$: hasDescription = Boolean($$slots.description) || Boolean(description);
	$: descriptionId = hasDescription ? `${resolvedId}-description` : "";
	$: hasErrorMessage = isError && Boolean(errorMessage);
	$: errorId = hasErrorMessage ? `${resolvedId}-error` : "";
	$: resolvedDescribedBy =
		[ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") ||
		undefined;
	$: resolvedName = name || (groupNameStore ? $groupNameStore : "") || undefined;

	$: resolvedClasses = [
		"atl-radio",
		isChecked && "atl-radio--checked",
		isDisabled && "atl-radio--disabled",
		isReadonly && "atl-radio--readonly",
		isError && "atl-radio--error",
		resolvedLabelPosition === "start" && "atl-radio--label-start",
		wrapperProps.class,
	]
		.filter(Boolean)
		.join(" ");

	function handleClick(event) {
		if (isDisabled) return;
		if (isReadonly) {
			event.preventDefault();
		}
		dispatch("click", event);
	}

	function handleKeyDown(event) {
		if (isDisabled) return;
		const isSpace = event.key === " " || event.key === "Spacebar";
		const isArrow = [
			"ArrowUp",
			"ArrowDown",
			"ArrowLeft",
			"ArrowRight",
		].includes(event.key);

		if (isReadonly && (isSpace || (!isGrouped && isArrow))) {
			event.preventDefault();
		}
		dispatch("keydown", event);
	}

	function handleChange(event) {
		if (isDisabled || isReadonly) {
			event.currentTarget.checked = isChecked;
			return;
		}

		if (isGrouped) {
			groupContext.selectValue(value);
			dispatch("select", value);
			dispatch("change", event);
		} else {
			checked = event.currentTarget.checked;
			dispatch("select", value !== undefined ? value : checked);
			dispatch("change", event);
		}
	}
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<div
	{...wrapperProps}
	class={resolvedClasses}
	on:mouseenter
	on:mouseleave
	on:mouseover
>
	<div class="atl-radio__field">
		<span class="atl-radio__control">
			<!-- svelte-ignore a11y-role-supports-aria-props-implicit -->
			<input
				bind:this={ref}
				id={resolvedId}
				type="radio"
				class="atl-radio__input"
				name={resolvedName}
				value={value !== undefined ? value : undefined}
				checked={isChecked}
				disabled={isDisabled}
				required={isRequired || undefined}
				aria-readonly={isReadonly ? "true" : undefined}
				aria-invalid={isError ? "true" : undefined}
				aria-label={restAriaLabel}
				aria-labelledby={ariaLabelledBy}
				aria-describedby={resolvedDescribedBy}
				on:click={handleClick}
				on:change={handleChange}
				on:keydown={handleKeyDown}
				on:focus
				on:blur
			/>
		</span>

		{#if hasLabel}
			<label
				for={resolvedId}
				class="atl-radio__label"
				class:sr-only={isLabelHidden}
			>
				<slot>{label}</slot>
			</label>
		{/if}
	</div>

	{#if hasDescription || hasErrorMessage}
		<div
			class="atl-radio__meta"
			class:atl-radio__meta--indented={hasLabel &&
				!isLabelHidden &&
				resolvedLabelPosition === "end"}
		>
			{#if hasDescription}
				<div id={descriptionId} class="atl-radio__description">
					<slot name="description">{description}</slot>
				</div>
			{/if}
			{#if hasErrorMessage}
				<div id={errorId} class="atl-radio__error">
					<AtlIcon icon={reportFill} size="16px" />
					<span>{errorMessage}</span>
				</div>
			{/if}
		</div>
	{/if}
</div>

<style>
	.atl-radio {
		display: inline-flex;
		flex-direction: column;
		gap: var(--spacing-4);
		width: fit-content;
		font-family: var(--font-family-sans-serif);
		color: var(--color-base);
	}

	.atl-radio__field {
		display: inline-flex;
		align-items: flex-start;
		gap: var(--spacing-8);
	}

	.atl-radio--label-start .atl-radio__field {
		flex-direction: row-reverse;
	}

	.atl-radio__control {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--size-16);
		height: var(--size-16);
		flex-shrink: 0;
		margin-block-start: 2px;
	}

	.atl-radio__input {
		appearance: none;
		width: var(--size-16);
		height: var(--size-16);
		margin: 0;
		box-sizing: border-box;
		border-radius: 50%;
		border: var(--border-width-2) solid var(--border-color-base);
		background-color: var(--bgn-surface);
		cursor: var(--cursor-pointer);
		transition:
			border-width 0.15s ease,
			border-color 0.15s ease;

		&:hover:not(:checked):not(:disabled):not([aria-readonly="true"]) {
			background-color: var(--bgn-foreground);
			border-color: var(--border-color-accent);
		}

		&:checked {
			background-color: var(--bgn-surface);
			border-color: var(--color-accent);
			border-width: 5px;
		}

		&:checked:hover:not(:disabled):not([aria-readonly="true"]) {
			border-color: var(--color-accent-hover);
		}

		&:focus-visible {
			outline: 2px solid var(--border-color-focus);
			outline-offset: 2px;
		}

		&:disabled {
			cursor: var(--cursor-not-allowed);
			background-color: var(--bgn-disable);
			border-color: var(--border-color-disable);
		}

		&:disabled:checked {
			background-color: var(--color-base);
			border-width: 4px;
			border-color: var(--bgn-disable);
			box-shadow: 0 0 0 1px var(--border-color-disable);
		}
	}

	.atl-radio--readonly .atl-radio__input {
		cursor: default;

		&:checked {
			background-color: var(--bgn-surface);
			border-color: var(--color-base);
			border-width: 5px;
		}
	}

	.atl-radio--error .atl-radio__input {
		border-color: var(--border-color-error);

		&:hover:not(:disabled):not([aria-readonly="true"]) {
			background-color: var(--bgn-error);
			border-color: var(--border-color-error);
		}

		&:checked {
			border-color: var(--border-color-error);
		}

		&:checked:hover:not(:disabled):not([aria-readonly="true"]) {
			background-color: var(--bgn-error);
			border-color: var(--border-color-error);
		}
	}

	.atl-radio__label {
		font-size: var(--font-size-16);
		font-weight: var(--font-weight-regular);
		line-height: var(--line-height-label);
		color: var(--color-base);
		cursor: var(--cursor-pointer);
	}

	.atl-radio--disabled .atl-radio__label,
	.atl-radio--disabled .atl-radio__label :global(span) {
		color: var(--color-subtle);
		cursor: var(--cursor-not-allowed);
	}

	.atl-radio--readonly .atl-radio__label {
		cursor: default;
	}

	.atl-radio__meta {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-4);
	}

	.atl-radio__meta--indented {
		padding-inline-start: calc(var(--size-16) + var(--spacing-8));
	}

	.atl-radio__description {
		font-size: var(--font-size-12);
		line-height: var(--line-height-paragraph);
		color: var(--color-subtle);
	}

	.atl-radio__error {
		display: inline-flex;
		align-items: center;
		gap: var(--spacing-4);
		font-size: var(--font-size-12);
		line-height: var(--line-height-label);
		color: var(--color-error);
	}

	.sr-only {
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
</style>
