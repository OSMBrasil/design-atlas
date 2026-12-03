import React, { createContext, forwardRef, useContext, useMemo } from "react";
import { Direction } from "radix-ui";
import {
	defaultMessagesEn,
	exampleMessagesPtBr,
	mergeMessages,
	type AtlMessages,
	type AtlMessagesOverrides,
	type LocaleDirection,
} from "@design-atlas/i18n";

export {
	defaultMessagesEn,
	exampleMessagesPtBr,
	mergeMessages,
	type AtlMessages,
	type AtlMessagesOverrides,
	type LocaleDirection,
};

export interface AtlLocaleContextValue {
	locale: string;
	dir: LocaleDirection;
	messages: AtlMessages;
}

export const AtlLocaleContext = createContext<AtlLocaleContextValue>({
	locale: "en",
	dir: "ltr",
	messages: defaultMessagesEn,
});

/**
 * Reads the active `AtlLocaleProvider` context, falling back to English LTR defaults.
 */
export function useAtlLocale(): AtlLocaleContextValue {
	return useContext(AtlLocaleContext);
}

/**
 * Props for AtlLocaleProvider.
 */
export interface AtlLocaleProviderProps
	extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * BCP 47 locale tag applied to `lang` and exposed via locale context (e.g., `"en"`, `"pt-BR"`, `"ar"`).
	 * @default "en"
	 */
	locale?: string;
	/**
	 * Text direction (`"ltr"` or `"rtl"`). Also passed to Radix `Direction.Provider`.
	 * @default "ltr"
	 */
	dir?: LocaleDirection;
	/**
	 * Partial message catalog overrides deep-merged with default English messages.
	 */
	messages?: AtlMessagesOverrides;
	/**
	 * Descendant components receiving the locale context.
	 */
	children?: React.ReactNode;
}

/**
 * Provides locale, text direction (`ltr` / `rtl`), and localized UI messages
 * to descendant Design Atlas React components (`AtlLocaleProvider`).
 */
export const AtlLocaleProvider = forwardRef<
	HTMLDivElement,
	AtlLocaleProviderProps
>(function AtlLocaleProvider(
	{
		locale = "en",
		dir = "ltr",
		messages,
		className = "",
		children,
		...restProps
	},
	ref,
) {
	const value = useMemo<AtlLocaleContextValue>(
		() => ({
			locale,
			dir,
			messages: messages ? mergeMessages(messages) : defaultMessagesEn,
		}),
		[locale, dir, messages],
	);

	return (
		<AtlLocaleContext.Provider value={value}>
			<Direction.Provider dir={dir}>
				<div
					ref={ref}
					{...restProps}
					lang={locale}
					dir={dir}
					className={["atl-locale-provider", className]
						.filter(Boolean)
						.join(" ")}
				>
					{children}
				</div>
			</Direction.Provider>
		</AtlLocaleContext.Provider>
	);
});
