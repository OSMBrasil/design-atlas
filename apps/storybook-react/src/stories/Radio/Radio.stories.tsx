import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlRadio, AtlRadioGroup } from "@atlas/Radio";
import { AtlField } from "@atlas/Field";
import { AtlButton } from "@atlas/Button";
import { expect, userEvent, within } from "storybook/test";

const meta = {
	title: "Components/Radio",
	component: AtlRadio,
	tags: ["!autodocs"],
	args: {
		label: "Standard delivery",
		description: "Delivered in 3-5 business days.",
		disabled: false,
		readOnly: false,
		error: false,
		errorText: "",
		hideLabel: false,
	},
} satisfies Meta<typeof AtlRadio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const RadioGroup: Story = {
	render: () => {
		const [value, setValue] = useState("standard");
		return (
			<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
				<AtlRadioGroup
					name="shipping"
					value={value}
					onValueChange={setValue}
					aria-label="Shipping method"
				>
					<AtlRadio
						value="standard"
						label="Standard"
						description="3-5 business days"
					/>
					<AtlRadio
						value="express"
						label="Express"
						description="1-2 business days"
					/>
					<AtlRadio value="pickup" label="Store pickup" disabled />
				</AtlRadioGroup>
				<p style={{ margin: 0, fontSize: "0.875rem" }}>
					Selected: <strong>{value}</strong>
				</p>
			</div>
		);
	},
};

export const HorizontalGroup: Story = {
	render: () => (
		<AtlRadioGroup
			name="size"
			defaultValue="md"
			orientation="horizontal"
			aria-label="Size"
		>
			<AtlRadio value="sm" label="Small" />
			<AtlRadio value="md" label="Medium" />
			<AtlRadio value="lg" label="Large" />
		</AtlRadioGroup>
	),
};

export const error: Story = {
	args: {
		label: "Accept terms",
		description: "",
		error: true,
		errorText: "You must select an option to continue.",
	},
};

export const ReadOnly: Story = {
	args: {
		label: "Locked option",
		defaultChecked: true,
		readOnly: true,
	},
};

export const Disabled: Story = {
	args: {
		label: "Unavailable option",
		defaultChecked: true,
		disabled: true,
	},
};

// Native HTML validation: a required group is invalid until one option is
// picked; AtlField shows the browser's message after a failed submit.
export const NativeValidation: Story = {
	render: () => (
		<form
			onSubmit={(event) => event.preventDefault()}
			style={{ display: "grid", gap: "16px" }}
		>
			<AtlField label="Delivery" isFieldset>
				<AtlRadioGroup name="delivery" required>
					<AtlRadio value="standard" label="Standard delivery" />
					<AtlRadio value="express" label="Express delivery" />
				</AtlRadioGroup>
			</AtlField>
			<AtlButton type="submit">Continue</AtlButton>
		</form>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const radios = canvas.getAllByRole("radio");

		await expect(radios[0]).not.toHaveAttribute("aria-invalid");

		await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
		for (const radio of radios) {
			await expect(radio).toHaveAttribute("aria-invalid", "true");
		}
		await expect(radios[0]).toHaveFocus();

		await userEvent.click(radios[1]);
		for (const radio of radios) {
			await expect(radio).not.toHaveAttribute("aria-invalid");
		}
	},
};
