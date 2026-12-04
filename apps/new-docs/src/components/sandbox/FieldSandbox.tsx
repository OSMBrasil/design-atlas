/**
 * Field sandbox: an AtlField wrapping an AtlTextInput, wired into the generic Sandbox.
 * The field props are the controls; label, description, help text and message are the slots.
 */
import { AtlField, AtlTextInput } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'status', label: 'Status', type: 'select', options: ['default', 'error', 'warning', 'success'] },
	{ name: 'optional', label: 'Optional', type: 'boolean' },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
	{ name: 'hideLabel', label: 'Hide label', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'label', label: 'Label', type: 'text', default: 'Username' },
	{ name: 'description', label: 'Description', type: 'text', default: 'Choose a unique public name.' },
	{ name: 'helpText', label: 'Help text', type: 'text' },
	{ name: 'message', label: 'Message', type: 'text', default: 'Username must be at least 2 characters.' },
];

function FieldPreview({ message, status, ...fieldProps }: Record<string, unknown>) {
	const messages = status !== 'default' ? { [String(status)]: message } : undefined;
	return (
		<div style={{ width: '100%' }}>
			<AtlField {...fieldProps} status={status as 'default'} messages={messages}>
				<AtlTextInput placeholder="mapper42" />
			</AtlField>
		</div>
	);
}

function codeFor({ label, description, helpText, message, status, optional, disabled, hideLabel }: Record<string, unknown>) {
	const attrs = [
		`label="${label}"`,
		description && `description="${description}"`,
		helpText && `helpText="${helpText}"`,
		optional && 'optional',
		disabled && 'disabled',
		hideLabel && 'hideLabel',
		status !== 'default' && `status="${status}"`,
		status !== 'default' && `messages={{ ${status}: '${message}' }}`,
	].filter(Boolean);
	return `<AtlField ${attrs.join(' ')}>\n\t<AtlTextInput placeholder="mapper42" />\n</AtlField>`;
}

export default function FieldSandbox() {
	return <Sandbox component={FieldPreview} tagName="AtlField" props={props} slots={slots} codeFor={codeFor} />;
}
