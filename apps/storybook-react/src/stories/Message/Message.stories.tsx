import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlButton } from "@atlas/Button";
import { AtlMessage } from "@atlas/Message";

const meta = {
	title: "Components/Message",
	component: AtlMessage,
	tags: ["!autodocs"],
	args: {
		kind: "info",
		inline: false,
		title: "Information",
		subtitle: "This is a contextual message for the user.",
		hideTitle: false,
		allowUserDismiss: false,
		fadeIn: false,
	},
	argTypes: {
		icon: { control: "select" },
		kind: {
			control: "inline-radio",
			options: ["neutral", "info", "success", "warning", "error"],
		},
	},
} satisfies Meta<typeof AtlMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const AllKinds: Story = {
	render: () => (
		<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
			<AtlMessage kind="neutral" title="Neutral" subtitle="General guidance." />
			<AtlMessage kind="info" title="Info" subtitle="Helpful information." />
			<AtlMessage
				kind="success"
				title="Success"
				subtitle="Operation completed successfully."
			/>
			<AtlMessage
				kind="warning"
				title="Warning"
				subtitle="Please review before continuing."
			/>
			<AtlMessage
				kind="error"
				title="Error"
				subtitle="Unable to save changes."
			/>
		</div>
	),
};

export const Inline: Story = {
	render: () => (
		<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
			<AtlMessage kind="info" inline>
				Inline informational helper message.
			</AtlMessage>
			<AtlMessage kind="success" inline>
				Username is available.
			</AtlMessage>
			<AtlMessage kind="error" inline>
				This field is required.
			</AtlMessage>
		</div>
	),
};

export const Dismissible: Story = {
	args: {
		kind: "warning",
		title: "Session expiring",
		subtitle: "Your session will expire in 5 minutes.",
		allowUserDismiss: true,
	},
};

export const WithCustomIcon: Story = {
	args: {
		kind: "info",
		icon: "settings",
		title: "Custom icon",
		subtitle: "Supported for info and neutral kinds.",
	},
};

export const FadeIn: Story = {
	render: () => {
		const [open, setOpen] = useState(false);

		return (
			<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
				<div>
					<AtlButton onClick={() => setOpen(true)}>Show message</AtlButton>
				</div>
				{open && (
					<AtlMessage
						kind="info"
						fadeIn
						allowUserDismiss
						open={open}
						onClose={() => setOpen(false)}
						title="Dynamically displayed"
						subtitle="This message fades in smoothly when triggered by a user action."
					/>
				)}
			</div>
		);
	},
};

export const AutoDismiss: Story = {
	render: () => {
		const [open, setOpen] = useState(false);

		return (
			<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
				<div>
					<AtlButton onClick={() => setOpen(true)}>Show message</AtlButton>
				</div>
				{open && (
					<AtlMessage
						kind="success"
						fadeIn
						timeout={true}
						allowUserDismiss
						open={open}
						onClose={() => setOpen(false)}
						title="Changes synced"
						subtitle="This message dismisses automatically after 4 seconds. Hover over it or focus the close button to pause the timer."
					/>
				)}
			</div>
		);
	},
};
