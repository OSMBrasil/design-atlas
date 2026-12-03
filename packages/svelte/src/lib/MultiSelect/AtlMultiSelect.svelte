<script lang="ts">
	import {
		keyboardArrowDown,
		check as checkIcon,
	} from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";
	import AtlCloseButton from "../Button/AtlCloseButton.svelte";
	import AtlLabel from "../Label/AtlLabel.svelte";
	import { getAtlLocale } from "../i18n/messages.js";
	import { getFieldContext } from "../utils/field-context.js";
	import { useId } from "../utils/id-scope.js";

	/**
	 * Props for AtlMultiSelect.
	 */
	export interface AtlMultiSelectProps {
		/**
		 * List of selectable options (strings or objects).
		 * @default []
		 * @since 0.2.0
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
		 * @since 0.2.0
		 */
		display_func?: (item: unknown) => string;
		/**
		 * Currently selected option values.
		 * @default []
		 * @bindable
		 * @since 0.2.0
		 */
		value?: unknown[];
		/**
		 * Disables the multi-select control.
		 * @default false
		 * @since 0.2.0
		 */
		disabled?: boolean;
		/**
		 * Marks the multi-select as required (`aria-required="true"`).
		 * @default false
		 * @since 0.2.0
		 */
		required?: boolean;
		/**
		 * Name attribute for native form submission (renders one hidden input per selected value).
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
		 * Marks the multi-select as invalid (`aria-invalid="true"`).
		 * @default false
		 * @since 0.2.0
		 */
		invalid?: boolean;
		/**
		 * Inline error message displayed below the multi-select when `invalid` is `true` and used standalone (suppressed inside `AtlField`).
		 * @default ""
		 * @since 0.2.0
		 */
		invalidText?: string;
		/**
		 * Placeholder text shown when no options are selected. Falls back to `AtlLocaleProvider` (`select.placeholder`).
		 * @default ""
		 * @since 0.2.0
		 */
		placeholder?: string;
		/**
		 * Whether to display a clear-all button when one or more options are selected.
		 * @default true
		 * @since 0.2.0
		 */
		clearable?: boolean;
		/**
		 * Accessible label for the clear-all button. Falls back to `AtlLocaleProvider` (`textInput.clear`).
		 * @default ""
		 * @since 0.2.0
		 */
		clearText?: string;
		/**
		 * Whether to include a "Select all" option at the top of the listbox.
		 * @default true
		 * @since 0.2.0
		 */
		selectAll?: boolean;
		/**
		 * Label for the "Select all" option. Falls back to `AtlLocaleProvider` (`select.selectAll`).
		 * @default ""
		 * @since 0.2.0
		 */
		selectAllText?: string;
		/**
		 * Optional leading icon SVG path data displayed in the trigger.
		 * @default null
		 * @since 0.2.0
		 */
		icon?: string | null;
		/**
		 * Custom id for the trigger button. Auto-generated when omitted.
		 * @default ""
		 * @since 0.2.0
		 */
		id?: string;
		/**
		 * Standalone label text rendered via `AtlLabel` (suppressed inside `AtlField`).
		 * @default ""
		 * @since 0.2.0
		 */
		label?: string;
		/**
		 * Marks the standalone label as optional.
		 * @default false
		 * @since 0.2.0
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
		 * @since 0.2.0
		 */
		visuallyHidden?: boolean;
		/**
		 * Renders the standalone label as a `<legend>` element.
		 * @default false
		 * @since 0.2.0
		 */
		isLegend?: boolean;
		/**
		 * Helper description rendered below the standalone label.
		 * @default ""
		 * @since 0.2.0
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
		 * Called whenever the selected values array changes.
		 * @since 0.2.0
		 */
		onchange?: (detail: { value: unknown[]; originalEvent?: Event }) => void;
		/**
		 * Called when the clear-all button is clicked.
		 * @since 0.2.0
		 */
		onclear?: () => void;
		[key: string]: unknown;
	}

	let {
		options = [],
		/** @type {((item: unknown) => string) | undefined} */
		formatOption = undefined,
		display_func = (a: unknown) => String(a ?? ""),
		value = $bindable<unknown[]>([]),
		disabled = false,
		required = false,
		name = "",
		form = "",
		invalid = false,
		invalidText = "",
		placeholder = "",
		clearable = true,
		clearText = "",
		selectAll = true,
		selectAllText = "",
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
		/** @type {((detail: { value: unknown[]; originalEvent?: Event }) => void) | undefined} */
		onchange,
		/** @type {(() => void) | undefined} */
		onclear,
		...restProps
	}: AtlMultiSelectProps = $props();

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

	const fallbackId = useId("multi-select", uid);
	const showOwnLabel = $derived(Boolean(label) && !fieldContext);
	const resolvedPlaceholder = $derived(
		placeholder || atlLocale.messages.multiSelect?.placeholder || atlLocale.messages.select.placeholder,
	);
	const resolvedClearLabel = $derived(
		clearText || atlLocale.messages.multiSelect?.clear || atlLocale.messages.textInput.clear,
	);
	const resolvedSelectAllText = $derived(
		selectAllText || atlLocale.messages.multiSelect?.selectAll || atlLocale.messages.select?.selectAll || "Select all",
	);
	const resolvedAllText = $derived(
		atlLocale.messages.multiSelect?.all || atlLocale.messages.select?.all || "All",
	);
	const resolvedId = $derived(
		id || (fieldContext && !fieldContext.isFieldset && ctxFieldId ? ctxFieldId : "") || fallbackId,
	);
	const resolvedDisabled = $derived(disabled || ctxDisabled);
	const resolvedRequired = $derived(required || ctxRequired);
	const showClear = $derived(clearable && value.length > 0 && !resolvedDisabled);
	const allSelected = $derived(
		options.length > 0 && options.every((opt) => value.includes(opt)),
	);
	const isError = $derived(invalid || ctxStatus === "error");

	function serializeOption(opt: unknown): string {
		if (opt === undefined || opt === null) return "";
		if (typeof opt === "object" && "value" in (opt as Record<string, unknown>)) {
			return String((opt as Record<string, unknown>).value ?? "");
		}
		return String(opt);
	}

	const initialValue = [...value];

	$effect(() => {
		const ownerForm =
			(form ? (document.getElementById(form) as HTMLFormElement | null) : null) ??
			ref?.closest("form") ??
			null;
		if (!ownerForm) return;
		const handleReset = () => {
			value = [...initialValue];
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
	const hasSelectAll = $derived(selectAll && options.length > 0);
	const totalItems = $derived(hasSelectAll ? options.length + 1 : options.length);
	const activeOptionId = $derived.by(() => {
		if (!isOpen || activeIndex < 0 || activeIndex >= totalItems) return undefined;
		if (hasSelectAll && activeIndex === 0) return `${resolvedId}-option-all`;
		const optIdx = hasSelectAll ? activeIndex - 1 : activeIndex;
		return `${resolvedId}-option-${optIdx}`;
	});
	const labelledBy = $derived(
		showOwnLabel
			? `${labelId} ${valueId}`
			: typeof restProps["aria-labelledby"] === "string"
				? restProps["aria-labelledby"]
				: undefined,
	);

	const selectedSummary = $derived(
		value.length === 0
			? resolvedPlaceholder
			: allSelected
				? `(${value.length}) ${resolvedAllText}`
				: value.map((item) => formatter(item)).join(", "),
	);

	function isSelected(option: unknown): boolean {
		return value.includes(option);
	}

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

	function toggleOption(i: number, originalEvent?: Event) {
		if (i < 0 || i >= options.length) return;
		const option = options[i];
		const next = isSelected(option)
			? value.filter((item) => item !== option)
			: [...value, option];
		value = next;
		onchange?.({ value: next, originalEvent });
	}

	function toggleSelectAll(originalEvent?: Event) {
		if (resolvedDisabled || options.length === 0) return;
		const next = allSelected ? [] : [...options];
		value = next;
		onchange?.({ value: next, originalEvent });
	}

	function clearSelection(event: MouseEvent) {
		event.stopPropagation();
		if (resolvedDisabled) return;
		value = [];
		onchange?.({ value: [], originalEvent: event });
		onclear?.();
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
			activeIndex = hasSelectAll ? matchIdx + 1 : matchIdx;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (resolvedDisabled) return;

		switch (event.key) {
			case "Enter":
			case " ":
				event.preventDefault();
				if (isOpen) {
					if (activeIndex >= 0 && activeIndex < totalItems) {
						if (hasSelectAll && activeIndex === 0) {
							toggleSelectAll();
						} else {
							const optIdx = hasSelectAll ? activeIndex - 1 : activeIndex;
							toggleOption(optIdx);
						}
					}
				} else {
					openDropdown();
					if (totalItems > 0) activeIndex = 0;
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
					if (totalItems > 0) activeIndex = 0;
				} else if (activeIndex < totalItems - 1) {
					activeIndex = activeIndex + 1;
				}
				break;
			case "ArrowUp":
				event.preventDefault();
				if (!isOpen) {
					openDropdown();
					if (totalItems > 0) activeIndex = totalItems - 1;
				} else if (activeIndex > 0) {
					activeIndex = activeIndex - 1;
				}
				break;
			case "Home":
				event.preventDefault();
				if (totalItems > 0) {
					if (!isOpen) openDropdown();
					activeIndex = 0;
				}
				break;
			case "End":
				event.preventDefault();
				if (totalItems > 0) {
					if (!isOpen) openDropdown();
					activeIndex = totalItems - 1;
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

<div class="atl-multi-select {className}">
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

	<div class="atl-multi-select__control" bind:this={dropdownRef}>
		<div class="atl-multi-select__trigger-row">
			<button
				{...restProps}
				bind:this={ref}
				type="button"
				role="combobox"
				id={resolvedId}
				class="atl-multi-select__trigger"
				class:atl-multi-select__trigger--open={isOpen}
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
					<span class="atl-multi-select__icon" aria-hidden="true">
						<AtlIcon {icon} size="16px" />
					</span>
				{/if}

				<span
					id={valueId}
					class="atl-multi-select__text"
					class:atl-multi-select__text--placeholder={value.length === 0}
				>
					{selectedSummary}
				</span>

				{#if !showClear}
					<span
						class="atl-multi-select__arrow"
						class:atl-multi-select__arrow--open={isOpen}
						aria-hidden="true"
					>
						<AtlIcon icon={keyboardArrowDown} size="24px" />
					</span>
				{/if}
			</button>

			{#if showClear}
				<span class="atl-multi-select__clear-slot">
					<AtlCloseButton
						class="atl-multi-select__clear"
						closeText={resolvedClearLabel}
						onclick={clearSelection}
					/>
				</span>
			{/if}
		</div>

		{#if name}
			{#each value as item}
				<input
					type="hidden"
					{name}
					value={serializeOption(item)}
					form={form || undefined}
					disabled={resolvedDisabled}
				/>
			{/each}
		{/if}

		{#if isOpen}
			<ul
				id={listboxId}
				class="atl-multi-select__menu"
				role="listbox"
				aria-multiselectable="true"
				aria-labelledby={showOwnLabel ? labelId : resolvedId}
			>
				{#if hasSelectAll}
					<li
						id={`${resolvedId}-option-all`}
						class="atl-multi-select__item atl-multi-select__item--all"
						class:atl-multi-select__item--selected={allSelected}
						class:atl-multi-select__item--active={activeIndex === 0}
						role="option"
						aria-selected={allSelected}
						onclick={toggleSelectAll}
						onmouseenter={() => (activeIndex = 0)}
						onkeydown={(e) => (e.key === "Enter" || e.key === " ") && toggleSelectAll()}
						tabindex="-1"
					>
						<span
							class="atl-multi-select__checkbox"
							class:atl-multi-select__checkbox--checked={allSelected}
							aria-hidden="true"
						>
							{#if allSelected}
								<AtlIcon icon={checkIcon} size="14px" />
							{/if}
						</span>
						<span class="atl-multi-select__option-label">{resolvedSelectAllText}</span>
					</li>
				{/if}
				{#each options as option, i}
					{@const selected = isSelected(option)}
					{@const navIndex = hasSelectAll ? i + 1 : i}
					<li
						id={`${resolvedId}-option-${i}`}
						class="atl-multi-select__item"
						class:atl-multi-select__item--selected={selected}
						class:atl-multi-select__item--active={navIndex === activeIndex}
						role="option"
						aria-selected={selected}
						onclick={(e) => toggleOption(i, e)}
						onmouseenter={() => (activeIndex = navIndex)}
						onkeydown={(e) => (e.key === "Enter" || e.key === " ") && toggleOption(i, e)}
						tabindex="-1"
					>
						<span
							class="atl-multi-select__checkbox"
							class:atl-multi-select__checkbox--checked={selected}
							aria-hidden="true"
						>
							{#if selected}
								<AtlIcon icon={checkIcon} size="14px" />
							{/if}
						</span>
						<span class="atl-multi-select__option-label">{formatter(option)}</span>
					</li>
				{/each}
			</ul>
		{/if}
	</div>

	{#if showOwnInvalidText}
		<p id={invalidId} class="atl-multi-select__error" role="alert">{invalidText}</p>
	{/if}
</div>

<style>
	.atl-multi-select {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
		font-family: var(--font-family-sans-serif);

		& .atl-multi-select__control {
			position: relative;
			display: block;
			width: 100%;
			max-width: var(--size-416);
		}

		& .atl-multi-select__trigger-row {
			position: relative;
			display: flex;
			align-items: center;
			width: 100%;
			max-width: var(--size-416);
		}

		& .atl-multi-select__trigger {
			display: flex;
			align-items: center;
			gap: var(--spacing-8);
			width: 100%;
			max-width: var(--size-416);
			min-height: var(--size-40);
			padding: var(--spacing-8) var(--spacing-12);
			padding-inline-end: calc(var(--spacing-12) + var(--size-24) + var(--spacing-8));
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

			&.atl-multi-select__trigger--open {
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

		& .atl-multi-select__icon {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			flex-shrink: 0;
			color: inherit;
		}

		& .atl-multi-select__text {
			flex: 1;
			line-height: 1.4;
			padding-block: 1px;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;

			&.atl-multi-select__text--placeholder {
				color: var(--color-subtle);
			}
		}

		& .atl-multi-select__arrow {
			position: absolute;
			inset-inline-end: var(--spacing-12);
			display: inline-flex;
			align-items: center;
			justify-content: center;
			flex-shrink: 0;
			color: inherit;
			transition: transform 0.2s ease;

			&.atl-multi-select__arrow--open {
				transform: rotate(180deg);
			}
		}

		& .atl-multi-select__clear-slot {
			position: absolute;
			inset-inline-end: var(--spacing-12);
			inset-block-start: 50%;
			transform: translateY(-50%);
			display: inline-flex;
			align-items: center;
			justify-content: center;
			z-index: 1;
		}

		& .atl-multi-select__item--all {
			border-block-end: var(--border-width-1) solid var(--border-color-subtle);
			font-weight: var(--font-weight-medium, 500);
		}

		& .atl-multi-select__menu {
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

		& .atl-multi-select__item {
			display: flex;
			align-items: center;
			gap: var(--spacing-8);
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
			&.atl-multi-select__item--active {
				outline: none;
				background-color: var(--bgn-base);
			}
		}

		& .atl-multi-select__checkbox {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			width: var(--size-16);
			height: var(--size-16);
			border: var(--border-width-1) solid var(--border-color-base);
			border-radius: var(--border-radius-2, 2px);
			background-color: transparent;
			color: var(--color-inverse);
			flex-shrink: 0;

			&.atl-multi-select__checkbox--checked {
				background-color: var(--bgn-accent);
				border-color: var(--bgn-accent);
			}
		}

		& .atl-multi-select__error {
			margin: 0;
			font-family: var(--font-family-sans-serif);
			font-size: var(--font-size-12);
			line-height: var(--line-height-label);
			color: var(--border-color-error);
		}
	}

	@media (max-width: 768px) {
		.atl-multi-select {
			& .atl-multi-select__trigger {
				width: 100%;
				min-height: var(--dimension-44);
			}

			& .atl-multi-select__menu {
				max-height: 40vh;
			}
		}
	}
</style>
