/**
 * Chip sandbox: wires AtlChip into the generic Sandbox.
 */
import { AtlChip } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'kind', label: 'Kind', type: 'select', options: ['default', 'selected', 'info', 'success', 'warning', 'error'] },
	{ name: 'removable', label: 'Removable', type: 'boolean' },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'children', label: 'Default', type: 'text', default: 'Buildings' },
];

export default function ChipSandbox() {
	return <Sandbox component={AtlChip} tagName="AtlChip" props={props} slots={slots} />;
}
