import React from "react";
import "./PropsTable.css";

export interface PropRow {
	name: string;
	type: string;
	defaultValue?: string;
	description: string;
}

export interface PropsTableProps {
	rows: PropRow[];
}

export function PropsTable({ rows }: PropsTableProps) {
	return (
		<table className="docs-props-table">
			<thead>
				<tr>
					<th>Prop</th>
					<th>Type</th>
					<th>Default</th>
					<th>Description</th>
				</tr>
			</thead>
			<tbody>
				{rows.map((row) => (
					<tr key={row.name}>
						<td>
							<code>{row.name}</code>
						</td>
						<td>
							<code>{row.type}</code>
						</td>
						<td>{row.defaultValue ? <code>{row.defaultValue}</code> : "—"}</td>
						<td>{row.description}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
