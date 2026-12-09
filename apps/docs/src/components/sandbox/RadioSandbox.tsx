/**
 * Radio sandbox: a three-option AtlRadioGroup wired into the generic Sandbox.
 * The group props are the controls; the option labels are the slots.
 */
import { AtlRadio, AtlRadioGroup } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'orientation', label: 'Orientation', type: 'select', options: ['vertical', 'horizontal'] },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
	{ name: 'readOnly', label: 'Read only', type: 'boolean' },
	{ name: 'error', label: 'Error', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'children', label: 'Default', type: 'text', default: 'Radio' },
	{ name: 'description', label: 'Description', type: 'text' },
];

function RadioPreview({
	children,
	description,
	...groupProps
}: {
	children?: string;
	description?: string;
	[key: string]: unknown;
}) {
	return (
		<AtlRadioGroup name="sandbox" aria-label="Options" defaultValue="1" {...groupProps}>
			{[1, 2, 3].map((n) => (
				<AtlRadio key={n} value={String(n)} label={`${children} ${n}`} description={description || undefined} />
			))}
		</AtlRadioGroup>
	);
}

function codeFor({ children, description, orientation, disabled, readOnly, error }: Record<string, unknown>) {
	const group = [
		'name="options"',
		'defaultValue="1"',
		orientation === 'horizontal' && 'orientation="horizontal"',
		disabled && 'disabled',
		readOnly && 'readOnly',
		error && 'error',
	].filter(Boolean);
	const desc = description ? ` description="${description}"` : '';
	const options = [1, 2, 3]
		.map((n) => `\t<AtlRadio value="${n}" label="${children} ${n}"${desc} />`)
		.join('\n');
	return `<AtlRadioGroup ${group.join(' ')}>\n${options}\n</AtlRadioGroup>`;
}

export default function RadioSandbox() {
	return <Sandbox component={RadioPreview} tagName="AtlRadioGroup" props={props} slots={slots} codeFor={codeFor} />;
}
