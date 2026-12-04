/**
 * Live ToggleSwitch examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { AtlField, AtlToggleSwitch } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--spacing-12)' } as const;

function BasicPreview() {
	return <AtlToggleSwitch label="Show traffic layer" />;
}

function DescriptionPreview() {
	return (
		<AtlToggleSwitch
			label="Offline maps"
			description="Download map tiles so the app works without a connection."
			defaultChecked
		/>
	);
}

function StateLabelsPreview() {
	return <AtlToggleSwitch label="Dark mode" labelA="Off" labelB="On" />;
}

function HiddenLabelPreview() {
	return <AtlToggleSwitch label="Mute audio" hideLabel />;
}

function SizesPreview() {
	return (
		<div style={column}>
			<AtlToggleSwitch label="Medium (md)" size="md" />
			<AtlToggleSwitch label="Small (sm)" size="sm" />
		</div>
	);
}

function GroupPreview() {
	return (
		<AtlField isFieldset label="Notifications" description="Choose what you want to be notified about.">
			<div style={column}>
				<AtlToggleSwitch name="edits" label="Edits to my changesets" defaultChecked />
				<AtlToggleSwitch name="comments" label="Comments on my notes" />
				<AtlToggleSwitch name="news" label="Community news" />
			</div>
		</AtlField>
	);
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlToggleSwitch } from '@design-atlas/react';

<AtlToggleSwitch label="Show traffic layer" />
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function DescriptionDemo() {
	return (
		<DemoFrame code={`
<AtlToggleSwitch
	label="Offline maps"
	description="Download map tiles so the app works without a connection."
	defaultChecked
/>
`}>
			<DescriptionPreview />
		</DemoFrame>
	);
}

export function StateLabelsDemo() {
	return (
		<DemoFrame code={`
<AtlToggleSwitch label="Dark mode" labelA="Off" labelB="On" />
`}>
			<StateLabelsPreview />
		</DemoFrame>
	);
}

export function HiddenLabelDemo() {
	return (
		<DemoFrame code={`
<AtlToggleSwitch label="Mute audio" hideLabel />
`}>
			<HiddenLabelPreview />
		</DemoFrame>
	);
}

export function SizesDemo() {
	return (
		<DemoFrame code={`
<AtlToggleSwitch label="Medium (md)" size="md" />
<AtlToggleSwitch label="Small (sm)" size="sm" />
`}>
			<SizesPreview />
		</DemoFrame>
	);
}

export function GroupDemo() {
	return (
		<DemoFrame code={`
<AtlField isFieldset label="Notifications" description="Choose what you want to be notified about.">
	<AtlToggleSwitch name="edits" label="Edits to my changesets" defaultChecked />
	<AtlToggleSwitch name="comments" label="Comments on my notes" />
	<AtlToggleSwitch name="news" label="Community news" />
</AtlField>
`}>
			<GroupPreview />
		</DemoFrame>
	);
}
