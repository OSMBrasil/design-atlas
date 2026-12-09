/**
 * Select sandbox: wires AtlSelect (with a fixed option list) into the generic Sandbox.
 */
import { AtlSelect } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const OPTIONS = ['Standard', 'Satellite', 'Terrain'];

const props: SandboxControl[] = [
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
	{ name: 'error', label: 'Error', type: 'boolean' },
	{ name: 'icon', label: 'Icon', type: 'text' },
];

const slots: SandboxControl[] = [
	{ name: 'label', label: 'Label', type: 'text', default: 'Base map' },
	{ name: 'description', label: 'Description', type: 'text' },
	{ name: 'placeholder', label: 'Placeholder', type: 'text', default: 'Choose a base map' },
	{ name: 'errorText', label: 'Error text', type: 'text' },
];

export default function SelectSandbox() {
	return (
		<Sandbox
			component={AtlSelect}
			tagName="AtlSelect"
			props={props}
			slots={slots}
			mapProps={({ icon, ...rest }) => ({
				...rest,
				...(icon ? { icon } : {}),
				options: OPTIONS,
			})}
		/>
	);
}
