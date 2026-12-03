<script lang="ts">
	import { keyboardArrowDown } from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";
	import AtlLabel from "../Label/AtlLabel.svelte";
	import { getAtlLocale } from "../i18n/messages.js";
	import { getFieldContext } from "../utils/field-context.js";
	import { useId } from "../utils/id-scope.js";

	export type SelectVariant = "default" | "active" | "icon";

	/**
	 * Props for AtlSelect.
	 */
	export interface AtlSelectProps {
		/**
		 * List of selectable options (strings or objects).
		 * @default []
		 * @since 0.1.0
		 */
		options?: unknown[];
		/**
		 * Formatter function returning the display label for each option.
		 * @default undefined
		 * @since 0.2.0
		 */
		formatOption?: (item: unknown) => string;
		/**
		 * Formatter function returning the display label for each option.
		 * @default (a) => String(a ?? "")
		 * @deprecated Use `formatOption` instead.
		 * @since 0.1.0
		 */
		display_func?: (item: unknown) => string;
		/**
		 * Zero-based index of the currently selected option (`-1` when none selected).
		 * @default -1
		 * @bindable
		 * @since 0.1.0
		 */
		index?: number;
		/**
		 * Currently selected option value.
		 * @default undefined
		 * @bindable
		 * @since 0.1.0
		 */
		value?: unknown;
		/**
		 * Disables the select control.
		 * @default false
		 * @since 0.1.0
		 */
		disabled?: boolean;
		/**
		 * Marks the select as required (`aria-required="true"`).
		 * @default false
		 * @since 0.2.0
		 */
		required?: boolean;
		/**
		 * Name attribute for native form submission via hidden input.
		 * @default ""
		 * @since 0.2.0
		 */
		name?: string;
		/**
		 * Associates the control with a `<form>` element by its `id`.
		 * @default ""
		 * @since 0.2.0
		 */
		form?: string;
		/**
		 * Marks the select as invalid (`aria-invalid="true"`).
		 * @default false
		 * @since 0.2.0
		 */
		invalid?: boolean;
		/**
		 * Inline error message displayed below the select when `invalid` is `true` and used standalone (suppressed inside `AtlField`).
		 * @default ""
		 * @since 0.2.0
		 */
		invalidText?: string;
		/**
		 * Placeholder text shown when no option is selected. Falls back to `AtlLocaleProvider` (`select.placeholder`).
		 * @default ""
		 * @since 0.1.0
		 */
		placeholder?: string;
		/**
		 * Visual trigger variant.
		 * @default "default"
		 * @since 0.1.0
		 */
		variant?: SelectVariant;
		/**
		 * Optional leading icon SVG path data displayed in the trigger.
		 * @default null
		 * @since 0.1.0
		 */
		icon?: string | null;
		/**
		 * Custom id for the trigger button. Auto-generated when omitted.
		 * @default ""
		 * @since 0.1.0
		 */
		id?: string;
		/**
		 * Standalone label text rendered via `AtlLabel` (suppressed inside `AtlField`).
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
		 * Reference to the underlying `<button role="combobox">` trigger element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLButtonElement | null;
		/**
		 * Called when the user selects an option.
		 * @since 0.2.0
		 */
		onchange?: (detail: { value: unknown; index: number; originalEvent?: Event }) => void;
		[key: string]: unknown;
	}

	let {
		options = [],
		/** @type {((item: unknown) => string) | undefined} */
		formatOption = undefined,
		display_func = (a: unknown) => String(a ?? ""),
		index = $bindable(-1),
		/** @type {unknown} */
		value = $bindable<unknown>(undefined),
		disabled = false,
		required = false,
		name = "",
		form = "",
		invalid = false,
		invalidText = "",
		placeholder = "",
		variant = "default",
		/** @type {string | null} */
		icon = null,
		id = "",
		label = "",
		optional = false,
		optionalText = "",
		visuallyHidden = false,
		isLegend = false,
		description = "",
		class: className = "",
		ref = $bindable<HTMLButtonElement | null>(null),
		/** @type {((detail: { value: unknown; index: number; originalEvent?: Event }) => void) | undefined} */
		onchange,
		...restProps
	}: AtlSelectProps = $props();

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

	let isOpen = $state(false);
	let dropdownRef = $state<HTMLDivElement | null>(null);
	let activeIndex = $state(-1);

	const fallbackId = useId("select", uid);
	const showOwnLabel = $derived(Boolean(label) && !fieldContext);
	const resolvedPlaceholder = $derived(
		placeholder || atlLocale.messages.select.placeholder,
	);
	const resolvedId = $derived(
		id || (fieldContext && !fieldContext.isFieldset && ctxFieldId ? ctxFieldId : "") || fallbackId,
	);
	const resolvedDisabled = $derived(disabled || ctxDisabled);
	const resolvedRequired = $derived(required || ctxRequired);
	const isError = $derived(invalid || ctxStatus === "error");

	function serializeOption(opt: unknown): string {
		if (opt === undefined || opt === null) return "";
		if (typeof opt === "object" && "value" in (opt as Record<string, unknown>)) {
			return String((opt as Record<string, unknown>).value ?? "");
		}
		return String(opt);
	}

	const serializedValue = $derived(
		index >= 0 && index < options.length ? serializeOption(options[index]) : "",
	);

	const initialIndex = index;

	$effect(() => {
		const ownerForm =
			(form ? (document.getElementById(form) as HTMLFormElement | null) : null) ??
			ref?.closest("form") ??
			null;
		if (!ownerForm) return;
		const handleReset = () => {
			index = initialIndex;
			value = initialIndex >= 0 && initialIndex < options.length ? options[initialIndex] : undefined;
		};
		ownerForm.addEventListener("reset", handleReset);
		return () => ownerForm.removeEventListener("reset", handleReset);
	});
	const formatter = $derived(formatOption ?? display_func);
	const showOwnInvalidText = $derived(!fieldContext && isError && Boolean(invalidText));
	const invalidId = $derived(showOwnInvalidText ? `${resolvedId}-error` : "");
	const describedBy = $derived(
		[
			typeof restProps["aria-describedby"] === "string"
				? restProps["aria-describedby"]
				: "",
			ctxDescribedBy,
			invalidId,
		]
			.filter(Boolean)
			.join(" ") || undefined,
	);
	const labelId = $derived(`${resolvedId}-label`);
	const valueId = $derived(`${resolvedId}-value`);
	const listboxId = $derived(`${resolvedId}-listbox`);
	const activeOptionId = $derived(
		isOpen && activeIndex >= 0 && activeIndex < options.length
			? `${resolvedId}-option-${activeIndex}`
			: undefined,
	);
	const labelledBy = $derived(
		showOwnLabel
			? `${labelId} ${valueId}`
			: typeof restProps["aria-labelledby"] === "string"
				? restProps["aria-labelledby"]
				: undefined,
	);

	$effect(() => {
		if (value !== undefined) {
			const foundIdx = options.indexOf(value);
			if (foundIdx !== index) {
				index = foundIdx;
			}
		} else if (index >= 0 && index < options.length) {
			value = options[index];
		}
	});

	function openDropdown() {
		if (resolvedDisabled) return;
		isOpen = true;
		activeIndex = -1;
	}

	function closeDropdown() {
		isOpen = false;
		activeIndex = -1;
	}

	function toggleDropdown() {
		if (resolvedDisabled) return;
		if (isOpen) {
			closeDropdown();
		} else {
			openDropdown();
		}
	}

	function selectOption(i: number, originalEvent?: Event) {
		if (i < 0 || i >= options.length) return;
		index = i;
		value = options[i];
		onchange?.({ value: options[i], index: i, originalEvent });
		closeDropdown();
		ref?.focus();
	}

	let typeaheadQuery = "";
	let typeaheadTimer: ReturnType<typeof setTimeout> | undefined;

	function handleTypeahead(key: string) {
		if (options.length === 0) return;
		clearTimeout(typeaheadTimer);
		typeaheadQuery += key.toLowerCase();
		typeaheadTimer = setTimeout(() => {
			typeaheadQuery = "";
		}, 500);
		const matchIdx = options.findIndex((opt) =>
			formatter(opt).toLowerCase().startsWith(typeaheadQuery),
		);
		if (matchIdx >= 0) {
			if (!isOpen) openDropdown();
			activeIndex = matchIdx;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (resolvedDisabled) return;

		switch (event.key) {
			case "Enter":
			case " ":
				event.preventDefault();
				if (isOpen) {
					if (activeIndex >= 0 && activeIndex < options.length) {
						selectOption(activeIndex);
					} else {
						closeDropdown();
					}
				} else {
					openDropdown();
					if (options.length > 0) activeIndex = index >= 0 ? index : 0;
				}
				break;
			case "Escape":
				if (isOpen) {
					event.preventDefault();
					closeDropdown();
					ref?.focus();
				}
				break;
			case "ArrowDown":
				event.preventDefault();
				if (!isOpen) {
					openDropdown();
					if (options.length > 0) activeIndex = index >= 0 ? index : 0;
				} else if (activeIndex < options.length - 1) {
					activeIndex = activeIndex + 1;
				}
				break;
			case "ArrowUp":
				event.preventDefault();
				if (!isOpen) {
					openDropdown();
					if (options.length > 0) activeIndex = index >= 0 ? index : options.length - 1;
				} else if (activeIndex > 0) {
					activeIndex = activeIndex - 1;
				}
				break;
			case "Home":
				event.preventDefault();
				if (options.length > 0) {
					if (!isOpen) openDropdown();
					activeIndex = 0;
				}
				break;
			case "End":
				event.preventDefault();
				if (options.length > 0) {
					if (!isOpen) openDropdown();
					activeIndex = options.length - 1;
				}
				break;
			default:
				if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
					handleTypeahead(event.key);
				}
				break;
		}
	}

	function handleClickOutside(event: MouseEvent) {
		if (dropdownRef && !dropdownRef.contains(event.target as Node)) {
			closeDropdown();
		}
	}
