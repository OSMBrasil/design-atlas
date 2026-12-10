import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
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

export const BasicUsage: Story = {
	play: async ({ canvas, userEvent }) => {
		const trigger = canvas.getByRole("button", { name: "Open dialog" });
		await userEvent.click(trigger);
		const dialog = await screen.findByRole("dialog", { name: "Dialog title" });
		await expect(dialog).toHaveAccessibleDescription(/A dialog is a type of modal window/);
		await expect(screen.getByRole("button", { name: "Close" })).toBeVisible();
		await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
		await expect(trigger).toHaveFocus();
	},
};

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
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Open controlled dialog" }));
		await screen.findByRole("dialog");
		await expect(canvas.getByText("Open: true")).toBeVisible();
		await userEvent.click(screen.getByRole("button", { name: "Run" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
		await expect(canvas.getByText("Open: false")).toBeVisible();
	},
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

export const KeepOpenOnPreventDefault: Story = {
	args: {
		primaryAction: { label: "Run", onClick: (event) => event.preventDefault() },
		"aria-describedby": "dialog-extra-help",
		children: <p id="dialog-extra-help" style={{ margin: 0 }}>Extra help.</p>,
	},
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
		const dialog = await screen.findByRole("dialog");
		await expect(dialog.getAttribute("aria-describedby")).toMatch(/^dialog-extra-help radix-/);
		await expect(dialog).toHaveAccessibleDescription(/^Extra help\. A dialog is a type/);
		await userEvent.click(screen.getByRole("button", { name: "Run" }));
		await expect(screen.getByRole("dialog")).toBeVisible();
		await userEvent.click(screen.getByRole("button", { name: "Close" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	},
};

export const HiddenTitleNoCloseButton: Story = {
	args: { hideTitle: true, useCloseButton: false, primaryAction: undefined, defaultAction: undefined },
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
		await screen.findByRole("dialog", { name: "Dialog title" });
		await expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
		await expect(screen.queryByRole("button", { name: "Run" })).toBeNull();
		await userEvent.keyboard("{Escape}");
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	},
};

export const NoOverlayClose: Story = {
	args: { closeOnOverlayClick: false },
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
		await screen.findByRole("dialog");
		const overlay = document.querySelector(".atl-dialog-overlay") as HTMLElement;
		await userEvent.click(overlay);
		await expect(screen.getByRole("dialog")).toBeVisible();
		await userEvent.click(screen.getByRole("button", { name: "Close" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	},
};
