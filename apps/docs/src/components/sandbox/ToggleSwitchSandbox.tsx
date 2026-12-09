/**
 * ToggleSwitch sandbox: wires AtlToggleSwitch into the generic Sandbox.
 */
import { AtlToggleSwitch } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'size', label: 'Size', type: 'select', options: ['md', 'sm'] },
	{ name: 'defaultChecked', label: 'Checked', type: 'boolean' },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
	{ name: 'readOnly', label: 'Read only', type: 'boolean' },
	{ name: 'hideLabel', label: 'Hide label', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'children', label: 'Default', type: 'text', default: 'Show traffic layer' },
	{ name: 'description', label: 'Description', type: 'text' },
	{ name: 'labelA', label: 'Off text', type: 'text' },
	{ name: 'labelB', label: 'On text', type: 'text' },
];

export default function ToggleSwitchSandbox() {
	return <Sandbox component={AtlToggleSwitch} tagName="AtlToggleSwitch" props={props} slots={slots} />;
}
