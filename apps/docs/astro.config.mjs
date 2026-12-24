// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';

const adrs = 'https://github.com/OSMBrasil/design-atlas/blob/develop/docs/adr';
const adrRedirects = {
	'/using-atlas/adrs': 'https://github.com/OSMBrasil/design-atlas/tree/develop/docs/adr',
	'/using-atlas/adrs/01-adr-design-tokens': `${adrs}/001-design-tokens.md`,
	'/using-atlas/adrs/02-svelte': `${adrs}/002-svelte.md`,
	'/using-atlas/adrs/03-adr-adoption-of-class-first-approach-in-css': `${adrs}/003-class-first-css.md`,
	'/using-atlas/adrs/04-demo-tool': `${adrs}/004-demo-tool.md`,
	'/using-atlas/adrs/05-react': `${adrs}/005-react.md`,
	'/using-atlas/adrs/06-storybook-per-framework': `${adrs}/006-storybook-per-framework.md`,
	'/using-atlas/adrs/07-internationalization': `${adrs}/007-internationalization.md`,
	'/using-atlas/adrs/08-mit-license': `${adrs}/008-mit-license.md`,
	'/using-atlas/adrs/09-react-first': `${adrs}/009-react-first.md`,
	'/using-atlas/adrs/10-use-of-llms': `${adrs}/010-use-of-llms.md`,
};

