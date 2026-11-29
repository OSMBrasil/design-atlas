<script lang="ts">
	/**
	 * Compositional radio button group (`AtlRadioGroup`).
	 *
	 * Coordinates multiple `<AtlRadio value="..." />` children via Svelte 5
	 * reactive context (`"atl-radio-group"`), supporting `bind:selected`,
	 * `orientation` (`"vertical" | "horizontal"`), shared `name` (auto-generated
	 * when omitted for native Arrow-key cycling), `labelPosition`, `disabled`,
	 * `readonly`, `required`, and `invalid` propagation. Works standalone or
	 * inside `<AtlField isFieldset>`.
	 *
	 * @component
	 */
	import { setContext, type Snippet } from "svelte";
	import { useId } from "../utils/id-scope.js";
	import { getFieldContext } from "../utils/field-context.js";

	interface AtlRadioGroupProps {
		selected?: unknown;
		orientation?: "vertical" | "horizontal";
		labelPosition?: "start" | "end";
		disabled?: boolean;
		readonly?: boolean;
		required?: boolean;
		invalid?: boolean;
		/** @deprecated Use `invalid` instead. */
		error?: boolean;
		name?: string;
		ariaLabel?: string;
		ref?: HTMLDivElement | null;
		class?: string;
		onchange?: (selected: unknown) => void;
		children?: Snippet;
		[key: string]: unknown;
	}

	const fallbackName = useId("radio-group", $props.id());
	const fieldContext = getFieldContext();

	let {
		selected = $bindable(undefined),
		orientation = "vertical",
		labelPosition = "end",
		disabled = false,
		readonly = false,
		required = false,
		invalid = false,
		error = false,
		name = "",
		ariaLabel = "",
		ref = $bindable(null),
		class: className = "",
		onchange = undefined,
		children,
		...restProps
	}: AtlRadioGroupProps = $props();

	let fieldDisabled = $state(false);
	let fieldRequired = $state(false);
	let fieldError = $state(false);

	$effect(() => {
		if (!fieldContext) {
			fieldDisabled = false;
			fieldRequired = false;
			fieldError = false;
			return;
		}
		const unsubDisabled = fieldContext.disabled.subscribe((v: unknown) => {
			fieldDisabled = Boolean(v);
		});
		const unsubRequired = fieldContext.required.subscribe((v: unknown) => {
			fieldRequired = Boolean(v);
		});
		const unsubStatus = fieldContext.status.subscribe((v: unknown) => {
			fieldError = v === "error";
		});
		return () => {
			unsubDisabled();
			unsubRequired();
			unsubStatus();
		};
	});

	const resolvedName = $derived(name || fallbackName);
	const isDisabled = $derived(disabled || fieldDisabled);
	const isRequired = $derived(required || fieldRequired);
	const isError = $derived(
		!isDisabled && !readonly && (invalid || error || fieldError),
	);
	const isHorizontal = $derived(orientation === "horizontal");
	const resolvedLabelPosition = $derived(
		labelPosition === "start" ? "start" : "end",
	);
	const rootClass = $derived(
		[
			"atl-radio-group",
			isHorizontal && "atl-radio-group--horizontal",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);

	function selectValue(value: unknown) {
		if (selected === value) return;
		selected = value;
		onchange?.(value);
	}

	setContext("atl-radio-group", {
		get selected() {
			return selected;
		},
		get name() {
			return resolvedName;
		},
		get disabled() {
			return isDisabled;
		},
		get readonly() {
			return readonly;
		},
		get required() {
			return isRequired;
		},
		get error() {
			return isError;
		},
		get labelPosition() {
			return resolvedLabelPosition;
		},
		selectValue,
	});
</script>

<div
	bind:this={ref}
	{...restProps}
	class={rootClass}
	role="radiogroup"
	aria-label={ariaLabel || undefined}
	aria-orientation={orientation}
>
	{@render children?.()}
</div>

<style>
	.atl-radio-group {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
		padding-block-start: var(--spacing-8);

		&.atl-radio-group--horizontal {
			flex-direction: row;
			flex-wrap: wrap;
			gap: var(--spacing-16);
		}
	}
</style>
