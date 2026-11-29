<script lang="ts">
	import type { Snippet } from "svelte";
	import { setContext } from "svelte";
	import { ATL_LOCALE_CONTEXT_KEY, mergeMessages } from "../i18n/messages.js";

	export type LocaleDirection = "ltr" | "rtl";

	/**
	 * Props for AtlLocaleProvider.
	 */
	export interface AtlLocaleProviderProps {
		/**
		 * BCP 47 locale tag applied to `lang` and exposed via locale context (e.g., `"en"`, `"pt-BR"`, `"ar"`).
		 * @default "en"
		 * @since 0.1.0
		 */
		locale?: string;
		/**
		 * Text direction (`"ltr"` or `"rtl"`).
		 * @default "ltr"
		 * @since 0.1.0
		 */
		dir?: LocaleDirection;
		/**
		 * Partial message catalog overrides deep-merged with default English messages.
		 * @default {}
		 * @since 0.1.0
		 */
		messages?: Record<string, Record<string, unknown>>;
		/**
		 * Additional CSS classes applied to the wrapper `<div>`.
		 * @default ""
		 * @since 0.2.0
		 */
		class?: string;
		/**
		 * Reference to the wrapper `<div>` element.
		 * @default null
		 * @bindable
		 * @since 0.2.0
		 */
		ref?: HTMLDivElement | null;
		/**
		 * Descendant components receiving the locale context.
		 * @since 0.2.0
		 */
		children?: Snippet;
		[key: string]: unknown;
	}

	let {
		locale = "en",
		dir = "ltr",
		messages = {},
		class: className = "",
		ref = $bindable<HTMLDivElement | null>(null),
		/** @type {import("svelte").Snippet | undefined} */
		children,
		...restProps
	}: AtlLocaleProviderProps = $props();

	const contextValue = {
		get locale(): string {
			return locale;
		},
		get dir(): LocaleDirection {
			return dir;
		},
		get messages(): Record<string, Record<string, unknown>> {
			return mergeMessages(messages);
		},
	};

	setContext(ATL_LOCALE_CONTEXT_KEY, contextValue);
</script>

<div
	{...restProps}
	bind:this={ref}
	class="atl-locale-provider {className}"
	{dir}
	lang={locale}
>
	{@render children?.()}
</div>

<style>
	.atl-locale-provider {
		display: contents;
	}
</style>