// https://astro.build/config
export default defineConfig({
	// Using Atlas has no index page; send the section root to its first page.
	redirects: { '/using-atlas': '/using-atlas/accessing-atlas/', ...adrRedirects },
	integrations: [
		react(),
		starlight({
			title: 'Atlas',
			customCss: ['./src/styles/atlas.css'],
			routeMiddleware: './src/routeMiddleware.ts',
			components: {
				Header: './src/overrides/Header.astro',
				MobileMenuFooter: './src/overrides/MobileMenuFooter.astro',
				MobileTableOfContents: './src/overrides/MobileTableOfContents.astro',
				Pagination: './src/overrides/Pagination.astro',
				PageTitle: './src/overrides/PageTitle.astro',
				ThemeSelect: './src/overrides/ThemeSelect.astro',
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/OSMBrasil/design-atlas' }],
			sidebar: [
				{
					label: 'Using Atlas',
					items: [
						{ label: 'Accessing Atlas', slug: 'using-atlas/accessing-atlas' },
						{ label: 'Designing with Atlas', slug: 'using-atlas/designing' },
						{ label: 'Developing with Atlas', slug: 'using-atlas/developing' },
						{ label: 'Guiding principles', slug: 'using-atlas/guiding-principles' },
						{ label: 'Contact', slug: 'using-atlas/contact' },
					],
				},
				{
					label: 'Contributing',
					items: [
						{ label: 'How to contribute', slug: 'contributing' },
						{ label: 'Design basics', slug: 'contributing/design-basics' },
						{ label: 'Development basics', slug: 'contributing/development-basics' },
						{ label: 'Using LLMs', slug: 'contributing/using-llms' },
						{
							label: 'Contributions',
							items: [
								{ label: 'Documentation', slug: 'contributing/contributing-documentation' },
								{ label: 'Design Tokens', slug: 'contributing/contributing-tokens' },
								{ label: 'Icons', slug: 'contributing/contributing-icons' },
								{
									label: 'Components',
									items: [
										{ label: 'Overview', slug: 'contributing/contributing-components' },
										{ label: 'Reporting and validating', slug: 'contributing/reporting-and-validating' },
										{ label: 'Designing components', slug: 'contributing/designing-components' },
										{ label: 'Developing components', slug: 'contributing/developing-components' },
										{ label: 'Testing components', slug: 'contributing/testing-components' },
										{ label: 'Component demos', slug: 'contributing/component-demos' },
										{ label: 'Working with TypeScript', slug: 'contributing/typescript' },
										{ label: 'Reviewing and documenting', slug: 'contributing/reviewing-and-documenting' },
									],
								},
							],
						},
					],
				},
				{
					label: 'Style Guide',
					items: [
						{ label: 'Overview', slug: 'style-guide' },
						{ label: 'Statement of Purpose', slug: 'style-guide/statement-of-purpose' },
						{
							label: 'Design Principles',
							items: [
								{ label: 'Overview', slug: 'style-guide/design-principles-overview' },
								{ label: 'Accessibility', slug: 'style-guide/accessibility' },
								{ label: 'Bidirectionality', slug: 'style-guide/bidirectionality' },
							],
						},
						{
							label: 'Visual Styles',
							items: [
								{ label: 'Theme', slug: 'style-guide/theme' },
								{ label: 'Typography', slug: 'style-guide/typography' },
								{ label: 'Icons', slug: 'style-guide/icons' },
								{ label: 'Images', slug: 'style-guide/images' },
							],
						},
						{
							label: 'Layout Guidelines',
							items: [
								{ label: 'Content overflow', slug: 'style-guide/content-overflow' },
								{ label: 'Using links and buttons', slug: 'style-guide/using-links-and-buttons' },
								{ label: 'Constructing forms', slug: 'style-guide/constructing-forms' },
							],
						},
						{
							label: 'Content Guidelines',
							items: [
								{ label: 'Voice and tone', slug: 'style-guide/voice-and-tone' },
								{ label: 'Writing for copy', slug: 'style-guide/writing-for-copy' },
								{ label: 'Additional resources', slug: 'style-guide/additional-resources' },
							],
						},
					],
				},
				{
					label: 'Design tokens',
					items: [
						{ label: 'Overview', slug: 'design-tokens' },
						{ label: 'Definition and structure', slug: 'design-tokens/definition-and-structure' },
						{ label: 'Border', slug: 'design-tokens/border' },
						{ label: 'Box-shadow', slug: 'design-tokens/box-shadow' },
						{ label: 'Breakpoint', slug: 'design-tokens/breakpoint' },
						{ label: 'Colors', slug: 'design-tokens/colors' },
						{ label: 'Cursor', slug: 'design-tokens/cursor' },
						{ label: 'Font', slug: 'design-tokens/font' },
						{ label: 'Opacity', slug: 'design-tokens/opacity' },
						{ label: 'Size', slug: 'design-tokens/size' },
						{ label: 'Spacing', slug: 'design-tokens/spacing' },
					],
				},
				{
					label: 'Components',
					items: [
						{ label: 'Overview', slug: 'components' },
						{
							label: 'Actions',
							collapsed: true,
							items: [
								{ label: 'Button', slug: 'components/demos/button' },
								{ label: 'ButtonGroup', slug: 'components/demos/button-group' },
								{ label: 'ToggleButton', slug: 'components/demos/toggle-button' },
								{ label: 'Link', slug: 'components/demos/link' },
								{ label: 'Menu', slug: 'components/demos/menu' },
							],
						},
						{
							label: 'Forms',
							collapsed: true,
							items: [
								{ label: 'Checkbox', slug: 'components/demos/checkbox' },
								{ label: 'Field', slug: 'components/demos/field' },
								{ label: 'Label', slug: 'components/demos/label' },
								{ label: 'MultiSelect', slug: 'components/demos/multiselect' },
								{ label: 'Radio', slug: 'components/demos/radio' },
								{ label: 'Select', slug: 'components/demos/select' },
								{ label: 'TextArea', slug: 'components/demos/text-area' },
								{ label: 'TextInput', slug: 'components/demos/textinput' },
								{ label: 'ToggleSwitch', slug: 'components/demos/toggleswitch' },
							],
						},
						{
							label: 'Feedback and status',
							collapsed: true,
							items: [
								{ label: 'Badge', slug: 'components/demos/badge' },
								{ label: 'Chip', slug: 'components/demos/chip' },
								{ label: 'Message', slug: 'components/demos/message' },
								{ label: 'Tooltip', slug: 'components/demos/tooltip' },
							],
						},
						{
							label: 'Navigation',
							collapsed: true,
							items: [
								{ label: 'Pagination', slug: 'components/demos/pagination' },
								{ label: 'Tabs', slug: 'components/demos/tabs' },
							],
						},
						{
							label: 'Layout and content',
							collapsed: true,
							items: [
								{ label: 'Accordion', slug: 'components/demos/accordion' },
								{ label: 'Truncate', slug: 'components/demos/truncate' },
							],
						},
					],
				},
			],
		}),
	],
});
