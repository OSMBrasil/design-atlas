<!--
  @component
  Subcomponent of `AtlAccordion` representing a single expandable/collapsible section.
  Must be rendered inside `<AtlAccordion>`. Use the `title` prop (string or snippet)
  for the heading, and `children` for arbitrary panel content or components.
-->
<script lang="ts">
    import { getContext, onMount, type Snippet } from "svelte";
    import { keyboardArrowDown, keyboardArrowUp } from "@design-atlas/ms-icons";
    import AtlIcon from "../Icon/AtlIcon.svelte";
    import { splitAriaNaming } from "../utils/aria-naming.js";
    import { useId } from "../utils/id-scope.js";

    interface AtlAccordionContext {
        readonly disabled: boolean;
        openId: object | null;
        readonly type: "single" | "multiple";
        notifyOpen: (itemKey: object) => void;
        claimSingle: (itemKey: object) => boolean;
        isMounted: () => boolean;
    }

    /**
     * Props for `AtlAccordionItem`.
     * Consumes `"atl-accordion"` context from a parent `<AtlAccordion>`.
     */
    interface AtlAccordionItemProps {
        /**
         * Heading label text or custom snippet rendered inside the toggle button.
         * @since 0.1.0
         */
        title?: string | Snippet;
        /**
         * Whether the accordion panel is expanded.
         * @bindable
         * @default false
         * @since 0.1.0
         */
        open?: boolean;
        /**
         * Disables this individual accordion item.
         * @default false
         * @since 0.1.0
         */
        disabled?: boolean;
        /**
         * Accessible label override for the heading button.
         * @since 0.1.0
         */
        ariaLabel?: string;
        /**
         * Reference to the heading `<button>` element.
         * @bindable
         * @default null
         * @since 0.1.0
         */
        ref?: HTMLButtonElement | null;
        /**
         * Unique identifier for the item; auto-generated via `$props.id()` when omitted.
         * @since 0.1.0
         */
        id?: string;
        /**
         * Fired before the item toggles open/closed; call `detail.preventDefault()` to cancel.
         * @since 0.1.0
         */
        ontoggle?: (detail: {
            open: boolean;
            preventDefault: () => void;
        }) => void;
        /**
         * Fired when the heading button is clicked.
         * @since 0.1.0
         */
        onclick?: (event: MouseEvent) => void;
        /**
         * Collapsible panel body content.
         * @since 0.1.0
         */
        children?: Snippet;
        [key: string]: unknown;
    }

    const uid = $props.id();
    let {
        title = undefined,
        open = $bindable(false),
        disabled = false,
        ariaLabel = undefined,
        ref = $bindable(null),
        id = useId("accordion-item", uid),
        ontoggle = undefined,
        onclick = undefined,
        children,
        ...restProps
    }: AtlAccordionItemProps = $props();

    const ctx = getContext<AtlAccordionContext | undefined>("atl-accordion");
    const itemKey = {};

    let claimOnMount = Boolean(open && ctx?.isMounted());
    let previousType = ctx?.type ?? "multiple";

    const ariaSplit = $derived(splitAriaNaming(restProps));
    const isDisabled = $derived(disabled || Boolean(ctx?.disabled));

    $effect(() => {
        if (!ctx) return;
        const currentOpenId = ctx.openId;
        if (claimOnMount) {
            claimOnMount = false;
            return;
        }
        if (currentOpenId !== null && currentOpenId !== itemKey) {
            open = false;
        }
    });

    $effect(() => {
        if (isDisabled && open) {
            open = false;
        }
    });

    $effect(() => {
        if (open && ctx) {
            ctx.notifyOpen(itemKey);
        }
    });

    $effect(() => {
        if (!ctx) return;
        const currentType = ctx.type;
        if (
            currentType === "single" &&
            previousType !== "single" &&
            open &&
            !ctx.claimSingle(itemKey)
        ) {
            open = false;
        }
        previousType = currentType;
    });

    onMount(() => {
        if (!ctx && typeof console !== "undefined") {
            console.warn(
                "[Design Atlas] `AtlAccordionItem` is a subcomponent of `AtlAccordion` and should be rendered inside `<AtlAccordion>`.",
            );
        }
        return () => {
            if (ctx && ctx.openId === itemKey) {
                ctx.openId = null;
            }
        };
    });

    function handleToggle(event: MouseEvent) {
        onclick?.(event);
        if (isDisabled) return;
        const nextOpen = !open;
        let prevented = false;
        ontoggle?.({
            open: nextOpen,
            preventDefault() {
                prevented = true;
            },
        });
        if (!prevented) {
            open = nextOpen;
        }
    }
