<script>
	/**
	 * Compositional radio button group (`AtlRadioGroup`).
	 *
	 * Coordinates multiple `<AtlRadio value="..." />` children via Svelte 5
	 * reactive context (`"atl-radio-group"`), supporting `bind:selected`,
	 * `orientation` (`"vertical" | "horizontal"`), shared `name` (auto-generated
	 * when omitted for native Arrow-key cycling), `labelPosition`, `disabled`,
	 * `readonly`, `required`, and `error` propagation. Works standalone or
	 * inside `<AtlField isFieldset>`.
	 *
	 * @component
	 */
	import { setContext } from "svelte";
	import { useId } from "../utils/id-scope.js";
	import { getFieldContext } from "../utils/field-context.js";

	const fallbackName = useId("radio-group", $props.id());
	const fieldContext = getFieldContext();

	let {
		selected = $bindable(undefined),
		orientation = "vertical",
		labelPosition = "end",
		disabled = false,
		readonly = false,
		required = false,
		error = false,
		name = "",
		ariaLabel = "",
		ref = $bindable(null),
		class: className = "",
		onchange = undefined,
		children,
		...restProps
	} = $props();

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
		const unsubDisabled = fieldContext.disabled.subscribe((v) => {
			fieldDisabled = Boolean(v);
		});
		const unsubRequired = fieldContext.required.subscribe((v) => {
			fieldRequired = Boolean(v);
		});
		const unsubStatus = fieldContext.status.subscribe((v) => {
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
	const isError = $derived(!isDisabled && !readonly && (error || fieldError));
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

	function selectValue(value) {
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
