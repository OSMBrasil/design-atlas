<script lang="ts">
	/**
	 * Contextual message for feedback, status updates, and guidance (`AtlMessage`).
	 *
	 * Supports five semantic kinds (`neutral`, `info`, `success`, `warning`, `error`) in
	 * both boxed callout and compact `inline` layouts (such as form field
	 * validation), plus optional user dismissal (`AtlCloseButton`), `fadeIn`, and
	 * auto-dismiss `timeout` (with mandatory built-in pause on pointer hover or focus).
	 *
	 * @component
	 */
	import type { Snippet } from "svelte";
	import { fade } from "svelte/transition";
	import {
		infoFill,
		checkCircleFill,
		warningFill,
		reportFill,
	} from "@design-atlas/ms-icons";
	import AtlIcon from "../AtlIcon.svelte";
	import AtlCloseButton from "../Button/AtlCloseButton.svelte";

	type AtlMessageKind = "neutral" | "info" | "success" | "warning" | "error";

	interface AtlMessageProps {
		/**
		 * Semantic severity and visual style of the message.
		 * @default "info"
		 * @since 0.1.0
		 */
		kind?: AtlMessageKind;
		/**
		 * Compact borderless inline layout for form validation messages.
		 * @default false
		 * @since 0.1.0
		 */
		inline?: boolean;
		/**
		 * Controls visibility of the message; set to `false` when dismissed.
		 * @bindable
		 * @default true
		 * @since 0.1.0
		 */
		open?: boolean;
		/**
		 * Optional heading text displayed above the message body.
		 * @default ""
		 * @since 0.1.0
		 */
		title?: string;
		/**
		 * Hides the title heading even when `title` is provided.
		 * @default false
		 * @since 0.1.0
		 */
		hideTitle?: boolean;
		/**
		 * Plain-text body content (used when `children` snippet is not provided).
		 * @default ""
		 * @since 0.1.0
		 */
		subtitle?: string;
		/**
		 * Custom icon override (only applied for `kind="info"` or `kind="neutral"`).
		 * @default null
		 * @since 0.1.0
		 */
		icon?: unknown;
		/**
		 * Renders an `<AtlCloseButton>` so the user can dismiss the message.
		 * @default false
		 * @since 0.1.0
		 */
		allowUserDismiss?: boolean;
		/**
		 * Accessible label for the dismiss button; defaults to `AtlLocaleProvider` (`common.close`).
		 * @default ""
		 * @since 0.1.0
		 */
		dismissText?: string;
		/**
		 * Accessible label for the dismiss button.
		 * @deprecated Use `dismissText` instead.
		 * @default ""
		 * @since 0.1.0
		 */
		dismissButtonLabel?: string;
		/**
		 * Enables a subtle fade-in transition (automatically skipped under `prefers-reduced-motion`).
		 * @default false
		 * @since 0.1.0
		 */
		fadeIn?: boolean;
		/**
		 * Auto-dismiss duration in milliseconds (`true` uses 4000ms; ignored for `kind="error"`).
		 * @default false
		 * @since 0.1.0
		 */
		timeout?: boolean | number;
		/**
		 * Explicit ARIA role override (`"alert"` for error/warning, `"status"` otherwise).
		 * @since 0.1.0
		 */
		role?: string | null;
		/**
		 * Reference to the root `<div>` element.
		 * @bindable
		 * @default null
		 * @since 0.1.0
		 */
		ref?: HTMLDivElement | null;
		/**
		 * Additional CSS classes merged onto the root element.
		 * @default ""
		 * @since 0.1.0
		 */
		class?: string;
		/**
		 * Fired before the message closes; call `detail.preventDefault()` to keep it open.
		 * @since 0.1.0
		 */
		onclose?: (detail: { timeout: boolean; preventDefault: () => void }) => void;
		/**
		 * Rich body content for the message.
		 * @since 0.1.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	const DEFAULT_TIMEOUT_MS = 4000;
	const MIN_RECOMMENDED_TIMEOUT_MS = 1000;
	const MAX_RECOMMENDED_TIMEOUT_MS = 30000;
	const kindIcons: Record<AtlMessageKind, unknown> = {
		neutral: infoFill,
		info: infoFill,
		success: checkCircleFill,
		warning: warningFill,
		error: reportFill,
	};

	let {
		kind = "info",
		inline = false,
		open = $bindable(true),
		title = "",
		hideTitle = false,
		subtitle = "",
		icon = null,
		allowUserDismiss = false,
		dismissText = "",
		dismissButtonLabel = "",
		fadeIn = false,
		timeout = false,
		role = undefined,
		ref = $bindable(null),
		class: className = "",
		onclose = undefined,
		children,
		...restProps
	}: AtlMessageProps = $props();

	let dismissTimer: ReturnType<typeof setTimeout> | undefined;
	let remainingMs = 0;
	let timerStartedAt = 0;
	let isHovered = false;
	let isFocused = false;

	$effect(() => {
		if (
			typeof timeout === "number" &&
			timeout > 0 &&
			typeof console !== "undefined"
		) {
			if (timeout < MIN_RECOMMENDED_TIMEOUT_MS) {
				console.warn(
					`[Design Atlas] AtlMessage timeout (${timeout}ms) is below ${MIN_RECOMMENDED_TIMEOUT_MS}ms; users may not have enough time to read the message.`,
				);
			} else if (timeout > MAX_RECOMMENDED_TIMEOUT_MS) {
				console.warn(
					`[Design Atlas] AtlMessage timeout (${timeout}ms) exceeds ${MAX_RECOMMENDED_TIMEOUT_MS}ms; consider using allowUserDismiss instead of auto-dismiss.`,
				);
			}
		}
	});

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

	function dismiss(viaTimeout = false) {
		clearDismissTimer();
		let prevented = false;
		onclose?.({
			timeout: viaTimeout,
			preventDefault() {
				prevented = true;
			},
		});
		if (!prevented) {
			open = false;
		}
	}

	function startTimer(durationMs: number) {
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

	function handleFocusOut(event: FocusEvent) {
		if (
			ref &&
			event.relatedTarget instanceof Node &&
			ref.contains(event.relatedTarget)
		) {
			return;
		}
		isFocused = false;
		resumeTimer();
	}

	const activeKind = $derived(kind in kindIcons ? kind : "info");
	const canOverrideIcon = $derived(
		activeKind === "info" || activeKind === "neutral",
	);
	const activeIcon = $derived(
		canOverrideIcon && icon ? icon : kindIcons[activeKind],
	);
	const iconColorClass = $derived(
		activeKind === "neutral" ? "color-base" : `color-${activeKind}`,
	);
	const canDismiss = $derived(allowUserDismiss && !inline);
	const showTitle = $derived(!inline && !hideTitle && Boolean(title));
	const hasBody = $derived(Boolean(children) || Boolean(subtitle));
	const variantClasses = $derived(
		inline
			? activeKind === "success" || activeKind === "error"
				? `color-${activeKind}`
				: "color-base"
			: activeKind === "neutral"
				? "bgn-base border-color-base"
				: `bgn-${activeKind} border-color-${activeKind}`,
	);
	const resolvedRole = $derived(
		role === undefined
			? activeKind === "error" || activeKind === "warning"
				? "alert"
				: "status"
			: role || undefined,
	);
	const effectiveTimeoutMs = $derived(
		inline || activeKind === "error"
			? 0
			: timeout === true
				? DEFAULT_TIMEOUT_MS
				: typeof timeout === "number" && timeout > 0
					? timeout
					: 0,
	);
	const fadeDuration = $derived(
		fadeIn && !prefersReducedMotion() ? 200 : 0,
	);
	const rootClass = $derived(
		[
			"atl-message",
			`atl-message--${activeKind}`,
			variantClasses,
			inline && "atl-message--inline",
			canDismiss && "atl-message--dismissible",
			className,
		]
			.filter(Boolean)
			.join(" "),
	);

	$effect(() => {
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
		return () => clearDismissTimer();
	});
</script>

{#if open}
	<div
		bind:this={ref}
		{...restProps}
		class={rootClass}
		role={resolvedRole}
		in:fade={{ duration: fadeDuration }}
		onmouseenter={handleMouseEnter}
		onmouseleave={handleMouseLeave}
		onfocusin={handleFocusIn}
		onfocusout={handleFocusOut}
	>
		<div class="atl-message__icon {iconColorClass}" aria-hidden="true">
			<AtlIcon icon={activeIcon} size={inline ? "20px" : "24px"} />
		</div>
		<div class="atl-message__content">
			{#if showTitle}
				<div class="atl-message__title semibold color-base">
					{#if typeof title === "function"}
						{@render title()}
					{:else}
						{title}
					{/if}
				</div>
			{/if}
			{#if hasBody}
				<div
					class="atl-message__body {inline
						? 'body-sm bold'
						: 'body-md color-base'}"
				>
					{#if children}
						{@render children()}
					{:else}
						{subtitle}
					{/if}
				</div>
			{/if}
		</div>

		{#if canDismiss}
			<div class="atl-message__close">
				<AtlCloseButton
					closeText={dismissText || dismissButtonLabel}
					onclick={() => dismiss(false)}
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

			& .atl-message__body {
				color: inherit;
				line-height: 1.4;
			}
		}
	}
</style>
