import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import { AtlMultiSelect } from "@atlas/MultiSelect";

const layerOptions = [
	{ value: "roads", label: "Roads" },
	{ value: "buildings", label: "Buildings" },
	{ value: "water", label: "Waterways" },
	{ value: "parks", label: "Parks" },
	{ value: "rail", label: "Railways", disabled: true },
];

const meta = {
	title: "Components/MultiSelect",
	component: AtlMultiSelect,
	tags: ["!autodocs"],
	args: {
		label: "Map layers",
		options: layerOptions,
		defaultValue: ["roads", "buildings"],
		selectAll: true,
		disabled: false,
		error: false,
	},
	argTypes: {
		icon: { control: "select" },
	},
} satisfies Meta<typeof AtlMultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const Controlled: Story = {
	render: () => {
		const [selected, setSelected] = useState<string[]>(["roads"]);

		return (
			<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
				<AtlMultiSelect
					label="Visible layers"
					icon="layers"
					options={layerOptions}
					value={selected}
					onValueChange={setSelected}
				/>
				<span className="body-sm color-subtle">
					Selected: {selected.length ? selected.join(", ") : "none"}
				</span>
			</div>
		);
	},
};

export const Clearable: Story = {
	args: {
		label: "Points of interest",
		options: ["Hospitals", "Schools", "Pharmacies", "Bus stops"],
		defaultValue: ["Hospitals", "Schools", "Pharmacies", "Bus stops"],
		clearable: true,
	},
};

export const InvalidAndDisabled: Story = {
	render: () => (
		<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
			<AtlMultiSelect
				label="Required layers"
				options={layerOptions}
				error
				errorText="Select at least one layer."
			/>
			<AtlMultiSelect
				label="Locked layers"
				options={layerOptions}
				defaultValue={["roads"]}
				disabled
			/>
		</div>
	),
};

export const SelectAllStates: Story = {
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Map layers" }));
		const selectAll = await screen.findByRole("checkbox", { name: /select all/i });
		// The popup and its group are named by the label, not the summary.
		await expect(screen.getByRole("dialog", { name: "Map layers" })).toBeVisible();
		await expect(screen.getByRole("group", { name: "Map layers" })).toBeVisible();
		await expect(selectAll).toHaveAttribute("aria-checked", "mixed");
		await userEvent.click(selectAll);
		await expect(selectAll).toHaveAttribute("aria-checked", "true");
		await expect(canvas.getByText("All (4)")).toBeVisible();
		await userEvent.click(selectAll);
		await expect(selectAll).toHaveAttribute("aria-checked", "false");
	},
};

export const WithoutSelectAll: Story = {
	args: { selectAll: false },
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Map layers" }));
		await screen.findByRole("checkbox", { name: "Roads" });
		await expect(screen.queryByRole("checkbox", { name: /select all/i })).toBeNull();
	},
};

export const ClearKeepsFocus: Story = {
	args: { clearable: true },
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: /clear/i }));
		const trigger = canvas.getByRole("button", { name: "Map layers" });
		await waitFor(() => expect(trigger).toHaveFocus());
	},
};
