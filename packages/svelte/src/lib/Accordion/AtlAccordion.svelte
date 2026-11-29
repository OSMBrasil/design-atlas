<script lang="ts">
    import { onMount, setContext, type Snippet } from "svelte";
    import { createIdScope } from "../utils/id-scope.js";
    import { rovingFocus } from "../utils/roving-focus.js";

    /**
     * Props for `AtlAccordion`.
     * Provides `"atl-accordion"` context to child `<AtlAccordionItem>` components.
     */
    interface AtlAccordionProps {
        /**
         * Horizontal alignment of the expand/collapse chevron icon.
         * @default "end"
         * @since 0.1.0
         */
        align?: "start" | "end";
        /**
         * Renders an outer border with rounded corners around the accordion list.
         * @default true
         * @since 0.1.0
         */
        outline?: boolean;
        /**
         * Disables all descendant accordion items.
         * @default false
         * @since 0.1.0
         */
        disabled?: boolean;
        /**
         * Controls whether one (`"single"`) or multiple (`"multiple"`) items can be open simultaneously.
         * @default "multiple"
         * @since 0.1.0
         */
        type?: "single" | "multiple";
        /**
         * Reference to the underlying `<ul>` list element.
         * @bindable
         * @default null
         * @since 0.1.0
         */
        ref?: HTMLUListElement | null;
        /**
         * Additional CSS classes merged onto the root element.
         * @default ""
         * @since 0.1.0
         */
        class?: string;
        /**
         * Accordion item children (`<AtlAccordionItem>`).
         * @since 0.1.0
         */
        children?: Snippet;
        [key: string]: unknown;
    }

    let {
        align = "end",
        outline = true,
        disabled = false,
        type = "multiple",
        ref = $bindable(null),
        class: className = "",
        children,
        ...restProps
    }: AtlAccordionProps = $props();

    let openId = $state.raw<object | null>(null);
    let mounted = $state(false);

    function getHeadings(): HTMLElement[] {
        const list = ref;
        if (!list) return [];
        return Array.from(
            list.querySelectorAll<HTMLElement>(".atl-accordion__heading"),
        ).filter((heading) => heading.closest(".atl-accordion") === list);
    }

    function handleMove(_index: number, event: KeyboardEvent) {
        event.preventDefault();
    }

    $effect(() => {
        if (type === "single") {
            openId = null;
        }
    });

    function notifyOpen(itemKey: object) {
        if (type === "single") {
            openId = itemKey;
        }
    }

    function claimSingle(itemKey: object): boolean {
        if (openId === null) {
            openId = itemKey;
            return true;
        }
        return openId === itemKey;
    }

    onMount(() => {
        mounted = true;
    });

    const uid = $props.id();
    createIdScope(restProps.id as string | undefined, "accordion", uid);
    setContext("atl-accordion", {
        get disabled() {
            return disabled;
        },
        get openId() {
            return openId;
        },
        set openId(value: object | null) {
            openId = value;
        },
        get type() {
            return type;
        },
        notifyOpen,
        claimSingle,
        isMounted: (): boolean => mounted,
    });

    const rootClass = $derived(
        [
            "atl-accordion",
            align === "start" && "atl-accordion--start",
            align === "end" && "atl-accordion--end",
            outline && "atl-accordion--outline",
            className,
        ]
            .filter(Boolean)
            .join(" "),
    );
</script>

<ul
    bind:this={ref}
    use:rovingFocus={{
        selector: ".atl-accordion__heading",
        orientation: "vertical",
        getItems: getHeadings,
        skipDisabled: true,
        onMove: handleMove,
        focusOnMove: true,
    }}
    {...restProps}
    class={rootClass}
>
    {@render children?.()}
</ul>

<style>
    .atl-accordion {
        list-style: none;
        margin: 0;
        padding: 0;
        width: 100%;
        max-width: 521px;
        background-color: var(--bgn-surface);
        border: none;
        border-radius: 0;
        overflow: hidden;

        &.atl-accordion--outline {
            border: var(--border-width-04) solid var(--border-color-subtle);
            border-radius: var(--border-radius-8);
        }
    }
</style>
