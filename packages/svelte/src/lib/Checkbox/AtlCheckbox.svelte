<script lang="ts">
	/**
	 * Binary or indeterminate checkbox input (`AtlCheckbox`).
	 *
	 * Supports standalone `bind:checked`, native-style array `bind:group`,
	 * `indeterminate` mixed state (automatically cleared on user toggle),
	 * `readonly` focusable guard (`aria-readonly="true"`), helper description,
	 * validation `invalid` state with `invalidText`, and visually hidden `.sr-only`
	 * label support.
	 *
	 * @component
	 */
	import { getContext, type Snippet } from "svelte";
	import {
		check as checkIcon,
		remove as removeIcon,
		reportFill,
	} from "@design-atlas/ms-icons";
	import AtlIcon from "../AtlIcon.svelte";
	import { useId } from "../utils/id-scope.js";
	import { splitAriaNaming } from "../utils/aria-naming.js";
	import { getFieldContext } from "../utils/field-context.js";

	interface AtlCheckboxGroupContext {
		readonly selected: unknown[];
		readonly disabled: boolean;
		readonly readonly: boolean;
		readonly error: boolean;
		readonly name: string;
		toggle: (value: unknown, checked: boolean) => void;
	}

	interface AtlCheckboxProps {
		checked?: boolean;
		group?: unknown[];
		value?: unknown;
		indeterminate?: boolean;
		disabled?: boolean;
		readonly?: boolean;
		required?: boolean;
		invalid?: boolean;
		invalidText?: string;
		/** @deprecated Use `invalid` instead. */
		error?: boolean;
		/** @deprecated Use `invalidText` instead. */
		errorMessage?: string;
		label?: string;
		description?: string;
		hideLabel?: boolean;
		visuallyHidden?: boolean;
		id?: string;
		name?: string;
		ref?: HTMLInputElement | null;
		class?: string;
		oncheck?: (checked: boolean) => void;
		onchange?: (event: Event) => void;
		onclick?: (event: MouseEvent) => void;
		onkeydown?: (event: KeyboardEvent) => void;
		onfocus?: (event: FocusEvent) => void;
		onblur?: (event: FocusEvent) => void;
		children?: Snippet;
		[key: string]: unknown;
	}

	const fallbackId = useId("checkbox", $props.id());
	const groupContext = getContext<AtlCheckboxGroupContext | undefined>(
		"atl-checkbox-group",
	);
	const fieldContext = getFieldContext();

	let {
		checked = $bindable(false),
		group = $bindable(undefined),
		value = undefined,
		indeterminate = $bindable(false),
		disabled = false,
		readonly = false,
		required = false,
		invalid = false,
		invalidText = "",
		error = false,
		errorMessage = "",
		label = "",
		description = "",
		hideLabel = false,
		visuallyHidden = false,
		id = "",
		name = "",
		ref = $bindable(null),
		class: className = "",
		oncheck = undefined,
		onchange = undefined,
		onclick = undefined,
		onkeydown = undefined,
		onfocus = undefined,
		onblur = undefined,
		children,
		...restProps
	}: AtlCheckboxProps = $props();

	let fieldDisabled = $state(false);
	let fieldError = $state(false);

	$effect(() => {
		if (!fieldContext) {
			fieldDisabled = false;
			fieldError = false;
			return;
		}
		const unsubDisabled = fieldContext.disabled.subscribe((v: unknown) => {
			fieldDisabled = Boolean(v);
		});
		const unsubStatus = fieldContext.status.subscribe((v: unknown) => {
			fieldError = v === "error";
		});
		return () => {
			unsubDisabled();
			unsubStatus();
		};
	});

	const ariaSplit = $derived(splitAriaNaming(restProps));
	const resolvedId = $derived(id || fallbackId);
	const isDisabled = $derived(
		disabled || Boolean(groupContext?.disabled) || fieldDisabled,
	);
	const isReadonly = $derived(readonly || Boolean(groupContext?.readonly));
	const isError = $derived(
		!isDisabled &&
			!isReadonly &&
			(invalid || error || Boolean(groupContext?.error) || fieldError),
	);
	const resolvedInvalidText = $derived(invalidText || errorMessage);

	const useStandaloneGroup = $derived(
		Array.isArray(group) && value !== undefined,
	);
	const useContextGroup = $derived(
		!useStandaloneGroup && Boolean(groupContext) && value !== undefined,
	);
	const isChecked = $derived(
		useStandaloneGroup
			? group.includes(value)
			: useContextGroup
				? Array.isArray(groupContext.selected) &&
					groupContext.selected.includes(value)
				: checked,
	);

	$effect(() => {
		if (ref) {
			ref.indeterminate = indeterminate;
		}
	});

	const isLabelHidden = $derived(hideLabel || visuallyHidden);
	const hasLabel = $derived(Boolean(children) || Boolean(label));
	const hasDescription = $derived(Boolean(description));
	const descriptionId = $derived(
		hasDescription ? `${resolvedId}-description` : "",
	);
	const hasErrorMessage = $derived(isError && Boolean(resolvedInvalidText));
	const errorId = $derived(hasErrorMessage ? `${resolvedId}-error` : "");
	const resolvedDescribedBy = $derived(
		[ariaSplit.ariaDescribedBy, descriptionId, errorId]
			.filter(Boolean)
			.join(" ") || undefined,
	);
	const resolvedName = $derived(name || groupContext?.name || undefined);

	const resolvedClasses = $derived(
		[
			"atl-checkbox",
			isChecked && "atl-checkbox--checked",
			indeterminate && "atl-checkbox--indeterminate",
			isDisabled && "atl-checkbox--disabled",
			isReadonly && "atl-checkbox--readonly",
			isError && "atl-checkbox--error",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);

	function handleClick(event) {
		if (isDisabled) return;
		if (isReadonly) {
			event.preventDefault();
		}
		onclick?.(event);
	}

	function handleKeyDown(event) {
		if (isDisabled) return;
		if (isReadonly && (event.key === " " || event.key === "Spacebar")) {
			event.preventDefault();
		}
		onkeydown?.(event);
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

		oncheck?.(nextChecked);
		onchange?.(event);
	}
</script>

<div {...ariaSplit.rest} class={resolvedClasses}>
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
				aria-label={ariaSplit.ariaLabel}
				aria-labelledby={ariaSplit.ariaLabelledBy}
				aria-describedby={resolvedDescribedBy}
				onclick={handleClick}
				onchange={handleChange}
				onkeydown={handleKeyDown}
				{onfocus}
				{onblur}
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
				{#if children}
					{@render children()}
				{:else}
					{label}
				{/if}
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
					{#if typeof description === "function"}
						{@render description()}
					{:else}
						{description}
					{/if}
				</div>
			{/if}
			{#if hasErrorMessage}
				<div id={errorId} class="atl-checkbox__error">
					<AtlIcon icon={reportFill} size="16px" />
					<span>{resolvedInvalidText}</span>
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
