import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlPagination } from "@atlas/Pagination";

const meta = {
	title: "Components/Pagination",
	component: AtlPagination,
	tags: ["autodocs", "alpha"],
	args: {
		totalPages: 3,
		defaultPage: 2,
		siblingCount: 1,
		disabled: false,
	},
} satisfies Meta<typeof AtlPagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const ManyPages: Story = {
	render: () => {
		const [page, setPage] = useState(5);

		return (
			<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
				<AtlPagination
					totalPages={12}
					page={page}
					onPageChange={setPage}
				/>
				<span className="body-sm color-subtle">Current page: {page} of 12</span>
			</div>
		);
	},
};

export const Disabled: Story = {
	args: {
		totalPages: 5,
		defaultPage: 2,
		disabled: true,
	},
};
