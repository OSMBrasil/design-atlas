<script>
	/**
	 * Single radio button option (`AtlRadio`).
	 *
	 * Supports standalone usage with `bind:checked`, `disabled`, focusable
	 * `readonly` (`aria-readonly="true"` with click, Space, and Arrow-key
	 * guards), `error` + `errorMessage` (exempted when disabled or read-only),
	 * `labelPosition` (`"end" | "start"`), helper `description`, and
	 * `hideLabel` / `visuallyHidden` `.sr-only` labels.
	 *
	 * @component
	 */
	import { getContext } from "svelte";
	import { reportFill } from "@design-atlas/ms-icons";
	import AtlIcon from "../AtlIcon.svelte";
	import { useId } from "../utils/id-scope.js";
	import { splitAriaNaming } from "../utils/aria-naming.js";
	import { getFieldContext } from "../utils/field-context.js";

	const fallbackId = useId("radio", $props.id());
	const groupContext = getContext("atl-radio-group");
	const fieldContext = getFieldContext();

	let {
		value = undefined,
		group = $bindable(undefined),
		checked = $bindable(false),
		label = "",
		description = "",
		disabled = false,
		readonly = false,
		required = false,
		error = false,
		errorMessage = "",
		labelPosition = undefined,
		hideLabel = false,
		visuallyHidden = false,
		id = "",
		name = "",
		ref = $bindable(null),
		class: className = "",
		onselect = undefined,
		onchange = undefined,
		onclick = undefined,
		onkeydown = undefined,
		onfocus = undefined,
		onblur = undefined,
		children,
		...restProps
	} = $props();

	let fieldDisabled = $state(false);
	let fieldError = $state(false);

	$effect(() => {
		if (!fieldContext) {
			fieldDisabled = false;
			fieldError = false;
			return;
		}
		const unsubDisabled = fieldContext.disabled.subscribe((v) => {
			fieldDisabled = Boolean(v);
		});
		const unsubStatus = fieldContext.status.subscribe((v) => {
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
	const isRequired = $derived(required || Boolean(groupContext?.required));
	const isError = $derived(
		!isDisabled &&
			!isReadonly &&
			(error || Boolean(groupContext?.error) || fieldError),
	);
	const useGroup = $derived(group !== undefined && value !== undefined);
	const useContextGroup = $derived(
		!useGroup && Boolean(groupContext) && value !== undefined,
	);
	const isChecked = $derived(
		useGroup
			? group === value
			: useContextGroup
				? groupContext.selected === value
				: checked,
	);
	const resolvedLabelPosition = $derived(
		labelPosition === "start" || labelPosition === "end"
			? labelPosition
			: (groupContext?.labelPosition ?? "end"),
	);

	const isLabelHidden = $derived(hideLabel || visuallyHidden);
	const hasLabel = $derived(Boolean(children) || Boolean(label));
	const hasDescription = $derived(Boolean(description));
	const descriptionId = $derived(
		hasDescription ? `${resolvedId}-description` : "",
	);
	const hasErrorMessage = $derived(isError && Boolean(errorMessage));
	const errorId = $derived(hasErrorMessage ? `${resolvedId}-error` : "");
	const resolvedDescribedBy = $derived(
		[ariaSplit.ariaDescribedBy, descriptionId, errorId]
			.filter(Boolean)
			.join(" ") || undefined,
	);
	const resolvedName = $derived(name || groupContext?.name || undefined);

	const resolvedClasses = $derived(
		[
			"atl-radio",
			isChecked && "atl-radio--checked",
			isDisabled && "atl-radio--disabled",
			isReadonly && "atl-radio--readonly",
			isError && "atl-radio--error",
			resolvedLabelPosition === "start" && "atl-radio--label-start",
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
		const isSpace = event.key === " " || event.key === "Spacebar";
		const isArrow = [
			"ArrowUp",
			"ArrowDown",
			"ArrowLeft",
			"ArrowRight",
		].includes(event.key);

		if (isReadonly && (isSpace || isArrow)) {
			event.preventDefault();
		}
		onkeydown?.(event);
	}

	function handleChange(event) {
		if (isDisabled || isReadonly) {
			event.currentTarget.checked = isChecked;
			return;
		}

		if (useGroup) {
			group = value;
			onselect?.(value);
		} else if (useContextGroup) {
			groupContext.selectValue(value);
			onselect?.(value);
		} else {
			checked = event.currentTarget.checked;
			onselect?.(value !== undefined ? value : checked);
		}
		onchange?.(event);
	}
</script>

<div {...ariaSplit.rest} class={resolvedClasses}>
	<div class="atl-radio__field">
		<span class="atl-radio__control">
			<!-- svelte-ignore a11y_role_supports_aria_props_implicit -->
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
				aria-label={ariaSplit.ariaLabel}
				aria-labelledby={ariaSplit.ariaLabelledBy}
				aria-describedby={resolvedDescribedBy}
				onclick={handleClick}
				onchange={handleChange}
				onkeydown={handleKeyDown}
				{onfocus}
				{onblur}
			/>
		</span>

		{#if hasLabel}
			<label
				for={resolvedId}
				class="atl-radio__label"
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
			class="atl-radio__meta"
			class:atl-radio__meta--indented={hasLabel &&
				!isLabelHidden &&
				resolvedLabelPosition === "end"}
		>
			{#if hasDescription}
				<div id={descriptionId} class="atl-radio__description">
					{#if typeof description === "function"}
						{@render description()}
					{:else}
						{description}
					{/if}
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
