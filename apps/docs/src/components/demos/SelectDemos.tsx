/**
 * Live Select examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import {
	AtlSelect,
	AtlSelectGroup,
	AtlSelectItem,
	AtlSelectLabel,
	AtlSelectSeparator,
} from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

function BasicPreview() {
	return <AtlSelect aria-label="Base map" placeholder="Choose a base map" options={['Standard', 'Satellite', 'Terrain']} />;
}

function OptionsPreview() {
	return (
		<AtlSelect
			aria-label="Transport"
			defaultValue="car"
			options={[
				{ value: 'car', label: 'Car' },
				{ value: 'bike', label: 'Bicycle' },
				{ value: 'train', label: 'Train', disabled: true },
			]}
		/>
	);
}

function IconPreview() {
	return <AtlSelect aria-label="Language" icon="language" placeholder="Language" options={['English', 'Português', 'Español']} />;
}

function GroupsPreview() {
	const [value, setValue] = useState('br');
	return (
		<AtlSelect aria-label="Country" value={value} onValueChange={setValue}>
			<AtlSelectGroup>
				<AtlSelectLabel>Americas</AtlSelectLabel>
				<AtlSelectItem value="br">Brazil</AtlSelectItem>
				<AtlSelectItem value="us">United States</AtlSelectItem>
			</AtlSelectGroup>
			<AtlSelectSeparator />
			<AtlSelectGroup>
				<AtlSelectLabel>Europe</AtlSelectLabel>
				<AtlSelectItem value="pt">Portugal</AtlSelectItem>
				<AtlSelectItem value="es">Spain</AtlSelectItem>
			</AtlSelectGroup>
		</AtlSelect>
	);
}

function LabelPreview() {
	return (
		<AtlSelect
			label="Region"
			description="Used to show local map features."
			options={['North', 'Northeast', 'Central-West', 'Southeast', 'South']}
		/>
	);
}

function ErrorPreview() {
	return <AtlSelect label="Region" error errorText="Choose a region." options={['North', 'South']} />;
}

function DisabledPreview() {
	return <AtlSelect aria-label="Base map" disabled defaultValue="Standard" options={['Standard', 'Satellite']} />;
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlSelect } from '@design-atlas/react';

<AtlSelect aria-label="Base map" placeholder="Choose a base map" options={['Standard', 'Satellite', 'Terrain']} />
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function OptionsDemo() {
	return (
		<DemoFrame code={`
<AtlSelect
	aria-label="Transport"
	defaultValue="car"
	options={[
		{ value: 'car', label: 'Car' },
		{ value: 'bike', label: 'Bicycle' },
		{ value: 'train', label: 'Train', disabled: true },
	]}
/>
`}>
			<OptionsPreview />
		</DemoFrame>
	);
}

function MapStylePreview() {
	const [style, setStyle] = useState('streets');
	return (
		<div style={{ width: '16rem' }}>
			<AtlSelect
				label="Map style"
				icon="map"
				showCheck
				value={style}
				onValueChange={setStyle}
				options={['streets', 'satellite', 'terrain', { value: 'transit', label: 'transit', disabled: true }]}
			/>
		</div>
	);
}

export function MapStyleDemo() {
	return (
		<DemoFrame code={`
const [style, setStyle] = useState('streets');

<AtlSelect
	label="Map style"
	icon="map"
	showCheck
	value={style}
	onValueChange={setStyle}
	options={['streets', 'satellite', 'terrain', { value: 'transit', label: 'transit', disabled: true }]}
/>
`}>
			<MapStylePreview />
		</DemoFrame>
	);
}

export function IconDemo() {
	return (
		<DemoFrame code={`
<AtlSelect aria-label="Language" icon="language" placeholder="Language" options={['English', 'Português', 'Español']} />
`}>
			<IconPreview />
		</DemoFrame>
	);
}

export function GroupsDemo() {
	return (
		<DemoFrame code={`
import { AtlSelect, AtlSelectGroup, AtlSelectItem, AtlSelectLabel, AtlSelectSeparator } from '@design-atlas/react';

const [value, setValue] = useState('br');

<AtlSelect aria-label="Country" value={value} onValueChange={setValue}>
	<AtlSelectGroup>
		<AtlSelectLabel>Americas</AtlSelectLabel>
		<AtlSelectItem value="br">Brazil</AtlSelectItem>
		<AtlSelectItem value="us">United States</AtlSelectItem>
	</AtlSelectGroup>
	<AtlSelectSeparator />
	<AtlSelectGroup>
		<AtlSelectLabel>Europe</AtlSelectLabel>
		<AtlSelectItem value="pt">Portugal</AtlSelectItem>
		<AtlSelectItem value="es">Spain</AtlSelectItem>
	</AtlSelectGroup>
</AtlSelect>
`}>
			<GroupsPreview />
		</DemoFrame>
	);
}

export function LabelDemo() {
	return (
		<DemoFrame code={`
<AtlSelect
	label="Region"
	description="Used to show local map features."
	options={['North', 'Northeast', 'Central-West', 'Southeast', 'South']}
/>
`}>
			<LabelPreview />
		</DemoFrame>
	);
}

export function ErrorDemo() {
	return (
		<DemoFrame code={`
<AtlSelect label="Region" error errorText="Choose a region." options={['North', 'South']} />
`}>
			<ErrorPreview />
		</DemoFrame>
	);
}

export function DisabledDemo() {
	return (
		<DemoFrame code={`
<AtlSelect aria-label="Base map" disabled defaultValue="Standard" options={['Standard', 'Satellite']} />
`}>
			<DisabledPreview />
		</DemoFrame>
	);
}
