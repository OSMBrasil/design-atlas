<script lang="ts">
	import { setContext } from 'svelte';
	import { ATL_LOCALE_CONTEXT_KEY, mergeMessages } from './i18n/messages.js';

	export let locale: string = 'en';
	export let dir: 'ltr' | 'rtl' = 'ltr';
	export let messages: Record<string, Record<string, unknown>> = {};

	const contextValue = {
		get locale(): string {
			return locale;
		},
		get dir(): 'ltr' | 'rtl' {
			return dir;
		},
		get messages(): Record<string, Record<string, unknown>> {
			return mergeMessages(messages);
		},
	};

	setContext(ATL_LOCALE_CONTEXT_KEY, contextValue);
</script>

<div class="atl-locale-provider" {dir} lang={locale}>
	<slot />
</div>

<style>
	.atl-locale-provider {
		display: contents;
	}
</style>
