import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";
import { AtlPagination } from "@atlas/Pagination";

const meta = {
	title: "Components/Pagination",
	component: AtlPagination,
	tags: ["alpha", "!autodocs"],
	args: {
		totalPages: 5,
		defaultPage: 2,
		siblingCount: 1,
		disabled: false,
		onPageChange: fn(),
	},
	argTypes: {
		totalPages: { table: { category: "Content" } },
		siblingCount: { table: { category: "Content" } },
		page: { table: { category: "State" } },
		defaultPage: { table: { category: "State" } },
		disabled: { table: { category: "State" } },
		previousLabel: { table: { category: "Accessibility" } },
		nextLabel: { table: { category: "Accessibility" } },
		hiddenPagesLabel: { table: { category: "Accessibility" } },
		pageLabel: { table: { category: "Accessibility" } },
		onPageChange: { table: { category: "Events" } },
	},
} satisfies Meta<typeof AtlPagination>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Five pages, uncontrolled, starting on page 2. Use the controls to try every prop. */
export const BasicUsage: Story = {};

/**
 * Twenty pages: each ellipsis is a button that opens a menu with the pages it
 * hides. The play function opens the end menu with the keyboard and picks a page.
 */
export const LongPagination: Story = {
	args: { totalPages: 20, defaultPage: 10 },
	play: async ({ canvas, args, userEvent }) => {
		const triggers = canvas.getAllByRole("button", { name: "Show hidden pages" });
		await expect(triggers).toHaveLength(2);

		triggers[1].focus();
		await userEvent.keyboard("{Enter}");
		const menu = await screen.findByRole("menu");
		const items = await waitFor(() => {
			const found = menu.querySelectorAll('[role="menuitem"]');
			expect(found.length).toBe(8);
			return found;
		});
		await expect(items[0]).toHaveTextContent("12");

		await userEvent.click(items[3]);
		await expect(args.onPageChange).toHaveBeenCalledWith(15);
		await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
		await expect(canvas.getByRole("button", { name: "Page 15" })).toHaveAttribute(
			"aria-current",
			"page",
		);
	},
};

/** `page` and `onPageChange` keep the current page in your own state. */
export const Controlled: Story = {
	render: (args) => {
		const [page, setPage] = useState(5);
		return (
			<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
				<AtlPagination
					{...args}
					totalPages={12}
					page={page}
					onPageChange={(next) => {
						setPage(next);
						args.onPageChange?.(next);
					}}
				/>
				<span className="body-sm color-subtle">Current page: {page} of 12</span>
			</div>
		);
	},
};

/** `disabled` turns off every button, including the ellipsis menus. */
export const Disabled: Story = {
	args: { totalPages: 20, defaultPage: 10, disabled: true },
};

/** All visible and accessible text can be replaced, for example to translate it. */
export const CustomLabels: Story = {
	args: {
		totalPages: 20,
		defaultPage: 10,
		"aria-label": "Paginação dos resultados",
		previousLabel: "Página anterior",
		nextLabel: "Próxima página",
		hiddenPagesLabel: "Mostrar páginas ocultas",
		pageLabel: (page: number) => `Página ${page}`,
	},
};
