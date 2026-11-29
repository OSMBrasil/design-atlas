<script lang="ts">
	/**
	 * Compositional checkbox group (`AtlCheckboxGroup`).
	 *
	 * Coordinates multiple `<AtlCheckbox value="..." />` children via Svelte 5
	 * reactive context (`"atl-checkbox-group"`), supporting `bind:selected`,
	 * `orientation` (`"vertical" | "horizontal"`), shared `name`, `disabled`,
	 * `readonly`, and `invalid` propagation. Works standalone or inside
	 * `<AtlField isFieldset>`.
	 *
	 * @component
	 */
	import { setContext, type Snippet } from "svelte";
	import { getFieldContext } from "../utils/field-context.js";

	interface AtlCheckboxGroupProps {
		selected?: unknown[];
		orientation?: "vertical" | "horizontal";
		disabled?: boolean;
		readonly?: boolean;
		invalid?: boolean;
		/** @deprecated Use `invalid` instead. */
		error?: boolean;
		name?: string;
		ariaLabel?: string;
		ref?: HTMLDivElement | null;
		class?: string;
		onchange?: (selected: unknown[]) => void;
		children?: Snippet;
		[key: string]: unknown;
	}

	const fieldContext = getFieldContext();

	let {
		selected = $bindable([]),
		orientation = "vertical",
		disabled = false,
		readonly = false,
		invalid = false,
		error = false,
		name = "",
		ariaLabel = "",
		ref = $bindable(null),
		class: className = "",
		onchange = undefined,
		children,
		...restProps
	}: AtlCheckboxGroupProps = $props();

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

	const isDisabled = $derived(disabled || fieldDisabled);
	const isError = $derived(
		!isDisabled && !readonly && (invalid || error || fieldError),
	);
	const isHorizontal = $derived(orientation === "horizontal");
	const rootClass = $derived(
		[
			"atl-checkbox-group",
			isHorizontal && "atl-checkbox-group--horizontal",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);

	function toggleValue(value: unknown, checked: boolean) {
		const current = Array.isArray(selected) ? selected : [];
		const next = checked
			? current.includes(value)
				? current
				: [...current, value]
			: current.filter((item) => item !== value);
		selected = next;
		onchange?.(next);
	}

	setContext("atl-checkbox-group", {
		get selected() {
			return selected;
		},
		get disabled() {
			return isDisabled;
		},
		get readonly() {
			return readonly;
		},
		get error() {
			return isError;
		},
		get name() {
			return name;
		},
		toggleValue,
	});
</script>

<div
	bind:this={ref}
	{...restProps}
	class={rootClass}
	role="group"
	aria-label={ariaLabel || undefined}
>
	{@render children?.()}
</div>

<style>
	.atl-checkbox-group {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
		padding-block-start: var(--spacing-8);

		&.atl-checkbox-group--horizontal {
			flex-direction: row;
			flex-wrap: wrap;
			gap: var(--spacing-16);
		}
	}
</style>
