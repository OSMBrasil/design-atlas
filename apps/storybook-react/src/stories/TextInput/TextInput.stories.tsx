import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlTextInput } from "@atlas/TextInput";

const meta = {
	title: "Components/TextInput",
	component: AtlTextInput,
	tags: ["autodocs"],
	args: {
		placeholder: "Enter text...",
		type: "text",
		status: "default",
		clearable: false,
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
	},
} satisfies Meta<typeof AtlTextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const WithIcons: Story = {
	args: {
		placeholder: "Username",
		startIcon: "person",
		endIcon: "info",
	},
};

export const ClearableWithCounter: Story = {
	args: {
		defaultValue: "Design Atlas",
		clearable: true,
		maxCount: 24,
	},
};

export const Invalid: Story = {
	args: {
		defaultValue: "invalid-email",
		invalid: true,
		invalidText: "Please enter a valid email address.",
	},
};

export const Success: Story = {
	args: {
		defaultValue: "available_user",
		status: "success",
		endIcon: "checkCircleFill",
	},
};

export const Disabled: Story = {
	args: {
		defaultValue: "Disabled value",
		disabled: true,
	},
};

export const ReadOnly: Story = {
	args: {
		defaultValue: "Read-only value",
		readOnly: true,
	},
};
