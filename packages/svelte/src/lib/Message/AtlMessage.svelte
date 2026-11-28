<script>
	/**
	 * Static contextual message for feedback and guidance (`AtlMessage`).
	 *
	 * Supports five semantic kinds (`neutral`, `info`, `success`, `warning`, `error`) in
	 * both boxed callout and compact `inline` layouts (such as form field
	 * validation). For dismissible or temporary notifications, use a dedicated
	 * notification/toast component.
	 *
	 * @component
	 * @slot title - Custom heading markup (falls back to the `title` prop; omitted when `inline` or `hideTitle` is `true`).
	 * @slot default - Main message body content (falls back to the `subtitle` prop).
	 */
	import {
		infoFill,
		checkCircleFill,
		warningFill,
		reportFill,
	} from "@design-atlas/ms-icons";
	import AtlIcon from "../AtlIcon.svelte";

	/**
	 * Semantic visual style and icon of the message.
	 * @type {"neutral" | "info" | "success" | "warning" | "error"}
	 */
	export let kind = "info";

	/**
	 * Renders a compact, borderless single-line message without a title (e.g. form validation).
	 * @type {boolean}
	 */
	export let inline = false;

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

	$: activeKind = kind in kindIcons ? kind : "info";
	$: canOverrideIcon = activeKind === "info" || activeKind === "neutral";
	$: activeIcon = canOverrideIcon && icon ? icon : kindIcons[activeKind];
	$: iconColorClass =
		activeKind === "neutral" ? "color-base" : `color-${activeKind}`;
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
</script>

<div
	bind:this={ref}
	{...$$restProps}
	class="atl-message atl-message--{activeKind} {variantClasses} {$$restProps.class ??
		''}"
	class:atl-message--inline={inline}
	role={resolvedRole}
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
</div>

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

		& .atl-message__icon {
			width: 24px;
			height: 24px;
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
				width: auto;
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
