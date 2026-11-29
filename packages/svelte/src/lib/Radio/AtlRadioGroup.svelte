<script>
	/**
	 * Compositional radio button group container (`AtlRadioGroup`).
	 *
	 * Renders a semantic `<fieldset>` with an `<AtlLabel isLegend={true}>` legend,
	 * coordinates single-choice selection (`selected` and synced `value`), shared
	 * `name`, `disabled`, `readonly`, `required`, `error`, and `labelPosition`
	 * across nested `<AtlRadio>` children via Svelte context (`"atl-radio-group"`),
	 * supports horizontal and vertical layouts, enforces read-only Arrow-key
	 * non-mutation while keeping options focusable, and exempts disabled or
	 * read-only children from group error styling.
	 *
	 * @component
	 * @slot default - Composed `<AtlRadio>` children (each with a `value` prop).
	 * @slot description - Custom helper description markup for the group (falls back to the `description` prop).
	 * @event {CustomEvent<string | number>} select - Dispatched when the selected option changes, with the newly selected value.
	 * @event {CustomEvent<string | number>} change - Dispatched when the selected option changes, with the newly selected value.
	 */
	import { createEventDispatcher, setContext } from "svelte";
	import { writable } from "svelte/store";
	import { reportFill } from "@design-atlas/ms-icons";
	import AtlIcon from "../AtlIcon.svelte";
	import AtlLabel from "../Label/AtlLabel.svelte";
	import { createIdScope } from "../utils/id-scope.js";
	import { getFieldContext } from "../utils/field-context.js";

	const dispatch = createEventDispatcher();
	const fieldContext = getFieldContext();
	const fieldDisabledStore = fieldContext?.disabled;
	const fieldStatusStore = fieldContext?.status;
	const fieldDescribedByStore = fieldContext?.describedBy;

	/**
	 * Currently selected child `<AtlRadio>` value. Bindable via `bind:selected`.
	 * Synchronized with `value`.
	 * @type {string | number | undefined}
	 */
	export let selected = undefined;

	/**
	 * Alias for `selected` supporting `bind:value`. Synchronized with `selected`.
	 * @type {string | number | undefined}
	 */
	export let value = undefined;

	/**
	 * Shared `name` attribute inherited by child `<AtlRadio>` elements (defaults to `${id}-radio`).
	 * @type {string}
	 */
	export let name = "";

	/**
	 * Group legend text rendered via `<AtlLabel {isLegend}>`.
	 * @type {string}
	 */
	export let label = "";

	/**
	 * Plain-text helper description displayed below the group legend when the `description` slot is not provided.
	 * @type {string}
	 */
	export let description = "";

	/**
	 * Displays the optional indicator next to the group legend.
	 * @type {boolean}
	 */
	export let optional = false;

	/**
	 * Custom text for the optional indicator when `optional` is `true`.
	 * @type {string}
	 */
	export let optionalLabel = "";

	/**
	 * Visually hides the group legend (and description when nested in `<AtlLabel>`) using `.sr-only`.
	 * @type {boolean}
	 */
	export let visuallyHidden = false;

	/**
	 * Renders the group label as a semantic `<legend>` inside `<fieldset>` when `true`.
	 * @type {boolean}
	 */
	export let isLegend = true;

	/**
	 * Marks the group as required (`required` on child radio inputs for native
	 * validation). No visual asterisk is shown.
	 * @type {boolean}
	 */
	export let required = false;

	/**
	 * Disables the entire `<fieldset>` and propagates disabled state to all child radios.
	 * @type {boolean}
	 */
	export let disabled = false;

	/**
	 * Propagates read-only state (`aria-readonly="true"`, click/Space/Arrow-key mutation guard) to all child radios.
	 * @type {boolean}
	 */
	export let readonly = false;

	/**
	 * Applies group error state (exempting disabled and read-only child radios).
	 * @type {boolean}
	 */
	export let error = false;

	/**
	 * Group validation error message displayed below the radio options when `error` is active.
	 * @type {string}
	 */
	export let errorMessage = "";

	/**
	 * Layout direction of the grouped radio options.
	 * @type {"horizontal" | "vertical"}
	 */
	export let orientation = "horizontal";

	/**
	 * Placement of option labels relative to each radio control.
	 * @type {"end" | "start"}
	 */
	export let labelPosition = "end";

	/**
	 * Unique ID for the `<fieldset>` element (auto-generated via `createIdScope` when omitted).
	 * @type {string}
	 */
	export let id = "";

	/**
	 * Bindable reference to the root `<fieldset>` element.
	 * @type {HTMLFieldSetElement | null}
	 */
	export let ref = null;

	const baseId = createIdScope(id || undefined, "radio-group");

	let prevSelected = undefined;
	let prevValue = undefined;

	$: {
		if (selected !== prevSelected) {
			prevSelected = selected;
			if (value !== selected) {
				value = selected;
				prevValue = selected;
			}
		} else if (value !== prevValue) {
			prevValue = value;
			if (selected !== value) {
				selected = value;
				prevSelected = value;
			}
		}
	}

	$: resolvedId = id || baseId;
	$: resolvedDisabled =
		disabled || Boolean(fieldDisabledStore && $fieldDisabledStore);
	$: fieldError = Boolean(fieldStatusStore && $fieldStatusStore === "error");
	$: resolvedName = name || `${resolvedId}-radio`;
	$: resolvedOrientation =
		orientation === "vertical" ? "vertical" : "horizontal";
	$: resolvedLabelPosition = labelPosition === "start" ? "start" : "end";

	const selectedStore = writable(selected);
	const nameStore = writable(resolvedName);
	const disabledStore = writable(disabled);
	const readonlyStore = writable(readonly);
	const errorStore = writable(error);
	const requiredStore = writable(required);
	const labelPositionStore = writable(resolvedLabelPosition);

	$: selectedStore.set(selected);
	$: nameStore.set(resolvedName);
	$: disabledStore.set(resolvedDisabled);
	$: readonlyStore.set(readonly);
	$: errorStore.set(error);
	$: requiredStore.set(required);
	$: labelPositionStore.set(resolvedLabelPosition);

	function selectValue(itemValue) {
		if (resolvedDisabled || readonly || itemValue === undefined) return;
		if (selected === itemValue) return;
		selected = itemValue;
		value = itemValue;
		prevSelected = itemValue;
		prevValue = itemValue;
		selectedStore.set(itemValue);
		dispatch("select", itemValue);
		dispatch("change", itemValue);
	}

	setContext("atl-radio-group", {
		selectedStore,
		nameStore,
		disabledStore,
		readonlyStore,
		errorStore,
		requiredStore,
		labelPositionStore,
		selectValue,
	});

	$: isError = !resolvedDisabled && !readonly && (error || fieldError);
	$: hasLabel = Boolean(label) && !fieldContext;
	$: hasDescription =
		(Boolean($$slots.description) || Boolean(description)) && !fieldContext;
	$: descriptionId = hasDescription ? `${resolvedId}-description` : "";
	$: hasErrorMessage = isError && Boolean(errorMessage) && !fieldContext;
	$: errorId = hasErrorMessage ? `${resolvedId}-error` : "";
	$: resolvedDescribedBy =
		[
			$$restProps["aria-describedby"],
			descriptionId,
			errorId,
			fieldDescribedByStore ? $fieldDescribedByStore : "",
		]
			.filter(Boolean)
			.join(" ") || undefined;

	$: resolvedClasses = [
		"atl-radio-group",
		`atl-radio-group--${resolvedOrientation}`,
		resolvedLabelPosition === "start" && "atl-radio-group--label-start",
		resolvedDisabled && "atl-radio-group--disabled",
		readonly && "atl-radio-group--readonly",
		isError && "atl-radio-group--error",
		$$restProps.class,
	]
		.filter(Boolean)
		.join(" ");

	function handleKeyDown(event) {
		const arrowKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
		if (!arrowKeys.includes(event.key) || !ref) return;

		const radios = Array.from(
			ref.querySelectorAll('input[type="radio"]:not(:disabled)'),
		).filter((el) => el.closest(".atl-radio-group") === ref);

		const activeEl =
			typeof document !== "undefined" ? document.activeElement : null;
		const currentIndex = activeEl ? radios.indexOf(activeEl) : -1;
		if (currentIndex === -1) return;

		if (radios.length < 2) {
			if (readonly) {
				event.preventDefault();
			}
			return;
		}

		const isRtl =
			typeof getComputedStyle === "function" &&
			getComputedStyle(ref).direction === "rtl";
		const nextKeys = isRtl
			? ["ArrowDown", "ArrowLeft"]
			: ["ArrowDown", "ArrowRight"];
		const prevKeys = isRtl
			? ["ArrowUp", "ArrowRight"]
			: ["ArrowUp", "ArrowLeft"];

		let targetIndex = currentIndex;
		if (nextKeys.includes(event.key)) {
			targetIndex = (currentIndex + 1) % radios.length;
		} else if (prevKeys.includes(event.key)) {
			targetIndex = (currentIndex - 1 + radios.length) % radios.length;
		} else {
			return;
		}

		const targetRadio = radios[targetIndex];
		const targetReadonly =
			targetRadio?.getAttribute("aria-readonly") === "true";

		if (readonly || targetReadonly) {
			event.preventDefault();
			targetRadio?.focus();
		}
	}
