/**
 * Live Accordion examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import { AtlAccordion, AtlAccordionItem } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const full = { width: '100%' } as const;

function BasicPreview() {
	return (
		<div style={full}>
			<AtlAccordion>
				<AtlAccordionItem title="What is OpenStreetMap?">
					A free, editable map of the whole world, built by volunteers.
				</AtlAccordionItem>
				<AtlAccordionItem title="Who can edit the map?">
					Anyone with an account can add and fix map data.
				</AtlAccordionItem>
				<AtlAccordionItem title="Is the data free to use?">
					Yes, under the Open Database License (ODbL).
				</AtlAccordionItem>
			</AtlAccordion>
		</div>
	);
}

function SinglePreview() {
	return (
		<div style={full}>
			<AtlAccordion type="single" defaultValue="roads">
				<AtlAccordionItem value="roads" title="Roads">Highways, streets and paths.</AtlAccordionItem>
				<AtlAccordionItem value="buildings" title="Buildings">Outlines and addresses.</AtlAccordionItem>
				<AtlAccordionItem value="water" title="Waterways">Rivers, lakes and coastlines.</AtlAccordionItem>
			</AtlAccordion>
		</div>
	);
}

function ControlledPreview() {
	const [open, setOpen] = useState<string[]>(['a']);
	return (
		<div style={full}>
			<AtlAccordion value={open} onValueChange={setOpen}>
				<AtlAccordionItem value="a" title="Section A">Content A</AtlAccordionItem>
				<AtlAccordionItem value="b" title="Section B">Content B</AtlAccordionItem>
			</AtlAccordion>
			<p className="body-sm color-subtle" style={{ paddingTop: 'var(--spacing-12)' }}>Open: {open.join(', ') || 'none'}</p>
		</div>
	);
}

function AlignStartPreview() {
	return (
		<div style={full}>
			<AtlAccordion align="start" outline={false}>
				<AtlAccordionItem title="Map layers">Roads, buildings and waterways.</AtlAccordionItem>
				<AtlAccordionItem title="Map style">Standard, satellite or terrain.</AtlAccordionItem>
			</AtlAccordion>
		</div>
	);
}

function DisabledPreview() {
	return (
		<div style={full}>
			<AtlAccordion>
				<AtlAccordionItem title="Available section">This item can be opened.</AtlAccordionItem>
				<AtlAccordionItem title="Locked section" disabled>This item is disabled.</AtlAccordionItem>
			</AtlAccordion>
		</div>
	);
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlAccordion, AtlAccordionItem } from '@design-atlas/react';

<AtlAccordion>
	<AtlAccordionItem title="What is OpenStreetMap?">
		A free, editable map of the whole world, built by volunteers.
	</AtlAccordionItem>
	<AtlAccordionItem title="Who can edit the map?">
		Anyone with an account can add and fix map data.
	</AtlAccordionItem>
	<AtlAccordionItem title="Is the data free to use?">
		Yes, under the Open Database License (ODbL).
	</AtlAccordionItem>
</AtlAccordion>
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function SingleDemo() {
	return (
		<DemoFrame code={`
<AtlAccordion type="single" defaultValue="roads">
	<AtlAccordionItem value="roads" title="Roads">Highways, streets and paths.</AtlAccordionItem>
	<AtlAccordionItem value="buildings" title="Buildings">Outlines and addresses.</AtlAccordionItem>
	<AtlAccordionItem value="water" title="Waterways">Rivers, lakes and coastlines.</AtlAccordionItem>
</AtlAccordion>
`}>
			<SinglePreview />
		</DemoFrame>
	);
}

export function ControlledDemo() {
	return (
		<DemoFrame code={`
const [open, setOpen] = useState(['a']);

<AtlAccordion value={open} onValueChange={setOpen}>
	<AtlAccordionItem value="a" title="Section A">Content A</AtlAccordionItem>
	<AtlAccordionItem value="b" title="Section B">Content B</AtlAccordionItem>
</AtlAccordion>
`}>
			<ControlledPreview />
		</DemoFrame>
	);
}

export function AlignStartDemo() {
	return (
		<DemoFrame code={`
<AtlAccordion align="start" outline={false}>
	<AtlAccordionItem title="Map layers">Roads, buildings and waterways.</AtlAccordionItem>
	<AtlAccordionItem title="Map style">Standard, satellite or terrain.</AtlAccordionItem>
</AtlAccordion>
`}>
			<AlignStartPreview />
		</DemoFrame>
	);
}

export function DisabledDemo() {
	return (
		<DemoFrame code={`
<AtlAccordion>
	<AtlAccordionItem title="Available section">This item can be opened.</AtlAccordionItem>
	<AtlAccordionItem title="Locked section" disabled>This item is disabled.</AtlAccordionItem>
</AtlAccordion>
`}>
			<DisabledPreview />
		</DemoFrame>
	);
}
