/**
 * Live Button, ButtonGroup and ToggleButton examples for the docs pages.
 * Each export is one demo in a DemoFrame; keep the preview and its `code` in sync.
 */
import { useState } from 'react';
import {
	AtlButton,
	AtlButtonGroup,
	AtlToggleButton,
	AtlToggleGroup,
	AtlToggleGroupItem,
} from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--spacing-12)' } as const;

/* Button */

export function VariantsDemo() {
	return (
		<DemoFrame code={`
<AtlButton>Upload changes</AtlButton>
<AtlButton variant="outline">Preview</AtlButton>
<AtlButton variant="ghost">Cancel</AtlButton>
`}>
			<div style={row}>
				<AtlButton>Upload changes</AtlButton>
				<AtlButton variant="outline">Preview</AtlButton>
				<AtlButton variant="ghost">Cancel</AtlButton>
			</div>
		</DemoFrame>
	);
}

export function TonesDemo() {
	return (
		<DemoFrame code={`
<AtlButton tone="accent">Save</AtlButton>
<AtlButton tone="neutral" variant="outline">Edit</AtlButton>
<AtlButton tone="danger">Delete layer</AtlButton>
`}>
			<div style={row}>
				<AtlButton tone="accent">Save</AtlButton>
				<AtlButton tone="neutral" variant="outline">Edit</AtlButton>
				<AtlButton tone="danger">Delete layer</AtlButton>
			</div>
		</DemoFrame>
	);
}

export function SizesDemo() {
	return (
		<DemoFrame code={`
<AtlButton size="sm">Small</AtlButton>
<AtlButton size="md">Medium</AtlButton>
<AtlButton size="lg">Large</AtlButton>
`}>
			<div style={row}>
				<AtlButton size="sm">Small</AtlButton>
				<AtlButton size="md">Medium</AtlButton>
				<AtlButton size="lg">Large</AtlButton>
			</div>
		</DemoFrame>
	);
}

export function IconDemo() {
	return (
		<DemoFrame code={`
<AtlButton icon="download" variant="outline">Export GeoJSON</AtlButton>
<AtlButton icon="search" variant="ghost" tone="neutral" aria-label="Search" />
`}>
			<div style={row}>
				<AtlButton icon="download" variant="outline">Export GeoJSON</AtlButton>
				<AtlButton icon="search" variant="ghost" tone="neutral" aria-label="Search" />
			</div>
		</DemoFrame>
	);
}

export function DisabledDemo() {
	return (
		<DemoFrame code={`
<AtlButton disabled>Upload changes</AtlButton>
`}>
			<AtlButton disabled>Upload changes</AtlButton>
		</DemoFrame>
	);
}

/* ButtonGroup */

export function GroupDemo() {
	return (
		<DemoFrame code={`
<AtlButtonGroup ariaLabel="Export">
	<AtlButton variant="outline" tone="neutral">GeoJSON</AtlButton>
	<AtlButton variant="outline" tone="neutral">KML</AtlButton>
	<AtlButton variant="outline" tone="neutral">CSV</AtlButton>
</AtlButtonGroup>
`}>
			<AtlButtonGroup ariaLabel="Export">
				<AtlButton variant="outline" tone="neutral">GeoJSON</AtlButton>
				<AtlButton variant="outline" tone="neutral">KML</AtlButton>
				<AtlButton variant="outline" tone="neutral">CSV</AtlButton>
			</AtlButtonGroup>
		</DemoFrame>
	);
}

export function AttachedDemo() {
	return (
		<DemoFrame code={`
<AtlButtonGroup attached ariaLabel="Zoom">
	<AtlButton variant="outline" tone="neutral" icon="add" aria-label="Zoom in" />
	<AtlButton variant="outline" tone="neutral" icon="remove" aria-label="Zoom out" />
</AtlButtonGroup>
`}>
			<AtlButtonGroup attached ariaLabel="Zoom">
				<AtlButton variant="outline" tone="neutral" icon="add" aria-label="Zoom in" />
				<AtlButton variant="outline" tone="neutral" icon="remove" aria-label="Zoom out" />
			</AtlButtonGroup>
		</DemoFrame>
	);
}

export function GroupSizeDemo() {
	return (
		<DemoFrame code={`
<AtlButtonGroup size="sm" ariaLabel="History">
	<AtlButton variant="outline" tone="neutral" icon="undo">Undo</AtlButton>
	<AtlButton variant="outline" tone="neutral" icon="redo">Redo</AtlButton>
</AtlButtonGroup>
`}>
			<AtlButtonGroup size="sm" ariaLabel="History">
				<AtlButton variant="outline" tone="neutral" icon="undo">Undo</AtlButton>
				<AtlButton variant="outline" tone="neutral" icon="redo">Redo</AtlButton>
			</AtlButtonGroup>
		</DemoFrame>
	);
}

/* ToggleButton */

function TogglePreview() {
	const [on, setOn] = useState(false);
	return (
		<AtlToggleButton icon="layers" pressed={on} onPressedChange={setOn}>
			Show buildings
		</AtlToggleButton>
	);
}

export function ToggleDemo() {
	return (
		<DemoFrame code={`
const [on, setOn] = useState(false);

<AtlToggleButton icon="layers" pressed={on} onPressedChange={setOn}>
	Show buildings
</AtlToggleButton>
`}>
			<TogglePreview />
		</DemoFrame>
	);
}

export function ToggleGroupDemo() {
	return (
		<DemoFrame code={`
<AtlToggleGroup ariaLabel="Map style" defaultValue="map">
	<AtlToggleGroupItem value="map">Map</AtlToggleGroupItem>
	<AtlToggleGroupItem value="satellite">Satellite</AtlToggleGroupItem>
	<AtlToggleGroupItem value="terrain">Terrain</AtlToggleGroupItem>
</AtlToggleGroup>
`}>
			<AtlToggleGroup ariaLabel="Map style" defaultValue="map">
				<AtlToggleGroupItem value="map">Map</AtlToggleGroupItem>
				<AtlToggleGroupItem value="satellite">Satellite</AtlToggleGroupItem>
				<AtlToggleGroupItem value="terrain">Terrain</AtlToggleGroupItem>
			</AtlToggleGroup>
		</DemoFrame>
	);
}

export function ToggleIconDemo() {
	return (
		<DemoFrame code={`
<AtlToggleGroup ariaLabel="Panel" defaultValue="map" size="sm">
	<AtlToggleGroupItem value="map" icon="map" aria-label="Map" />
	<AtlToggleGroupItem value="layers" icon="layers" aria-label="Layers" />
	<AtlToggleGroupItem value="search" icon="search" aria-label="Search" />
</AtlToggleGroup>
`}>
			<AtlToggleGroup ariaLabel="Panel" defaultValue="map" size="sm">
				<AtlToggleGroupItem value="map" icon="map" aria-label="Map" />
				<AtlToggleGroupItem value="layers" icon="layers" aria-label="Layers" />
				<AtlToggleGroupItem value="search" icon="search" aria-label="Search" />
			</AtlToggleGroup>
		</DemoFrame>
	);
}
