/**
 * Live Menu examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import {
	AtlMenuButton,
	AtlMenuDivider,
	AtlMenuItem,
	AtlMenuRadioGroup,
	AtlMenuRadioItem,
	AtlMenuSub,
} from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

function RadioItemsPreview() {
	const [style, setStyle] = useState('streets');
	return (
		<AtlMenuButton
			icon="map"
			label={
				<>
					<span className="semibold">Map style:</span> {style}
				</>
			}
		>
			<AtlMenuRadioGroup value={style} onValueChange={setStyle}>
				<AtlMenuRadioItem value="streets" label="Streets" />
				<AtlMenuRadioItem value="satellite" label="Satellite" />
				<AtlMenuRadioItem value="terrain" label="Terrain" />
				<AtlMenuRadioItem value="transit" label="Transit" disabled />
			</AtlMenuRadioGroup>
		</AtlMenuButton>
	);
}

export function RadioItemsDemo() {
	return (
		<DemoFrame code={`
import { AtlMenuButton, AtlMenuRadioGroup, AtlMenuRadioItem } from '@design-atlas/react';

const [style, setStyle] = useState('streets');

<AtlMenuButton
	icon="map"
	label={<><span className="semibold">Map style:</span> {style}</>}
>
	<AtlMenuRadioGroup value={style} onValueChange={setStyle}>
		<AtlMenuRadioItem value="streets" label="Streets" />
		<AtlMenuRadioItem value="satellite" label="Satellite" />
		<AtlMenuRadioItem value="terrain" label="Terrain" />
		<AtlMenuRadioItem value="transit" label="Transit" disabled />
	</AtlMenuRadioGroup>
</AtlMenuButton>
`}>
			<RadioItemsPreview />
		</DemoFrame>
	);
}

function BasicPreview() {
	return (
		<AtlMenuButton label="Edit">
			<AtlMenuItem icon="edit" shortcut="Ctrl+E" label="Edit" />
			<AtlMenuItem icon="content_copy" shortcut="Ctrl+D" label="Duplicate" />
			<AtlMenuDivider />
			<AtlMenuItem icon="delete" danger label="Delete" />
		</AtlMenuButton>
	);
}

function IconOnlyPreview() {
	return (
		<AtlMenuButton iconOnly icon="more_vert" aria-label="More options">
			<AtlMenuItem icon="share" label="Share" />
			<AtlMenuItem icon="download" label="Export GeoJSON" />
			<AtlMenuDivider />
			<AtlMenuItem icon="delete" danger label="Remove layer" />
		</AtlMenuButton>
	);
}

function SubmenuPreview() {
	return (
		<AtlMenuButton label="Settings">
			<AtlMenuItem icon="notifications" badgeNumber={12} label="Notifications" />
			<AtlMenuSub icon="settings" label="Preferences">
				<AtlMenuItem icon="map" label="Map style" />
				<AtlMenuItem icon="layers" label="Default layers" />
			</AtlMenuSub>
		</AtlMenuButton>
	);
}

function ComboPreview() {
	return (
		<AtlMenuButton label="Save" icon="save" onAction={() => {}}>
			<AtlMenuItem label="Save as draft" shortcut="Ctrl+Shift+S" />
			<AtlMenuItem label="Save and publish" />
			<AtlMenuDivider />
			<AtlMenuItem label="Discard changes" danger />
		</AtlMenuButton>
	);
}

function ComboSolidPreview() {
	return (
		<AtlMenuButton kind="solid" label="Save" icon="save" onAction={() => {}}>
			<AtlMenuItem label="Save as draft" shortcut="Ctrl+Shift+S" />
			<AtlMenuItem label="Save and publish" />
			<AtlMenuDivider />
			<AtlMenuItem label="Discard changes" danger />
		</AtlMenuButton>
	);
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlMenuButton, AtlMenuItem, AtlMenuDivider } from '@design-atlas/react';

<AtlMenuButton label="Edit">
	<AtlMenuItem icon="edit" shortcut="Ctrl+E" label="Edit" />
	<AtlMenuItem icon="content_copy" shortcut="Ctrl+D" label="Duplicate" />
	<AtlMenuDivider />
	<AtlMenuItem icon="delete" danger label="Delete" />
</AtlMenuButton>
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function IconOnlyDemo() {
	return (
		<DemoFrame code={`
<AtlMenuButton iconOnly icon="more_vert" aria-label="More options">
	<AtlMenuItem icon="share" label="Share" />
	<AtlMenuItem icon="download" label="Export GeoJSON" />
	<AtlMenuDivider />
	<AtlMenuItem icon="delete" danger label="Remove layer" />
</AtlMenuButton>
`}>
			<IconOnlyPreview />
		</DemoFrame>
	);
}

export function SubmenuDemo() {
	return (
		<DemoFrame code={`
<AtlMenuButton label="Settings">
	<AtlMenuItem icon="notifications" badgeNumber={12} label="Notifications" />
	<AtlMenuSub icon="settings" label="Preferences">
		<AtlMenuItem icon="map" label="Map style" />
		<AtlMenuItem icon="layers" label="Default layers" />
	</AtlMenuSub>
</AtlMenuButton>
`}>
			<SubmenuPreview />
		</DemoFrame>
	);
}

export function ComboSolidDemo() {
	return (
		<DemoFrame code={`
<AtlMenuButton kind="solid" label="Save" icon="save" onAction={save}>
	<AtlMenuItem label="Save as draft" shortcut="Ctrl+Shift+S" />
	<AtlMenuItem label="Save and publish" />
	<AtlMenuDivider />
	<AtlMenuItem label="Discard changes" danger />
</AtlMenuButton>
`}>
			<ComboSolidPreview />
		</DemoFrame>
	);
}

export function ComboDemo() {
	return (
		<DemoFrame code={`
<AtlMenuButton label="Save" icon="save" onAction={save}>
	<AtlMenuItem label="Save as draft" shortcut="Ctrl+Shift+S" />
	<AtlMenuItem label="Save and publish" />
	<AtlMenuDivider />
	<AtlMenuItem label="Discard changes" danger />
</AtlMenuButton>
`}>
			<ComboPreview />
		</DemoFrame>
	);
}
