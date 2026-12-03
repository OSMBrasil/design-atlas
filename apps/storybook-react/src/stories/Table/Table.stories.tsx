import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlChip } from "@atlas/Chip";
import { AtlTable, type ColumnDef } from "@atlas/Table";

interface MapLayer {
	id: string;
	name: string;
	category: string;
	status: "active" | "draft" | "error";
	features: number;
}

const sampleData: MapLayer[] = [
	{ id: "1", name: "Primary Roads", category: "Transport", status: "active", features: 1420 },
	{ id: "2", name: "Building Footprints", category: "Urban", status: "active", features: 8930 },
	{ id: "3", name: "River Network", category: "Hydrology", status: "draft", features: 312 },
	{ id: "4", name: "Protected Parks", category: "Landuse", status: "active", features: 84 },
	{ id: "5", name: "Rail Corridors", category: "Transport", status: "error", features: 47 },
	{ id: "6", name: "Cycling Lanes", category: "Transport", status: "active", features: 519 },
	{ id: "7", name: "Points of Interest", category: "Amenities", status: "draft", features: 2150 },
];

const columns: ColumnDef<MapLayer>[] = [
	{ accessorKey: "name", header: "Layer" },
	{ accessorKey: "category", header: "Category" },
	{
		accessorKey: "status",
		header: "Status",
		cell: ({ getValue }) => {
			const status = getValue() as MapLayer["status"];
			const kind =
				status === "active"
					? "success"
					: status === "draft"
						? "warning"
						: "error";
			return <AtlChip kind={kind} label={status} />;
		},
	},
	{ accessorKey: "features", header: "Features" },
];

const meta = {
	title: "Components/Table",
	component: AtlTable,
	tags: ["autodocs"],
	args: {
		data: sampleData,
		columns,
		sortable: true,
		selectable: false,
		searchable: false,
		striped: false,
		compact: false,
	},
} satisfies Meta<typeof AtlTable<MapLayer>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const FullFeatured: Story = {
	args: {
		caption: "OpenStreetMap Layers",
		selectable: true,
		searchable: true,
		pageSize: 4,
		striped: true,
	},
};

export const Compact: Story = {
	args: {
		compact: true,
		striped: true,
	},
};
