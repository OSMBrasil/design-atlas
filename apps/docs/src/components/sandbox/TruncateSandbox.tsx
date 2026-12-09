/**
 * Truncate sandbox: wires AtlTruncate into the generic Sandbox, inside a
 * fixed-width box so the clipping is visible.
 */
import { AtlTruncate } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'clamp', label: 'Clamp', type: 'select', options: ['end', 'front'] },
	{ name: 'lines', label: 'Lines', type: 'select', options: ['1', '2', '3'] },
	{ name: 'reveal', label: 'Reveal', type: 'select', options: ['none', 'tooltip', 'expand'] },
];

const slots: SandboxControl[] = [
	{
		name: 'children',
		label: 'Default',
		type: 'text',
		default:
			'The import of the city boundary failed because the uploaded file has 12 polygons that overlap the neighboring municipality.',
	},
];

function BoxedTruncate(props: React.ComponentProps<typeof AtlTruncate>) {
	return (
		<div style={{ width: '20rem', maxWidth: '100%' }}>
			<AtlTruncate {...props} />
		</div>
	);
}

export default function TruncateSandbox() {
	return (
		<Sandbox
			component={BoxedTruncate}
			tagName="AtlTruncate"
			props={props}
			slots={slots}
			mapProps={({ lines, ...rest }) => ({ ...rest, lines: Number(lines) })}
		/>
	);
}
