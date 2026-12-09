/**
 * Live Tabs examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import { AtlTab, AtlTabContent, AtlTabList, AtlTabs } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const full = { width: '100%' } as const;

function BasicPreview() {
	return (
		<div style={full}>
			<AtlTabs defaultValue="overview">
				<AtlTabList ariaLabel="Place details">
					<AtlTab value="overview">Overview</AtlTab>
					<AtlTab value="photos">Photos</AtlTab>
					<AtlTab value="history">History</AtlTab>
				</AtlTabList>
				<AtlTabContent value="overview">Address, opening hours and contact.</AtlTabContent>
				<AtlTabContent value="photos">Photos uploaded by the community.</AtlTabContent>
				<AtlTabContent value="history">Every edit made to this place.</AtlTabContent>
			</AtlTabs>
		</div>
	);
}

function IconsPreview() {
	return (
		<div style={full}>
			<AtlTabs defaultValue="map">
				<AtlTabList ariaLabel="Views">
					<AtlTab value="map" icon="explore">Map</AtlTab>
					<AtlTab value="directions" icon="directions">Directions</AtlTab>
					<AtlTab value="help" icon="help">Help</AtlTab>
				</AtlTabList>
				<AtlTabContent value="map">Browse the map.</AtlTabContent>
				<AtlTabContent value="directions">Plan a route.</AtlTabContent>
				<AtlTabContent value="help">Read the guides.</AtlTabContent>
			</AtlTabs>
		</div>
	);
}

function ControlledPreview() {
	const [tab, setTab] = useState('edits');
	return (
		<div style={full}>
			<AtlTabs value={tab} onValueChange={setTab}>
				<AtlTabList ariaLabel="Activity">
					<AtlTab value="edits">Edits</AtlTab>
					<AtlTab value="notes">Notes</AtlTab>
				</AtlTabList>
				<AtlTabContent value="edits">Your recent edits.</AtlTabContent>
				<AtlTabContent value="notes">Your map notes.</AtlTabContent>
			</AtlTabs>
			<p className="body-sm color-subtle" style={{ paddingTop: 'var(--spacing-12)' }}>Selected: {tab}</p>
		</div>
	);
}

function DisabledPreview() {
	return (
		<div style={full}>
			<AtlTabs defaultValue="public">
				<AtlTabList ariaLabel="Visibility">
					<AtlTab value="public">Public</AtlTab>
					<AtlTab value="private" disabled>Private</AtlTab>
				</AtlTabList>
				<AtlTabContent value="public">Visible to everyone.</AtlTabContent>
				<AtlTabContent value="private">Only visible to you.</AtlTabContent>
			</AtlTabs>
		</div>
	);
}

export function BasicDemo() {
	return (
		<DemoFrame code={`
import { AtlTab, AtlTabContent, AtlTabList, AtlTabs } from '@design-atlas/react';

<AtlTabs defaultValue="overview">
	<AtlTabList ariaLabel="Place details">
		<AtlTab value="overview">Overview</AtlTab>
		<AtlTab value="photos">Photos</AtlTab>
		<AtlTab value="history">History</AtlTab>
	</AtlTabList>
	<AtlTabContent value="overview">Address, opening hours and contact.</AtlTabContent>
	<AtlTabContent value="photos">Photos uploaded by the community.</AtlTabContent>
	<AtlTabContent value="history">Every edit made to this place.</AtlTabContent>
</AtlTabs>
`}>
			<BasicPreview />
		</DemoFrame>
	);
}

export function IconsDemo() {
	return (
		<DemoFrame code={`
<AtlTabs defaultValue="map">
	<AtlTabList ariaLabel="Views">
		<AtlTab value="map" icon="explore">Map</AtlTab>
		<AtlTab value="directions" icon="directions">Directions</AtlTab>
		<AtlTab value="help" icon="help">Help</AtlTab>
	</AtlTabList>
	<AtlTabContent value="map">Browse the map.</AtlTabContent>
	<AtlTabContent value="directions">Plan a route.</AtlTabContent>
	<AtlTabContent value="help">Read the guides.</AtlTabContent>
</AtlTabs>
`}>
			<IconsPreview />
		</DemoFrame>
	);
}

export function ControlledDemo() {
	return (
		<DemoFrame code={`
const [tab, setTab] = useState('edits');

<AtlTabs value={tab} onValueChange={setTab}>
	<AtlTabList ariaLabel="Activity">
		<AtlTab value="edits">Edits</AtlTab>
		<AtlTab value="notes">Notes</AtlTab>
	</AtlTabList>
	<AtlTabContent value="edits">Your recent edits.</AtlTabContent>
	<AtlTabContent value="notes">Your map notes.</AtlTabContent>
</AtlTabs>
`}>
			<ControlledPreview />
		</DemoFrame>
	);
}

export function DisabledDemo() {
	return (
		<DemoFrame code={`
<AtlTabs defaultValue="public">
	<AtlTabList ariaLabel="Visibility">
		<AtlTab value="public">Public</AtlTab>
		<AtlTab value="private" disabled>Private</AtlTab>
	</AtlTabList>
	<AtlTabContent value="public">Visible to everyone.</AtlTabContent>
	<AtlTabContent value="private">Only visible to you.</AtlTabContent>
</AtlTabs>
`}>
			<DisabledPreview />
		</DemoFrame>
	);
}
