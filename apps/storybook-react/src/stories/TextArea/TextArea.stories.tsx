import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlTextArea } from "@atlas/TextArea";
import { AtlField } from "@atlas/Field";

// AtlTextArea is only the box: label and description come from AtlField.
const meta = {
	title: "Components/TextArea",
	component: AtlTextArea,
	tags: ["autodocs"],
	args: {
		placeholder: "Write your message...",
		rows: 3,
		status: "default",
		resizable: true,
		resize: "both",
		autosize: false,
		disabled: false,
		readOnly: false,
		invalid: false,
	},
	argTypes: {
		status: {
			control: "inline-radio",
			options: ["default", "success", "error"],
		},
		resize: {
			control: "inline-radio",
			options: ["none", "vertical", "horizontal", "both"],
		},
	},
	render: (args) => (
		<AtlField label="Comments" description="Share any additional context.">
			<AtlTextArea {...args} />
		</AtlField>
	),
} satisfies Meta<typeof AtlTextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const Standalone: Story = {
	args: {
		"aria-label": "Comments",
	},
	render: (args) => <AtlTextArea {...args} />,
};

export const WithCounter: Story = {
	args: {
		defaultValue: "Building accessible design systems.",
		maxCount: 120,
	},
	render: (args) => (
		<AtlField label="Short bio" description="Maximum 120 characters.">
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const Autosize: Story = {
	args: {
		autosize: true,
	},
	render: (args) => (
		<AtlField label="Autosize notes" description="Grows automatically as you type.">
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const Invalid: Story = {
	render: (args) => (
		<AtlField
			label="Description"
			status="error"
			messages={{ error: "Description cannot be empty." }}
		>
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const Success: Story = {
	args: {
		defaultValue: "Everything looks great!",
		status: "success",
	},
	render: (args) => (
		<AtlField label="Feedback">
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const Disabled: Story = {
	args: {
		defaultValue: "This field is disabled.",
		disabled: true,
	},
	render: (args) => (
		<AtlField label="Archived notes">
			<AtlTextArea {...args} />
		</AtlField>
	),
};