</script>

<!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
<fieldset
	bind:this={ref}
	{...$$restProps}
	id={resolvedId}
	class={resolvedClasses}
	disabled={resolvedDisabled}
	aria-describedby={resolvedDescribedBy}
	on:keydown={handleKeyDown}
>
	{#if hasLabel}
		{#if $$slots.description}
			<AtlLabel
				{isLegend}
				inputId={resolvedId}
				{descriptionId}
				{label}
				{optional}
				{optionalLabel}
				{visuallyHidden}
				disabled={resolvedDisabled}
			>
				<svelte:fragment slot="description">
					<slot name="description" />
				</svelte:fragment>
			</AtlLabel>
		{:else}
			<AtlLabel
				{isLegend}
				inputId={resolvedId}
				{descriptionId}
				{label}
				{optional}
				{optionalLabel}
				{visuallyHidden}
				disabled={resolvedDisabled}
				{description}
			/>
		{/if}
	{:else if hasDescription}
		<div
			id={descriptionId}
			class="atl-radio-group__description"
			class:sr-only={visuallyHidden}
		>
			<slot name="description">{description}</slot>
		</div>
	{/if}

	<div class="atl-radio-group__items">
		<slot />
	</div>

	{#if hasErrorMessage}
		<div id={errorId} class="atl-radio-group__error" role="alert">
			<AtlIcon icon={reportFill} size="16px" />
			<span>{errorMessage}</span>
		</div>
	{/if}
</fieldset>

<style>
	.atl-radio-group {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
		border: 0;
		padding: 0;
		margin: 0;
		min-inline-size: 0;
		font-family: var(--font-family-sans-serif);
	}

	.atl-radio-group__items {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		gap: var(--spacing-16);
	}

	.atl-radio-group--vertical .atl-radio-group__items {
		flex-direction: column;
		gap: var(--spacing-8);
	}

	.atl-radio-group__description {
		font-size: var(--font-size-12);
		line-height: var(--line-height-paragraph);
		color: var(--color-base);
	}

	.atl-radio-group__error {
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
