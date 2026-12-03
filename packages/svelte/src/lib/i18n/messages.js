import { getContext } from "svelte";
import {
	ATL_LOCALE_CONTEXT_KEY,
	defaultMessagesEn,
	exampleMessagesPtBr,
	mergeMessages,
} from "@design-atlas/i18n";

export {
	ATL_LOCALE_CONTEXT_KEY,
	defaultMessagesEn,
	exampleMessagesPtBr,
	mergeMessages,
};

/**
 * Reads the active AtlLocaleProvider context, falling back to English LTR defaults.
 */
export function getAtlLocale() {
	try {
		const ctx = getContext(ATL_LOCALE_CONTEXT_KEY);
		if (ctx) return ctx;
	} catch {
		// Outside component initialization
	}
	return {
		locale: "en",
		dir: "ltr",
		messages: defaultMessagesEn,
	};
}
