/**
 * Badge sandbox: wires AtlBadge into the generic Sandbox.
 */
import { AtlBadge } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'variant', label: 'Variant', type: 'select', options: ['info', 'dot'] },
	{ name: 'count', label: 'Count', type: 'text', default: '8' },
	{ name: 'max', label: 'Max', type: 'text', default: '99' },
];

export default function BadgeSandbox() {
	return (
		<Sandbox
			component={AtlBadge}
			tagName="AtlBadge"
			props={props}
			slots={[]}
			mapProps={({ count, max, ...rest }) => ({
				...rest,
				...(count !== '' && !Number.isNaN(Number(count)) ? { count: Number(count) } : {}),
				...(max !== '' && !Number.isNaN(Number(max)) ? { max: Number(max) } : {}),
			})}
		/>
	);
}
