<script lang="ts">
	/**
	 * Accessible form label or fieldset legend (`AtlLabel`).
	 *
	 * Renders a `<div class="atl-label">` containing a `<label for={...}>` by
	 * default, or a semantic `<legend class="atl-label">` (with no `for`
	 * attribute) when `isLegend` is `true`. Supports an optional leading icon
	 * from `@design-atlas/ms-icons`, localized `(optional)` indicator via
	 * `AtlLocaleProvider`, visually-hidden `.sr-only` mode, and helper
	 * description text or snippet markup.
	 *
	 * @component
	 */
	import type { Snippet } from "svelte";
	import AtlIcon from "../AtlIcon.svelte";
	import { getAtlLocale } from "../i18n/messages.js";

	interface AtlLabelProps {
		id?: string;
		inputId?: string;
		descriptionId?: string;
		label?: string;
		icon?: unknown;
		optional?: boolean;
		optionalText?: string;
		/** @deprecated Use `optionalText` instead. */
		optionalLabel?: string;
		visuallyHidden?: boolean;
		isLegend?: boolean;
		disabled?: boolean;
		description?: string | Snippet;
		ref?: HTMLDivElement | HTMLLegendElement | null;
		class?: string;
		children?: Snippet;
		[key: string]: unknown;
	}

	const atlLocale = getAtlLocale();

	let {
		id = "",
		inputId = "",
		descriptionId = "",
		label = "",
		icon = "",
		optional = false,
		optionalText = "",
		optionalLabel = "",
		visuallyHidden = false,
		isLegend = false,
		disabled = false,
		description = "",
		ref = $bindable(null),
		class: className = "",
		children,
		...restProps
	}: AtlLabelProps = $props();

	const resolvedOptionalLabel = $derived(
		optionalText || optionalLabel || atlLocale.messages.label.optional,
	);
	const resolvedFor = $derived(inputId || id || undefined);
	const hasDescription = $derived(Boolean(description));
	const rootClass = $derived(
		[
			"atl-label",
			disabled && "disabled",
			visuallyHidden && "sr-only",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);
</script>

{#if isLegend}
	<legend bind:this={ref} {...restProps} class={rootClass}>
		<span class="atl-label__text">
			{#if icon}
				<span class="atl-label__icon" aria-hidden="true"
					><AtlIcon {icon} size="1rem" /></span
				>
			{/if}
			{#if children}
				{@render children()}
			{:else}
				{label}
			{/if}
			{#if optional}
				<span class="atl-label__optional">{resolvedOptionalLabel}</span>
			{/if}
		</span>

		{#if hasDescription}
			<span
				id={descriptionId || undefined}
				class="atl-label__description"
			>
				{#if typeof description === "function"}
					{@render description()}
				{:else}
					{description}
				{/if}
			</span>
		{/if}
	</legend>
{:else}
	<div bind:this={ref} {...restProps} class={rootClass}>
		<label class="atl-label__text" for={resolvedFor}>
			{#if icon}
				<span class="atl-label__icon" aria-hidden="true"
					><AtlIcon {icon} size="1rem" /></span
				>
			{/if}
			{#if children}
				{@render children()}
			{:else}
				{label}
			{/if}
			{#if optional}
				<span class="atl-label__optional">{resolvedOptionalLabel}</span>
			{/if}
		</label>

		{#if hasDescription}
			<div id={descriptionId || undefined} class="atl-label__description">
				{#if typeof description === "function"}
					{@render description()}
				{:else}
					{description}
				{/if}
			</div>
		{/if}
	</div>
{/if}

<style>
	.atl-label {
		display: flex;
		flex-direction: column;
		gap: 0.125rem;
		width: fit-content;
		color: var(--color-emphasized);
		padding: 0;
		margin: 0;
		border: 0;

		&.disabled {
			opacity: var(--opacity-50);
			cursor: not-allowed;
		}

		&.sr-only {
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

		& .atl-label__text {
			display: inline-flex;
			align-items: center;
			font-size: var(--font-size-16);
			font-weight: var(--font-weight-semibold);
			line-height: var(--line-height-label);
			color: var(--color-emphasized);
		}

		& .atl-label__icon {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			width: var(--size-16);
			height: var(--size-16);
			flex-shrink: 0;
		}

		& .atl-label__optional {
			color: var(--color-base);
			font-weight: var(--font-weight-light);
			line-height: var(--line-height-label);
			margin-inline-start: var(--spacing-4);
		}

		& .atl-label__description {
			font-size: var(--font-size-12);
			font-weight: var(--font-weight-regular);
			line-height: var(--line-height-paragraph);
			color: var(--color-base);
		}
	}
</style>
