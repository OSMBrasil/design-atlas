import React, { forwardRef, useState } from "react";
import { chevronLeft, chevronRight, moreHoriz } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import "./AtlPagination.css";

export type PaginationRangeItem = number | "ellipsis-start" | "ellipsis-end";

/**
 * Computes the visible page numbers and ellipsis markers for a pagination bar.
 */
export function getPaginationRange(
	currentPage: number,
	totalPages: number,
	siblingCount = 1,
): PaginationRangeItem[] {
	if (totalPages <= 0) return [];
	const totalSlots = siblingCount * 2 + 5;
	if (totalPages <= totalSlots) {
		return Array.from({ length: totalPages }, (_, index) => index + 1);
	}

	const leftSibling = Math.max(currentPage - siblingCount, 1);
	const rightSibling = Math.min(currentPage + siblingCount, totalPages);

	const showLeftEllipsis = leftSibling > 2;
	const showRightEllipsis = rightSibling < totalPages - 1;

	if (!showLeftEllipsis && showRightEllipsis) {
		const leftCount = 3 + 2 * siblingCount;
		const leftRange = Array.from({ length: leftCount }, (_, i) => i + 1);
		return [...leftRange, "ellipsis-end", totalPages];
	}

	if (showLeftEllipsis && !showRightEllipsis) {
		const rightCount = 3 + 2 * siblingCount;
		const start = totalPages - rightCount + 1;
		const rightRange = Array.from({ length: rightCount }, (_, i) => start + i);
		return [1, "ellipsis-start", ...rightRange];
	}

	const middleRange = Array.from(
		{ length: rightSibling - leftSibling + 1 },
		(_, i) => leftSibling + i,
	);
	return [1, "ellipsis-start", ...middleRange, "ellipsis-end", totalPages];
}

/**
 * Returns the page numbers hidden behind an ellipsis marker.
 *
 * An ellipsis always sits between two visible page numbers, so the hidden
 * pages are every number strictly between its neighbours in the range.
 * Returns an empty array when the index does not point at an ellipsis.
 */
export function getHiddenPages(
	items: PaginationRangeItem[],
	index: number,
): number[] {
	const previous = items[index - 1];
	const next = items[index + 1];
	if (typeof previous !== "number" || typeof next !== "number") return [];
	return Array.from({ length: next - previous - 1 }, (_, i) => previous + 1 + i);
}

/**
 * Props for AtlPagination.
 */
export interface AtlPaginationProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
	/**
	 * Total number of pages.
	 */
	totalPages: number;
	/**
	 * Controlled current page (1-indexed).
	 */
	page?: number;
	/**
	 * Initial page when uncontrolled (1-indexed).
	 * @default 1
	 */
	defaultPage?: number;
	/**
	 * Number of sibling pages displayed on each side of the current page.
	 * @default 1
	 */
	siblingCount?: number;
	/**
	 * Disables all pagination controls.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Accessible label for the previous page button.
	 * @default "Previous page"
	 */
	previousLabel?: string;
	/**
	 * Accessible label for the next page button.
	 * @default "Next page"
	 */
	nextLabel?: string;
	/**
	 * Formatter for each page button's `aria-label`.
	 */
	pageLabel?: (page: number) => string;
	/**
	 * Accessible label for the select menu opened from a truncation
	 * ellipsis, which lists the hidden pages.
	 * @default "Select page number"
	 */
	hiddenPagesLabel?: string;
	/**
	 * Callback invoked when the active page changes.
	 */
	onPageChange?: (page: number) => void;
}

const defaultPageLabel = (page: number) => `Page ${page}`;

/**
 * Accessible pagination bar (`AtlPagination`).
 *
 * Matches Figma component `atl-pagination` (`833:4823`).
 *
 * When pages are truncated, each ellipsis opens a menu with the hidden
 * pages, so any page can be reached in one step.
 */
export const AtlPagination = forwardRef<HTMLElement, AtlPaginationProps>(
	function AtlPagination(
		{
			totalPages,
			page,
			defaultPage = 1,
			siblingCount = 1,
			disabled = false,
			previousLabel = "Previous page",
			nextLabel = "Next page",
			pageLabel = defaultPageLabel,
			hiddenPagesLabel = "Select page number",
			onPageChange,
			className = "",
			"aria-label": ariaLabel = "Pagination",
			...restProps
		},
		ref,
	) {
		const safeTotal = Math.max(1, Math.floor(totalPages));
		const clamp = (value: number) => Math.min(Math.max(1, value), safeTotal);

		const isControlled = page !== undefined;
		const [internalPage, setInternalPage] = useState(() => clamp(defaultPage));
		const currentPage = clamp(isControlled ? page : internalPage);

		const items = getPaginationRange(currentPage, safeTotal, siblingCount);
		const isPrevDisabled = disabled || currentPage <= 1;
		const isNextDisabled = disabled || currentPage >= safeTotal;

		function goToPage(nextPage: number) {
			if (disabled) return;
			const clamped = clamp(nextPage);
			if (clamped === currentPage) return;
			if (!isControlled) {
				setInternalPage(clamped);
			}
			onPageChange?.(clamped);
		}

		return (
			<nav
				ref={ref}
				aria-label={ariaLabel}
				{...restProps}
				className={["atl-pagination", disabled && "disabled", className]
					.filter(Boolean)
					.join(" ")}
			>
				<ul className="list">
					<li>
						<button
							type="button"
							className="item nav"
							disabled={isPrevDisabled}
							aria-label={previousLabel}
							onClick={() => goToPage(currentPage - 1)}
						>
							<AtlIcon icon={chevronLeft} size="20px" />
						</button>
					</li>

					{items.map((entry, index) => {
						if (entry === "ellipsis-start" || entry === "ellipsis-end") {
							// The ellipsis is a native <select> listing the hidden pages.
							// The select is transparent and stretched over the icon, so a
							// click opens the browser's own menu; keyboard, screen reader
							// and mobile pickers come for free.
							const hiddenPages = getHiddenPages(items, index);
							return (
								<li key={entry}>
									<span className="item ellipsis">
										<AtlIcon icon={moreHoriz} size="20px" />
										<select
											className="select"
											aria-label={hiddenPagesLabel}
											disabled={disabled}
											// Always reset to the empty option so picking a page
											// fires onChange, and the menu never shows a selection.
											value=""
											onChange={(event) =>
												goToPage(Number(event.target.value))
											}
										>
											<option value="" hidden />
											{hiddenPages.map((hiddenPage) => (
												<option key={hiddenPage} value={hiddenPage}>
													{hiddenPage}
												</option>
											))}
										</select>
									</span>
								</li>
							);
						}

						const isCurrent = entry === currentPage;
						return (
							<li key={entry}>
								<button
									type="button"
									className={["item", isCurrent && "active"]
										.filter(Boolean)
										.join(" ")}
									disabled={disabled}
									aria-label={pageLabel(entry)}
									aria-current={isCurrent ? "page" : undefined}
									onClick={() => goToPage(entry)}
								>
									{entry}
								</button>
							</li>
						);
					})}

					<li>
						<button
							type="button"
							className="item nav"
							disabled={isNextDisabled}
							aria-label={nextLabel}
							onClick={() => goToPage(currentPage + 1)}
						>
							<AtlIcon icon={chevronRight} size="20px" />
						</button>
					</li>
				</ul>
			</nav>
		);
	},
);
