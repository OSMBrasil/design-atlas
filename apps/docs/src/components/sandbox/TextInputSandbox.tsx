/**
 * TextInput sandbox: wires AtlTextInput into the generic Sandbox.
 */
import { AtlTextInput } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'type', label: 'Type', type: 'select', options: ['text', 'search', 'email', 'password', 'number', 'tel', 'url', 'date'] },
	{ name: 'status', label: 'Status', type: 'select', options: ['default', 'success', 'error'] },
	{ name: 'clearable', label: 'Clearable', type: 'boolean' },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
	{ name: 'readOnly', label: 'Read only', type: 'boolean' },
	{ name: 'startIcon', label: 'Start icon', type: 'text' },
	{ name: 'endIcon', label: 'End icon', type: 'text' },
];

const slots: SandboxControl[] = [
	{ name: 'placeholder', label: 'Placeholder', type: 'text', default: 'Search for a place' },
	{ name: 'defaultValue', label: 'Value', type: 'text' },
];

export default function TextInputSandbox() {
	return (
		<Sandbox
			component={AtlTextInput}
			tagName="AtlTextInput"
			props={props}
			slots={slots}
			// Empty icon fields mean "no icon"; the preview also needs an accessible name.
			mapProps={({ startIcon, endIcon, ...rest }) => ({
				'aria-label': 'Place name',
				...rest,
				...(startIcon ? { startIcon } : {}),
				...(endIcon ? { endIcon } : {}),
			})}
		/>
	);
}
