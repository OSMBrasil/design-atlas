/**
 * Live Tooltip examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { AtlButton, AtlTooltip } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const row = { display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-16)', alignItems: 'center' } as const;

function BasicPreview() {
	return (
		<AtlTooltip text="Upload your edits to OpenStreetMap.">
			<AtlButton>Save</AtlButton>
		</AtlTooltip>
	);
}

function DefinitionPreview() {
	return (
		<p>
			Every upload creates a{' '}
			<AtlTooltip variant="definition" text="A group of edits uploaded together, with a comment.">
				changeset
			</AtlTooltip>
			.
		</p>
	);
}

function IconPreview() {
	return <AtlTooltip variant="icon" icon="help" text="Zoom in to level 16 to start editing." />;
}

function PlacementPreview() {
	return (
		<div style={row}>
			<AtlTooltip direction="top" text="Top"><AtlButton>Top</AtlButton></AtlTooltip>
			<AtlTooltip direction="right" text="Right"><AtlButton>Right</AtlButton></AtlTooltip>
			<AtlTooltip direction="bottom-start" text="Bottom start"><AtlButton>Bottom start</AtlButton></AtlTooltip>
			<AtlTooltip direction="left" text="Left"><AtlButton>Left</AtlButton></AtlTooltip>
		</div>
	);
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlTooltip } from '@design-atlas/react';

<AtlTooltip text="Upload your edits to OpenStreetMap.">
	<AtlButton>Save</AtlButton>
</AtlTooltip>
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function DefinitionDemo() {
	return (
		<DemoFrame code={`
<p>
	Every upload creates a{' '}
	<AtlTooltip variant="definition" text="A group of edits uploaded together, with a comment.">
		changeset
	</AtlTooltip>.
</p>
`}>
			<DefinitionPreview />
		</DemoFrame>
	);
}

export function IconDemo() {
	return (
		<DemoFrame code={`
<AtlTooltip variant="icon" icon="help" text="Zoom in to level 16 to start editing." />
`}>
			<IconPreview />
		</DemoFrame>
	);
}

export function PlacementDemo() {
	return (
		<DemoFrame code={`
<AtlTooltip direction="top" text="Top"><AtlButton>Top</AtlButton></AtlTooltip>
<AtlTooltip direction="right" text="Right"><AtlButton>Right</AtlButton></AtlTooltip>
<AtlTooltip direction="bottom-start" text="Bottom start"><AtlButton>Bottom start</AtlButton></AtlTooltip>
<AtlTooltip direction="left" text="Left"><AtlButton>Left</AtlButton></AtlTooltip>
`}>
			<PlacementPreview />
		</DemoFrame>
	);
}
