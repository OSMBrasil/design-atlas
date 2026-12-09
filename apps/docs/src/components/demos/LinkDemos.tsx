/**
 * Live Link examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { AtlLink } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const row = { display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-24)' } as const;

function BasePreview() {
	return <AtlLink href="#">Map features</AtlLink>;
}

function VariantsPreview() {
	return (
		<div style={row}>
			<AtlLink href="#" variant="underline">Always underlined</AtlLink>
			<AtlLink href="#" variant="basic">Underlined on hover</AtlLink>
		</div>
	);
}

function InlinePreview() {
	return (
		<p style={{ margin: 0 }}>
			Before you edit, read the <AtlLink href="#" inline>mapping guidelines</AtlLink> for your area.
		</p>
	);
}

function ExternalPreview() {
	return <AtlLink href="https://www.openstreetmap.org" external>OpenStreetMap</AtlLink>;
}

function SizesPreview() {
	return (
		<div style={row}>
			<AtlLink href="#" size="md">Medium link</AtlLink>
			<AtlLink href="#" size="sm">Small link</AtlLink>
		</div>
	);
}

export function BaseDemo() {
	return (
		<DemoFrame code={`
import { AtlLink } from '@design-atlas/react';

<AtlLink href="/features">Map features</AtlLink>
`}>
			<BasePreview />
		</DemoFrame>
	);
}

export function VariantsDemo() {
	return (
		<DemoFrame code={`
<AtlLink href="#" variant="underline">Always underlined</AtlLink>
<AtlLink href="#" variant="basic">Underlined on hover</AtlLink>
`}>
			<VariantsPreview />
		</DemoFrame>
	);
}

export function InlineDemo() {
	return (
		<DemoFrame code={`
<p>
	Before you edit, read the <AtlLink href="/guidelines" inline>mapping guidelines</AtlLink> for your area.
</p>
`}>
			<InlinePreview />
		</DemoFrame>
	);
}

export function ExternalDemo() {
	return (
		<DemoFrame code={`
<AtlLink href="https://www.openstreetmap.org" external>OpenStreetMap</AtlLink>
`}>
			<ExternalPreview />
		</DemoFrame>
	);
}

export function SizesDemo() {
	return (
		<DemoFrame code={`
<AtlLink href="#" size="md">Medium link</AtlLink>
<AtlLink href="#" size="sm">Small link</AtlLink>
`}>
			<SizesPreview />
		</DemoFrame>
	);
}
