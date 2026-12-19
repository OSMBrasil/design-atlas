/**
 * Live MultiSelect examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import { AtlMultiSelect } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const layers = [
	{ value: 'roads', label: 'Roads' },
	{ value: 'buildings', label: 'Buildings' },
	{ value: 'water', label: 'Waterways' },
	{ value: 'parks', label: 'Parks' },
	{ value: 'rail', label: 'Railways', disabled: true },
];

const layersCode = `const layers = [
	{ value: 'roads', label: 'Roads' },
	{ value: 'buildings', label: 'Buildings' },
	{ value: 'water', label: 'Waterways' },
	{ value: 'parks', label: 'Parks' },
	{ value: 'rail', label: 'Railways', disabled: true },
];`;

function BasicPreview() {
	return <AtlMultiSelect label="Map layers" placeholder="Select layers" options={layers} />;
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlMultiSelect } from '@design-atlas/react';

${layersCode}

<AtlMultiSelect label="Map layers" placeholder="Select layers" options={layers} />
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

function ControlledPreview() {
	const [selected, setSelected] = useState<string[]>(['roads']);
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
			<AtlMultiSelect
				label="Visible layers"
				icon="layers"
				options={layers}
				value={selected}
				onValueChange={setSelected}
			/>
			<span className="body-sm color-subtle">
				Selected: {selected.length ? selected.join(', ') : 'none'}
			</span>
		</div>
	);
}

export function ControlledDemo() {
	return (
		<DemoFrame code={`
const [selected, setSelected] = useState(['roads']);

<AtlMultiSelect
	label="Visible layers"
	icon="layers"
	options={layers}
	value={selected}
	onValueChange={setSelected}
/>
`}>
			<ControlledPreview />
		</DemoFrame>
	);
}

function ClearablePreview() {
	return (
		<AtlMultiSelect
			label="Points of interest"
			options={['Hospitals', 'Schools', 'Pharmacies', 'Bus stops']}
			defaultValue={['Hospitals', 'Schools', 'Pharmacies', 'Bus stops']}
			clearable
		/>
	);
}

export function ClearableDemo() {
	return (
		<DemoFrame code={`
<AtlMultiSelect
	label="Points of interest"
	options={['Hospitals', 'Schools', 'Pharmacies', 'Bus stops']}
	defaultValue={['Hospitals', 'Schools', 'Pharmacies', 'Bus stops']}
	clearable
/>
`}>
			<ClearablePreview />
		</DemoFrame>
	);
}

function InvalidAndDisabledPreview() {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
			<AtlMultiSelect
				label="Required layers"
				options={layers}
				error
				errorText="Select at least one layer."
			/>
			<AtlMultiSelect label="Locked layers" options={layers} defaultValue={['roads']} disabled />
		</div>
	);
}

export function InvalidAndDisabledDemo() {
	return (
		<DemoFrame code={`
<AtlMultiSelect
	label="Required layers"
	options={layers}
	error
	errorText="Select at least one layer."
/>
<AtlMultiSelect label="Locked layers" options={layers} defaultValue={['roads']} disabled />
`}>
			<InvalidAndDisabledPreview />
		</DemoFrame>
	);
}
