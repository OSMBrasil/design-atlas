<script>
	/**
	 * Binary or indeterminate checkbox input (`AtlCheckbox`).
	 *
	 * Supports standalone `bind:checked`, native-style array `bind:group`,
	 * compositional coordination inside `<AtlCheckboxGroup>` via context,
	 * `indeterminate` mixed state (automatically cleared on user toggle),
	 * `readonly` focusable guard (`aria-readonly="true"`), helper description,
	 * validation error state with `errorMessage`, and visually hidden `.sr-only`
	 * label support.
	 *
	 * @component
	 * @slot default - Label text or markup for the checkbox (falls back to the `label` prop).
	 * @slot description - Helper description markup below the checkbox (falls back to the `description` prop).
	 * @event {CustomEvent<boolean>} check - Dispatched on user toggle with the next boolean checked state.
	 * @event {Event} change - Dispatched after a user toggle with the native change event.
	 */
	import { createEventDispatcher, getContext } from "svelte";
	import {
		check as checkIcon,
		remove as removeIcon,
		reportFill,
	} from "@design-atlas/ms-icons";
	import AtlIcon from "../AtlIcon.svelte";
	import { useId } from "../utils/id-scope.js";
	import { splitAriaNaming } from "../utils/aria-naming.js";

	const dispatch = createEventDispatcher();
	const groupContext = getContext("atl-checkbox-group");
	const groupSelectedStore = groupContext?.selectedStore;
	const groupDisabledStore = groupContext?.disabledStore;
	const groupReadonlyStore = groupContext?.readonlyStore;
	const groupErrorStore = groupContext?.errorStore;
	const groupNameStore = groupContext?.nameStore;

	const fallbackId = useId("checkbox");

	/**
	 * Checked state for standalone usage. Bindable via `bind:checked`.
	 * Ignored when `group` array binding or `<AtlCheckboxGroup>` context manages selection.
	 * @type {boolean}
	 */
	export let checked = false;

	/**
	 * Bindable array of selected values for standalone multi-checkbox binding (`bind:group`).
	 * Takes precedence over `checked` when `Array.isArray(group) && value !== undefined`.
	 * @type {Array<string | number> | undefined}
	 */
	export let group = undefined;

	/**
	 * Value associated with this checkbox when used with `bind:group` or inside `<AtlCheckboxGroup>`.
	 * @type {string | number | undefined}
	 */
	export let value = undefined;

	/**
	 * Visual and DOM indeterminate (mixed) state. Bindable via `bind:indeterminate`.
	 * Automatically cleared to `false` when the user toggles the checkbox.
	 * @type {boolean}
	 */
	export let indeterminate = false;

	/**
	 * Disables interaction and removes the checkbox from tab order.
	 * @type {boolean}
	 */
	export let disabled = false;

	/**
	 * Makes the checkbox read-only (`aria-readonly="true"`): remains focusable, but blocks user toggling.
	 * @type {boolean}
	 */
	export let readonly = false;

	/**
	 * Marks the checkbox input as required for form submission.
	 * @type {boolean}
	 */
	export let required = false;

	/**
	 * Applies error styling and sets `aria-invalid="true"` (exempted when `disabled` or `readonly`).
	 * @type {boolean}
	 */
	export let error = false;

	/**
	 * Inline validation message displayed below the checkbox when error state is active, linked via `aria-describedby`.
	 * @type {string}
	 */
	export let errorMessage = "";

	/**
	 * Plain-text label fallback rendered when the `default` slot is not provided.
	 * @type {string}
	 */
	export let label = "";

	/**
	 * Plain-text helper description displayed below the checkbox when the `description` slot is not provided.
	 * @type {string}
	 */
	export let description = "";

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
	 * Unique ID for the `<input type="checkbox">` element (auto-generated via `useId("checkbox")` when omitted).
	 * @type {string}
	 */
	export let id = "";

	/**
	 * Native `name` attribute for the `<input>` element (inherits from `<AtlCheckboxGroup>` when omitted).
	 * @type {string}
	 */
	export let name = "";

	/**
	 * Bindable reference to the underlying `<input type="checkbox">` element.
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
	$: rawError = error || Boolean(groupErrorStore && $groupErrorStore);
	$: isError = !isDisabled && !isReadonly && rawError;

	$: useStandaloneGroup = Array.isArray(group) && value !== undefined;
	$: useContextGroup =
		!useStandaloneGroup && Boolean(groupContext) && value !== undefined;
	$: isChecked = useStandaloneGroup
		? group.includes(value)
		: useContextGroup
			? Array.isArray($groupSelectedStore) && $groupSelectedStore.includes(value)
			: checked;

	$: if (ref) {
		ref.indeterminate = indeterminate;
	}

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
		"atl-checkbox",
		isChecked && "atl-checkbox--checked",
		indeterminate && "atl-checkbox--indeterminate",
		isDisabled && "atl-checkbox--disabled",
		isReadonly && "atl-checkbox--readonly",
		isError && "atl-checkbox--error",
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
		if (isReadonly && (event.key === " " || event.key === "Spacebar")) {
			event.preventDefault();
		}
		dispatch("keydown", event);
	}

	function handleChange(event) {
		if (isDisabled || isReadonly) {
			event.currentTarget.checked = isChecked;
			event.currentTarget.indeterminate = indeterminate;
			return;
		}

		const nextChecked = event.currentTarget.checked;
		if (indeterminate) {
			indeterminate = false;
		}

		if (useStandaloneGroup) {
			const currentGroup = Array.isArray(group) ? group : [];
			group = nextChecked
				? currentGroup.includes(value)
					? currentGroup
					: [...currentGroup, value]
				: currentGroup.filter((item) => item !== value);
		} else if (useContextGroup) {
			groupContext.toggleValue(value, nextChecked);
		} else {
			checked = nextChecked;
		}

		dispatch("check", nextChecked);
		dispatch("change", event);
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
	<div class="atl-checkbox__field">
		<span class="atl-checkbox__control">
			<input
				bind:this={ref}
				id={resolvedId}
				type="checkbox"
				class="atl-checkbox__input"
				name={resolvedName}
				value={value !== undefined ? value : undefined}
				checked={isChecked}
				disabled={isDisabled}
				required={required || undefined}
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
			{#if isChecked || indeterminate}
				<span class="atl-checkbox__icon" aria-hidden="true">
					<AtlIcon
						icon={indeterminate ? removeIcon : checkIcon}
						size="12px"
					/>
				</span>
			{/if}
		</span>

		{#if hasLabel}
			<label
				for={resolvedId}
				class="atl-checkbox__label"
				class:sr-only={isLabelHidden}
			>
				<slot>{label}</slot>
			</label>
		{/if}
	</div>

	{#if hasDescription || hasErrorMessage}
		<div
			class="atl-checkbox__meta"
			class:atl-checkbox__meta--indented={hasLabel && !isLabelHidden}
		>
			{#if hasDescription}
				<div id={descriptionId} class="atl-checkbox__description">
					<slot name="description">{description}</slot>
				</div>
			{/if}
			{#if hasErrorMessage}
				<div id={errorId} class="atl-checkbox__error">
					<AtlIcon icon={reportFill} size="16px" />
					<span>{errorMessage}</span>
				</div>
			{/if}
		</div>
	{/if}
</div>

<style>
	.atl-checkbox {
		display: inline-flex;
		flex-direction: column;
		gap: var(--spacing-4);
		width: fit-content;
		font-family: var(--font-family-sans-serif);
		color: var(--color-base);
	}

	.atl-checkbox__field {
		display: inline-flex;
		align-items: flex-start;
		gap: var(--spacing-8);
	}

	.atl-checkbox__control {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--size-16);
		height: var(--size-16);
		flex-shrink: 0;
		margin-block-start: 2px;
	}

	.atl-checkbox__input {
		appearance: none;
		width: var(--size-16);
		height: var(--size-16);
		margin: 0;
		background-color: var(--bgn-surface);
		border-radius: 2px;
		border: var(--border-width-2) solid var(--border-color-base);
		cursor: var(--cursor-pointer);

		&:hover:not(:disabled):not([aria-readonly="true"]) {
			background-color: var(--bgn-foreground);
			border-color: var(--border-color-accent);
		}

		&:checked,
		&:indeterminate {
			background-color: var(--bgn-accent);
			border-color: var(--border-color-accent);
		}

		&:checked:hover:not(:disabled):not([aria-readonly="true"]),
		&:indeterminate:hover:not(:disabled):not([aria-readonly="true"]) {
			background-color: var(--bgn-accent-hover);
			border-color: var(--color-accent-hover);
		}

		&:focus-visible {
			outline: 2px solid var(--border-color-focus);
			outline-offset: 2px;
		}

		&:disabled {
			background-color: var(--bgn-disable);
			border-color: var(--border-color-disable);
			cursor: var(--cursor-not-allowed);
		}
	}

	.atl-checkbox--readonly .atl-checkbox__input {
		cursor: default;

		&:checked,
		&:indeterminate {
			background-color: var(--color-base);
			border-color: var(--color-base);
		}
	}

	.atl-checkbox--error .atl-checkbox__input {
		border-color: var(--border-color-error);

		&:hover:not(:disabled):not([aria-readonly="true"]) {
			background-color: var(--bgn-error);
			border-color: var(--border-color-error);
		}

		&:checked,
		&:indeterminate {
			background-color: var(--bgn-danger);
			border-color: var(--border-color-error);
		}

		&:checked:hover:not(:disabled):not([aria-readonly="true"]),
		&:indeterminate:hover:not(:disabled):not([aria-readonly="true"]) {
			background-color: var(--bgn-danger-hover);
			border-color: var(--bgn-danger-hover);
		}
	}

	.atl-checkbox__icon {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
		color: var(--color-inverse);
	}

	.atl-checkbox--disabled .atl-checkbox__icon {
		color: var(--color-base);
	}

	.atl-checkbox__label {
		font-size: var(--font-size-16);
		font-weight: var(--font-weight-regular);
		line-height: var(--line-height-label);
		color: var(--color-base);
		cursor: var(--cursor-pointer);
	}

	.atl-checkbox--disabled .atl-checkbox__label {
		color: var(--color-subtle);
		cursor: var(--cursor-not-allowed);
	}

	.atl-checkbox--readonly .atl-checkbox__label {
		cursor: default;
	}

	.atl-checkbox__meta {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-4);
	}

	.atl-checkbox__meta--indented {
		padding-inline-start: calc(var(--size-16) + var(--spacing-8));
	}

	.atl-checkbox__description {
		font-size: var(--font-size-12);
		line-height: var(--line-height-paragraph);
		color: var(--color-subtle);
	}

	.atl-checkbox__error {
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
