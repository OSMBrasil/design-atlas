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
	 * Callback invoked when the active page changes.
	 */
	onPageChange?: (page: number) => void;
}

const defaultPageLabel = (page: number) => `Page ${page}`;

/**
 * Accessible pagination bar (`AtlPagination`).
 *
 * Matches Figma component `atl-pagination` (`833:4823`).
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

					{items.map((entry) => {
						if (entry === "ellipsis-start" || entry === "ellipsis-end") {
							return (
								<li key={entry}>
									<span className="item ellipsis" aria-hidden="true">
										<AtlIcon icon={moreHoriz} size="20px" />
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
