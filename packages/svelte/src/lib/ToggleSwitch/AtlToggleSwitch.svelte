<script>
	/**
	 * Accessible binary toggle switch (`AtlToggleSwitch`).
	 *
	 * Renders a native `<button type="button" role="switch">` paired with an
	 * associated `<AtlLabel>` (and separated `aria-describedby` helper
	 * description), optional `labelA`/`labelB` visual state text, `"md"` and
	 * `"sm"` sizes, focusable `readonly` (`aria-readonly="true"`), disabled
	 * state, optional hidden `<input type="hidden">` for HTML form submission,
	 * and loop-safe bidirectional synchronization between `toggled` (`boolean`)
	 * and legacy `value` (`"on" | "off"`).
	 *
	 * @component
	 * @slot default - Custom label text or markup inside `<AtlLabel>` (falls back to the `label` prop).
	 * @slot description - Custom helper description markup linked via `aria-describedby` (falls back to the `description` prop).
	 * @slot labelA - Custom visual state text/markup shown when the switch is off (falls back to the `labelA` prop).
	 * @slot labelB - Custom visual state text/markup shown when the switch is on (falls back to the `labelB` prop).
	 * @event {CustomEvent<{ toggled: boolean, value: "on" | "off" }>} toggle - Dispatched on user toggle with the updated `{ toggled, value }` state.
	 * @event {CustomEvent<{ toggled: boolean, value: "on" | "off" }>} change - Dispatched on user toggle with the updated `{ toggled, value }` state.
	 */
	import { createEventDispatcher } from "svelte";
	import AtlLabel from "../Label/AtlLabel.svelte";
	import { useId } from "../utils/id-scope.js";
	import { splitAriaNaming } from "../utils/aria-naming.js";
	import { getFieldContext } from "../utils/field-context.js";

	const dispatch = createEventDispatcher();
	const fallbackId = useId("toggle");
	const fieldContext = getFieldContext();
	const fieldIdStore = fieldContext?.fieldId;
	const fieldDisabledStore = fieldContext?.disabled;
	const fieldDescribedByStore = fieldContext?.describedBy;

	/**
	 * Checked state of the toggle switch. Bindable via `bind:toggled`.
	 * Synchronized with `value` (`true` <-> `"on"`, `false` <-> `"off"`).
	 * @type {boolean} [toggled=false]
	 */
	export let toggled = undefined;

	/**
	 * String representation of the toggle state (`"on"` or `"off"`). Bindable via `bind:value`.
	 * Synchronized with `toggled`.
	 * @type {"on" | "off"} [value="off"]
	 */
	export let value = undefined;

	/**
	 * Visual size of the switch track and thumb.
	 * @type {"md" | "sm"}
	 */
	export let size = "md";

	/**
	 * Plain-text label fallback rendered via `<AtlLabel>` when the `default` slot is not provided.
	 * @type {string}
	 */
	export let label = "";

	/**
	 * Plain-text helper description linked via `aria-describedby` when the `description` slot is not provided.
	 * @type {string}
	 */
	export let description = "";

	/**
	 * Visual state text shown next to the switch when toggled off (when `labelA` slot is not provided).
	 * @type {string}
	 */
	export let labelA = "";

	/**
	 * Visual state text shown next to the switch when toggled on (when `labelB` slot is not provided).
	 * @type {string}
	 */
	export let labelB = "";

	/**
	 * Visually hides the `<AtlLabel>` (and description when standalone) with `.sr-only` while preserving accessible naming.
	 * @type {boolean}
	 */
	export let hideLabel = false;

	/**
	 * Alias for `hideLabel`: visually hides the `<AtlLabel>` with `.sr-only`.
	 * @type {boolean}
	 */
	export let visuallyHidden = false;

	/**
	 * Disables interaction and removes the switch button from keyboard tab order.
	 * @type {boolean}
	 */
	export let disabled = false;

	/**
	 * Makes the switch read-only (`aria-readonly="true"`): remains focusable, but blocks user toggling on click, `Space`, and `Enter`.
	 * @type {boolean}
	 */
	export let readonly = false;

	/**
	 * Unique ID for the `<button role="switch">` element (auto-generated via `useId("toggle")` when omitted).
	 * @type {string}
	 */
	export let id = "";

	/**
	 * Optional form field name; when non-empty, renders a hidden `<input type="hidden">` with `"on"` or `"off"`.
	 * @type {string}
	 */
	export let name = "";

	/**
	 * Bindable reference to the underlying `<button role="switch">` element.
	 * @type {HTMLButtonElement | null}
	 */
	export let ref = null;

	/**
	 * Optional legacy callback invoked with `"on"` or `"off"` when the user toggles the switch.
	 * Prefer `on:toggle` or `on:change` for Svelte event listeners.
	 * @type {((value: "on" | "off") => void) | undefined}
	 */
	export let onchange = undefined;

	if (toggled !== undefined) {
		toggled = Boolean(toggled);
		value = toggled ? "on" : "off";
	} else if (value !== undefined) {
		value = value === "on" ? "on" : "off";
		toggled = value === "on";
	} else {
		toggled = false;
		value = "off";
	}

	let prevToggled = toggled;
	let prevValue = value;

	$: {
		if (toggled !== prevToggled) {
			const nextToggled = Boolean(toggled);
			const nextValue = nextToggled ? "on" : "off";
			prevToggled = nextToggled;
			toggled = nextToggled;
			if (value !== nextValue) {
				value = nextValue;
			}
			prevValue = nextValue;
		} else if (value !== prevValue) {
			const nextValue = value === "on" ? "on" : "off";
			const nextToggled = nextValue === "on";
			prevValue = nextValue;
			value = nextValue;
			if (toggled !== nextToggled) {
				toggled = nextToggled;
			}
			prevToggled = nextToggled;
		}
	}

	$: isToggled = Boolean(toggled);
	$: resolvedValue = isToggled ? "on" : "off";

	$: ({
		ariaLabel: restAriaLabel,
		ariaLabelledBy,
		ariaDescribedBy,
		rest: wrapperProps,
	} = splitAriaNaming($$restProps));

	$: resolvedId =
		id ||
		(fieldContext && !fieldContext.isFieldset && fieldIdStore
			? $fieldIdStore
			: "") ||
		fallbackId;
	$: resolvedDisabled =
		disabled || Boolean(fieldDisabledStore && $fieldDisabledStore);
	$: resolvedSize = size === "sm" ? "sm" : "md";
	$: isLabelHidden = hideLabel || visuallyHidden;
	$: hasLabel =
		(Boolean($$slots.default) || Boolean(label)) && !fieldContext;
	$: hasDescription =
		(Boolean($$slots.description) || Boolean(description)) && !fieldContext;
	$: descriptionId = hasDescription ? `${resolvedId}-description` : "";
	$: resolvedDescribedBy =
		[
			ariaDescribedBy,
			descriptionId,
			fieldDescribedByStore ? $fieldDescribedByStore : "",
		]
			.filter(Boolean)
			.join(" ") || undefined;
	$: hasStateLabels = Boolean(
		$$slots.labelA || labelA || $$slots.labelB || labelB,
	);

	$: resolvedClasses = [
		"atl-toggle-switch",
		`atl-toggle-switch--${resolvedSize}`,
		isToggled && "atl-toggle-switch--checked",
		resolvedDisabled && "atl-toggle-switch--disabled",
		readonly && "atl-toggle-switch--readonly",
		wrapperProps.class,
	]
		.filter(Boolean)
		.join(" ");

	function handleClick(event) {
		if (resolvedDisabled) return;
		if (readonly) {
			event.preventDefault();
			dispatch("click", event);
			return;
		}

		const nextToggled = !isToggled;
		const nextValue = nextToggled ? "on" : "off";

		toggled = nextToggled;
		value = nextValue;
		prevToggled = nextToggled;
		prevValue = nextValue;

		onchange?.(nextValue);
		dispatch("toggle", { toggled: nextToggled, value: nextValue });
		dispatch("change", { toggled: nextToggled, value: nextValue });
		dispatch("click", event);
	}

	function handleKeyDown(event) {
		if (resolvedDisabled) return;
		if (
			readonly &&
			(event.key === " " || event.key === "Spacebar" || event.key === "Enter")
		) {
			event.preventDefault();
		}
		dispatch("keydown", event);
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
	{#if hasLabel}
		{#if $$slots.default && $$slots.description}
			<AtlLabel
				inputId={resolvedId}
				{descriptionId}
				disabled={resolvedDisabled}
				visuallyHidden={isLabelHidden}
			>
				<slot />
				<svelte:fragment slot="description">
					<slot name="description" />
				</svelte:fragment>
			</AtlLabel>
		{:else if $$slots.default}
			<AtlLabel
				inputId={resolvedId}
				{descriptionId}
				disabled={resolvedDisabled}
				visuallyHidden={isLabelHidden}
				{description}
			>
				<slot />
			</AtlLabel>
		{:else if $$slots.description}
			<AtlLabel
				inputId={resolvedId}
				{descriptionId}
				{label}
				disabled={resolvedDisabled}
				visuallyHidden={isLabelHidden}
			>
				<svelte:fragment slot="description">
					<slot name="description" />
				</svelte:fragment>
			</AtlLabel>
		{:else}
			<AtlLabel
				inputId={resolvedId}
				{descriptionId}
				{label}
				disabled={resolvedDisabled}
				visuallyHidden={isLabelHidden}
				{description}
			/>
		{/if}
	{:else if hasDescription}
		<div
			id={descriptionId}
			class="atl-toggle-switch__description"
			class:sr-only={isLabelHidden}
		>
			<slot name="description">{description}</slot>
		</div>
	{/if}

	<div class="atl-toggle-switch__row">
		<button
			bind:this={ref}
			id={resolvedId}
			type="button"
			role="switch"
			class="atl-toggle-switch__control"
			aria-checked={isToggled}
			disabled={resolvedDisabled}
			aria-readonly={readonly ? "true" : undefined}
			aria-label={restAriaLabel}
			aria-labelledby={ariaLabelledBy}
			aria-describedby={resolvedDescribedBy}
			on:click={handleClick}
			on:keydown={handleKeyDown}
			on:focus
			on:blur
		></button>

		{#if hasStateLabels}
			<span class="atl-toggle-switch__state" aria-hidden="true">
				{#if isToggled}
					<slot name="labelB">{labelB}</slot>
				{:else}
					<slot name="labelA">{labelA}</slot>
				{/if}
			</span>
		{/if}
	</div>

	{#if name}
		<input type="hidden" {name} value={resolvedValue} disabled={resolvedDisabled} />
	{/if}
</div>

<style>
	.atl-toggle-switch {
		display: inline-flex;
		align-items: center;
		gap: var(--spacing-8);
		font-family: var(--font-family-sans-serif);
		color: var(--color-base);
	}

	:global([data-atl-dir="rtl"]) .atl-toggle-switch,
	:global([data-atl-dir="rtl"]).atl-toggle-switch {
		direction: rtl;
	}

	.atl-toggle-switch__row {
		display: inline-flex;
		align-items: center;
		gap: var(--spacing-8);
		flex-shrink: 0;
	}

	.atl-toggle-switch__control {
		position: relative;
		box-sizing: border-box;
		width: var(--size-40);
		height: var(--size-20);
		padding: 0;
		background-color: var(--bgn-surface);
		border: var(--border-width-1) solid var(--border-color-base);
		border-radius: var(--border-radius-16);
		cursor: var(--cursor-pointer);
		flex-shrink: 0;
		transition:
			background-color 0.2s ease,
			border-color 0.2s ease;

		&::before {
			content: "";
			position: absolute;
			width: var(--size-16);
			height: var(--size-16);
			inset-block-start: 50%;
			inset-inline-start: var(--border-width-1);
			background-color: var(--color-base);
			border-radius: 50%;
			transform: translateY(-50%);
			transition:
				inset-inline-start 0.2s ease,
				background-color 0.2s ease;
		}

		&:hover:not(:disabled):not([aria-readonly="true"]) {
			background-color: var(--bgn-surface-hover);
		}

		&:focus-visible {
			outline: var(--border-width-2) solid var(--border-color-focus);
			outline-offset: var(--border-width-2);
		}

		&[aria-checked="true"] {
			background-color: var(--bgn-accent);
			border-color: var(--border-color-accent);

			&:hover:not(:disabled):not([aria-readonly="true"]) {
				background-color: var(--bgn-accent-hover);
				border-color: var(--bgn-accent-hover);
			}

			&::before {
				background-color: var(--color-inverse);
				inset-inline-start: calc(100% - var(--size-16) - var(--border-width-1));
			}
		}

		&[aria-readonly="true"] {
			cursor: default;

			&[aria-checked="true"] {
				background-color: var(--color-base);
				border-color: var(--color-base);
			}
		}

		&:disabled {
			background-color: var(--bgn-disable);
			border-color: var(--border-color-disable);
			cursor: var(--cursor-not-allowed);

			&::before {
				background-color: var(--color-inverse);
			}
		}
	}

	.atl-toggle-switch--sm .atl-toggle-switch__control {
		width: var(--dimension-32);
		height: var(--size-16);

		&::before {
			width: var(--size-12);
			height: var(--size-12);
		}

		&[aria-checked="true"]::before {
			inset-inline-start: calc(100% - var(--size-12) - var(--border-width-1));
		}
	}

	.atl-toggle-switch__state {
		font-size: var(--font-size-12);
		font-weight: var(--font-weight-regular);
		line-height: var(--line-height-label);
		color: var(--color-base);
		user-select: none;
	}

	.atl-toggle-switch--disabled .atl-toggle-switch__state {
		color: var(--color-subtle);
	}

	.atl-toggle-switch__description {
		font-size: var(--font-size-12);
		font-weight: var(--font-weight-regular);
		line-height: var(--line-height-paragraph);
		color: var(--color-subtle);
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

	@media (prefers-reduced-motion: reduce) {
		.atl-toggle-switch__control,
		.atl-toggle-switch__control::before {
			transition: none;
		}
	}
</style>
