<script lang="ts">
	/**
	 * Overflow text clipping (`AtlTruncate`).
	 *
	 * Clips text that exceeds its container with an ellipsis at the end
	 * (`clamp="end"`) or at the front (`clamp="front"`, single line only), or
	 * clamps it to a number of lines (`lines > 1`, end clamp only). Clipped
	 * text can be revealed through a tooltip on hover and focus
	 * (`reveal="tooltip"`) or an expand/collapse button (`reveal="expand"`).
	 * Content is wrapped in `<bdi>` for bidi isolation. For the same clipping
	 * on any element without wrapper markup, use the `truncate` action.
	 *
	 * @component
	 */
	import type { Snippet } from "svelte";
	import AtlButton from "../Button/AtlButton.svelte";
	import { truncate } from "./truncate.js";
	import { useId } from "../utils/id-scope.js";
	import { getAtlLocale } from "../i18n/messages.js";

	interface AtlTruncateProps {
		/**
		 * Side where text is clipped with an ellipsis (`"front"` is single-line only).
		 * @default "end"
		 * @since 0.1.0
		 */
		clamp?: "end" | "front";
		/**
		 * Maximum number of visible lines before clipping.
		 * @default 1
		 * @since 0.1.0
		 */
		lines?: number;
		/**
		 * HTML tag used for the text wrapper element.
		 * @default "p"
		 * @since 0.1.0
		 */
		tag?: string;
		/**
		 * Strategy for revealing clipped text (`"none"`, `"tooltip"`, or `"expand"`).
		 * @default "none"
		 * @since 0.1.0
		 */
		reveal?: "none" | "tooltip" | "expand";
		/**
		 * Whether truncated text is currently expanded when `reveal="expand"`.
		 * @bindable
		 * @default false
		 * @since 0.1.0
		 */
		expanded?: boolean;
		/**
		 * Label for the expand toggle button; defaults to `AtlLocaleProvider` (`truncate.expand`).
		 * @default ""
		 * @since 0.1.0
		 */
		expandText?: string;
		/**
		 * Label for the collapse toggle button; defaults to `AtlLocaleProvider` (`truncate.collapse`).
		 * @default ""
		 * @since 0.1.0
		 */
		collapseText?: string;
		/**
		 * Label for the expand toggle button.
		 * @deprecated Use `expandText` instead.
		 * @default ""
		 * @since 0.1.0
		 */
		expandLabel?: string;
		/**
		 * Label for the collapse toggle button.
		 * @deprecated Use `collapseText` instead.
		 * @default ""
		 * @since 0.1.0
		 */
		collapseLabel?: string;
		/**
		 * Placement of the reveal tooltip when `reveal="tooltip"`.
		 * @default "top"
		 * @since 0.1.0
		 */
		tooltipAlign?: string;
		/**
		 * Base ID for the component and tooltip; auto-generated via `$props.id()` when omitted.
		 * @default ""
		 * @since 0.1.0
		 */
		id?: string;
		/**
		 * Reference to the root wrapper element.
		 * @bindable
		 * @default null
		 * @since 0.1.0
		 */
		ref?: HTMLElement | null;
		/**
		 * Additional CSS classes merged onto the root element.
		 * @default ""
		 * @since 0.1.0
		 */
		class?: string;
		/**
		 * Text content to truncate.
		 * @since 0.1.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	const uid = $props.id();
	const atlLocale = getAtlLocale();
	const fallbackId = useId("truncate", uid);

	const VALID_ALIGNS = new Set<string>([
		"top",
		"top-start",
		"top-end",
		"bottom",
		"bottom-start",
		"bottom-end",
		"left",
		"left-start",
		"left-end",
		"right",
		"right-start",
		"right-end",
	]);

	let {
		clamp = "end",
		lines = 1,
		tag = "p",
		reveal = "none",
		expanded = $bindable(false),
		expandText = "",
		collapseText = "",
		expandLabel = "",
		collapseLabel = "",
		tooltipAlign = "top",
		id = "",
		ref = $bindable(null),
		class: className = "",
		children,
		...restProps
	}: AtlTruncateProps = $props();

	let textEl = $state<HTMLElement | null>(null);
	let isTruncated = $state(false);
	let tooltipVisible = $state(false);
	let fullText = $state("");

	const resolvedId = $derived(id || fallbackId);
	const tooltipId = $derived(`${resolvedId}-tooltip`);
	const normalizedLines = $derived(Math.max(1, Math.floor(Number(lines) || 1)));
	const effectiveClamp = $derived(
		clamp === "front" && normalizedLines === 1 ? "front" : "end",
	);
	const isExpanded = $derived(reveal === "expand" && Boolean(expanded));
	const resolvedExpandLabel = $derived(
		expandText || expandLabel || atlLocale.messages.truncate.expand,
	);
	const resolvedCollapseLabel = $derived(
		collapseText || collapseLabel || atlLocale.messages.truncate.collapse,
	);
	const resolvedAlign = $derived(
		VALID_ALIGNS.has(tooltipAlign) ? tooltipAlign : "top",
	);
	const rootClasses = $derived(
		[
			"atl-truncate",
			reveal === "tooltip" && "atl-truncate--tooltip",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);

	function measure() {
		if (!textEl) return;
		fullText = textEl.textContent || "";
		isTruncated = isExpanded
			? false
			: normalizedLines > 1
				? textEl.scrollHeight > textEl.clientHeight
				: textEl.scrollWidth > textEl.clientWidth;
	}

	$effect(() => {
		if (!isTruncated || reveal !== "tooltip") {
			tooltipVisible = false;
		}
	});

	$effect(() => {
		// Re-measure when layout-affecting props or textEl change
		void effectiveClamp;
		void normalizedLines;
		void isExpanded;
		if (!textEl) return;
		measure();
		if (typeof ResizeObserver === "undefined") return;
		const observer = new ResizeObserver(measure);
		observer.observe(textEl);
		return () => observer.disconnect();
	});

	function showTooltip() {
		if (reveal === "tooltip" && isTruncated) tooltipVisible = true;
	}

	function hideTooltip() {
		tooltipVisible = false;
	}

	function handleKeyDown(event) {
		if (event.key === "Escape") hideTooltip();
	}

	function handleExpandClick() {
		expanded = !expanded;
	}
</script>

<svelte:element
	this={tag}
	bind:this={ref}
	{...restProps}
	class={rootClasses}
>
	<!-- svelte-ignore a11y_no_static_element_interactions a11y_no_noninteractive_tabindex -->
	<svelte:element
		this={tag === "div" ? "div" : "span"}
		bind:this={textEl}
		class="atl-truncate__text"
		use:truncate={{
			clamp: effectiveClamp,
			lines: normalizedLines,
			disabled: isExpanded,
		}}
		tabindex={reveal === "tooltip" && isTruncated ? 0 : undefined}
		aria-describedby={tooltipVisible ? tooltipId : undefined}
		onmouseenter={showTooltip}
		onmouseleave={hideTooltip}
		onfocus={showTooltip}
		onblur={hideTooltip}
		onkeydown={handleKeyDown}
	><bdi>{@render children?.()}</bdi></svelte:element>

	{#if reveal === "tooltip" && tooltipVisible}
		<span
			id={tooltipId}
			role="tooltip"
			class="atl-truncate__tooltip atl-truncate__tooltip--{resolvedAlign}"
		>
			{fullText}
		</span>
	{/if}

	{#if reveal === "expand" && (isTruncated || isExpanded)}
		<span class="atl-truncate__toggle">
			<AtlButton kind="ghost" onclick={handleExpandClick}>
				{isExpanded ? resolvedCollapseLabel : resolvedExpandLabel}
			</AtlButton>
		</span>
	{/if}
</svelte:element>

<style>
	.atl-truncate {
		min-width: 0;
		max-width: 100%;
	}

	.atl-truncate__text :global(p) {
		white-space: inherit;
	}

	.atl-truncate--tooltip {
		position: relative;
	}

	.atl-truncate__text:focus-visible {
		outline: var(--border-width-2) solid var(--border-color-focus);
		outline-offset: var(--border-width-2);
	}

	.atl-truncate__toggle {
		display: block;
		margin-block-start: var(--spacing-4);
	}

	.atl-truncate__tooltip {
		position: absolute;
		z-index: 10;
		width: max-content;
		max-width: var(--dimension-240);
		padding: var(--spacing-8) var(--spacing-4);
		background-color: var(--color-base);
		color: var(--color-inverse);
		font-family: var(--font-family-sans-serif);
		font-size: var(--font-size-12);
		font-weight: var(--font-weight-regular);
		line-height: var(--line-height-paragraph);
		white-space: normal;
		word-wrap: break-word;
		border-radius: var(--border-radius-4);
		pointer-events: none;

		&.atl-truncate__tooltip--top {
			bottom: 100%;
			left: 50%;
			transform: translateX(-50%) translateY(calc(-1 * var(--spacing-8)));
		}

		&.atl-truncate__tooltip--top-start {
			bottom: 100%;
			left: 0;
			transform: translateY(calc(-1 * var(--spacing-8)));
		}

		&.atl-truncate__tooltip--top-end {
			bottom: 100%;
			right: 0;
			transform: translateY(calc(-1 * var(--spacing-8)));
		}

		&.atl-truncate__tooltip--bottom {
			top: 100%;
			left: 50%;
			transform: translateX(-50%) translateY(var(--spacing-8));
		}

		&.atl-truncate__tooltip--bottom-start {
			top: 100%;
			left: 0;
			transform: translateY(var(--spacing-8));
		}

		&.atl-truncate__tooltip--bottom-end {
			top: 100%;
			right: 0;
			transform: translateY(var(--spacing-8));
		}

		&.atl-truncate__tooltip--left {
			top: 50%;
			right: 100%;
			transform: translateY(-50%) translateX(calc(-1 * var(--spacing-8)));
		}

		&.atl-truncate__tooltip--left-start {
			top: 0;
			right: 100%;
			transform: translateX(calc(-1 * var(--spacing-8)));
		}

		&.atl-truncate__tooltip--left-end {
			bottom: 0;
			right: 100%;
			transform: translateX(calc(-1 * var(--spacing-8)));
		}

		&.atl-truncate__tooltip--right {
			top: 50%;
			left: 100%;
			transform: translateY(-50%) translateX(var(--spacing-8));
		}

		&.atl-truncate__tooltip--right-start {
			top: 0;
			left: 100%;
			transform: translateX(var(--spacing-8));
		}

		&.atl-truncate__tooltip--right-end {
			bottom: 0;
			left: 100%;
			transform: translateX(var(--spacing-8));
		}
	}
</style>
