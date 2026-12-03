"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AtlIcon } from "@design-atlas/react";
import "./Sidebar.css";

interface NavItem {
	label: string;
	href: string;
}

interface NavCategory {
	id: string;
	label: string;
	items: NavItem[];
}

const topItems: NavItem[] = [
	{ label: "Overview", href: "/" },
	{ label: "Type and Constants", href: "/#type-and-constants" },
];

const categories: NavCategory[] = [
	{
		id: "buttons",
		label: "Buttons",
		items: [
			{ label: "Button", href: "/docs/components/button" },
			{ label: "ButtonGroup", href: "/docs/components/button-group" },
			{ label: "MenuButton", href: "/docs/components/menu-button" },
			{ label: "ToggleButton", href: "/docs/components/toggle-button" },
			{
				label: "ToggleButtonGroup",
				href: "/docs/components/toggle-button-group",
			},
		],
	},
	{
		id: "forms",
		label: "Forms elements",
		items: [
			{ label: "Checkbox", href: "/docs/components/checkbox" },
			{ label: "Label", href: "/docs/components/label" },
			{ label: "Radio", href: "/docs/components/radio" },
			{ label: "Select", href: "/docs/components/select" },
			{ label: "TextArea", href: "/docs/components/text-area" },
			{ label: "TextInput", href: "/docs/components/text-input" },
			{ label: "ToggleSwitch", href: "/docs/components/toggle-switch" },
		],
	},
	{
		id: "content",
		label: "Content & data",
		items: [
			{ label: "Accordion", href: "/docs/components/accordion" },
			{ label: "Truncate", href: "/docs/components/truncate" },
		],
	},
	{
		id: "feedback",
		label: "Feedback",
		items: [
			{ label: "Message", href: "/docs/components/message" },
			{ label: "Tooltip", href: "/docs/components/tooltip" },
		],
	},
	{
		id: "media",
		label: "Media",
		items: [{ label: "Icon", href: "/docs/components/icon" }],
	},
	{
		id: "navigation",
		label: "Navigation",
		items: [
			{ label: "Anchor", href: "/docs/components/anchor" },
			{ label: "Link", href: "/docs/components/link" },
			{ label: "Tabs", href: "/docs/components/tabs" },
		],
	},
	{
		id: "search",
		label: "Search",
		items: [],
	},
];

export function Sidebar() {
	const pathname = usePathname();
	const activeCategoryId = categories.find((cat) =>
		cat.items.some((item) => item.href === pathname),
	)?.id;

	const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => ({
		buttons: true,
		...(activeCategoryId ? { [activeCategoryId]: true } : {}),
	}));

	function toggleGroup(id: string) {
		setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
	}

	return (
		<aside className="docs-sidebar" aria-label="Components navigation">
			<div className="group">
				<h2 className="heading">Components</h2>
				<ul className="list">
					{topItems.map((item) => (
						<li key={item.href}>
							<Link
								href={item.href}
								className={pathname === item.href ? "active" : undefined}
							>
								{item.label}
							</Link>
						</li>
					))}
				</ul>
			</div>

			<hr className="divider" />

			{categories.map((category) => {
				const isOpen = Boolean(openGroups[category.id]);
				return (
					<div key={category.id} className="group">
						<button
							type="button"
							className="trigger"
							aria-expanded={isOpen}
							onClick={() => toggleGroup(category.id)}
						>
							<span>{category.label}</span>
							<span className="chevron" aria-hidden="true">
								<AtlIcon icon="keyboard_arrow_down" size="16px" />
							</span>
						</button>

						{isOpen && category.items.length > 0 && (
							<ul className="list">
								{category.items.map((item) => (
									<li key={item.href}>
										<Link
											href={item.href}
											className={pathname === item.href ? "active" : undefined}
										>
											{item.label}
										</Link>
									</li>
								))}
							</ul>
						)}
					</div>
				);
			})}
		</aside>
	);
}
