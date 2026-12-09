/**
 * Live Label examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { AtlLabel, AtlRadio, AtlRadioGroup, AtlTextInput } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const stack = { display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)', width: '100%', maxWidth: 'var(--size-416)' } as const;

function BasicPreview() {
	return (
		<div style={stack}>
			<AtlLabel inputId="label-demo-username">Username</AtlLabel>
			<AtlTextInput id="label-demo-username" />
		</div>
	);
}

function HiddenPreview() {
	return (
		<div style={stack}>
			<AtlLabel inputId="label-demo-search" visuallyHidden>Search</AtlLabel>
			<AtlTextInput id="label-demo-search" startIcon="search" placeholder="Search places" />
		</div>
	);
}

function DescriptionPreview() {
	return (
		<div style={stack}>
			<AtlLabel
				inputId="label-demo-email"
				descriptionId="label-demo-email-description"
				description="Enter your work email address."
			>
				Email
			</AtlLabel>
			<AtlTextInput id="label-demo-email" type="email" aria-describedby="label-demo-email-description" />
		</div>
	);
}

function OptionalPreview() {
	return (
		<div style={stack}>
			<AtlLabel inputId="label-demo-website" optional>Website</AtlLabel>
			<AtlTextInput id="label-demo-website" type="url" />
		</div>
	);
}

function LegendPreview() {
	return (
		<fieldset style={{ ...stack, border: 0, padding: 0, margin: 0 }}>
			<AtlLabel isLegend description="Choose one.">Preferred contact method</AtlLabel>
			<AtlRadioGroup name="label-demo-contact" defaultValue="email">
				<AtlRadio value="email">Email</AtlRadio>
				<AtlRadio value="phone">Phone</AtlRadio>
			</AtlRadioGroup>
		</fieldset>
	);
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlLabel, AtlTextInput } from '@design-atlas/react';

<AtlLabel inputId="username">Username</AtlLabel>
<AtlTextInput id="username" />
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function HiddenDemo() {
	return (
		<DemoFrame code={`
<AtlLabel inputId="search" visuallyHidden>Search</AtlLabel>
<AtlTextInput id="search" startIcon="search" placeholder="Search places" />
`}>
			<HiddenPreview />
		</DemoFrame>
	);
}

export function DescriptionDemo() {
	return (
		<DemoFrame code={`
<AtlLabel
	inputId="email"
	descriptionId="email-description"
	description="Enter your work email address."
>
	Email
</AtlLabel>
<AtlTextInput id="email" type="email" aria-describedby="email-description" />
`}>
			<DescriptionPreview />
		</DemoFrame>
	);
}

export function OptionalDemo() {
	return (
		<DemoFrame code={`
<AtlLabel inputId="website" optional>Website</AtlLabel>
<AtlTextInput id="website" type="url" />
`}>
			<OptionalPreview />
		</DemoFrame>
	);
}

export function LegendDemo() {
	return (
		<DemoFrame code={`
<fieldset>
	<AtlLabel isLegend description="Choose one.">Preferred contact method</AtlLabel>
	<AtlRadioGroup name="contact" defaultValue="email">
		<AtlRadio value="email">Email</AtlRadio>
		<AtlRadio value="phone">Phone</AtlRadio>
	</AtlRadioGroup>
</fieldset>
`}>
			<LegendPreview />
		</DemoFrame>
	);
}
