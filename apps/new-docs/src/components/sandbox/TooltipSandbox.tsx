/**
 * Tooltip sandbox: wires AtlTooltip into the generic Sandbox.
 */
import { AtlTooltip } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{
		name: 'direction',
		label: 'Direction',
		type: 'select',
		options: ['bottom', 'bottom-start', 'bottom-end', 'top', 'top-start', 'top-end', 'right', 'right-start', 'right-end', 'left', 'left-start', 'left-end'],
	},
	{ name: 'variant', label: 'Variant', type: 'select', options: ['default', 'definition', 'icon'] },
	{ name: 'defaultOpen', label: 'Open', type: 'boolean' },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'text', label: 'Text', type: 'text', default: 'Upload your edits to OpenStreetMap.' },
	{ name: 'children', label: 'Trigger', type: 'text', default: 'Hover or focus me' },
];

export default function TooltipSandbox() {
	return (
		<Sandbox
			component={AtlTooltip}
			tagName="AtlTooltip"
			props={props}
			slots={slots}
			// The icon variant has no children; give it an icon instead.
			mapProps={({ children, ...rest }) =>
				rest.variant === 'icon' ? { ...rest, icon: 'help' } : { ...rest, children }
			}
		/>
	);
}
