<script>
	/**
	 * Contextual message for feedback, status updates, and guidance (`AtlMessage`).
	 *
	 * Supports five semantic kinds (`neutral`, `info`, `success`, `warning`, `error`) in
	 * both boxed callout and compact `inline` layouts (such as form field
	 * validation), plus optional user dismissal (`AtlCloseButton`), `fadeIn`, and
	 * auto-dismiss `timeout` (with mandatory built-in pause on pointer hover or focus).
	 *
	 * @component
	 * @slot title - Custom heading markup (falls back to the `title` prop; omitted when `inline` or `hideTitle` is `true`).
	 * @slot default - Main message body content (falls back to the `subtitle` prop).
	 * @event {CustomEvent<{ timeout: boolean }>} close - Cancelable event dispatched before the message closes (via `AtlCloseButton` or `timeout`).
	 */
	import { createEventDispatcher, onDestroy } from "svelte";
	import { fade } from "svelte/transition";
	import {
		infoFill,
		checkCircleFill,
		warningFill,
		reportFill,
	} from "@design-atlas/ms-icons";
	import AtlIcon from "../AtlIcon.svelte";
	import AtlCloseButton from "../Button/AtlCloseButton.svelte";

	const dispatch = createEventDispatcher();
	const DEFAULT_TIMEOUT_MS = 4000;

	/**
	 * Semantic visual style and icon of the message.
	 * @type {"neutral" | "info" | "success" | "warning" | "error"}
	 */
	export let kind = "info";

	/**
	 * Renders a compact, borderless single-line message without a title or close button (e.g. form validation).
	 * @type {boolean}
	 */
	export let inline = false;

	/**
	 * Controls visibility of the message (`bind:open`).
	 * @type {boolean}
	 */
	export let open = true;

	/**
	 * Optional heading text displayed above the message body (ignored when `inline` or `hideTitle` is `true`).
	 * @type {string}
	 */
	export let title = "";

	/**
	 * Hides the heading block even when `title` or `slot="title"` is provided.
	 * @type {boolean}
	 */
	export let hideTitle = false;

	/**
	 * Optional plain-text body content used when the default slot is not provided.
	 * @type {string}
	 */
	export let subtitle = "";

	/**
	 * Optional custom icon from `@design-atlas/ms-icons` (`IconDefinition` or icon name).
	 * Only applies when `kind` is `"info"` or `"neutral"`; ignored for `"success"`, `"warning"`, and `"error"`.
	 * @type {import("@design-atlas/ms-icons").IconDefinition | string | null}
	 */
	export let icon = null;

	/**
	 * Enables the user-dismissible close button (`AtlCloseButton`) on boxed messages.
	 * @type {boolean}
	 */
	export let allowUserDismiss = false;

	/**
	 * Visually-hidden accessible label for the dismiss button. Omit to use the default locale value (`"Close"`).
	 * @type {string}
	 */
	export let dismissButtonLabel = "";

	/**
	 * Whether the message should fade in when dynamically displayed. Respects `prefers-reduced-motion`.
	 * @type {boolean}
	 */
	export let fadeIn = false;

	/**
	 * Enables automatic dismissal after a period of time. Set to `true` for the default `4000` ms,
	 * or pass a positive number of milliseconds. Ignored when `kind` is `"error"` or `inline` is `true`.
	 * Auto-dismiss always pauses while hovered or focused and resumes once pointer and focus leave.
	 * TODO: consider adding a stricter validator to set limits on this.
	 * @type {boolean | number}
	 */
	export let timeout = false;

	/**
	 * ARIA role for the message container. Defaults to `"alert"` for `"error"` and `"warning"`,
	 * and `"status"` for `"neutral"`, `"info"`, and `"success"`. Pass `null` or `""` to omit the role.
	 * @type {string | null | undefined}
	 */
	export let role = undefined;

	/**
	 * Bindable reference to the root `<div>` element.
	 * @type {HTMLDivElement | null}
	 */
	export let ref = null;

	const kindIcons = {
		neutral: infoFill,
		info: infoFill,
		success: checkCircleFill,
		warning: warningFill,
		error: reportFill,
	};

	let dismissTimer;
	let remainingMs = 0;
	let timerStartedAt = 0;
	let isHovered = false;
	let isFocused = false;

	function prefersReducedMotion() {
		return (
			typeof window !== "undefined" &&
			typeof window.matchMedia === "function" &&
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		);
	}

	function clearDismissTimer() {
		if (dismissTimer !== undefined) {
			clearTimeout(dismissTimer);
			dismissTimer = undefined;
		}
	}

	function startTimer(durationMs) {
		clearDismissTimer();
		if (durationMs <= 0) return;
		remainingMs = durationMs;
		if (isHovered || isFocused) return;
		timerStartedAt = Date.now();
		dismissTimer = setTimeout(() => {
			dismissTimer = undefined;
			remainingMs = 0;
			dismiss(true);
		}, remainingMs);
	}

	function pauseTimer() {
		if (dismissTimer === undefined) return;
		clearDismissTimer();
		const elapsed = Date.now() - timerStartedAt;
		remainingMs = Math.max(0, remainingMs - elapsed);
	}

	function resumeTimer() {
		if (!open || effectiveTimeoutMs <= 0 || isHovered || isFocused) return;
		if (dismissTimer !== undefined || remainingMs <= 0) return;
		startTimer(remainingMs);
	}

	function handleMouseEnter() {
		isHovered = true;
		pauseTimer();
	}

	function handleMouseLeave() {
		isHovered = false;
		resumeTimer();
	}

	function handleFocusIn() {
		isFocused = true;
		pauseTimer();
	}

	function handleFocusOut(event) {
		if (ref && event.relatedTarget && ref.contains(event.relatedTarget)) {
			return;
		}
		isFocused = false;
		resumeTimer();
	}

	function dismiss(viaTimeout = false) {
		clearDismissTimer();
		const shouldClose = dispatch(
			"close",
			{ timeout: viaTimeout },
			{ cancelable: true },
		);
		if (shouldClose) {
			open = false;
		}
	}

	$: activeKind = kind in kindIcons ? kind : "info";
	$: canOverrideIcon = activeKind === "info" || activeKind === "neutral";
	$: activeIcon = canOverrideIcon && icon ? icon : kindIcons[activeKind];
	$: iconColorClass =
		activeKind === "neutral" ? "color-base" : `color-${activeKind}`;
	$: canDismiss = allowUserDismiss && !inline;
	$: showTitle =
		!inline && !hideTitle && (Boolean(title) || Boolean($$slots.title));
	$: hasBody = Boolean($$slots.default) || Boolean(subtitle);
	$: variantClasses = inline
		? activeKind === "success" || activeKind === "error"
			? `color-${activeKind}`
			: "color-base"
		: activeKind === "neutral"
			? "bgn-base border-color-base"
			: `bgn-${activeKind} border-color-${activeKind}`;
	$: resolvedRole =
		role === undefined
			? activeKind === "error" || activeKind === "warning"
				? "alert"
				: "status"
			: role || undefined;
	$: effectiveTimeoutMs =
		inline || activeKind === "error"
			? 0
			: timeout === true
				? DEFAULT_TIMEOUT_MS
				: typeof timeout === "number" && timeout > 0
					? timeout
					: 0;
	$: fadeDuration = fadeIn && !prefersReducedMotion() ? 200 : 0;

	$: {
		clearDismissTimer();
		if (open && effectiveTimeoutMs > 0) {
			startTimer(effectiveTimeoutMs);
		} else {
			remainingMs = 0;
			if (!open) {
				isHovered = false;
				isFocused = false;
			}
		}
	}

	onDestroy(() => {
		clearDismissTimer();
	});
