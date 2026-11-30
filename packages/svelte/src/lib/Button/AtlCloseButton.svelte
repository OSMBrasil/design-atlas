<script lang="ts">
	/**
	 * Reusable circular icon-only close button (`AtlCloseButton`).
	 *
	 * Matches Figma node `904:11139` (`24px` circle, `20px` close icon, subtle
	 * circular hover highlight, and WCAG AA focus ring).
	 *
	 * @component
	 */
	import { close as closeIcon } from "@design-atlas/ms-icons";
	import AtlIcon from "../Icon/AtlIcon.svelte";
	import AtlTooltip from "../Tooltip/AtlTooltip.svelte";
	import { getAtlLocale } from "../i18n/messages.js";

	interface AtlCloseButtonProps {
		/**
		 * Accessible `aria-label` text; defaults to `AtlLocaleProvider` (`common.close`).
		 * @default ""
		 * @since 0.1.0
		 */
		closeText?: string;
		/**
		 * Accessible label override.
		 * @deprecated Use `closeText` instead.
		 * @default ""
		 * @since 0.1.0
		 */
		label?: string;
		/**
		 * Disables the close button.
		 * @default false
		 * @since 0.1.0
		 */
		disabled?: boolean;
		/**
		 * Delay in milliseconds before showing the tooltip on pointer hover.
		 * @default 400
		 * @since 0.2.0
		 */
		enterDelayMs?: number;
		/**
		 * Reference to the underlying `<button>` element.
		 * @bindable
		 * @default null
		 * @since 0.1.0
		 */
		ref?: HTMLButtonElement | null;
		/**
		 * Additional CSS classes merged onto the root element.
		 * @default ""
		 * @since 0.1.0
		 */
		class?: string;
		[key: string]: unknown;
	}

	const atlLocale = getAtlLocale();

	let {
		closeText = "",
		label = "",
		disabled = false,
		enterDelayMs = 1400,
		ref = $bindable(null),
		class: className = "",
		...restProps
	}: AtlCloseButtonProps = $props();

	const resolvedLabel = $derived(
		closeText ||
			label ||
			atlLocale.messages.common?.close ||
			atlLocale.messages.alert?.dismiss,
	);
	const resolvedClass = $derived(
		["atl-close-button", disabled && "disabled", className]
			.filter(Boolean)
			.join(" "),
	);
</script>

<AtlTooltip
	text={resolvedLabel}
	direction="top"
	{enterDelayMs}
	{disabled}
	tabindex={-1}
>
	<button
		bind:this={ref}
		type="button"
		{...restProps}
		class={resolvedClass}
		aria-label={resolvedLabel}
		{disabled}
	>
		<AtlIcon icon={closeIcon} size="20px" />
	</button>
</AtlTooltip>

<style>
	.atl-close-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--size-24, 24px);
		height: var(--size-24, 24px);
		padding: 0;
		border: none;
		border-radius: var(--border-radius-32, 32px);
		background-color: transparent;
		color: var(--color-base);
		cursor: var(--cursor-pointer, pointer);
		flex-shrink: 0;
		transition: background-color 0.15s ease;

		&:hover {
			background-color: light-dark(
				rgba(0, 0, 0, 0.1),
				rgba(255, 255, 255, 0.12)
			);
		}

		&:focus-visible {
			outline: 2px solid var(--border-color-focus);
			outline-offset: 2px;
		}

		&:disabled,
		&.disabled {
			opacity: var(--opacity-50, 0.5);
			cursor: var(--cursor-not-allowed, not-allowed);
			pointer-events: none;
		}
	}
</style>
