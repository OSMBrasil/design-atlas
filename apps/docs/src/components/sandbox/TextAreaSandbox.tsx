/**
 * TextArea sandbox: wires AtlTextArea into the generic Sandbox.
 */
import { AtlTextArea } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'status', label: 'Status', type: 'select', options: ['default', 'success', 'error'] },
	{ name: 'resize', label: 'Resize', type: 'select', options: ['both', 'vertical', 'horizontal', 'none'] },
	{ name: 'autosize', label: 'Autosize', type: 'boolean' },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
	{ name: 'readOnly', label: 'Read only', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'placeholder', label: 'Placeholder', type: 'text', default: 'Describe your changes' },
	{ name: 'defaultValue', label: 'Value', type: 'text' },
];

export default function TextAreaSandbox() {
	return (
		<Sandbox
			component={AtlTextArea}
			tagName="AtlTextArea"
			props={props}
			slots={slots}
			mapProps={(values) => ({ 'aria-label': 'Comment', ...values })}
		/>
	);
}
