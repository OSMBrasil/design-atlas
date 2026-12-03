import React, { createContext, useContext, useId } from "react";
import { Accordion } from "radix-ui";
import { keyboardArrowDown } from "@design-atlas/ms-icons";
import "./AtlAccordion.css";

interface AtlAccordionBaseProps
	extends Omit<
		React.ComponentPropsWithoutRef<"ul">,
		"defaultValue" | "onChange" | "dir"
	> {
	/**
	 * Horizontal alignment of the expand/collapse chevron icon.
	 * @default "end"
	 */
	align?: "start" | "end";
	/**
	 * Renders an outer border with rounded corners around the accordion list.
	 * @default true
	 */
	outline?: boolean;
	/**
	 * Disables all descendant accordion items.
	 * @default false
	 */
	disabled?: boolean;
	/** Accordion items (`<AtlAccordionItem>`). */
	children?: React.ReactNode;
}

interface AtlAccordionMultipleProps {
	/**
	 * Controls whether one (`"single"`) or multiple (`"multiple"`) items can be open simultaneously.
	 * @default "multiple"
	 */
	type?: "multiple";
	/** Controlled list of open item values. */
	value?: string[];
	/** Initial list of open item values when uncontrolled. */
	defaultValue?: string[];
	/** Called whenever the list of open items changes. */
	onValueChange?: (value: string[]) => void;
}

interface AtlAccordionSingleProps {
	/** Only one item can be open at a time. */
	type: "single";
	/** Controlled open item value (`""` when all items are closed). */
	value?: string;
	/** Initial open item value when uncontrolled. */
	defaultValue?: string;
	/** Called whenever the open item changes (`""` when all items are closed). */
	onValueChange?: (value: string) => void;
}

export type AtlAccordionProps = AtlAccordionBaseProps &
	(AtlAccordionMultipleProps | AtlAccordionSingleProps);

interface AccordionContextValue {
	disabled: boolean;
}

const AccordionContext = createContext<AccordionContextValue>({
	disabled: false,
});

/**
 * Accessible accordion built on `radix-ui` `Accordion`. Keyboard navigation
 * (`ArrowUp`/`ArrowDown`, `Home`, `End`) and ARIA wiring are handled by Radix.
 */
export const AtlAccordion = React.forwardRef<HTMLUListElement, AtlAccordionProps>(
	function AtlAccordion(props, ref) {
		const {
			align = "end",
			outline = true,
			disabled = false,
			type = "multiple",
			value,
			defaultValue,
			onValueChange,
			className = "",
			children,
			...restProps
		} = props as AtlAccordionBaseProps & {
			type?: "single" | "multiple";
			value?: string | string[];
			defaultValue?: string | string[];
			onValueChange?: (value: string | string[]) => void;
			className?: string;
		};

		const rootClasses = [
			"atl-accordion",
			align === "start" ? "start" : "end",
			outline && "outline",
			className,
		]
			.filter(Boolean)
			.join(" ");

		const list = (
			<ul ref={ref} {...restProps} className={rootClasses}>
				{children}
			</ul>
		);

		return (
			<AccordionContext.Provider value={{ disabled }}>
				{type === "single" ? (
					<Accordion.Root
						asChild
						type="single"
						collapsible
						disabled={disabled}
						value={value as string | undefined}
						defaultValue={defaultValue as string | undefined}
						onValueChange={onValueChange as ((value: string) => void) | undefined}
					>
						{list}
					</Accordion.Root>
				) : (
					<Accordion.Root
						asChild
						type="multiple"
						disabled={disabled}
						value={value as string[] | undefined}
						defaultValue={defaultValue as string[] | undefined}
						onValueChange={
							onValueChange as ((value: string[]) => void) | undefined
						}
					>
						{list}
					</Accordion.Root>
				)}
			</AccordionContext.Provider>
		);
	},
);

export interface AtlAccordionItemProps
	extends Omit<React.ComponentPropsWithoutRef<"li">, "title"> {
	/** Heading label text or custom content rendered inside the toggle button. */
	title?: React.ReactNode;
	/** Unique value identifying the item; auto-generated when omitted. */
	value?: string;
	/**
	 * Disables this individual accordion item.
	 * @default false
	 */
	disabled?: boolean;
	/** Accessible label override for the heading button. */
	ariaLabel?: string;
	/** Collapsible panel body content. */
	children?: React.ReactNode;
}

/** Single expandable section. Must be rendered inside `<AtlAccordion>`. */
export const AtlAccordionItem = React.forwardRef<
	HTMLLIElement,
	AtlAccordionItemProps
>(function AtlAccordionItem(
	{ title, value, disabled, ariaLabel, className = "", children, ...restProps },
	ref,
) {
	const uid = useId();
	const ctx = useContext(AccordionContext);
	const itemValue = value ?? `atl-accordion-item-${uid}`;

	return (
		<Accordion.Item
			asChild
			value={itemValue}
			disabled={disabled || ctx.disabled}
		>
			<li ref={ref} {...restProps} className={`item ${className}`.trim()}>
				<Accordion.Header className="header">
					<Accordion.Trigger className="trigger" aria-label={ariaLabel}>
						<span className="title label">{title}</span>
						<span className="chevron color-base" aria-hidden="true">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox={keyboardArrowDown.viewBox}
								style={{ width: "var(--size-24)", height: "var(--size-24)" }}
								fill="currentColor"
								focusable="false"
								dangerouslySetInnerHTML={{ __html: keyboardArrowDown.body }}
							/>
						</span>
					</Accordion.Trigger>
				</Accordion.Header>
				<Accordion.Content className="content body-md color-base">
					{children}
				</Accordion.Content>
			</li>
		</Accordion.Item>
	);
});
