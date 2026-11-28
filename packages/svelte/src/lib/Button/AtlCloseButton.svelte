<script>
	/**
	 * Reusable circular icon-only close button (`AtlCloseButton`).
	 *
	 * Matches Figma node `904:11139` (`24px` circle, `20px` close icon, subtle
	 * circular hover highlight, and WCAG AA focus ring).
	 *
	 * @component
	 */
	import { close as closeIcon } from "@design-atlas/ms-icons";
	import AtlIcon from "../AtlIcon.svelte";
	import { getAtlLocale } from "../i18n/messages.js";

	const atlLocale = getAtlLocale();

	/**
	 * Accessible label for the close button (defaults to the active locale's `"Close"` string).
	 * @type {string}
	 */
	export let label = "";

	/**
	 * Disables interaction on the close button.
	 * @type {boolean}
	 */
	export let disabled = false;

	/**
	 * Bindable reference to the underlying `<button>` element.
	 * @type {HTMLButtonElement | null}
	 */
	export let ref = null;

	$: resolvedLabel = label || atlLocale.messages.alert.dismiss;
</script>

<button
	bind:this={ref}
	type="button"
	{...$$restProps}
	class={["atl-close-button", disabled && "disabled", $$restProps.class]
		.filter(Boolean)
		.join(" ")}
	aria-label={resolvedLabel}
	{disabled}
	on:click
	on:focus
	on:blur
>
	<AtlIcon icon={closeIcon} size="20px" />
</button>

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
			background-color: light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.12));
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
