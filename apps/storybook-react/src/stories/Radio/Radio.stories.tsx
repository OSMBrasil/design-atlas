import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlRadio, AtlRadioGroup } from "@atlas/Radio";

const meta = {
	title: "Components/Radio",
	component: AtlRadio,
	tags: ["autodocs"],
	args: {
		label: "Standard delivery",
		description: "Delivered in 3-5 business days.",
		disabled: false,
		readOnly: false,
		invalid: false,
		invalidText: "",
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

export const Invalid: Story = {
	args: {
		label: "Accept terms",
		description: "",
		invalid: true,
		invalidText: "You must select an option to continue.",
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
