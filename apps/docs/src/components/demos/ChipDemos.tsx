/**
 * Live Chip examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import { AtlChip } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const row = { display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-8)' } as const;

const layers = ['Roads', 'Buildings', 'Waterways', 'Parks'];

function KindsPreview() {
	return (
		<div style={row}>
			<AtlChip>Draft</AtlChip>
			<AtlChip kind="info">In review</AtlChip>
			<AtlChip kind="success">Published</AtlChip>
			<AtlChip kind="warning">Outdated</AtlChip>
			<AtlChip kind="error">Conflict</AtlChip>
		</div>
	);
}

function FilterPreview() {
	const [active, setActive] = useState<string[]>(['Roads']);
	const toggle = (name: string) =>
		setActive((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));
	return (
		<div style={row}>
			{layers.map((name) => (
				<AtlChip
					key={name}
					selected={active.includes(name)}
					startIcon={active.includes(name) ? 'check' : null}
					onClick={() => toggle(name)}
				>
					{name}
				</AtlChip>
			))}
		</div>
	);
}

function RemovablePreview() {
	const [tags, setTags] = useState(['amenity=cafe', 'wifi=yes', 'outdoor_seating=yes']);
	return (
		<div style={row}>
			{tags.map((tag) => (
				<AtlChip key={tag} onRemove={() => setTags((list) => list.filter((t) => t !== tag))} removeText={`Remove ${tag}`}>
					{tag}
				</AtlChip>
			))}
		</div>
	);
}

function IconPreview() {
	return (
		<div style={row}>
			<AtlChip startIcon="map">Map</AtlChip>
			<AtlChip startIcon="location_city">City</AtlChip>
			<AtlChip startIcon="layers">3 layers</AtlChip>
		</div>
	);
}

function DisabledPreview() {
	return (
		<div style={row}>
			<AtlChip disabled onClick={() => {}}>Satellite</AtlChip>
			<AtlChip disabled removable>Archived</AtlChip>
		</div>
	);
}

export function KindsDemo() {
	return (
		<DemoFrame code={`
import { AtlChip } from '@design-atlas/react';

<AtlChip>Draft</AtlChip>
<AtlChip kind="info">In review</AtlChip>
<AtlChip kind="success">Published</AtlChip>
<AtlChip kind="warning">Outdated</AtlChip>
<AtlChip kind="error">Conflict</AtlChip>
`}>
			<KindsPreview />
		</DemoFrame>
	);
}

export function FilterDemo() {
	return (
		<DemoFrame code={`
const [active, setActive] = useState(['Roads']);

{['Roads', 'Buildings', 'Waterways', 'Parks'].map((name) => (
	<AtlChip
		key={name}
		selected={active.includes(name)}
		startIcon={active.includes(name) ? 'check' : null}
		onClick={() => toggle(name)}
	>
		{name}
	</AtlChip>
))}
`}>
			<FilterPreview />
		</DemoFrame>
	);
}

export function RemovableDemo() {
	return (
		<DemoFrame code={`
<AtlChip onRemove={() => removeTag(tag)} removeText={\`Remove \${tag}\`}>
	{tag}
</AtlChip>
`}>
			<RemovablePreview />
		</DemoFrame>
	);
}

export function IconDemo() {
	return (
		<DemoFrame code={`
<AtlChip startIcon="map">Map</AtlChip>
<AtlChip startIcon="location_city">City</AtlChip>
<AtlChip startIcon="layers">3 layers</AtlChip>
`}>
			<IconPreview />
		</DemoFrame>
	);
}

export function DisabledDemo() {
	return (
		<DemoFrame code={`
<AtlChip disabled onClick={handleClick}>Satellite</AtlChip>
<AtlChip disabled removable>Archived</AtlChip>
`}>
			<DisabledPreview />
		</DemoFrame>
	);
}
