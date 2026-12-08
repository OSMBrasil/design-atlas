/**
 * Live Badge examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { AtlBadge, AtlButton } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--spacing-16)' } as const;

function CountPreview() {
	return (
		<div style={row}>
			<AtlBadge count={3} />
			<AtlBadge count={42} />
			<AtlBadge count={250} />
		</div>
	);
}

function MaxPreview() {
	return (
		<div style={row}>
			<AtlBadge count={12} max={9} />
		</div>
	);
}

function DotPreview() {
	return (
		<div style={row}>
			<AtlBadge variant="dot" aria-label="New messages" role="img" />
		</div>
	);
}

function WithButtonPreview() {
	return (
		<div style={row}>
			<AtlButton variant="outline" tone="neutral">
				Notifications <AtlBadge count={5} />
			</AtlButton>
		</div>
	);
}

export function CountDemo() {
	return (
		<DemoFrame code={`
import { AtlBadge } from '@design-atlas/react';

<AtlBadge count={3} />
<AtlBadge count={42} />
<AtlBadge count={250} />
`}>
			<CountPreview />
		</DemoFrame>
	);
}

export function MaxDemo() {
	return (
		<DemoFrame code={`
<AtlBadge count={12} max={9} />
`}>
			<MaxPreview />
		</DemoFrame>
	);
}

export function DotDemo() {
	return (
		<DemoFrame code={`
<AtlBadge variant="dot" role="img" aria-label="New messages" />
`}>
			<DotPreview />
		</DemoFrame>
	);
}

export function WithButtonDemo() {
	return (
		<DemoFrame code={`
<AtlButton variant="outline" tone="neutral">
	Notifications <AtlBadge count={5} />
</AtlButton>
`}>
			<WithButtonPreview />
		</DemoFrame>
	);
}
