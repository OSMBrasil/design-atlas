/**
 * Link sandbox: wires AtlLink into the generic Sandbox.
 */
import { AtlLink } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'kind', label: 'Kind', type: 'select', options: ['underline', 'basic'] },
	{ name: 'size', label: 'Size', type: 'select', options: ['md', 'sm'] },
	{ name: 'icon', label: 'Icon', type: 'select', options: ['', 'map', 'download', 'info', 'arrow_forward'] },
	{ name: 'iconPosition', label: 'Icon position', type: 'select', options: ['end', 'start'] },
	{ name: 'external', label: 'External', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'children', label: 'Default', type: 'text', default: 'Map features' },
];

export default function LinkSandbox() {
	return (
		<Sandbox
			component={AtlLink}
			tagName="AtlLink"
			props={props}
			slots={slots}
			mapProps={({ icon, ...rest }) => ({ ...rest, ...(icon ? { icon } : {}), href: '#' })}
		/>
	);
}
