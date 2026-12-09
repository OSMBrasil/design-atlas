import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
	AtlMenu,
	AtlMenuItem,
	AtlMenuDivider,
	AtlMenuRadioGroup,
	AtlMenuRadioItem,
	AtlMenuSub,
	AtlMenuButton,
} from "@atlas/Menu";

const meta = {
	title: "Components/Menu",
	component: AtlMenuButton,
	tags: ["!autodocs"],
	args: {
		label: "Actions",
		iconOnly: false,
		disabled: false,
		align: "start",
		direction: "bottom",
		kind: "outline",
	},
	argTypes: {
		icon: { control: "select" },
		kind: {
			control: "inline-radio",
			options: ["outline", "solid"],
		},
		align: {
			control: "inline-radio",
			options: ["start", "end"],
		},
		direction: {
			control: "inline-radio",
			options: ["bottom", "top"],
		},
	},
} satisfies Meta<typeof AtlMenuButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: (args) => (
		<AtlMenuButton {...args}>
			<AtlMenuItem icon="edit" label="Edit" />
			<AtlMenuItem icon="content_copy" label="Duplicate" />
			<AtlMenuDivider />
			<AtlMenuItem icon="delete" danger label="Delete" />
		</AtlMenuButton>
	),
};

export const MenuButton: Story = {
	// Open by default so the docs page shows the list; the canvas is tall enough for it.
	parameters: { docs: { story: { inline: true, height: "360px" } } },
	render: (args) => (
		<AtlMenuButton {...args} defaultOpen>
			<AtlMenuItem icon="edit" shortcut="Ctrl+E" label="Edit" />
			<AtlMenuItem icon="content_copy" shortcut="Ctrl+D" label="Duplicate" />
			<AtlMenuItem icon="notifications" badgeNumber={12} label="Notifications" />
			<AtlMenuSub icon="settings" label="Preferences">
				<AtlMenuItem icon="map" label="Map style" />
				<AtlMenuItem icon="layers" label="Default layers" />
				<AtlMenuDivider />
				<AtlMenuItem icon="language" label="Language" />
			</AtlMenuSub>
			<AtlMenuDivider />
			<AtlMenuItem icon="delete" danger label="Delete" />
		</AtlMenuButton>
	),
};

export const OverflowMenu: Story = {
	render: () => (
		<AtlMenuButton iconOnly icon="more_vert" aria-label="More options">
			<AtlMenuItem icon="share" label="Share" />
			<AtlMenuItem icon="download" label="Export GeoJSON" />
			<AtlMenuDivider />
			<AtlMenuItem icon="delete" danger label="Remove layer" />
		</AtlMenuButton>
	),
};

export const ComboButton: Story = {
	render: () => (
		<AtlMenuButton
			label="Save"
			icon="save"
			onAction={() => {
				/* primary save action */
			}}
		>
			<AtlMenuItem label="Save as draft" shortcut="Ctrl+Shift+S" />
			<AtlMenuItem label="Save and publish" />
			<AtlMenuDivider />
			<AtlMenuItem label="Discard changes" danger />
		</AtlMenuButton>
	),
};

export const ComboButtonSolid: Story = {
	render: () => (
		<AtlMenuButton
			kind="solid"
			label="Save"
			icon="save"
			onAction={() => {
				/* primary save action */
			}}
		>
			<AtlMenuItem label="Save as draft" shortcut="Ctrl+Shift+S" />
			<AtlMenuItem label="Save and publish" />
			<AtlMenuDivider />
			<AtlMenuItem label="Discard changes" danger />
		</AtlMenuButton>
	),
};

export const ComboButtonKinds: Story = {
	render: () => (
		<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
			<AtlMenuButton kind="solid" label="Publish" icon="upload" onAction={() => {}}>
				<AtlMenuItem label="Publish now" />
				<AtlMenuItem label="Schedule" />
				<AtlMenuItem label="Publish as draft" />
			</AtlMenuButton>
			<AtlMenuButton label="Export" icon="download" onAction={() => {}}>
				<AtlMenuItem label="Export GeoJSON" />
				<AtlMenuItem label="Export CSV" />
			</AtlMenuButton>
			<AtlMenuButton kind="solid" label="Save" icon="save" disabled onAction={() => {}}>
				<AtlMenuItem label="Save as draft" />
			</AtlMenuButton>
		</div>
	),
};

export const RadioItems: Story = {
	render: () => {
		const [style, setStyle] = useState("streets");

		return (
			<AtlMenuButton
				label={
					<>
						<span style={{ fontWeight: 600 }}>Map style:</span> {style}
					</>
				}
				icon="map"
			>
				<AtlMenuRadioGroup value={style} onValueChange={setStyle}>
					<AtlMenuRadioItem value="streets" label="Streets" />
					<AtlMenuRadioItem value="satellite" label="Satellite" />
					<AtlMenuRadioItem value="terrain" label="Terrain" />
					<AtlMenuRadioItem value="transit" label="Transit" disabled />
				</AtlMenuRadioGroup>
			</AtlMenuButton>
		);
	},
};

export const StandaloneMenu: Story = {
	render: () => (
		<AtlMenu>
			<AtlMenuItem icon="map" label="Map view" />
			<AtlMenuItem icon="layers" badgeNumber={120} label="Layers" />
			<AtlMenuItem icon="history" disabled label="History (unavailable)" />
			<AtlMenuDivider />
			<AtlMenuItem
				icon="open_in_new"
				href="https://www.openstreetmap.org"
				target="_blank"
				rel="noopener noreferrer"
				label="OpenStreetMap"
			/>
		</AtlMenu>
	),
};
