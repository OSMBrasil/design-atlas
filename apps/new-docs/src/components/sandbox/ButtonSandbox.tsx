/**
 * Button sandbox: wires AtlButton into the generic Sandbox.
 */
import { AtlButton } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'variant', label: 'Variant', type: 'select', options: ['solid', 'outline', 'ghost'] },
	{ name: 'tone', label: 'Tone', type: 'select', options: ['accent', 'neutral', 'danger'] },
	{ name: 'size', label: 'Size', type: 'select', options: ['md', 'sm', 'lg'] },
	{ name: 'icon', label: 'Icon', type: 'select', options: ['', 'add', 'download', 'delete', 'search'] },
	{ name: 'iconPosition', label: 'Icon position', type: 'select', options: ['start', 'end'] },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
];

const slots: SandboxControl[] = [{ name: 'children', label: 'Default', type: 'text', default: 'Save changes' }];

export default function ButtonSandbox() {
	return (
		<Sandbox
			component={AtlButton}
			tagName="AtlButton"
			props={props}
			slots={slots}
			mapProps={({ icon, ...rest }) => ({ ...rest, ...(icon ? { icon } : {}) })}
		/>
	);
}
