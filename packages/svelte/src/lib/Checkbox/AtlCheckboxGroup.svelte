<script>
	/**
	 * Compositional checkbox group container (`AtlCheckboxGroup`).
	 *
	 * Renders a semantic `<fieldset>` with an `<AtlLabel isLegend={true}>` legend,
	 * coordinates `selected`, `disabled`, `readonly`, `error`, and `name` across
	 * nested `<AtlCheckbox>` children via Svelte context (`"atl-checkbox-group"`),
	 * supports vertical and horizontal layouts, and exempts disabled or read-only
	 * children from group error styling.
	 *
	 * @component
	 * @slot default - Composed `<AtlCheckbox>` children (each with a `value` prop).
	 * @slot description - Custom helper description markup for the group (falls back to the `description` prop).
	 * @event {CustomEvent<Array<string | number>>} change - Dispatched when a child checkbox toggles, with the updated `selected` array.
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
	 * Array of currently selected child checkbox values. Bindable via `bind:selected`.
	 * @type {Array<string | number>}
	 */
	export let selected = [];

	/**
	 * Group legend text rendered via `<AtlLabel isLegend={true}>`.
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
	 * Disables the entire `<fieldset>` and propagates disabled state to all child checkboxes.
	 * @type {boolean}
	 */
	export let disabled = false;

	/**
	 * Propagates read-only state (`aria-readonly="true"` and toggle guard) to all child checkboxes.
	 * @type {boolean}
	 */
	export let readonly = false;

	/**
	 * Applies group error state (exempting disabled and read-only child checkboxes).
	 * @type {boolean}
	 */
	export let error = false;

	/**
	 * Group validation error message displayed below the checkbox items when `error` is active.
	 * @type {string}
	 */
	export let errorMessage = "";

	/**
	 * Layout direction of the grouped checkboxes.
	 * @type {"vertical" | "horizontal"}
	 */
	export let orientation = "vertical";

	/**
	 * Shared `name` attribute inherited by child `<AtlCheckbox>` elements that do not specify their own `name`.
	 * @type {string}
	 */
	export let name = "";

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

	const baseId = createIdScope(id || undefined, "checkbox-group");

	const selectedStore = writable(selected);
	const disabledStore = writable(disabled);
	const readonlyStore = writable(readonly);
	const errorStore = writable(error);
	const nameStore = writable(name);

	$: selectedStore.set(selected);
	$: disabledStore.set(resolvedDisabled);
	$: readonlyStore.set(readonly);
	$: errorStore.set(error);
	$: nameStore.set(name);

	function toggleValue(itemValue, nextChecked) {
		if (resolvedDisabled || readonly || itemValue === undefined) return;
		const current = Array.isArray(selected) ? selected : [];
		const next = nextChecked
			? current.includes(itemValue)
				? current
				: [...current, itemValue]
			: current.filter((item) => item !== itemValue);
		selected = next;
		dispatch("change", next);
	}

	setContext("atl-checkbox-group", {
		selectedStore,
		disabledStore,
		readonlyStore,
		errorStore,
		nameStore,
		toggleValue,
	});

	$: resolvedId = id || baseId;
	$: resolvedDisabled =
		disabled || Boolean(fieldDisabledStore && $fieldDisabledStore);
	$: fieldError = Boolean(fieldStatusStore && $fieldStatusStore === "error");
	$: resolvedOrientation =
		orientation === "horizontal" ? "horizontal" : "vertical";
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
		"atl-checkbox-group",
		`atl-checkbox-group--${resolvedOrientation}`,
		resolvedDisabled && "atl-checkbox-group--disabled",
		readonly && "atl-checkbox-group--readonly",
		isError && "atl-checkbox-group--error",
		$$restProps.class,
	]
		.filter(Boolean)
		.join(" ");
</script>

<fieldset
	bind:this={ref}
	{...$$restProps}
	id={resolvedId}
	class={resolvedClasses}
	disabled={resolvedDisabled}
	aria-describedby={resolvedDescribedBy}
>
	{#if hasLabel}
		{#if $$slots.description}
			<AtlLabel
				isLegend={true}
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
				isLegend={true}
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
			class="atl-checkbox-group__description"
			class:sr-only={visuallyHidden}
		>
			<slot name="description">{description}</slot>
		</div>
	{/if}

	<div class="atl-checkbox-group__items">
		<slot />
	</div>

	{#if hasErrorMessage}
		<div id={errorId} class="atl-checkbox-group__error" role="alert">
			<AtlIcon icon={reportFill} size="16px" />
			<span>{errorMessage}</span>
		</div>
	{/if}
</fieldset>

<style>
	.atl-checkbox-group {
		border: 0;
		padding: 0;
		margin: 0;
		min-inline-size: 0;
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
		font-family: var(--font-family-sans-serif);
	}

	.atl-checkbox-group__items {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
	}

	.atl-checkbox-group--horizontal .atl-checkbox-group__items {
		flex-direction: row;
		flex-wrap: wrap;
		gap: var(--spacing-16);
	}

	.atl-checkbox-group__description {
		font-size: var(--font-size-12);
		line-height: var(--line-height-paragraph);
		color: var(--color-base);
	}

	.atl-checkbox-group__error {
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
