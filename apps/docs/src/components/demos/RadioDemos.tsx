/**
 * Live Radio examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import { AtlField, AtlRadio, AtlRadioGroup, AtlTextInput } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

function BasicPreview() {
	return (
		<AtlRadioGroup name="size" aria-label="Size" defaultValue="md">
			<AtlRadio value="sm" label="Small" />
			<AtlRadio value="md" label="Medium" />
			<AtlRadio value="lg" label="Large" />
		</AtlRadioGroup>
	);
}

function DescriptionPreview() {
	return (
		<AtlRadioGroup name="basemap" aria-label="Base map" defaultValue="standard">
			<AtlRadio value="standard" label="Standard" description="Streets, buildings and points of interest." />
			<AtlRadio value="satellite" label="Satellite" description="Aerial imagery with labels on top." />
		</AtlRadioGroup>
	);
}

function FieldPreview() {
	const [value, setValue] = useState('car');
	return (
		<AtlField isFieldset label="Route by" description="Choose how the route is calculated.">
			<AtlRadioGroup name="route" value={value} onValueChange={setValue}>
				<AtlRadio value="car" label="Car" />
				<AtlRadio value="bike" label="Bicycle" />
				<AtlRadio value="foot" label="On foot" />
			</AtlRadioGroup>
		</AtlField>
	);
}

function InlinePreview() {
	return (
		<AtlRadioGroup name="units" orientation="horizontal" aria-label="Units" defaultValue="km">
			<AtlRadio value="km" label="Kilometers" />
			<AtlRadio value="mi" label="Miles" />
		</AtlRadioGroup>
	);
}

function CustomInputPreview() {
	const [value, setValue] = useState('daily');
	return (
		<AtlRadioGroup name="frequency" aria-label="Update frequency" value={value} onValueChange={setValue}>
			<AtlRadio value="daily" label="Daily" />
			<AtlRadio value="weekly" label="Weekly" />
			<AtlRadio value="other" label="Other" />
			<AtlTextInput aria-label="Custom frequency" placeholder="Every 3 days" disabled={value !== 'other'} />
		</AtlRadioGroup>
	);
}

function ErrorPreview() {
	return (
		<AtlRadioGroup name="delivery" aria-label="Delivery" error>
			<AtlRadio value="standard" label="Standard delivery" />
			<AtlRadio value="express" label="Express delivery" errorText="Choose a delivery option." />
		</AtlRadioGroup>
	);
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlRadio, AtlRadioGroup } from '@design-atlas/react';

<AtlRadioGroup name="size" aria-label="Size" defaultValue="md">
	<AtlRadio value="sm" label="Small" />
	<AtlRadio value="md" label="Medium" />
	<AtlRadio value="lg" label="Large" />
</AtlRadioGroup>
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function DescriptionDemo() {
	return (
		<DemoFrame code={`
<AtlRadioGroup name="basemap" aria-label="Base map" defaultValue="standard">
	<AtlRadio value="standard" label="Standard" description="Streets, buildings and points of interest." />
	<AtlRadio value="satellite" label="Satellite" description="Aerial imagery with labels on top." />
</AtlRadioGroup>
`}>
			<DescriptionPreview />
		</DemoFrame>
	);
}

export function FieldDemo() {
	return (
		<DemoFrame code={`
const [value, setValue] = useState('car');

<AtlField isFieldset label="Route by" description="Choose how the route is calculated.">
	<AtlRadioGroup name="route" value={value} onValueChange={setValue}>
		<AtlRadio value="car" label="Car" />
		<AtlRadio value="bike" label="Bicycle" />
		<AtlRadio value="foot" label="On foot" />
	</AtlRadioGroup>
</AtlField>
`}>
			<FieldPreview />
		</DemoFrame>
	);
}

export function InlineDemo() {
	return (
		<DemoFrame code={`
<AtlRadioGroup name="units" orientation="horizontal" aria-label="Units" defaultValue="km">
	<AtlRadio value="km" label="Kilometers" />
	<AtlRadio value="mi" label="Miles" />
</AtlRadioGroup>
`}>
			<InlinePreview />
		</DemoFrame>
	);
}

export function CustomInputDemo() {
	return (
		<DemoFrame code={`
const [value, setValue] = useState('daily');

<AtlRadioGroup name="frequency" aria-label="Update frequency" value={value} onValueChange={setValue}>
	<AtlRadio value="daily" label="Daily" />
	<AtlRadio value="weekly" label="Weekly" />
	<AtlRadio value="other" label="Other" />
	<AtlTextInput aria-label="Custom frequency" placeholder="Every 3 days" disabled={value !== 'other'} />
</AtlRadioGroup>
`}>
			<CustomInputPreview />
		</DemoFrame>
	);
}

export function ErrorDemo() {
	return (
		<DemoFrame code={`
<AtlRadioGroup name="delivery" aria-label="Delivery" error>
	<AtlRadio value="standard" label="Standard delivery" />
	<AtlRadio value="express" label="Express delivery" errorText="Choose a delivery option." />
</AtlRadioGroup>
`}>
			<ErrorPreview />
		</DemoFrame>
	);
}
