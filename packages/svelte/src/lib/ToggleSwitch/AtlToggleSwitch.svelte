<script lang="ts">
	/**
	 * Accessible binary toggle switch (`AtlToggleSwitch`).
	 *
	 * Renders a native `<button type="button" role="switch">` paired with an
	 * associated `<AtlLabel>` (and separated `aria-describedby` helper
	 * description), optional `labelA`/`labelB` visual state text, `"md"` and
	 * `"sm"` sizes, focusable `readonly` (`aria-readonly="true"`), disabled
	 * state, optional hidden `<input type="hidden">` for HTML form submission,
	 * and loop-safe bidirectional synchronization between `toggled` (`boolean`)
	 * and `value` (`"on" | "off"`).
	 */
	import type { Snippet } from "svelte";
	import AtlLabel from "../Label/AtlLabel.svelte";
	import { useId } from "../utils/id-scope.js";
	import { splitAriaNaming } from "../utils/aria-naming.js";
	import { getFieldContext } from "../utils/field-context.js";

	interface AtlToggleSwitchDetail {
		toggled: boolean;
		value: "on" | "off";
	}

	interface AtlToggleSwitchProps {
		/**
		 * Boolean toggle state, bidirectionally synced with `value`.
		 * @bindable
		 * @default false
		 * @since 0.1.0
		 */
		toggled?: boolean;
		/**
		 * String toggle value (`"on"` or `"off"`), bidirectionally synced with `toggled`.
		 * @bindable
		 * @default "off"
		 * @since 0.1.0
		 */
		value?: "on" | "off";
		/**
		 * Visual track and thumb size.
		 * @default "md"
		 * @since 0.1.0
		 */
		size?: "sm" | "md";
		/**
		 * Visible label text associated with the switch.
		 * @default ""
		 * @since 0.1.0
		 */
		label?: string;
		/**
		 * Optional helper description linked via `aria-describedby`.
		 * @default ""
		 * @since 0.1.0
		 */
		description?: string;
		/**
		 * Optional visual state text displayed when off (`aria-hidden="true"`).
		 * @default ""
		 * @since 0.1.0
		 */
		labelA?: string;
		/**
		 * Optional visual state text displayed when on (`aria-hidden="true"`).
		 * @default ""
		 * @since 0.1.0
		 */
		labelB?: string;
		/**
		 * Visually hides the label while keeping it accessible to screen readers.
		 * @default false
		 * @since 0.1.0
		 */
		hideLabel?: boolean;
		/**
		 * Alias for visually hiding the label (`.sr-only`).
		 * @default false
		 * @since 0.1.0
		 */
		visuallyHidden?: boolean;
		/**
		 * Disables pointer and keyboard interaction.
		 * @default false
		 * @since 0.1.0
		 */
		disabled?: boolean;
		/**
		 * Keeps the switch focusable while preventing state changes (`aria-readonly="true"`).
		 * @default false
		 * @since 0.1.0
		 */
		readonly?: boolean;
		/**
		 * Unique ID for the `<button role="switch">`; auto-generated via `$props.id()` when omitted.
		 * @default ""
		 * @since 0.1.0
		 */
		id?: string;
		/**
		 * Form field name; renders a hidden `<input type="hidden">` when provided.
		 * @default ""
		 * @since 0.1.0
		 */
		name?: string;
		/**
		 * Reference to the underlying `<button role="switch">` element.
		 * @bindable
		 * @default null
		 * @since 0.1.0
		 */
		ref?: HTMLButtonElement | null;
		/**
		 * Additional CSS classes merged onto the root element.
		 * @default ""
		 * @since 0.1.0
		 */
		class?: string;
		/**
		 * Fired with `{ toggled, value }` when the user toggles the switch.
		 * @since 0.1.0
		 */
		ontoggle?: (detail: AtlToggleSwitchDetail) => void;
		/**
		 * Fired with `{ toggled, value }` when the switch state changes.
		 * @since 0.1.0
		 */
		onchange?: (detail: AtlToggleSwitchDetail) => void;
		/**
		 * Native click event callback.
		 * @since 0.1.0
		 */
		onclick?: (event: MouseEvent) => void;
		/**
		 * Native keydown event callback.
		 * @since 0.1.0
		 */
		onkeydown?: (event: KeyboardEvent) => void;
		/**
		 * Native focus event callback.
		 * @since 0.1.0
		 */
		onfocus?: (event: FocusEvent) => void;
		/**
		 * Native blur event callback.
		 * @since 0.1.0
		 */
		onblur?: (event: FocusEvent) => void;
		/**
		 * Custom rich label content.
		 * @since 0.1.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	const uid = $props.id();
	const fallbackId = useId("toggle", uid);
	const fieldContext = getFieldContext();

	let {
		toggled = $bindable(undefined),
		value = $bindable(undefined),
		size = "md",
		label = "",
		description = "",
		labelA = "",
		labelB = "",
		hideLabel = false,
		visuallyHidden = false,
		disabled = false,
		readonly = false,
		id = "",
		name = "",
		ref = $bindable(null),
		class: className = "",
		ontoggle = undefined,
		onchange = undefined,
		onclick = undefined,
		onkeydown = undefined,
		onfocus = undefined,
		onblur = undefined,
		children,
		...restProps
	}: AtlToggleSwitchProps = $props();

	let fieldId = $state("");
	let fieldDisabled = $state(false);
	let fieldDescribedBy = $state("");

	$effect(() => {
		if (!fieldContext) {
			fieldId = "";
			fieldDisabled = false;
			fieldDescribedBy = "";
			return;
		}
		const unsubId = fieldContext.fieldId.subscribe((v) => {
			fieldId = v || "";
		});
		const unsubDisabled = fieldContext.disabled.subscribe((v) => {
			fieldDisabled = Boolean(v);
		});
		const unsubDescribedBy = fieldContext.describedBy.subscribe((v) => {
			fieldDescribedBy = v || "";
		});
		return () => {
			unsubId();
			unsubDisabled();
			unsubDescribedBy();
		};
	});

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

	$effect(() => {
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
	});

	const isToggled = $derived(Boolean(toggled));
	const resolvedValue = $derived(isToggled ? "on" : "off");
	const ariaSplit = $derived(splitAriaNaming(restProps));

	const resolvedId = $derived(
		id ||
			(fieldContext && !fieldContext.isFieldset ? fieldId : "") ||
			fallbackId,
	);
	const resolvedDisabled = $derived(disabled || fieldDisabled);
	const resolvedSize = $derived(size === "sm" ? "sm" : "md");
	const isLabelHidden = $derived(hideLabel || visuallyHidden);
	const hasLabel = $derived(
		(Boolean(children) || Boolean(label)) && !fieldContext,
	);
	const hasDescription = $derived(Boolean(description) && !fieldContext);
	const descriptionId = $derived(
		hasDescription ? `${resolvedId}-description` : "",
	);
	const resolvedDescribedBy = $derived(
		[ariaSplit.ariaDescribedBy, descriptionId, fieldDescribedBy]
			.filter(Boolean)
			.join(" ") || undefined,
	);
	const hasStateLabels = $derived(Boolean(labelA) || Boolean(labelB));

	const resolvedClasses = $derived(
		[
			"atl-toggle-switch",
			`atl-toggle-switch--${resolvedSize}`,
			isToggled && "atl-toggle-switch--checked",
			resolvedDisabled && "atl-toggle-switch--disabled",
			readonly && "atl-toggle-switch--readonly",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);

	function handleClick(event) {
		if (resolvedDisabled) return;
		if (readonly) {
			event.preventDefault();
			onclick?.(event);
			return;
		}

		const nextToggled = !isToggled;
		const nextValue = nextToggled ? "on" : "off";

		toggled = nextToggled;
		value = nextValue;
		prevToggled = nextToggled;
		prevValue = nextValue;

		const detail = { toggled: nextToggled, value: nextValue };
		ontoggle?.(detail);
		onchange?.(nextValue);
		onclick?.(event);
	}

	function handleKeyDown(event) {
		if (resolvedDisabled) return;
		if (
			readonly &&
			(event.key === " " ||
				event.key === "Spacebar" ||
				event.key === "Enter")
		) {
			event.preventDefault();
		}
		onkeydown?.(event);
	}
</script>

<div {...ariaSplit.rest} class={resolvedClasses}>
	{#if hasLabel}
		<AtlLabel
			inputId={resolvedId}
			{descriptionId}
			{label}
			disabled={resolvedDisabled}
			visuallyHidden={isLabelHidden}
			{description}
		>
			{#if children}
				{@render children()}
			{:else}
				{label}
			{/if}
		</AtlLabel>
	{:else if hasDescription}
		<div
			id={descriptionId}
			class="atl-toggle-switch__description"
			class:sr-only={isLabelHidden}
		>
			{#if typeof description === "function"}
				{@render description()}
			{:else}
				{description}
			{/if}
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
			aria-label={ariaSplit.ariaLabel}
			aria-labelledby={ariaSplit.ariaLabelledBy}
			aria-describedby={resolvedDescribedBy}
			onclick={handleClick}
			onkeydown={handleKeyDown}
			{onfocus}
			{onblur}
		></button>

		{#if hasStateLabels}
			<span class="atl-toggle-switch__state" aria-hidden="true">
				{#if isToggled}
					{#if typeof labelB === "function"}
						{@render labelB()}
					{:else}
						{labelB}
					{/if}
				{:else if typeof labelA === "function"}
					{@render labelA()}
				{:else}
					{labelA}
				{/if}
			</span>
		{/if}
	</div>

	{#if name}
		<input
			type="hidden"
			{name}
			value={resolvedValue}
			disabled={resolvedDisabled}
		/>
	{/if}
</div>

<style>
	.atl-toggle-switch {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--spacing-12);
		width: 100%;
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
				inset-inline-start: calc(
					100% - var(--size-16) - var(--border-width-1)
				);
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
			inset-inline-start: calc(
				100% - var(--size-12) - var(--border-width-1)
			);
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
