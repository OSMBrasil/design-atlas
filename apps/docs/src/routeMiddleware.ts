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
/** Sidebar chip for each pre-release status set in a page's frontmatter. */
const statusBadges = {
	alpha: { text: 'Alpha', variant: 'danger', class: 'atl-sidebar-chip' },
	beta: { text: 'Beta', variant: 'caution', class: 'atl-sidebar-chip beta' },
} as const;
type BadgeStatus = keyof typeof statusBadges;

/** Component pages marked `status: alpha` or `status: beta`, by URL path. */
let statusPaths: Promise<Map<string, BadgeStatus>> | undefined;
const getStatusPaths = () =>
	(statusPaths ??= getCollection('docs').then(
		(entries) =>
			new Map(
				entries
					.filter((entry) => entry.data.status === 'alpha' || entry.data.status === 'beta')
					.map((entry) => [`/${entry.id}/`, entry.data.status as BadgeStatus]),
			),
	));

/** Alpha and beta components get a status chip next to their sidebar link. */
const markStatus = (entries: Entry[], statuses: Map<string, BadgeStatus>) => {
	for (const entry of entries) {
		const status = entry.type === 'link' && entry.href ? statuses.get(entry.href) : undefined;
		if (status) entry.badge = { ...statusBadges[status] };
		if (entry.entries) markStatus(entry.entries, statuses);
	}
};

export const onRequest = defineRouteMiddleware(async (context) => {
	const route = context.locals.starlightRoute;
	markStatus(route.sidebar as Entry[], await getStatusPaths());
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
