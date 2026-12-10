import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlToggleSwitch } from "@atlas/ToggleSwitch";

const meta = {
	title: "Components/ToggleSwitch",
	component: AtlToggleSwitch,
	tags: ["!autodocs"],
	args: {
		defaultChecked: false,
		size: "md",
		label: "Notifications",
		description: "Receive email alerts",
		labelA: "",
		labelB: "",
		hideLabel: false,
		visuallyHidden: false,
		disabled: false,
		readOnly: false,
		name: "",
	},
	argTypes: {
		size: {
			control: "inline-radio",
			options: ["md", "sm"],
		},
		checked: {
			control: "boolean",
		},
		defaultChecked: {
			control: "boolean",
		},
		label: {
			control: "text",
		},
		description: {
			control: "text",
		},
		labelA: {
			control: "text",
		},
		labelB: {
			control: "text",
		},
		hideLabel: {
			control: "boolean",
		},
		visuallyHidden: {
			control: "boolean",
		},
		disabled: {
			control: "boolean",
		},
		readOnly: {
			control: "boolean",
		},
		name: {
			control: "text",
		},
	},
} satisfies Meta<typeof AtlToggleSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const ToggledOn: Story = {
	args: {
		defaultChecked: true,
		label: "Auto-save",
		description: "Automatically save draft changes.",
	},
};

export const Controlled: Story = {
	render: () => {
		const [checked, setChecked] = useState(true);
		return (
			<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
				<AtlToggleSwitch
					label="Email digest"
					name="email_digest"
					checked={checked}
					onCheckedChange={setChecked}
					labelA="Off"
					labelB="On"
				/>
				<p style={{ margin: 0, fontSize: "0.875rem" }}>
					State: <strong>{checked ? "on" : "off"}</strong>
				</p>
			</div>
		);
	},
};

export const Sizes: Story = {
	render: () => (
		<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
			<AtlToggleSwitch label="Medium (md)" size="md" />
			<AtlToggleSwitch label="Small (sm)" size="sm" />
		</div>
	),
};

export const WithStateLabels: Story = {
	args: {
		label: "Background sync",
		description: "",
		labelA: "Off",
		labelB: "On",
	},
};

export const Disabled: Story = {
	args: {
		disabled: true,
		defaultChecked: true,
		label: "Location services",
		description: "Managed by your system administrator.",
	},
};

export const ReadOnly: Story = {
	args: {
		readOnly: true,
		defaultChecked: true,
		label: "Audit logging",
		description: "Locked by workspace policy.",
	},
};

export const VisuallyHiddenLabel: Story = {
	args: {
		hideLabel: true,
		label: "Compact mode",
		description: "",
	},
};

export const AriaLabelOnly: Story = {
	render: () => <AtlToggleSwitch aria-label="Mute audio" />,
};
