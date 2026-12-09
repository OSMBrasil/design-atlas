import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { getCollection } from 'astro:content';

type Entry = {
	type: string;
	href?: string;
	isCurrent?: boolean;
	badge?: { text: string; variant: string; class?: string };
	entries?: Entry[];
};

const containsCurrent = (entry: Entry): boolean =>
	entry.type === 'link' ? Boolean(entry.isCurrent) : (entry.entries ?? []).some(containsCurrent);

/**
 * Show only the current section in the sidebar (Using Atlas, Contributing, Style Guide, ...),
 * matching the header navigation. Pages outside any section keep the full sidebar.
 */
/** Component pages marked `status: alpha`, by URL path. */
let alphaPaths: Promise<Set<string>> | undefined;
const getAlphaPaths = () =>
	(alphaPaths ??= getCollection('docs').then(
		(entries) =>
			new Set(entries.filter((entry) => entry.data.status === 'alpha').map((entry) => `/${entry.id}/`)),
	));

/** Alpha components get an "Alpha" chip next to their sidebar link. */
const markAlpha = (entries: Entry[], alpha: Set<string>) => {
	for (const entry of entries) {
		if (entry.type === 'link' && entry.href && alpha.has(entry.href)) {
			entry.badge = { text: 'Alpha', variant: 'danger', class: 'atl-sidebar-chip' };
		}
		if (entry.entries) markAlpha(entry.entries, alpha);
	}
};

export const onRequest = defineRouteMiddleware(async (context) => {
	const route = context.locals.starlightRoute;
	markAlpha(route.sidebar as Entry[], await getAlphaPaths());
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