</script>

<li
    {id}
    class="atl-accordion__item"
    class:atl-accordion__item--active={open}
    class:atl-accordion__item--disabled={isDisabled}
    {...ariaSplit.rest}
>
    <button
        bind:this={ref}
        id="{id}-button"
        type="button"
        class="atl-accordion__heading"
        aria-label={ariaSplit.ariaLabel ?? ariaLabel}
        aria-labelledby={ariaSplit.ariaLabelledBy}
        aria-describedby={ariaSplit.ariaDescribedBy}
        aria-expanded={open}
        aria-controls="{id}-content"
        disabled={isDisabled}
        onclick={handleToggle}
    >
        <div class="atl-accordion__title label">
            {#if typeof title === "function"}
                {@render title()}
            {:else}
                {title ?? ""}
            {/if}
        </div>
        <span class="atl-accordion__chevron color-base" aria-hidden="true">
            <AtlIcon
                icon={open ? keyboardArrowUp : keyboardArrowDown}
                size="var(--size-24)"
            />
        </span>
    </button>

    <div
        id="{id}-content"
        class="atl-accordion__content body-md color-base"
        hidden={!open}
        role={open ? "region" : undefined}
        aria-labelledby={open ? `${id}-button` : undefined}
    >
        {@render children?.()}
    </div>
</li>

<style>
    .atl-accordion__item {
        &:not(:last-child) {
            border-bottom: var(--border-width-04, 0.4px) solid
                var(--border-color-subtle);
        }
    }

    :global(.atl-accordion--outline)
        .atl-accordion__item:first-child
        > .atl-accordion__heading {
        border-start-start-radius: calc(var(--border-radius-8) - 1px);
        border-start-end-radius: calc(var(--border-radius-8) - 1px);
    }

    :global(.atl-accordion--outline)
        .atl-accordion__item:last-child:not(.atl-accordion__item--active)
        > .atl-accordion__heading {
        border-end-start-radius: calc(var(--border-radius-8) - 1px);
        border-end-end-radius: calc(var(--border-radius-8) - 1px);
    }

    .atl-accordion__heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--spacing-8);
        width: 100%;
        text-align: start;
        padding: var(--spacing-16);
        border: none;
        background: transparent;
        color: var(--color-base);
        cursor: pointer;

        &:hover:not(:disabled) {
            background-color: var(--bgn-surface-hover);
        }

        &:focus-visible {
            outline: 2px solid var(--border-color-focus);
            outline-offset: -2px;
        }

        &:disabled {
            color: var(--color-disable);
            cursor: var(--cursor-disable);
        }
    }

    :global(.atl-accordion--start) .atl-accordion__heading {
        flex-direction: row-reverse;
        justify-content: flex-end;
    }

    .atl-accordion__title {
        font-weight: 600;
        flex: 1;
    }

    .atl-accordion__chevron {
        display: inline-flex;
        flex-shrink: 0;
    }

    .atl-accordion__item--disabled .atl-accordion__chevron {
        color: var(--color-disable);
    }

    .atl-accordion__content {
        padding: var(--spacing-8) var(--spacing-16);
        border-top: var(--border-width-04) solid var(--border-color-subtle);
        width: 100%;
        max-width: none;
        box-sizing: border-box;

        &[hidden] {
            display: none;
        }
    }
</style>
