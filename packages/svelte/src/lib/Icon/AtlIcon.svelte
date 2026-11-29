<script lang="ts">
	import { icons, type IconDefinition } from "@design-atlas/ms-icons";

	/**
	 * Props for AtlIcon.
	 */
	export interface AtlIconProps {
		/**
		 * IconDefinition from `@design-atlas/ms-icons` or its string name (e.g. `"info"`, `"info-fill"`).
		 * Passing raw HTML/SVG strings is deprecated and kept temporarily for backwards compatibility.
		 * @default null
		 * @since 0.1.0
		 */
		icon?: IconDefinition | string | null;
		/**
		 * Width and height CSS size (e.g. `"1.5rem"`, `"20px"`, `"1em"`).
		 * @default "1.5rem"
		 * @since 0.1.0
		 */
		size?: string;
		/**
		 * Accessible label (`aria-label`). When non-empty, sets `role="img"`; when empty, marks the icon `aria-hidden="true"`.
		 * @default ""
		 * @since 0.1.0
		 */
		label?: string;
		/**
		 * Additional CSS classes applied to the root SVG or legacy span element.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Additional CSS classes.
		 * @default ""
		 * @deprecated Use `class` instead.
		 * @since 0.1.0
		 */
		className?: string;
		/**
		 * Reference to the underlying `<svg>` (or legacy `<span>`) element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: SVGSVGElement | HTMLSpanElement | null;
		[key: string]: unknown;
	}

	let {
		/** @type {import("@design-atlas/ms-icons").IconDefinition | string | null} */
		icon = null,
		size = "1.5rem",
		label = "",
		class: extraClass = "",
		className = "",
		ref = $bindable<SVGSVGElement | HTMLSpanElement | null>(null),
		...restProps
	}: AtlIconProps = $props();

	let warnedRawHtml = false;

	const isRawHtml = $derived(typeof icon === "string" && icon.trim().startsWith("<"));
	const mergedClass = $derived(`${extraClass} ${className}`.trim());

	$effect(() => {
		if (isRawHtml && !warnedRawHtml && typeof console !== "undefined") {
			warnedRawHtml = true;
			console.warn(
				"[Design Atlas] Passing raw HTML/SVG strings to `icon` is deprecated. Pass an IconDefinition or icon name from `@design-atlas/ms-icons` instead.",
			);
		}
	});

	const resolvedDef = $derived(
		!icon || isRawHtml
			? null
			: typeof icon === "string"
				? icons[icon] ?? null
				: icon,
	);
</script>

{#if resolvedDef}
	<svg
		{...restProps}
		bind:this={ref}
		xmlns="http://www.w3.org/2000/svg"
		viewBox={resolvedDef.viewBox}
		width={size}
		height={size}
		fill="currentColor"
		class={`atl-icon ${resolvedDef.rtlMirror ? "atl-icon--mirror" : ""} ${mergedClass}`.trim()}
		role={label ? "img" : undefined}
		aria-label={label || undefined}
		aria-hidden={label ? undefined : "true"}
		focusable={label ? undefined : "false"}
	>
		{@html resolvedDef.body}
	</svg>
{:else if isRawHtml && typeof icon === "string"}
	<span
		{...restProps}
		bind:this={ref}
		class={`atl-icon atl-icon--legacy ${mergedClass}`.trim()}
		style={`width: ${size}; height: ${size};`}
		aria-hidden={label ? undefined : "true"}
		role={label ? "img" : undefined}
		aria-label={label || undefined}
	>
		{@html icon}
	</span>
{/if}

<style>
	.atl-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		vertical-align: middle;
	}

	:global([dir="rtl"]) .atl-icon--mirror {
		transform: scaleX(-1);
	}
</style>
