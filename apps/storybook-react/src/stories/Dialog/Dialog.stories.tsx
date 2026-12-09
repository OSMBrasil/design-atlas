import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlDialog } from "@atlas/Dialog";
import { AtlButton } from "@atlas/Button";

const meta = {
	title: "Components/Dialog",
	component: AtlDialog,
	tags: ["!autodocs", "alpha"],
	args: {
		title: "Dialog title",
		description:
			"A dialog is a type of modal window that appears in front of app content information, or prompt for a decision to be made.",
		primaryAction: { label: "Run" },
		defaultAction: { label: "Cancel" },
		useCloseButton: true,
		closeOnOverlayClick: true,
		hideTitle: false,
		trigger: <AtlButton>Open dialog</AtlButton>,
	},
	argTypes: {
		trigger: { control: false },
		footer: { control: false },
	},
} satisfies Meta<typeof AtlDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const Destructive: Story = {
	args: {
		title: "Delete map layer?",
		description: "The layer and its features will be removed. This cannot be undone.",
		primaryAction: { label: "Delete", tone: "danger" },
		trigger: <AtlButton tone="danger" kind="outline">Delete layer</AtlButton>,
	},
};

export const WithBodyContent: Story = {
	args: {
		description: undefined,
		children: (
			<p style={{ margin: 0 }}>
				Any content can go in the dialog body. Long content scrolls inside the
				dialog while the title and actions stay visible.
			</p>
		),
	},
};

export const Controlled: Story = {
	render: (args) => {
		const [open, setOpen] = useState(false);
		return (
			<>
				<AtlButton onClick={() => setOpen(true)}>Open controlled dialog</AtlButton>
				<p>Open: {String(open)}</p>
				<AtlDialog {...args} trigger={undefined} open={open} onOpenChange={setOpen} />
			</>
		);
	},
};
