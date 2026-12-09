/**
 * Label sandbox: wires AtlLabel into the generic Sandbox.
 */
import { AtlLabel } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'optional', label: 'Optional', type: 'boolean' },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
	{ name: 'isLegend', label: 'Legend', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'children', label: 'Default', type: 'text', default: 'Username' },
	{ name: 'description', label: 'Description', type: 'text' },
];

export default function LabelSandbox() {
	return <Sandbox component={AtlLabel} tagName="AtlLabel" props={props} slots={slots} />;
}
