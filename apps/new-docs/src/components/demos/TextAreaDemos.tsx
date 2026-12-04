/**
 * Live TextArea examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { AtlButton, AtlField, AtlTextArea } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--spacing-12)', width: '100%', maxWidth: '32rem' } as const;

function BasicPreview() {
	return <AtlTextArea aria-label="Comment" placeholder="Describe your changes" />;
}

function RowsPreview() {
	return <AtlTextArea aria-label="Note" placeholder="Short note" rows={2} resize="vertical" />;
}

function AutosizePreview() {
	return (
		<AtlTextArea
			aria-label="Changeset comment"
			autosize
			defaultValue="Added missing street names in the city center. Keep typing and the box grows with the text."
		/>
	);
}

function FieldPreview() {
	return (
		<div style={column}>
			<AtlField label="Changeset comment" description="Describe what you changed and why." helpText="Visible to everyone.">
				<AtlTextArea maxCount={280} />
			</AtlField>
			<AtlField label="Review notes" status="error" messages={{ error: 'Notes cannot be empty.' }}>
				<AtlTextArea />
			</AtlField>
		</div>
	);
}

function StatesPreview() {
	return (
		<div style={column}>
			<AtlTextArea aria-label="Disabled" defaultValue="This field is disabled." disabled rows={2} />
			<AtlTextArea aria-label="Read only" defaultValue="Editing is locked while the review is open." readOnly rows={2} />
		</div>
	);
}

function ValidationPreview() {
	return (
		<form onSubmit={(event) => event.preventDefault()} style={column}>
			<AtlField label="Feedback" required>
				<AtlTextArea minLength={10} />
			</AtlField>
			<div>
				<AtlButton type="submit">Send</AtlButton>
			</div>
		</form>
	);
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlTextArea } from '@design-atlas/react';

<AtlTextArea aria-label="Comment" placeholder="Describe your changes" />
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function RowsDemo() {
	return (
		<DemoFrame code={`
<AtlTextArea aria-label="Note" placeholder="Short note" rows={2} resize="vertical" />
`}>
			<RowsPreview />
		</DemoFrame>
	);
}

export function AutosizeDemo() {
	return (
		<DemoFrame code={`
<AtlTextArea
	aria-label="Changeset comment"
	autosize
	defaultValue="Added missing street names in the city center. Keep typing and the box grows with the text."
/>
`}>
			<AutosizePreview />
		</DemoFrame>
	);
}

export function FieldDemo() {
	return (
		<DemoFrame code={`
<AtlField label="Changeset comment" description="Describe what you changed and why." helpText="Visible to everyone.">
	<AtlTextArea maxCount={280} />
</AtlField>
<AtlField label="Review notes" status="error" messages={{ error: 'Notes cannot be empty.' }}>
	<AtlTextArea />
</AtlField>
`}>
			<FieldPreview />
		</DemoFrame>
	);
}

export function StatesDemo() {
	return (
		<DemoFrame code={`
<AtlTextArea aria-label="Disabled" defaultValue="This field is disabled." disabled rows={2} />
<AtlTextArea aria-label="Read only" defaultValue="Editing is locked while the review is open." readOnly rows={2} />
`}>
			<StatesPreview />
		</DemoFrame>
	);
}

export function ValidationDemo() {
	return (
		<DemoFrame code={`
<form onSubmit={(event) => event.preventDefault()}>
	<AtlField label="Feedback" required>
		<AtlTextArea minLength={10} />
	</AtlField>
	<AtlButton type="submit">Send</AtlButton>
</form>
`}>
			<ValidationPreview />
		</DemoFrame>
	);
}
