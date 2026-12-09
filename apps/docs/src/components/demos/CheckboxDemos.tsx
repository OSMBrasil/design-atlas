/**
 * Live Checkbox examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import { AtlCheckbox, AtlCheckboxGroup, AtlField } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

function BasicPreview() {
	return <AtlCheckbox label="Send me notifications" />;
}

function DescriptionPreview() {
	return (
		<AtlCheckbox
			label="Show building outlines"
			description="Outlines are drawn on top of the base map at zoom 15 and above."
		/>
	);
}

function GroupPreview() {
	const [selected, setSelected] = useState(['roads']);
	return (
		<AtlField isFieldset label="Map layers" description="Select which layers are visible on the map.">
			<AtlCheckboxGroup name="layers" selected={selected} onSelectedChange={setSelected}>
				<AtlCheckbox value="roads" label="Roads" />
				<AtlCheckbox value="buildings" label="Buildings" />
				<AtlCheckbox value="water" label="Waterways" />
			</AtlCheckboxGroup>
		</AtlField>
	);
}

function InlinePreview() {
	return (
		<AtlCheckboxGroup name="days" orientation="horizontal" aria-label="Days" defaultSelected={['mon']}>
			<AtlCheckbox value="mon" label="Mon" />
			<AtlCheckbox value="tue" label="Tue" />
			<AtlCheckbox value="wed" label="Wed" />
		</AtlCheckboxGroup>
	);
}

const LAYERS = ['Roads', 'Buildings', 'Waterways'];

function IndeterminatePreview() {
	const [selected, setSelected] = useState(['Roads']);
	const all = selected.length === LAYERS.length;
	const parent = all ? true : selected.length > 0 ? 'indeterminate' : false;
	return (
		<div>
			<AtlCheckbox
				label="All layers"
				checked={parent}
				onCheckedChange={() => setSelected(all ? [] : LAYERS)}
			/>
			<AtlCheckboxGroup
				aria-label="Layers"
				selected={selected}
				onSelectedChange={setSelected}
				style={{ paddingInlineStart: 'var(--spacing-24)' }}
			>
				{LAYERS.map((layer) => (
					<AtlCheckbox key={layer} value={layer} label={layer} />
				))}
			</AtlCheckboxGroup>
		</div>
	);
}

function ErrorPreview() {
	return <AtlCheckbox label="I accept the terms" required error errorText="You must accept the terms to continue." />;
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlCheckbox } from '@design-atlas/react';

<AtlCheckbox label="Send me notifications" />
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function DescriptionDemo() {
	return (
		<DemoFrame code={`
<AtlCheckbox
	label="Show building outlines"
	description="Outlines are drawn on top of the base map at zoom 15 and above."
/>
`}>
			<DescriptionPreview />
		</DemoFrame>
	);
}

export function GroupDemo() {
	return (
		<DemoFrame code={`
const [selected, setSelected] = useState(['roads']);

<AtlField isFieldset label="Map layers" description="Select which layers are visible on the map.">
	<AtlCheckboxGroup name="layers" selected={selected} onSelectedChange={setSelected}>
		<AtlCheckbox value="roads" label="Roads" />
		<AtlCheckbox value="buildings" label="Buildings" />
		<AtlCheckbox value="water" label="Waterways" />
	</AtlCheckboxGroup>
</AtlField>
`}>
			<GroupPreview />
		</DemoFrame>
	);
}

export function InlineDemo() {
	return (
		<DemoFrame code={`
<AtlCheckboxGroup name="days" orientation="horizontal" aria-label="Days" defaultSelected={['mon']}>
	<AtlCheckbox value="mon" label="Mon" />
	<AtlCheckbox value="tue" label="Tue" />
	<AtlCheckbox value="wed" label="Wed" />
</AtlCheckboxGroup>
`}>
			<InlinePreview />
		</DemoFrame>
	);
}

export function IndeterminateDemo() {
	return (
		<DemoFrame code={`
const layers = ['Roads', 'Buildings', 'Waterways'];
const [selected, setSelected] = useState(['Roads']);
const all = selected.length === layers.length;
const parent = all ? true : selected.length > 0 ? 'indeterminate' : false;

<AtlCheckbox
	label="All layers"
	checked={parent}
	onCheckedChange={() => setSelected(all ? [] : layers)}
/>
<AtlCheckboxGroup aria-label="Layers" selected={selected} onSelectedChange={setSelected}>
	{layers.map((layer) => (
		<AtlCheckbox key={layer} value={layer} label={layer} />
	))}
</AtlCheckboxGroup>
`}>
			<IndeterminatePreview />
		</DemoFrame>
	);
}

export function ErrorDemo() {
	return (
		<DemoFrame code={`
<AtlCheckbox
	label="I accept the terms"
	required
	error
	errorText="You must accept the terms to continue."
/>
`}>
			<ErrorPreview />
		</DemoFrame>
	);
}

export function TristateDemo() {
	return (
		<DemoFrame code={`
<AtlCheckbox label="Has wheelchair access" tristate />
`}>
			<AtlCheckbox label="Has wheelchair access" tristate />
		</DemoFrame>
	);
}
