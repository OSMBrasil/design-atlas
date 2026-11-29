<script>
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
	 * @slot default - Text or inline markup to clip (wrapped in `<bdi>`).
	 */
	import { onMount, onDestroy, afterUpdate } from "svelte";
	import AtlButton from "../Button/AtlButton.svelte";
	import { truncate } from "./truncate.js";
	import { useId } from "../utils/id-scope.js";
	import { getAtlLocale } from "../i18n/messages.js";

	const atlLocale = getAtlLocale();
	const fallbackId = useId("truncate");

	const VALID_ALIGNS = new Set([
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

	/**
	 * Which side of the text is clipped. `"front"` keeps the end of the text
	 * visible and only takes effect when `lines` is `1`.
	 * @type {"end" | "front"}
	 */
	export let clamp = "end";

	/**
	 * Number of visible lines before truncating. Values above `1` use
	 * multiline mode (end clamp only, regardless of `clamp`).
	 * @type {number}
	 */
	export let lines = 1;

	/**
	 * Tag name of the wrapping element. Use `"div"` when the content is itself
	 * a block element (paragraphs cannot nest), or `"span"` for inline use
	 * inside a block ancestor with a constrained width.
	 * @type {keyof HTMLElementTagNameMap}
	 */
	export let tag = "p";

	/**
	 * How clipped text is revealed. `"tooltip"` shows the full text in a
	 * tooltip on hover and focus and makes the text focusable while clipped;
	 * `"expand"` adds a button that removes the clamp; `"none"` only clips.
	 * @type {"none" | "tooltip" | "expand"}
	 */
	export let reveal = "none";

	/**
	 * Expanded state showing the full text. Bindable via `bind:expanded`.
	 * Only applies when `reveal` is `"expand"`.
	 * @type {boolean} [expanded=false]
	 */
	export let expanded = false;

	/**
	 * Label of the button that shows the full text (falls back to the
	 * `truncate.expand` locale message, `"View more"` in English).
	 * Only applies when `reveal` is `"expand"`.
	 * @type {string}
	 */
	export let expandLabel = "";

	/**
	 * Label of the button that clamps the text again (falls back to the
	 * `truncate.collapse` locale message, `"View less"` in English).
	 * Only applies when `reveal` is `"expand"`.
	 * @type {string}
	 */
	export let collapseLabel = "";

	/**
	 * Tooltip placement in floating-ui form: the side, then `start` or `end`
	 * along it. `left` and `right` are physical and do not flip in RTL.
	 * Only applies when `reveal` is `"tooltip"`.
	 * @type {"top" | "top-start" | "top-end" | "bottom" | "bottom-start" | "bottom-end" | "left" | "left-start" | "left-end" | "right" | "right-start" | "right-end"}
	 */
	export let tooltipAlign = "top";

	/**
	 * Unique ID base for the tooltip element (auto-generated via
	 * `useId("truncate")` when omitted).
	 * @type {string}
	 */
	export let id = "";

	/**
	 * Bindable reference to the wrapping element rendered with `tag`.
	 * @type {HTMLElement | null}
	 */
	export let ref = null;

	let textEl = null;
	let isTruncated = false;
	let tooltipVisible = false;
	let fullText = "";
	let observer = null;

	$: resolvedId = id || fallbackId;
	$: tooltipId = `${resolvedId}-tooltip`;
	$: normalizedLines = Math.max(1, Math.floor(Number(lines) || 1));
	$: effectiveClamp =
		clamp === "front" && normalizedLines === 1 ? "front" : "end";
	$: isExpanded = reveal === "expand" && Boolean(expanded);
	$: resolvedExpandLabel = expandLabel || atlLocale.messages.truncate.expand;
	$: resolvedCollapseLabel =
		collapseLabel || atlLocale.messages.truncate.collapse;
	$: resolvedAlign = VALID_ALIGNS.has(tooltipAlign) ? tooltipAlign : "top";
	$: rootClasses = [
		"atl-truncate",
		reveal === "tooltip" && "atl-truncate--tooltip",
		$$restProps.class,
	]
		.filter(Boolean)
		.join(" ");

	$: if (!isTruncated || reveal !== "tooltip") tooltipVisible = false;

	function measure() {
		if (!textEl) return;
		fullText = textEl.textContent || "";
		isTruncated = isExpanded
			? false
			: normalizedLines > 1
				? textEl.scrollHeight > textEl.clientHeight
				: textEl.scrollWidth > textEl.clientWidth;
	}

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

	onMount(() => {
		measure();
		if (typeof ResizeObserver !== "undefined" && textEl) {
			observer = new ResizeObserver(measure);
			observer.observe(textEl);
		}
	});

	afterUpdate(measure);

	onDestroy(() => {
		observer?.disconnect();
	});
</script>

<svelte:element
	this={tag}
	bind:this={ref}
	{...$$restProps}
	class={rootClasses}
	on:mouseenter
	on:mouseleave
>
	<!-- svelte-ignore a11y-no-static-element-interactions a11y-no-noninteractive-tabindex -->
	<span
		bind:this={textEl}
		class="atl-truncate__text"
		use:truncate={{
			clamp: effectiveClamp,
			lines: normalizedLines,
			disabled: isExpanded,
		}}
		tabindex={reveal === "tooltip" && isTruncated ? 0 : undefined}
		aria-describedby={tooltipVisible ? tooltipId : undefined}
		on:mouseenter={showTooltip}
		on:mouseleave={hideTooltip}
		on:focus={showTooltip}
		on:blur={hideTooltip}
		on:keydown={handleKeyDown}
	><bdi><slot /></bdi></span>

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
			<AtlButton kind="ghost" on:click={handleExpandClick}>
				{isExpanded ? resolvedCollapseLabel : resolvedExpandLabel}
			</AtlButton>
		</span>
	{/if}
</svelte:element>

<style>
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