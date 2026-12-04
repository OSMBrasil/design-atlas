/**
 * Live Message examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import { AtlButton, AtlMessage } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--spacing-12)', width: '100%' } as const;

function KindsPreview() {
	return (
		<div style={column}>
			<AtlMessage kind="neutral">Map data is updated every few minutes.</AtlMessage>
			<AtlMessage kind="info">A new version of the editor is available.</AtlMessage>
			<AtlMessage kind="success">Your changeset was uploaded.</AtlMessage>
			<AtlMessage kind="warning">You are editing an old version of this area.</AtlMessage>
			<AtlMessage kind="error">The upload failed. Check your connection and try again.</AtlMessage>
		</div>
	);
}

function TitlePreview() {
	return (
		<AtlMessage kind="warning" title="Unsaved changes">
			You have 12 edits that are not uploaded yet. <a href="#">Review changes</a>
		</AtlMessage>
	);
}

function DismissPreview() {
	return (
		<AtlMessage kind="info" allowUserDismiss>
			Tip: press <kbd>W</kbd> to switch to wireframe mode.
		</AtlMessage>
	);
}

function TimeoutPreview() {
	const [shown, setShown] = useState(0);
	return (
		<div style={column}>
			<div>
				<AtlButton onClick={() => setShown((n) => n + 1)}>Save</AtlButton>
			</div>
			{shown > 0 && (
				<AtlMessage key={shown} kind="success" fadeIn allowUserDismiss timeout>
					Saved. This message closes after 4 seconds.
				</AtlMessage>
			)}
		</div>
	);
}

function InlinePreview() {
	return (
		<div style={column}>
			<AtlMessage kind="error" inline>Enter a valid email address.</AtlMessage>
			<AtlMessage kind="success" inline>This username is available.</AtlMessage>
		</div>
	);
}

function IconPreview() {
	return <AtlMessage kind="info" icon="explore">Explore the map to find places near you.</AtlMessage>;
}

export function KindsDemo() {
	return (
		<DemoFrame code={`
import { AtlMessage } from '@design-atlas/react';

<AtlMessage kind="neutral">Map data is updated every few minutes.</AtlMessage>
<AtlMessage kind="info">A new version of the editor is available.</AtlMessage>
<AtlMessage kind="success">Your changeset was uploaded.</AtlMessage>
<AtlMessage kind="warning">You are editing an old version of this area.</AtlMessage>
<AtlMessage kind="error">The upload failed. Check your connection and try again.</AtlMessage>
`}>
			<KindsPreview />
		</DemoFrame>
	);
}

export function TitleDemo() {
	return (
		<DemoFrame code={`
<AtlMessage kind="warning" title="Unsaved changes">
	You have 12 edits that are not uploaded yet. <a href="#">Review changes</a>
</AtlMessage>
`}>
			<TitlePreview />
		</DemoFrame>
	);
}

export function DismissDemo() {
	return (
		<DemoFrame code={`
<AtlMessage kind="info" allowUserDismiss>
	Tip: press <kbd>W</kbd> to switch to wireframe mode.
</AtlMessage>
`}>
			<DismissPreview />
		</DemoFrame>
	);
}

export function TimeoutDemo() {
	return (
		<DemoFrame code={`
<AtlMessage kind="success" fadeIn allowUserDismiss timeout>
	Saved. This message closes after 4 seconds.
</AtlMessage>
`}>
			<TimeoutPreview />
		</DemoFrame>
	);
}

export function InlineDemo() {
	return (
		<DemoFrame code={`
<AtlMessage kind="error" inline>Enter a valid email address.</AtlMessage>
<AtlMessage kind="success" inline>This username is available.</AtlMessage>
`}>
			<InlinePreview />
		</DemoFrame>
	);
}

export function IconDemo() {
	return (
		<DemoFrame code={`
<AtlMessage kind="info" icon="explore">Explore the map to find places near you.</AtlMessage>
`}>
			<IconPreview />
		</DemoFrame>
	);
}
