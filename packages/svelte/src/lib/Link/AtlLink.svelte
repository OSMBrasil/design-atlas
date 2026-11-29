<script lang="ts">
	import type { Snippet } from "svelte";
	import { openInNew, type IconDefinition } from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";
	import { getAtlLocale } from "../i18n/messages.js";

	export type LinkVariant = "underline" | "basic";
	export type LinkSize = "md" | "sm";

	/**
	 * Props for AtlLink.
	 */
	export interface AtlLinkProps {
		/**
		 * Destination URL for the anchor element.
		 * @default undefined
		 * @since 0.1.0
		 */
		href?: string;
		/**
		 * Opens the link in a new tab (`target="_blank"`, `rel="noopener noreferrer"`) and adds an external icon and screen-reader hint.
		 * @default false
		 * @since 0.1.0
		 */
		external?: boolean;
		/**
		 * Disables the link (`aria-disabled="true"`, omits `href`, blocks click navigation).
		 * @default false
		 * @since 0.2.0
		 */
		disabled?: boolean;
		/**
		 * Renders the link inline with surrounding text flow (`display: inline`).
		 * @default false
		 * @since 0.2.0
		 */
		inline?: boolean;
		/**
		 * Visual underline variant.
		 * @default "underline"
		 * @since 0.1.0
		 */
		variant?: LinkVariant;
		/**
		 * Typography size variant.
		 * @default "md"
		 * @since 0.1.0
		 */
		size?: LinkSize;
		/**
		 * Optional icon definition or name from `@design-atlas/ms-icons`. Defaults to `openInNew` when `external` is `true`.
		 * @default null
		 * @since 0.1.0
		 */
		icon?: IconDefinition | string | null;
		/**
		 * Places the icon before the link text instead of after.
		 * @default false
		 * @since 0.1.0
		 */
		leftIcon?: boolean;
		/**
		 * Screen-reader suffix announced for external links. Falls back to `AtlLocaleProvider` (`link.opensInNewTab`).
		 * @default ""
		 * @since 0.2.0
		 */
		externalText?: string;
		/**
		 * Screen-reader suffix announced for external links.
		 * @default ""
		 * @deprecated Use `externalText` instead.
		 * @since 0.1.0
		 */
		externalLabel?: string;
		/**
		 * Additional CSS classes applied to the `<a>` element.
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
		 * Reference to the underlying `<a>` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLAnchorElement | null;
		/**
		 * Link text or rich content.
		 * @since 0.2.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	let {
		/** @type {string | undefined} */
		href = undefined,
		external = false,
		disabled = false,
		inline = false,
		variant = "underline",
		size = "md",
		/** @type {import("@design-atlas/ms-icons").IconDefinition | string | null} */
		icon = null,
		leftIcon = false,
		externalText = "",
		externalLabel = "",
		class: extraClass = "",
		className = "",
		ref = $bindable<HTMLAnchorElement | null>(null),
		/** @type {import("svelte").Snippet | undefined} */
		children,
		...restProps
	}: AtlLinkProps = $props();

	const atlLocale = getAtlLocale();

	const rel = $derived(external && !disabled ? "noopener noreferrer" : undefined);
	const target = $derived(external && !disabled ? "_blank" : undefined);
	const resolvedHref = $derived(disabled ? undefined : href);
	const resolvedIcon = $derived(icon ?? (external ? openInNew : null));
	const resolvedExternalText = $derived(
		externalText || externalLabel || atlLocale.messages.link?.opensInNewTab || "(opens in a new tab)",
	);
	const mergedClass = $derived(`${extraClass} ${className}`.trim());
	const variantClass = $derived(variant === "underline" ? "atl-link--underline" : "atl-link--basic");
	const sizeClass = $derived(size === "sm" ? "atl-link--sm" : "atl-link--md");
	const classes = $derived(
		`atl-link ${variantClass} ${sizeClass}${inline ? " atl-link--inline" : ""}${disabled ? " atl-link--disabled" : ""} ${mergedClass}`.trim(),
	);

	function handleClick(event: MouseEvent) {
		if (disabled) {
			event.preventDefault();
			event.stopPropagation();
			return;
		}
		if (typeof restProps.onclick === "function") {
			(restProps.onclick as (e: MouseEvent) => void)(event);
		}
	}
</script>

<a
	{...restProps}
	bind:this={ref}
	href={resolvedHref}
	{rel}
	{target}
	role={disabled ? "link" : undefined}
	aria-disabled={disabled ? "true" : undefined}
	tabindex={disabled ? -1 : (restProps.tabindex as number | undefined)}
	class={classes}
	onclick={handleClick}
>
	{#if resolvedIcon && leftIcon}
		<span class="atl-link__icon" aria-hidden="true">
			<AtlIcon icon={resolvedIcon} size="1em" />
		</span>
	{/if}

	{@render children?.()}

	{#if external && resolvedExternalText}
		<span class="atl-link__sr-only"> {resolvedExternalText}</span>
	{/if}

	{#if resolvedIcon && !leftIcon}
		<span class="atl-link__icon" aria-hidden="true">
			<AtlIcon icon={resolvedIcon} size="1em" />
		</span>
	{/if}
</a>

<style>
	.atl-link {
		display: inline-flex;
		align-items: center;
		gap: var(--spacing-4);
		font-weight: var(--font-weight-regular);
		cursor: var(--cursor-pointer);
		transition: color 0.2s;
		vertical-align: bottom;

		&.atl-link--inline {
			display: inline;
		}

		&:focus-visible {
			outline: 2px solid var(--border-color-focus);
			outline-offset: 2px;
			border-radius: var(--border-radius-4);
		}

		&.atl-link--md {
			font-size: var(--font-size-16);
			line-height: var(--line-height-paragraph);
		}

		&.atl-link--sm {
			font-size: var(--font-size-12);
			line-height: var(--line-height-label);
		}

		&.atl-link--underline {
			text-decoration: var(--text-decoration-underline);
			color: var(--color-base);

			&:visited {
				text-decoration: var(--text-decoration-underline);
				color: var(--color-link-visited);
			}

			&:hover:not(.atl-link--disabled) {
				color: var(--color-link);
			}

			&:active:not(.atl-link--disabled) {
				color: var(--color-link-active);
			}
		}

		&.atl-link--basic {
			text-decoration: var(--text-decoration-none);
			color: var(--color-link);

			&:visited {
				color: var(--color-link-visited);
			}

			&:hover:not(.atl-link--disabled) {
				text-decoration: var(--text-decoration-underline);
				color: var(--color-link);
			}

			&:active:not(.atl-link--disabled) {
				text-decoration: var(--text-decoration-underline);
				color: var(--color-link-active);
			}
		}

		&.atl-link--disabled {
			color: var(--color-disable);
			cursor: var(--cursor-not-allowed);
			text-decoration: none;
			opacity: var(--opacity-50);
		}
	}

	.atl-link__icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		align-self: center;
	}

	.atl-link__sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}
</style>