</script>

<svelte:window onclick={handleClickOutside} />

<div class="atl-select {className}">
	{#if showOwnLabel}
		<div id={labelId}>
			<AtlLabel
				inputId={resolvedId}
				{label}
				{optional}
				{optionalText}
				{visuallyHidden}
				{isLegend}
				{description}
				disabled={resolvedDisabled}
			/>
		</div>
	{/if}

	<div class="atl-select__control" bind:this={dropdownRef}>
		<button
			{...restProps}
			bind:this={ref}
			type="button"
			role="combobox"
			id={resolvedId}
			class="atl-select__trigger"
			class:atl-select__trigger--active={variant === "active"}
			class:atl-select__trigger--open={isOpen}
			class:error={isError}
			disabled={resolvedDisabled}
			onclick={toggleDropdown}
			onkeydown={handleKeydown}
			aria-haspopup="listbox"
			aria-expanded={isOpen}
			aria-controls={isOpen ? listboxId : undefined}
			aria-activedescendant={activeOptionId}
			aria-describedby={describedBy}
			aria-invalid={isError || undefined}
			aria-required={resolvedRequired || undefined}
			aria-labelledby={labelledBy}
		>
			{#if icon}
				<span class="atl-select__icon" aria-hidden="true">
					<AtlIcon {icon} size="16px" />
				</span>
			{/if}

			<span
				id={valueId}
				class="atl-select__text"
				class:atl-select__text--placeholder={index === -1}
			>
				{index >= 0 ? formatter(value) : resolvedPlaceholder}
			</span>

			<span class="atl-select__arrow" class:atl-select__arrow--open={isOpen} aria-hidden="true">
				<AtlIcon icon={keyboardArrowDown} size="24px" />
			</span>
		</button>

		{#if name}
			<input
				type="hidden"
				{name}
				value={serializedValue}
				form={form || undefined}
				disabled={resolvedDisabled}
			/>
		{/if}

		{#if isOpen}
			<ul
				id={listboxId}
				class="atl-select__menu"
				role="listbox"
				aria-labelledby={showOwnLabel ? labelId : resolvedId}
			>
				{#each options as option, i}
					<li
						id={`${resolvedId}-option-${i}`}
						class="atl-select__item"
						class:atl-select__item--selected={i === index}
						class:atl-select__item--active={i === activeIndex}
						role="option"
						aria-selected={i === index}
						onclick={(e) => selectOption(i, e)}
						onmouseenter={() => (activeIndex = i)}
						onkeydown={(e) => e.key === "Enter" && selectOption(i, e)}
						tabindex="-1"
					>
						{formatter(option)}
					</li>
				{/each}
			</ul>
		{/if}
	</div>

	{#if showOwnInvalidText}
		<p id={invalidId} class="atl-select__error" role="alert">{invalidText}</p>
	{/if}
</div>

<style>
	.atl-select {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
		font-family: var(--font-family-sans-serif);

		& .atl-select__control {
			position: relative;
			display: block;
			width: 100%;
			max-width: var(--size-416);
		}

		& .atl-select__trigger {
			display: flex;
			align-items: center;
			gap: var(--spacing-8);
			width: 100%;
			max-width: var(--size-416);
			min-height: var(--size-40);
			padding: var(--spacing-8) var(--spacing-12);
			box-sizing: border-box;
			background-color: transparent;
			border: var(--border-width-1) solid var(--border-color-base);
			border-radius: var(--border-radius-4);
			font-family: var(--font-family-sans-serif);
			font-size: var(--font-size-16);
			font-weight: var(--font-weight-regular);
			line-height: var(--line-height-label);
			color: var(--color-base);
			text-align: start;
			cursor: var(--cursor-pointer);
			transition: border-color 0.2s ease;

			&:hover:not(:disabled) {
				border-color: var(--border-color-accent);
			}

			&:focus-visible {
				outline: 2px solid var(--border-color-focus);
				outline-offset: 2px;
			}

			&.atl-select__trigger--open,
			&.atl-select__trigger--active {
				border-color: var(--border-color-accent);
			}

			&.error {
				border-color: var(--border-color-error);
			}

			&:disabled {
				cursor: var(--cursor-not-allowed);
				opacity: var(--opacity-50);
				background-color: var(--bgn-disable);
				border-color: var(--border-color-disable);
				color: var(--color-disable);
			}
		}

		& .atl-select__icon {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			flex-shrink: 0;
			color: inherit;
		}

		& .atl-select__text {
			flex: 1;
			line-height: 1.4;
			padding-block: 1px;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;

			&.atl-select__text--placeholder {
				color: var(--color-subtle);
			}
		}

		& .atl-select__arrow {
			margin-inline-start: auto;
			display: inline-flex;
			align-items: center;
			justify-content: center;
			flex-shrink: 0;
			color: inherit;
			transition: transform 0.2s ease;

			&.atl-select__arrow--open {
				transform: rotate(180deg);
			}
		}

		& .atl-select__menu {
			position: absolute;
			inset-block-start: 100%;
			inset-inline: 0;
			z-index: 1000;
			margin-block-start: var(--spacing-4);
			margin-block-end: 0;
			margin-inline: 0;
			padding-block: var(--spacing-4);
			padding-inline: 0;
			list-style: none;
			background-color: var(--bgn-surface);
			border: var(--border-width-04) solid var(--border-color-subtle);
			border-radius: var(--border-radius-4);
			box-shadow: var(--shadow-md);
			max-height: var(--dimension-208);
			overflow-y: auto;
		}

		& .atl-select__item {
			padding: var(--spacing-8) var(--spacing-12);
			font-family: var(--font-family-sans-serif);
			font-size: var(--font-size-16);
			font-weight: var(--font-weight-regular);
			line-height: var(--line-height-label);
			color: var(--color-base);
			cursor: var(--cursor-pointer);
			transition: background-color 0.2s ease;

			&:hover,
			&:focus,
			&.atl-select__item--active {
				outline: none;
				background-color: var(--bgn-base);
			}

			&.atl-select__item--selected {
				background-color: var(--bgn-base);
				font-weight: var(--font-weight-medium, 500);
			}
		}

		& .atl-select__error {
			margin: 0;
			font-family: var(--font-family-sans-serif);
			font-size: var(--font-size-12);
			line-height: var(--line-height-label);
			color: var(--border-color-error);
		}
	}

	@media (max-width: 768px) {
		.atl-select {
			& .atl-select__trigger {
				width: 100%;
				min-height: var(--dimension-44);
			}

			& .atl-select__menu {
				max-height: 40vh;
			}
		}
	}
</style>
