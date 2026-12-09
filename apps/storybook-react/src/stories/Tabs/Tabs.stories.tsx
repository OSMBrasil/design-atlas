import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlTabs, AtlTabList, AtlTab, AtlTabContent } from "@atlas/Tabs";

const meta: Meta<typeof AtlTabs> = {
	title: "Components/Tabs",
	component: AtlTabs,
	tags: ["!autodocs"],
	args: {
		defaultValue: "overview",
	},
	render: (args) => (
		<AtlTabs {...args}>
			<AtlTabList ariaLabel="Documentation sections">
				<AtlTab value="overview">Overview</AtlTab>
				<AtlTab value="usage">Usage</AtlTab>
				<AtlTab value="api">API</AtlTab>
			</AtlTabList>
			<AtlTabContent value="overview">
				<p className="body-md">Overview panel content.</p>
			</AtlTabContent>
			<AtlTabContent value="usage">
				<p className="body-md">Usage guidelines and examples.</p>
			</AtlTabContent>
			<AtlTabContent value="api">
				<p className="body-md">Component props and events reference.</p>
			</AtlTabContent>
		</AtlTabs>
	),
};

export default meta;
type Story = StoryObj<typeof AtlTabs>;

export const Default: Story = {};

export const WithIcons: Story = {
	render: () => (
		<AtlTabs defaultValue="info">
			<AtlTabList ariaLabel="Tabs with icons">
				<AtlTab value="info" icon="info">
					Information
				</AtlTab>
				<AtlTab value="settings" icon="settings">
					Settings
				</AtlTab>
			</AtlTabList>
			<AtlTabContent value="info">
				<p className="body-md">General information panel.</p>
			</AtlTabContent>
			<AtlTabContent value="settings">
				<p className="body-md">Configuration options panel.</p>
			</AtlTabContent>
		</AtlTabs>
	),
};

export const DisabledTab: Story = {
	render: () => (
		<AtlTabs defaultValue="first">
			<AtlTabList ariaLabel="Tabs with disabled item">
				<AtlTab value="first">Active</AtlTab>
				<AtlTab value="second" disabled>
					Disabled
				</AtlTab>
				<AtlTab value="third">Third</AtlTab>
			</AtlTabList>
			<AtlTabContent value="first">
				<p className="body-md">First tab content.</p>
			</AtlTabContent>
			<AtlTabContent value="third">
				<p className="body-md">Third tab content.</p>
			</AtlTabContent>
		</AtlTabs>
	),
};

export const FlushPanel: Story = {
	render: () => (
		<AtlTabs defaultValue="first">
			<AtlTabList ariaLabel="Flush panel tabs">
				<AtlTab value="first">Flush panel</AtlTab>
				<AtlTab value="second">Second</AtlTab>
			</AtlTabList>
			<AtlTabContent value="first" flush>
				<p className="body-md">Panel without vertical padding.</p>
			</AtlTabContent>
			<AtlTabContent value="second" flush>
				<p className="body-md">Second flush panel.</p>
			</AtlTabContent>
		</AtlTabs>
	),
};

export const Controlled: Story = {
	render: () => {
		const [tab, setTab] = useState("map");
		return (
			<div style={{ display: "grid", gap: "12px" }}>
				<AtlTabs value={tab} onValueChange={setTab}>
					<AtlTabList ariaLabel="Project views">
						<AtlTab value="map" icon="map">
							Map
						</AtlTab>
						<AtlTab value="layers" icon="layers">
							Layers
						</AtlTab>
						<AtlTab value="history" icon="history">
							History
						</AtlTab>
					</AtlTabList>
					<AtlTabContent value="map">
						<p className="body-md">Map view.</p>
					</AtlTabContent>
					<AtlTabContent value="layers">
						<p className="body-md">Layer list.</p>
					</AtlTabContent>
					<AtlTabContent value="history">
						<p className="body-md">Edit history.</p>
					</AtlTabContent>
				</AtlTabs>
				<p className="body-sm" style={{ margin: 0 }}>
					Selected tab: <strong>{tab}</strong>
				</p>
			</div>
		);
	},
};