</script>

{#if open}
	<div
		bind:this={ref}
		{...$$restProps}
		class="atl-message atl-message--{activeKind} {variantClasses} {$$restProps.class ??
			''}"
		class:atl-message--inline={inline}
		class:atl-message--dismissible={canDismiss}
		role={resolvedRole}
		in:fade={{ duration: fadeDuration }}
		on:mouseenter={handleMouseEnter}
		on:mouseleave={handleMouseLeave}
		on:focusin={handleFocusIn}
		on:focusout={handleFocusOut}
	>
		<div class="atl-message__icon {iconColorClass}" aria-hidden="true">
			<AtlIcon icon={activeIcon} size={inline ? "20px" : "24px"} />
		</div>
		<div class="atl-message__content">
			{#if showTitle}
				<div class="atl-message__title semibold color-base">
					<slot name="title">{title}</slot>
				</div>
			{/if}
			{#if hasBody}
				<div
					class="atl-message__body {inline
						? 'body-sm bold'
						: 'body-md color-base'}"
				>
					<slot>{subtitle}</slot>
				</div>
			{/if}
		</div>

		{#if canDismiss}
			<div class="atl-message__close">
				<AtlCloseButton
					label={dismissButtonLabel}
					on:click={() => dismiss(false)}
				/>
			</div>
		{/if}
	</div>
{/if}

<style>
	.atl-message {
		position: relative;
		display: flex;
		align-items: flex-start;
		width: 100%;
		gap: var(--spacing-4);
		border-radius: var(--border-radius-4);
		padding-block: var(--spacing-16);
		padding-inline-start: var(--spacing-8);
		padding-inline-end: var(--spacing-16);
		border-width: var(--border-width-1);
		border-style: solid;
		box-sizing: border-box;

		&.atl-message--dismissible {
			padding-inline-end: var(--spacing-32);
		}

		& .atl-message__icon {
			width: var(--size-24);
			height: var(--size-24);
			flex-shrink: 0;
			display: flex;
			align-items: center;
			justify-content: center;
		}

		& .atl-message__content {
			display: flex;
			flex-direction: column;
			flex: 1;
			gap: var(--spacing-4);
			padding-top: 2px;
		}

		& .atl-message__title {
			font-size: var(--font-size-16);
			line-height: 1.4;
		}

		& .atl-message__body {
			line-height: 1.25;
		}

		& .atl-message__close {
			position: absolute;
			inset-block-start: var(--spacing-4);
			inset-inline-end: var(--spacing-4);
		}

		&.atl-message--inline {
			width: auto;
			max-width: none;
			padding: 0;
			border-color: transparent;
			background: none;
			align-items: center;

			& .atl-message__icon {
				width: 20px;
				height: 20px;
			}

			& .atl-message__content {
				width: 100%;
				padding-top: 0;
				flex-direction: row;
				align-items: center;
			}

			/* Inherit color-{kind} from .atl-message--inline so it is not overridden by .body-sm */
			& .atl-message__body {
				color: inherit;
				line-height: 1.4;
			}
		}
	}
</style>
