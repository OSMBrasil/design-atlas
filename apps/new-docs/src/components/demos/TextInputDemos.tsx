/**
 * Live TextInput examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { AtlButton, AtlField, AtlTextInput } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--spacing-12)', width: '100%', maxWidth: '24rem' } as const;

function BasicPreview() {
	return <AtlTextInput aria-label="Place name" placeholder="Search for a place" />;
}

function TypesPreview() {
	return (
		<div style={column}>
			<AtlTextInput type="search" aria-label="Search" placeholder="Search" />
			<AtlTextInput type="number" aria-label="Zoom level" defaultValue="15" min={0} max={22} />
			<AtlTextInput type="date" aria-label="Survey date" />
		</div>
	);
}

function IconsPreview() {
	return <AtlTextInput aria-label="Username" placeholder="Username" startIcon="person" endIcon="info" />;
}

function ClearablePreview() {
	return <AtlTextInput aria-label="Map title" defaultValue="Design Atlas" clearable maxCount={24} />;
}

function FieldPreview() {
	return (
		<div style={column}>
			<AtlField label="Display name" description="Shown on your public profile." helpText="You can change it later.">
				<AtlTextInput placeholder="mapper42" />
			</AtlField>
			<AtlField label="Username" status="success" messages={{ success: 'This username is available.' }}>
				<AtlTextInput defaultValue="available_user" />
			</AtlField>
			<AtlField label="Email" status="error" messages={{ error: 'Enter a valid email address.' }}>
				<AtlTextInput defaultValue="invalid-email" />
			</AtlField>
		</div>
	);
}

function StatesPreview() {
	return (
		<div style={column}>
			<AtlTextInput aria-label="Disabled" defaultValue="Disabled value" disabled />
			<AtlTextInput aria-label="Read only" defaultValue="Read-only value" readOnly />
		</div>
	);
}

function ValidationPreview() {
	return (
		<form onSubmit={(event) => event.preventDefault()} style={column}>
			<AtlField label="Email" required>
				<AtlTextInput type="email" placeholder="name@example.com" />
			</AtlField>
			<div>
				<AtlButton type="submit">Save</AtlButton>
			</div>
		</form>
	);
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlTextInput } from '@design-atlas/react';

<AtlTextInput aria-label="Place name" placeholder="Search for a place" />
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function TypesDemo() {
	return (
		<DemoFrame code={`
<AtlTextInput type="search" aria-label="Search" placeholder="Search" />
<AtlTextInput type="number" aria-label="Zoom level" defaultValue="15" min={0} max={22} />
<AtlTextInput type="date" aria-label="Survey date" />
`}>
			<TypesPreview />
		</DemoFrame>
	);
}

export function IconsDemo() {
	return (
		<DemoFrame code={`
<AtlTextInput aria-label="Username" placeholder="Username" startIcon="person" endIcon="info" />
`}>
			<IconsPreview />
		</DemoFrame>
	);
}

export function ClearableDemo() {
	return (
		<DemoFrame code={`
<AtlTextInput aria-label="Map title" defaultValue="Design Atlas" clearable maxCount={24} />
`}>
			<ClearablePreview />
		</DemoFrame>
	);
}

export function FieldDemo() {
	return (
		<DemoFrame code={`
<AtlField label="Display name" description="Shown on your public profile." helpText="You can change it later.">
	<AtlTextInput placeholder="mapper42" />
</AtlField>
<AtlField label="Username" status="success" messages={{ success: 'This username is available.' }}>
	<AtlTextInput defaultValue="available_user" />
</AtlField>
<AtlField label="Email" status="error" messages={{ error: 'Enter a valid email address.' }}>
	<AtlTextInput defaultValue="invalid-email" />
</AtlField>
`}>
			<FieldPreview />
		</DemoFrame>
	);
}

export function StatesDemo() {
	return (
		<DemoFrame code={`
<AtlTextInput aria-label="Disabled" defaultValue="Disabled value" disabled />
<AtlTextInput aria-label="Read only" defaultValue="Read-only value" readOnly />
`}>
			<StatesPreview />
		</DemoFrame>
	);
}

export function ValidationDemo() {
	return (
		<DemoFrame code={`
<form onSubmit={(event) => event.preventDefault()}>
	<AtlField label="Email" required>
		<AtlTextInput type="email" placeholder="name@example.com" />
	</AtlField>
	<AtlButton type="submit">Save</AtlButton>
</form>
`}>
			<ValidationPreview />
		</DemoFrame>
	);
}
