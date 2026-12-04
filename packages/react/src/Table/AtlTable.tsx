import React, { useMemo, useState } from "react";
import {
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	useReactTable,
	type ColumnDef,
	type RowSelectionState,
	type SortingState,
} from "@tanstack/react-table";
import {
	keyboardArrowDown,
	keyboardArrowUp,
	search as searchIcon,
} from "@design-atlas/ms-icons";
import { AtlCheckbox } from "../Checkbox";
import { AtlIcon } from "../Icon";
import { AtlPagination } from "../Pagination";
import { AtlTextInput } from "../TextInput";
import "./AtlTable.css";

export type { ColumnDef } from "@tanstack/react-table";

/**
 * Props for AtlTable.
 */
export interface AtlTableProps<TData extends object>
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
	/**
	 * Row data array rendered by the table.
	 */
	data: TData[];
	/**
	 * TanStack Table column definitions.
	 */
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	columns: ColumnDef<TData, any>[];
	/**
	 * Optional accessible table caption.
	 */
	caption?: React.ReactNode;
	/**
	 * Enables column sorting on header click.
	 * @default true
	 */
	sortable?: boolean;
	/**
	 * Prepends a checkbox selection column using `AtlCheckbox`.
	 * @default false
	 */
	selectable?: boolean;
	/**
	 * Displays a global search input (`AtlTextInput`) above the table.
	 * @default false
	 */
	searchable?: boolean;
	/**
	 * Placeholder text for the search input.
	 * @default "Search..."
	 */
	searchPlaceholder?: string;
	/**
	 * Enables pagination with `AtlPagination` when set to a positive number.
	 */
	pageSize?: number;
	/**
	 * Applies alternating row background tinting.
	 * @default false
	 */
	striped?: boolean;
	/**
	 * Reduces cell vertical padding for denser data views.
	 * @default false
	 */
	compact?: boolean;
	/**
	 * Content displayed when there are no matching rows.
	 * @default "No results found."
	 */
	emptyText?: React.ReactNode;
	/**
	 * Callback invoked with the currently selected row objects when selection changes.
	 */
	onRowSelectionChange?: (selectedRows: TData[]) => void;
}

/**
 * Data table (`AtlTable`), powered by `@tanstack/react-table`.
 *
 * Composes Design Atlas `AtlCheckbox`, `AtlTextInput`, `AtlPagination`, and `AtlIcon`.
 */
