"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AtlAnchor, AtlAnchorItem, type AnchorLevel } from "@design-atlas/react";

interface HeadingEntry {
	id: string;
	label: string;
	level: AnchorLevel;
}

function slugify(text: string): string {
	return text
		.toLowerCase()
		.trim()
		.replace(/[^\w\s-]/g, "")
		.replace(/\s+/g, "-");
}

export function TableOfContents() {
	const pathname = usePathname();
	const [headings, setHeadings] = useState<HeadingEntry[]>([]);
	const [activeId, setActiveId] = useState<string>("");

	useEffect(() => {
		const main = document.querySelector(".docs-main");
		if (!main) return;

		const nodes = Array.from(main.querySelectorAll("h2, h3, h4"));
		const usedIds = new Set<string>();
		const entries: HeadingEntry[] = nodes.map((node) => {
			const text = (node.textContent || "").trim();
			let id = node.id || slugify(text);
			if (usedIds.has(id)) {
				let n = 2;
				while (usedIds.has(`${id}-${n}`)) n += 1;
				id = `${id}-${n}`;
			}
			usedIds.add(id);
			if (!node.id) {
				node.id = id;
			}
			const tag = node.tagName.toLowerCase();
			const level: AnchorLevel = tag === "h2" ? 1 : tag === "h3" ? 2 : 3;
			return { id, label: text, level };
		});

		setHeadings(entries);
		setActiveId(entries[0]?.id ?? "");

		if (entries.length === 0 || typeof IntersectionObserver === "undefined") {
			return;
		}

		const observer = new IntersectionObserver(
			(observerEntries) => {
				const visible = observerEntries.find((e) => e.isIntersecting);
				if (visible?.target.id) {
					setActiveId(visible.target.id);
				}
			},
			{ rootMargin: "0px 0px -70% 0px", threshold: 0.1 },
		);

		nodes.forEach((node) => observer.observe(node));
		return () => observer.disconnect();
	}, [pathname]);

	if (headings.length === 0) {
		return null;
	}

	return (
		<aside className="docs-toc" aria-label="On this page">
			<AtlAnchor title="On this page">
				{headings.map((item) => (
					<AtlAnchorItem
						key={item.id}
						href={`#${item.id}`}
						level={item.level}
						active={activeId === item.id}
						onClick={() => setActiveId(item.id)}
					>
						{item.label}
					</AtlAnchorItem>
				))}
			</AtlAnchor>
		</aside>
	);
}
