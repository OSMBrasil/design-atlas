<script lang="ts">
	/**
	 * Props for AtlMenuDivider.
	 */
	export interface AtlMenuDividerProps {
		/**
		 * Additional CSS classes applied to the separator element.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the underlying `<hr>` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLHRElement | null;
		[key: string]: unknown;
	}

	let {
		class: className = "",
		ref = $bindable<HTMLHRElement | null>(null),
		...restProps
	}: AtlMenuDividerProps = $props();
</script>

<hr {...restProps} bind:this={ref} class="atl-menu__divider {className}" />

<style>
	.atl-menu__divider {
		border: none;
		border-block-start: var(--border-width-1) solid var(--border-color-subtle);
		margin: var(--spacing-4) 0;
	}
</style>
