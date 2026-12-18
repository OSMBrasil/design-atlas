import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, screen, waitFor } from "storybook/test";
import { AtlDialog } from "@atlas/Dialog";
import { AtlButton } from "@atlas/Button";
import { AtlCheckbox } from "@atlas/Checkbox";
import { AtlField } from "@atlas/Field";
import { AtlTextInput } from "@atlas/TextInput";
import { AtlTextArea } from "@atlas/TextArea";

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
		header: { control: false },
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

const STEPS = ["Area", "License", "Summary"];

export const MultiStep: Story = {
	render: () => {
		const [open, setOpen] = useState(false);
		const [step, setStep] = useState(0);
		const last = step === STEPS.length - 1;
		return (
			<>
				<AtlButton onClick={() => { setStep(0); setOpen(true); }}>New project</AtlButton>
				<AtlDialog
					open={open}
					onOpenChange={setOpen}
					closeOnOverlayClick={false}
					title="New project"
					steps={STEPS}
					step={step}
					backAction={step > 0 ? { label: "Back", onClick: () => setStep(step - 1) } : undefined}
					defaultAction={{ label: "Cancel" }}
					primaryAction={{
						label: last ? "Finish" : "Next",
						onClick: (event) => {
							if (last) return;
							event.preventDefault();
							setStep(step + 1);
						},
					}}
				>
					<p style={{ margin: 0 }}>Content of the step “{STEPS[step]}”.</p>
				</AtlDialog>
			</>
		);
	},
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "New project" }));
		const dialog = await screen.findByRole("dialog", { name: "New project" });
		await expect(dialog).toHaveAccessibleDescription(/Step 1 of 3: Area/);
		await expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
		await userEvent.click(screen.getByRole("button", { name: "Next" }));
		await expect(dialog).toHaveAccessibleDescription(/Step 2 of 3: License/);
		await userEvent.click(screen.getByRole("button", { name: "Next" }));
		await userEvent.click(screen.getByRole("button", { name: "Finish" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	},
};

export const FooterTextAndStackedActions: Story = {
	args: {
		footerText: "Publishing makes the layer visible to everyone.",
		stackedActions: true,
		primaryAction: { label: "Publish layer" },
	},
};

export const CustomHeaderAndFooter: Story = {
	render: () => {
		const [open, setOpen] = useState(false);
		return (
			<>
				<AtlButton onClick={() => setOpen(true)}>Open custom dialog</AtlButton>
				<AtlDialog
					open={open}
					onOpenChange={setOpen}
					title="My custom dialog"
					useCloseButton={false}
					header={
						<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
							<span className="header-5 bold" aria-hidden="true">My custom dialog</span>
							<AtlButton kind="ghost" tone="neutral" onClick={() => setOpen(false)}>Close</AtlButton>
						</div>
					}
					footer={
						<>
							<span style={{ marginInlineEnd: "auto" }}>
								<AtlCheckbox label="Don't show again" />
							</span>
							<AtlButton icon="arrow_forward" aria-label="Next" onClick={() => setOpen(false)} />
						</>
					}
				>
					<p style={{ margin: 0 }}>The header and the actions row hold custom content.</p>
				</AtlDialog>
			</>
		);
	},
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Open custom dialog" }));
		await screen.findByRole("dialog", { name: "My custom dialog" });
		await userEvent.click(screen.getByRole("button", { name: "Close" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	},
};

export const WithSubtitle: Story = {
	args: { subtitle: "Map layer settings" },
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
		const dialog = await screen.findByRole("dialog", { name: "Dialog title" });
		await expect(dialog).toHaveAccessibleDescription(/^Map layer settings/);
	},
};

export const WithFormInputs: Story = {
	render: () => {
		const [open, setOpen] = useState(false);
		const [name, setName] = useState("");
		return (
			<>
				<AtlButton onClick={() => { setName(""); setOpen(true); }}>Edit layer</AtlButton>
				<AtlDialog
					open={open}
					onOpenChange={setOpen}
					title="Edit layer"
					subtitle="Shown to everyone who opens the map"
					defaultAction={{ label: "Cancel" }}
					primaryAction={{ label: "Save", disabled: !name.trim() }}
				>
					<div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-16)", padding: "var(--spacing-4)" }}>
						<AtlField label="Name" required>
							<AtlTextInput value={name} onChange={(event) => setName(event.target.value)} />
						</AtlField>
						<AtlField label="Description" optional>
							<AtlTextArea rows={3} />
						</AtlField>
					</div>
				</AtlDialog>
			</>
		);
	},
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Edit layer" }));
		await screen.findByRole("dialog", { name: "Edit layer" });
		await expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
		// The dialog focuses the field before userEvent can track it.
		await fireEvent.change(screen.getByRole("textbox", { name: /Name/ }), { target: { value: "Bus stops" } });
		await userEvent.click(screen.getByRole("button", { name: "Save" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	},
};
