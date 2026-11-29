<script lang="ts">
	import type { Snippet } from "svelte";
	import AtlCloseButton from "../Button/AtlCloseButton.svelte";
	import { getAtlLocale } from "../i18n/messages.js";

	export type ContainerSize = "sm" | "md" | "lg" | "xl";
	export type ContainerVariant = "default" | "close" | "sheet";

	/**
	 * Props for AtlContainer.
	 */
	export interface AtlContainerProps {
		/**
		 * Width preset of the container.
		 * @default "md"
		 * @since 0.1.0
		 */
		size?: ContainerSize;
		/**
		 * Visual container behavior: `"default"`, `"close"` (dismissible), or `"sheet"` (minimizable drawer handle).
		 * @default "default"
		 * @since 0.1.0
		 */
		variant?: ContainerVariant;
		/**
		 * Controls whether the container is visible.
		 * @default true
		 * @bindable
		 * @since 0.2.0
		 */
		open?: boolean;
		/**
		 * Controls whether the sheet variant is minimized.
		 * @default false
		 * @bindable
		 * @since 0.2.0
		 */
		minimized?: boolean;
		/**
		 * Accessible label for the close button. Falls back to `AtlLocaleProvider` (`container.close`).
		 * @default ""
		 * @since 0.2.0
		 */
		closeText?: string;
		/**
		 * Accessible label for the close button.
		 * @default ""
		 * @deprecated Use `closeText` instead.
		 * @since 0.1.0
		 */
		closeLabel?: string;
		/**
		 * Accessible label for the sheet toggle handle. Falls back to `AtlLocaleProvider` (`container.toggleSheet`).
		 * @default ""
		 * @since 0.2.0
		 */
		toggleSheetText?: string;
		/**
		 * Accessible label for the sheet toggle handle.
		 * @default ""
		 * @deprecated Use `toggleSheetText` instead.
		 * @since 0.1.0
		 */
		toggleSheetLabel?: string;
		/**
		 * Additional CSS classes applied to the root wrapper.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the root wrapper `<div>` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLDivElement | null;
		/**
		 * Called when the close button is clicked.
		 * @since 0.2.0
		 */
		onclose?: () => void;
		/**
		 * Called when the sheet handle is toggled.
		 * @since 0.2.0
		 */
		ontoggle?: (detail: { minimized: boolean }) => void;
		/**
		 * Container body content.
		 * @since 0.2.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	let {
		size = "md",
		variant = "default",
		open = $bindable(true),
		minimized = $bindable(false),
		closeText = "",
		closeLabel = "",
		toggleSheetText = "",
		toggleSheetLabel = "",
		class: className = "",
		ref = $bindable<HTMLDivElement | null>(null),
		/** @type {(() => void) | undefined} */
		onclose,
		/** @type {((detail: { minimized: boolean }) => void) | undefined} */
		ontoggle,
		/** @type {import("svelte").Snippet | undefined} */
		children,
		...restProps
	}: AtlContainerProps = $props();

	const atlLocale = getAtlLocale();

	const resolvedCloseLabel = $derived(
		closeText || closeLabel || atlLocale.messages.container.close,
	);
	const resolvedToggleSheetLabel = $derived(
		toggleSheetText || toggleSheetLabel || atlLocale.messages.container.toggleSheet,
	);

	function handleClose() {
		open = false;
		onclose?.();
	}

	function handleMinimize() {
		minimized = !minimized;
		ontoggle?.({ minimized });
	}
</script>

{#if open}
	<div
		{...restProps}
		bind:this={ref}
		class="atl-container atl-container--{size} {className}"
		class:atl-container--closable={variant === "close"}
		class:atl-container--sheet={variant === "sheet"}
	>
		{#if variant === "sheet"}
			<button
				type="button"
				class="atl-container__sheet"
				aria-label={resolvedToggleSheetLabel}
				aria-expanded={!minimized}
				onclick={handleMinimize}
			>
				<span class="atl-container__sheet-handle" aria-hidden="true"></span>
			</button>
		{/if}

		{#if variant === "close"}
			<span class="atl-container__close">
				<AtlCloseButton closeText={resolvedCloseLabel} onclick={handleClose} />
			</span>
		{/if}

		<div class="atl-container__body" class:atl-container__body--minimized={minimized}>
			{@render children?.()}
		</div>
	</div>
{/if}

<style>
	.atl-container {
		position: relative;
		max-width: 100%;
	}

	.atl-container--closable {
		margin-top: var(--spacing-24);
	}

	.atl-container--sheet {
		padding-top: var(--spacing-24);
	}

	.atl-container__body {
		position: relative;
		transition: height 0.3s ease, opacity 0.3s ease;
		height: 553px;
		overflow: hidden;
		opacity: 1;
	}

	.atl-container__body--minimized {
		height: 0;
		opacity: 0;
		border: none;
	}

	.atl-container__close {
		position: absolute;
		inset-inline-end: 0;
		inset-block-start: calc(-1 * var(--spacing-24));
		display: inline-flex;
	}

	.atl-container__sheet {
		position: absolute;
		inset-block-start: 0;
		inset-inline-start: 50%;
		transform: translateX(-50%);
		cursor: var(--cursor-pointer);
		background: transparent;
		border: none;
		padding: var(--spacing-4);
		z-index: 5;
		transition: transform 0.3s ease;

		&:hover {
			transform: translateX(-50%) scale(1.1);
		}

		&:focus-visible {
			outline: 2px solid var(--border-color-focus);
			outline-offset: 2px;
			border-radius: var(--border-radius-4);
		}
	}

	.atl-container__sheet-handle {
		display: block;
		width: 80px;
		height: 4px;
		border-radius: 2px;
		background-color: var(--border-color-subtle);
	}

	.atl-container--sm {
		width: 448px;
	}

	.atl-container--md {
		width: 552px;
	}

	.atl-container--lg {
		width: 808px;
	}

	.atl-container--xl {
		width: 896px;
	}
</style>
