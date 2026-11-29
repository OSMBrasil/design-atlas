import { getContext } from 'svelte';

export const ATL_LOCALE_CONTEXT_KEY = Symbol.for('design-atlas:locale');

/**
 * Default English messages for Design Atlas Svelte components.
 */
export const defaultMessagesEn = Object.freeze({
	common: {
		close: 'Close',
	},
	alert: {
		dismiss: 'Close',
		defaultTitle: 'Title',
	},
	textInput: {
		clear: 'Clear input',
	},
	select: {
		placeholder: 'Select an option',
		selectAll: 'Select all',
		all: 'All',
	},
	multiSelect: {
		placeholder: 'Select options',
		selectAll: 'Select all',
		all: 'All',
		clear: 'Clear selection',
	},
	tabs: {
		navigationLabel: 'Tabs navigation',
	},
	menu: {
		linkLabel: 'Link',
		moreThan99Items: 'More than 99 items',
		itemsCount: (count) => `${count} items`,
	},
	container: {
		close: 'Close',
		toggleSheet: 'Toggle sheet',
	},
	label: {
		optional: '(optional)',
	},
	truncate: {
		expand: 'View more',
		collapse: 'View less',
	},
	link: {
		opensInNewTab: '(opens in a new tab)',
	},
});

/**
 * Example Brazilian Portuguese message catalog for AtlLocaleProvider.
 */
export const exampleMessagesPtBr = Object.freeze({
	common: {
		close: 'Fechar',
	},
	alert: {
		dismiss: 'Fechar',
		defaultTitle: 'Título',
	},
	textInput: {
		clear: 'Limpar campo',
	},
	select: {
		placeholder: 'Selecione uma opção',
		selectAll: 'Selecionar tudo',
		all: 'Todos',
	},
	multiSelect: {
		placeholder: 'Selecione opções',
		selectAll: 'Selecionar tudo',
		all: 'Todos',
		clear: 'Limpar seleção',
	},
	tabs: {
		navigationLabel: 'Navegação por abas',
	},
	menu: {
		linkLabel: 'Link',
		moreThan99Items: 'Mais de 99 itens',
		itemsCount: (count) => `${count} itens`,
	},
	container: {
		close: 'Fechar',
		toggleSheet: 'Alternar painel',
	},
	label: {
		optional: '(opcional)',
	},
	truncate: {
		expand: 'Ver mais',
		collapse: 'Ver menos',
	},
	link: {
		opensInNewTab: '(abre em uma nova aba)',
	},
});

/**
 * Deep-merges partial message overrides with English defaults.
 */
export function mergeMessages(overrides = {}) {
	return {
		common: { ...defaultMessagesEn.common, ...(overrides.common || {}) },
		alert: { ...defaultMessagesEn.alert, ...(overrides.alert || {}) },
		textInput: { ...defaultMessagesEn.textInput, ...(overrides.textInput || {}) },
		select: { ...defaultMessagesEn.select, ...(overrides.select || {}) },
		multiSelect: { ...defaultMessagesEn.multiSelect, ...(overrides.multiSelect || {}) },
		tabs: { ...defaultMessagesEn.tabs, ...(overrides.tabs || {}) },
		menu: { ...defaultMessagesEn.menu, ...(overrides.menu || {}) },
		container: { ...defaultMessagesEn.container, ...(overrides.container || {}) },
		label: { ...defaultMessagesEn.label, ...(overrides.label || {}) },
		truncate: { ...defaultMessagesEn.truncate, ...(overrides.truncate || {}) },
		link: { ...defaultMessagesEn.link, ...(overrides.link || {}) },
	};
}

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
		locale: 'en',
		dir: 'ltr',
		messages: defaultMessagesEn,
	};
}
