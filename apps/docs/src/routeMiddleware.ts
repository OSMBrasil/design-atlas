import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

type Entry = { type: string; isCurrent?: boolean; entries?: Entry[] };

const containsCurrent = (entry: Entry): boolean =>
	entry.type === 'link' ? Boolean(entry.isCurrent) : (entry.entries ?? []).some(containsCurrent);

/**
 * Show only the current section in the sidebar (Using Atlas, Contributing, Style Guide, ...),
 * matching the header navigation. Pages outside any section keep the full sidebar.
 */
export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	const section = route.sidebar.find((entry) => entry.type === 'group' && containsCurrent(entry));
	if (section?.type === 'group') {
		route.sidebar = section.entries;
	}

	// Starlight adds an "Overview" entry for the page top (#_top). Drop it when the page
	// already has its own top-level heading with the same label, to avoid two "Overview" items.
	const toc = route.toc;
	if (toc) {
		const [top, ...rest] = toc.items;
		if (top?.slug === '_top' && rest.some((item) => item.text === top.text)) {
			toc.items = rest;
		}
	}
});
