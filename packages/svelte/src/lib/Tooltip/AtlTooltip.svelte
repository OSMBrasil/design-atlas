<script lang="ts">
	import type { Snippet } from "svelte";
	import type { IconDefinition } from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";
	import { useId } from "../utils/id-scope.js";

	export type TooltipDirection =
		| "top"
		| "top-start"
		| "top-end"
		| "bottom"
		| "bottom-start"
		| "bottom-end"
		| "left"
		| "left-start"
		| "left-end"
		| "right"
		| "right-start"
		| "right-end";

	export type TooltipVariant = "default" | "definition" | "icon";

	/**
	 * Props for AtlTooltip (unifies Tooltip, TooltipDefinition, and TooltipIcon patterns).
	 */
	export interface AtlTooltipProps {
		/**
		 * Plain-text tooltip message displayed inside the popup.
		 * @default ""
		 * @since 0.1.0
		 */
		text?: string;
		/**
		 * Physical placement direction (`left` and `right` are physical and do not flip in RTL).
		 * @default "bottom"
		 * @since 0.1.0
		 */
		direction?: TooltipDirection;
		/**
		 * Visual trigger pattern: `"default"` (wraps children), `"definition"` (dotted underline term), or `"icon"` (icon-only button trigger).
		 * @default "default"
		 * @since 0.2.0
		 */
		variant?: TooltipVariant;
		/**
		 * Icon definition or name from `@design-atlas/ms-icons` (used when `variant="icon"`).
		 * @default null
		 * @since 0.2.0
		 */
		icon?: IconDefinition | string | null;
		/**
		 * Size of the icon when `variant="icon"`.
		 * @default "20px"
		 * @since 0.2.0
		 */
		iconSize?: string;
		/**
		 * Controls whether the tooltip popup is visible.
		 * @default false
		 * @bindable
		 * @since 0.2.0
		 */
		open?: boolean;
		/**
		 * Disables showing the tooltip on hover, focus, or touch.
		 * @default false
		 * @since 0.2.0
		 */
		disabled?: boolean;
		/**
		 * Delay in milliseconds before showing the tooltip on pointer hover.
		 * @default 300
		 * @since 0.2.0
		 */
		enterDelayMs?: number;
		/**
		 * Custom id for the tooltip popup element. Auto-generated when omitted.
		 * @default ""
		 * @since 0.2.0
		 */
		id?: string;
		/**
		 * Additional CSS classes applied to the root `.atl-tooltip` wrapper.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the trigger element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLElement | null;
		/**
		 * Trigger content (`default` and `definition` variants).
		 * @since 0.2.0
		 */
		children?: Snippet;
		/**
		 * Optional rich tooltip popup content (overrides `text` when provided).
		 * @since 0.2.0
		 */
		content?: Snippet;
		[key: string]: unknown;
	}

	let {
		text = "",
		direction = "bottom",
		variant = "default",
		/** @type {import("@design-atlas/ms-icons").IconDefinition | string | null} */
		icon = null,
		iconSize = "20px",
		open = $bindable(false),
		disabled = false,
		enterDelayMs = 300,
		id = "",
		class: className = "",
		ref = $bindable<HTMLElement | null>(null),
		/** @type {import("svelte").Snippet | undefined} */
		children,
		/** @type {import("svelte").Snippet | undefined} */
		content,
		...restProps
	}: AtlTooltipProps = $props();

	const uid = $props.id();
	const fallbackId = useId("tooltip", uid);
	const tooltipId = $derived(id || fallbackId);
	const hasContent = $derived(Boolean(content) || Boolean(text));
	const isVisible = $derived(open && !disabled && hasContent);

	let isTouch = $state(false);
	let enterTimer: ReturnType<typeof setTimeout> | undefined;

	function clearEnterTimer() {
		if (enterTimer !== undefined) {
			clearTimeout(enterTimer);
			enterTimer = undefined;
		}
	}

	$effect(() => {
		return () => clearEnterTimer();
	});

	function showTooltip() {
		if (disabled) return;
		open = true;
	}

	function hideTooltip() {
		clearEnterTimer();
		open = false;
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (open && event.key === "Escape") {
			hideTooltip();
		}
	}

	function handleDocumentClick(event: MouseEvent) {
		if (open && ref && !ref.contains(event.target as Node)) {
			hideTooltip();
		}
	}

	function handleTouchStart() {
		if (disabled) return;
		isTouch = true;
		showTooltip();
	}

	function handleTouchEnd() {
		isTouch = false;
	}

	function handleMouseEnter() {
		if (isTouch || disabled) return;
		clearEnterTimer();
		if (enterDelayMs > 0) {
			enterTimer = setTimeout(() => {
				enterTimer = undefined;
				showTooltip();
			}, enterDelayMs);
		} else {
			showTooltip();
		}
	}

	function handleMouseLeave() {
		if (!isTouch) hideTooltip();
	}

	function handleFocus() {
		if (!isTouch) showTooltip();
	}

	function handleBlur() {
		if (!isTouch) hideTooltip();
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} onclick={handleDocumentClick} />

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="atl-tooltip {className}"
	onmouseenter={handleMouseEnter}
	onmouseleave={handleMouseLeave}