export function AtlTable<TData extends object>({
	data,
	columns,
	caption,
	sortable = true,
	selectable = false,
	searchable = false,
	searchPlaceholder = "Search...",
	pageSize,
	striped = false,
	compact = false,
	emptyText = "No results found.",
	onRowSelectionChange,
	className = "",
	...restProps
}: AtlTableProps<TData>) {
	const [sorting, setSorting] = useState<SortingState>([]);
	const [globalFilter, setGlobalFilter] = useState("");
	const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
	const [pageIndex, setPageIndex] = useState(0);

	const resolvedColumns = useMemo<ColumnDef<TData, unknown>[]>(() => {
		if (!selectable) return columns;

		const selectColumn: ColumnDef<TData, unknown> = {
			id: "__atl_select__",
			enableSorting: false,
			enableGlobalFilter: false,
			header: ({ table }) => (
				<AtlCheckbox
					label="Select all rows"
					hideLabel
					checked={
						table.getIsAllPageRowsSelected()
							? true
							: table.getIsSomePageRowsSelected()
								? "indeterminate"
								: false
					}
					onCheckedChange={(checked) =>
						table.toggleAllPageRowsSelected(checked === true)
					}
				/>
			),
			cell: ({ row }) => (
				<AtlCheckbox
					label={`Select row ${row.index + 1}`}
					hideLabel
					checked={row.getIsSelected()}
					disabled={!row.getCanSelect()}
					onCheckedChange={(checked) => row.toggleSelected(checked === true)}
				/>
			),
		};

		return [selectColumn, ...columns];
	}, [columns, selectable]);

	const usePagination = typeof pageSize === "number" && pageSize > 0;

	const table = useReactTable({
		data,
		columns: resolvedColumns,
		state: {
			sorting,
			globalFilter,
			rowSelection,
			...(usePagination ? { pagination: { pageIndex, pageSize } } : {}),
		},
		enableSorting: sortable,
		enableRowSelection: selectable,
		onSortingChange: setSorting,
		onGlobalFilterChange: (next) => {
			setGlobalFilter(String(next ?? ""));
			setPageIndex(0);
		},
		onRowSelectionChange: (updater) => {
			const nextSelection =
				typeof updater === "function" ? updater(rowSelection) : updater;
			setRowSelection(nextSelection);
			if (onRowSelectionChange) {
				const selected = data.filter((_, index) =>
					Boolean(nextSelection[String(index)]),
				);
				onRowSelectionChange(selected);
			}
		},
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: sortable ? getSortedRowModel() : undefined,
		getFilteredRowModel: searchable ? getFilteredRowModel() : undefined,
		getPaginationRowModel: usePagination ? getPaginationRowModel() : undefined,
	});

	const rows = table.getRowModel().rows;
	const totalPages = usePagination ? Math.max(1, table.getPageCount()) : 1;

	const rootClass = [
		"atl-table",
		striped && "striped",
		compact && "compact",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<div {...restProps} className={rootClass}>
			{searchable && (
				<div className="toolbar">
					<AtlTextInput
						value={globalFilter}
						onChange={(event) => {
							setGlobalFilter(event.target.value);
							setPageIndex(0);
						}}
						onClear={() => {
							setGlobalFilter("");
							setPageIndex(0);
						}}
						clearable
						startIcon={searchIcon}
						placeholder={searchPlaceholder}
						aria-label={searchPlaceholder}
					/>
				</div>
			)}

			<div className="wrapper">
				<table className="table">
					{caption && <caption className="caption">{caption}</caption>}

					<thead className="head">
						{table.getHeaderGroups().map((headerGroup) => (
							<tr key={headerGroup.id} className="row">
								{headerGroup.headers.map((header) => {
									const canSort = sortable && header.column.getCanSort();
									const sorted = header.column.getIsSorted();
									const ariaSort = !canSort
										? undefined
										: sorted === "asc"
											? "ascending"
											: sorted === "desc"
												? "descending"
												: "none";

									return (
										<th
											key={header.id}
											scope="col"
											aria-sort={ariaSort}
											className={[
												"header",
												header.column.id === "__atl_select__" && "select-cell",
											]
												.filter(Boolean)
												.join(" ")}
										>
											{header.isPlaceholder ? null : canSort ? (
												<button
													type="button"
													className="sort-button"
													onClick={header.column.getToggleSortingHandler()}
												>
													<span>
														{flexRender(
															header.column.columnDef.header,
															header.getContext(),
														)}
													</span>
													<span
														className={[
															"sort-icon",
															sorted && "active",
														]
															.filter(Boolean)
															.join(" ")}
														aria-hidden="true"
													>
														<AtlIcon
															icon={
																sorted === "asc"
																	? keyboardArrowUp
																	: keyboardArrowDown
															}
															size="16px"
														/>
													</span>
												</button>
											) : (
												flexRender(
													header.column.columnDef.header,
													header.getContext(),
												)
											)}
										</th>
									);
								})}
							</tr>
						))}
					</thead>

					<tbody className="body">
						{rows.length === 0 ? (
							<tr className="row">
								<td
									colSpan={resolvedColumns.length}
									className="cell empty color-subtle"
								>
									{emptyText}
								</td>
							</tr>
						) : (
							rows.map((row) => (
								<tr
									key={row.id}
									className={["row", row.getIsSelected() && "selected"]
										.filter(Boolean)
										.join(" ")}
								>
									{row.getVisibleCells().map((cell) => (
										<td
											key={cell.id}
											className={[
												"cell",
												cell.column.id === "__atl_select__" && "select-cell",
											]
												.filter(Boolean)
												.join(" ")}
										>
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext(),
											)}
										</td>
									))}
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>

			{usePagination && totalPages > 1 && (
				<div className="footer">
					<AtlPagination
						totalPages={totalPages}
						page={pageIndex + 1}
						onPageChange={(nextPage) => setPageIndex(nextPage - 1)}
					/>
				</div>
			)}
		</div>
	);
}
