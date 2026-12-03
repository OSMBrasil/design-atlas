import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlTextArea } from "@atlas/TextArea";

const meta = {
	title: "Components/TextArea",
	component: AtlTextArea,
	tags: ["autodocs"],
	args: {
		label: "Comments",
		description: "Share any additional context.",
		placeholder: "Write your message...",
		rows: 3,
		status: "default",
		resizable: true,
		resize: "both",
		autosize: false,
		disabled: false,
		readOnly: false,
		invalid: false,
		invalidText: "",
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
} satisfies Meta<typeof AtlTextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const WithCounter: Story = {
	args: {
		label: "Short bio",
		description: "Maximum 120 characters.",
		defaultValue: "Building accessible design systems.",
		maxCount: 120,
	},
};

export const Autosize: Story = {
	args: {
		label: "Autosize notes",
		description: "Grows automatically as you type.",
		autosize: true,
	},
};

export const Invalid: Story = {
	args: {
		label: "Description",
		description: "",
		invalid: true,
		invalidText: "Description cannot be empty.",
	},
};

export const Success: Story = {
	args: {
		label: "Feedback",
		defaultValue: "Everything looks great!",
		status: "success",
	},
};

export const Disabled: Story = {
	args: {
		label: "Archived notes",
		defaultValue: "This field is disabled.",
		disabled: true,
	},
};