>
	{#if variant === "definition" || variant === "icon"}
		<button
			{...restProps}
			bind:this={ref}
			type="button"
			class="atl-tooltip__trigger"
			class:atl-tooltip__trigger--definition={variant === "definition"}
			class:atl-tooltip__trigger--icon={variant === "icon"}
			{disabled}
			onfocusin={handleFocus}
			onfocusout={handleBlur}
			ontouchstart={handleTouchStart}
			ontouchend={handleTouchEnd}
			aria-describedby={isVisible ? tooltipId : undefined}
			aria-label={variant === "icon" && !restProps["aria-label"] ? text || undefined : (restProps["aria-label"] as string | undefined)}
		>
			{#if variant === "icon" && icon}
				<AtlIcon {icon} size={iconSize} />
			{:else}
				{@render children?.()}
			{/if}
		</button>
	{:else}
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<span
			{...restProps}
			bind:this={ref}
			class="atl-tooltip__trigger"
			onfocusin={handleFocus}
			onfocusout={handleBlur}
			ontouchstart={handleTouchStart}
			ontouchend={handleTouchEnd}
			aria-describedby={isVisible ? tooltipId : undefined}
			tabindex={disabled ? undefined : 0}
		>
			{@render children?.()}
		</span>
	{/if}

	{#if isVisible}
		<span
			id={tooltipId}
			role="tooltip"
			class="atl-tooltip__content atl-tooltip__content--{direction}"
		>
			{#if content}
				{@render content()}
			{:else}
				{text}
			{/if}
		</span>
	{/if}
</div>

<style>
	.atl-tooltip {
		position: relative;
		display: inline-block;

		& .atl-tooltip__trigger {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			cursor: var(--cursor-pointer);
			border-radius: var(--border-radius-4);

			&:focus-visible {
				outline: 2px solid var(--border-color-focus);
				outline-offset: 2px;
			}
		}

		& .atl-tooltip__trigger--definition {
			padding: 0;
			border: none;
			border-block-end: 1px dotted var(--border-color-base);
			border-radius: 0;
			background: transparent;
			color: inherit;
			font: inherit;
		}

		& .atl-tooltip__trigger--icon {
			padding: var(--spacing-4);
			border: none;
			background: transparent;
			color: var(--color-base);

			&:hover:not(:disabled) {
				background-color: var(--bgn-surface-hover);
			}

			&:disabled {
				opacity: var(--opacity-50);
				cursor: var(--cursor-not-allowed);
			}
		}

		& .atl-tooltip__content {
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
			opacity: var(--opacity-100);
			transition: opacity 0.2s ease;
			pointer-events: auto;

			&.atl-tooltip__content--top {
				bottom: 100%;
				left: 50%;
				transform: translateX(-50%) translateY(calc(-1 * var(--spacing-8)));
			}

			&.atl-tooltip__content--top-start {
				bottom: 100%;
				left: 0;
				transform: translateY(calc(-1 * var(--spacing-8)));
			}

			&.atl-tooltip__content--top-end {
				bottom: 100%;
				right: 0;
				transform: translateY(calc(-1 * var(--spacing-8)));
			}

			&.atl-tooltip__content--bottom {
				top: 100%;
				left: 50%;
				transform: translateX(-50%) translateY(var(--spacing-8));
			}

			&.atl-tooltip__content--bottom-start {
				top: 100%;
				left: 0;
				transform: translateY(var(--spacing-8));
			}

			&.atl-tooltip__content--bottom-end {
				top: 100%;
				right: 0;
				transform: translateY(var(--spacing-8));
			}

			&.atl-tooltip__content--left {
				top: 50%;
				right: 100%;
				transform: translateY(-50%) translateX(calc(-1 * var(--spacing-8)));
			}

			&.atl-tooltip__content--left-start {
				top: 0;
				right: 100%;
				transform: translateX(calc(-1 * var(--spacing-8)));
			}

			&.atl-tooltip__content--left-end {
				bottom: 0;
				right: 100%;
				transform: translateX(calc(-1 * var(--spacing-8)));
			}

			&.atl-tooltip__content--right {
				top: 50%;
				left: 100%;
				transform: translateY(-50%) translateX(var(--spacing-8));
			}

			&.atl-tooltip__content--right-start {
				top: 0;
				left: 100%;
				transform: translateX(var(--spacing-8));
			}

			&.atl-tooltip__content--right-end {
				bottom: 0;
				left: 100%;
				transform: translateX(var(--spacing-8));
			}
		}
	}
</style>
