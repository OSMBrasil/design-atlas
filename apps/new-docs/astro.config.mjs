// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
	// Using Atlas has no index page; send the section root to its first page.
	redirects: { '/using-atlas': '/using-atlas/accessing-atlas/' },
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
						{
							label: 'Architecture decisions',
							items: [
								{ autogenerate: { directory: 'using-atlas/adrs' } },
							],
						},
						{ label: 'Contact', slug: 'using-atlas/contact' },
					],
				},
				{
					label: 'Contributing',
					items: [
						{ label: 'How to contribute', slug: 'contributing' },
						{ label: 'Design basics', slug: 'contributing/design-basics' },
						{ label: 'Development basics', slug: 'contributing/development-basics' },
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
								{ label: 'Illustrations', slug: 'style-guide/illustrations' },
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
						{ autogenerate: { directory: 'components/demos' } },
					],
				},
			],
		}),
	],
});
