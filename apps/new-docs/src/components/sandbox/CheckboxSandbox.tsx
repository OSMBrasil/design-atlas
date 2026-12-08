/**
 * Checkbox sandbox: wires AtlCheckbox into the generic Sandbox.
 * Each component page gets a small file like this; the Sandbox does the rest.
 */
import { AtlCheckbox } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'indeterminate', label: 'Indeterminate', type: 'boolean' },
	{ name: 'tristate', label: 'Tristate', type: 'boolean' },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
	{ name: 'readonly', label: 'Read only', type: 'boolean' },
	{ name: 'error', label: 'Error', type: 'boolean' },
	{ name: 'hideLabel', label: 'Hide label', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'children', label: 'Default', type: 'text', default: 'Send me notifications' },
	{ name: 'description', label: 'Description', type: 'text' },
];

export default function CheckboxSandbox() {
	return (
		<Sandbox
			component={AtlCheckbox}
			tagName="AtlCheckbox"
			props={props}
			slots={slots}
			// AtlCheckbox has no `indeterminate` prop: it is a checked state.
			mapProps={({ indeterminate, ...rest }) => ({
				...(indeterminate ? { defaultChecked: 'indeterminate' } : {}),
				...rest,
			})}
		/>
	);
}
