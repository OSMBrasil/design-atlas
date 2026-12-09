/**
 * Live Field examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import { AtlField, AtlRadio, AtlRadioGroup, AtlTextArea, AtlTextInput } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--spacing-16)', width: '100%' } as const;

function SinglePreview() {
	return (
		<AtlField label="Username" description="Choose a unique public name.">
			<AtlTextInput placeholder="mapper42" />
		</AtlField>
	);
}

function ValidationPreview() {
	return (
		<div style={column}>
			<AtlField label="Username" status="error" messages={{ error: 'Username must be at least 2 characters.' }}>
				<AtlTextInput defaultValue="a" />
			</AtlField>
			<AtlField label="Email" status="warning" messages={{ warning: 'This address is already linked to another account.' }}>
				<AtlTextInput defaultValue="mapper@example.com" />
			</AtlField>
			<AtlField label="Display name" status="success" messages={{ success: 'This name is available.' }}>
				<AtlTextInput defaultValue="Mapper 42" />
			</AtlField>
		</div>
	);
}

function HelpTextPreview() {
	const [bio, setBio] = useState('');
	return (
		<AtlField label="Bio" optional helpText={`${bio.length} / 160 characters`}>
			<AtlTextArea rows={3} maxLength={160} value={bio} onChange={(event) => setBio(event.target.value)} />
		</AtlField>
	);
}

function FieldsetPreview() {
	return (
		<AtlField isFieldset label="Plan" description="You can change your plan at any time.">
			<AtlRadioGroup name="plan" defaultValue="free">
				<AtlRadio value="free" label="Free" />
				<AtlRadio value="pro" label="Pro" />
			</AtlRadioGroup>
		</AtlField>
	);
}

function NestedPreview() {
	return (
		<AtlField isFieldset label="Full name">
			<div style={column}>
				<AtlField label="First name">
					<AtlTextInput />
				</AtlField>
				<AtlField label="Last name">
					<AtlTextInput />
				</AtlField>
			</div>
		</AtlField>
	);
}

function DisabledPreview() {
	return (
		<AtlField label="Organization" description="Managed by your administrator." disabled>
			<AtlTextInput defaultValue="OpenStreetMap Brasil" />
		</AtlField>
	);
}

export function SingleDemo() {
	return (
		<DemoFrame code={`
import { AtlField, AtlTextInput } from '@design-atlas/react';

<AtlField label="Username" description="Choose a unique public name.">
	<AtlTextInput placeholder="mapper42" />
</AtlField>
`}>
			<SinglePreview />
		</DemoFrame>
	);
}

export function ValidationDemo() {
	return (
		<DemoFrame code={`
<AtlField label="Username" status="error" messages={{ error: 'Username must be at least 2 characters.' }}>
	<AtlTextInput defaultValue="a" />
</AtlField>
<AtlField label="Email" status="warning" messages={{ warning: 'This address is already linked to another account.' }}>
	<AtlTextInput defaultValue="mapper@example.com" />
</AtlField>
<AtlField label="Display name" status="success" messages={{ success: 'This name is available.' }}>
	<AtlTextInput defaultValue="Mapper 42" />
</AtlField>
`}>
			<ValidationPreview />
		</DemoFrame>
	);
}

export function HelpTextDemo() {
	return (
		<DemoFrame code={`
const [bio, setBio] = useState('');

<AtlField label="Bio" optional helpText={\`\${bio.length} / 160 characters\`}>
	<AtlTextArea rows={3} maxLength={160} value={bio} onChange={(event) => setBio(event.target.value)} />
</AtlField>
`}>
			<HelpTextPreview />
		</DemoFrame>
	);
}

export function FieldsetDemo() {
	return (
		<DemoFrame code={`
<AtlField isFieldset label="Plan" description="You can change your plan at any time.">
	<AtlRadioGroup name="plan" defaultValue="free">
		<AtlRadio value="free" label="Free" />
		<AtlRadio value="pro" label="Pro" />
	</AtlRadioGroup>
</AtlField>
`}>
			<FieldsetPreview />
		</DemoFrame>
	);
}

export function NestedDemo() {
	return (
		<DemoFrame code={`
<AtlField isFieldset label="Full name">
	<AtlField label="First name">
		<AtlTextInput />
	</AtlField>
	<AtlField label="Last name">
		<AtlTextInput />
	</AtlField>
</AtlField>
`}>
			<NestedPreview />
		</DemoFrame>
	);
}

export function DisabledDemo() {
	return (
		<DemoFrame code={`
<AtlField label="Organization" description="Managed by your administrator." disabled>
	<AtlTextInput defaultValue="OpenStreetMap Brasil" />
</AtlField>
`}>
			<DisabledPreview />
		</DemoFrame>
	);
}
