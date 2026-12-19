export type LocaleDirection = "ltr" | "rtl";

export interface AtlMessages {
	common: {
		close: string;
	};
	dialog: {
		step: (current: number, total: number, name: string) => string;
	};
	alert: {
		dismiss: string;
		defaultTitle: string;
	};
	textInput: {
		clear: string;
	};
	select: {
		placeholder: string;
		selectAll: string;
		all: string;
	};
	multiSelect: {
		placeholder: string;
		selectAll: string;
		all: string;
		clear: string;
	};
	tabs: {
		navigationLabel: string;
	};
	menu: {
		linkLabel: string;
		moreThan99Items: string;
		itemsCount: (count: number) => string;
	};
	container: {
		close: string;
		toggleSheet: string;
	};
	label: {
		optional: string;
	};
	truncate: {
		expand: string;
		collapse: string;
	};
	link: {
		opensInNewTab: string;
	};
}

export type AtlMessagesOverrides = {
	[K in keyof AtlMessages]?: Partial<AtlMessages[K]>;
};

export declare const ATL_LOCALE_CONTEXT_KEY: symbol;
export declare const defaultMessagesEn: Readonly<AtlMessages>;
export declare const exampleMessagesPtBr: Readonly<AtlMessages>;
export declare function mergeMessages(
	overrides?: AtlMessagesOverrides,
): AtlMessages;
