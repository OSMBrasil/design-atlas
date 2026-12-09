/** A header link, or a menu (`items`) such as Toolkit. `match` prefixes decide the active item. */
export interface NavItem {
	label: string;
	href?: string;
	match: string[];
	items?: { label: string; href: string; match: string[] }[];
}

/** Atlas top navigation, shared by the desktop header and the mobile menu. */
export const navItems: NavItem[] = [
	{ label: 'Using Atlas', href: '/using-atlas/accessing-atlas/', match: ['/using-atlas/'] },
	{ label: 'Contributing', href: '/contributing/', match: ['/contributing/'] },
	{ label: 'Style Guide', href: '/style-guide/', match: ['/style-guide/'] },
	{
		label: 'Toolkit',
		match: ['/design-tokens/', '/components/'],
		items: [
			{ label: 'Design tokens', href: '/design-tokens/', match: ['/design-tokens/'] },
			{ label: 'Components', href: '/components/', match: ['/components/'] },
		],
	},
];

export const isActive = (match: string[], path: string) => match.some((prefix) => path.startsWith(prefix));

/** Version label shown next to the site title. */
export const version = 'v0.2';
