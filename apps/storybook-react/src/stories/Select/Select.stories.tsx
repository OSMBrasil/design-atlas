import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlRadio, AtlRadioGroup } from "@atlas/Radio";
import { AtlMenuButton, AtlMenuRadioGroup, AtlMenuRadioItem } from "@atlas/Menu";
import {
	AtlSelect,
	AtlSelectGroup,
	AtlSelectItem,
	AtlSelectLabel,
	AtlSelectSeparator,
} from "@atlas/Select";

const meta = {
	title: "Components/Select",
	component: AtlSelect,
	tags: ["!autodocs"],
	args: {
		label: "Country",
		description: "Select your primary region.",
		placeholder: "Select an option",
		variant: "default",
		disabled: false,
		error: false,
		errorText: "",
		options: ["Brazil", "Portugal", "Spain", "United States"],
	},
	argTypes: {
		icon: { control: "select" },
		variant: {
			control: "inline-radio",
			options: ["default", "active", "icon"],
		},
	},
} satisfies Meta<typeof AtlSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const WithIcon: Story = {
	args: {
		label: "Assignee",
		description: "",
		icon: "person",
		placeholder: "Select a member",
		options: ["Ada Lovelace", "Grace Hopper", "Alan Turing"],
	},
};

export const ControlledWithGroups: Story = {
	render: () => {
		const [value, setValue] = useState("br");
		return (
			<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
				<AtlSelect
					label="Region"
					value={value}
					onValueChange={setValue}
					placeholder="Choose a region"
				>
					<AtlSelectGroup>
						<AtlSelectLabel>Americas</AtlSelectLabel>
						<AtlSelectItem value="br">Brazil</AtlSelectItem>
						<AtlSelectItem value="us">United States</AtlSelectItem>
					</AtlSelectGroup>
					<AtlSelectSeparator />
					<AtlSelectGroup>
						<AtlSelectLabel>Europe</AtlSelectLabel>
						<AtlSelectItem value="pt">Portugal</AtlSelectItem>
						<AtlSelectItem value="es">Spain</AtlSelectItem>
					</AtlSelectGroup>
				</AtlSelect>
				<p style={{ margin: 0, fontSize: "0.875rem" }}>
					Selected value: <strong>{value}</strong>
				</p>
			</div>
		);
	},
};

const shippingOptions = [
	{ value: "standard", label: "Standard" },
	{ value: "express", label: "Express" },
	{ value: "pickup", label: "Store pickup" },
	{ value: "locker", label: "Parcel locker" },
];

export const WithRadio: Story = {
	render: () => {
		const [value, setValue] = useState("standard");
		return (
			<div style={{ display: "flex", flexWrap: "wrap", gap: "48px" }}>
				<div style={{ width: "16rem" }}>
					<AtlSelect
						label="Shipping method"
						value={value}
						onValueChange={setValue}
						options={shippingOptions}
					/>
				</div>
				<AtlRadioGroup
					name="shipping-radio"
					value={value}
					onValueChange={setValue}
					aria-label="Shipping method"
				>
					{shippingOptions.map((option) => (
						<AtlRadio key={option.value} value={option.value} label={option.label} />
					))}
				</AtlRadioGroup>
			</div>
		);
	},
};

export const WithMenuRadioGroup: Story = {
	render: () => {
		const [style, setStyle] = useState("streets");
		return (
			<AtlMenuButton label={`Map style: ${style}`} icon="map">
				<AtlMenuRadioGroup value={style} onValueChange={setStyle}>
					<AtlMenuRadioItem value="streets" label="Streets" />
					<AtlMenuRadioItem value="satellite" label="Satellite" />
					<AtlMenuRadioItem value="terrain" label="Terrain" />
					<AtlMenuRadioItem value="transit" label="Transit" disabled />
				</AtlMenuRadioGroup>
			</AtlMenuButton>
		);
	},
};

export const error: Story = {
	args: {
		label: "Role",
		description: "",
		error: true,
		errorText: "Please select a role.",
		options: ["Admin", "Editor", "Viewer"],
	},
};

export const Disabled: Story = {
	args: {
		label: "Plan",
		defaultValue: "Pro",
		disabled: true,
		options: ["Free", "Pro", "Enterprise"],
	},
};
