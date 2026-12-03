import type { Metadata } from "next";
import { Sidebar } from "../components/Sidebar";
import { TableOfContents } from "../components/TableOfContents";
import "./globals.css";

export const metadata: Metadata = {
	title: "Design Atlas — React Documentation",
	description: "Radix-inspired documentation for Design Atlas React components.",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body>
				<div className="docs-shell">
					<Sidebar />
					<main className="docs-main">{children}</main>
					<TableOfContents />
				</div>
			</body>
		</html>
	);
}
