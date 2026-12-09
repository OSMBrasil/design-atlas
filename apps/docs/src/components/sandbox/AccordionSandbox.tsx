/**
 * Accordion sandbox: a three-item AtlAccordion wired into the generic Sandbox.
 * The accordion props are the controls; the item title and content are the slots.
 */
import { AtlAccordion, AtlAccordionItem } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'type', label: 'Type', type: 'select', options: ['multiple', 'single'] },
	{ name: 'align', label: 'Chevron', type: 'select', options: ['end', 'start'] },
	{ name: 'outline', label: 'Outline', type: 'boolean', default: true },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'title', label: 'Title', type: 'text', default: 'Section' },
	{ name: 'children', label: 'Content', type: 'text', default: 'Accordion content.' },
];

function AccordionPreview({ title, children, ...accordionProps }: Record<string, unknown>) {
	return (
		<div style={{ width: '100%' }}>
			{/* `type` switches between the single and multiple prop shapes. */}
			<AtlAccordion {...(accordionProps as object)}>
				{[1, 2, 3].map((n) => (
					<AtlAccordionItem key={n} value={String(n)} title={`${title} ${n}`}>
						{String(children)}
					</AtlAccordionItem>
				))}
			</AtlAccordion>
		</div>
	);
}

function codeFor({ title, children, type, align, outline, disabled }: Record<string, unknown>) {
	const attrs = [
		type === 'single' && 'type="single"',
		align === 'start' && 'align="start"',
		outline === false && 'outline={false}',
		disabled && 'disabled',
	].filter(Boolean);
	const open = ['AtlAccordion', ...attrs].join(' ');
	const items = [1, 2, 3]
		.map((n) => `\t<AtlAccordionItem title="${title} ${n}">${children}</AtlAccordionItem>`)
		.join('\n');
	return `<${open}>\n${items}\n</AtlAccordion>`;
}

export default function AccordionSandbox() {
	return (
		<Sandbox
			component={AccordionPreview}
			tagName="AtlAccordion"
			props={props}
			slots={slots}
			codeFor={codeFor}
		/>
	);
}
