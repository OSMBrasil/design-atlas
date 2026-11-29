<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import AtlTruncate from "@atlas/Truncate/AtlTruncate.svelte";
  import { truncate } from "@atlas/Truncate/truncate.js";

  const { Story } = defineMeta({
    title: "Components/Truncate",
    component: AtlTruncate,
    tags: ["!autodocs"],
    render: template,
    args: {
      clamp: "end",
      lines: 1,
      tag: "p",
      reveal: "none",
      expanded: false,
      expandLabel: "",
      collapseLabel: "",
      tooltipAlign: "top",
      id: "",
    },
    argTypes: {
      clamp: {
        control: "inline-radio",
        options: ["end", "front"],
        description:
          "Which side of the text is clipped. 'front' keeps the end visible and only applies when lines is 1.",
        table: { category: "Appearance" },
      },
      lines: {
        control: { type: "number", min: 1 },
        description:
          "Number of visible lines before truncating. Values above 1 use multiline mode (end clamp only).",
        table: { category: "Appearance" },
      },
      tag: {
        control: "select",
        options: ["p", "span", "div"],
        description:
          "Tag name of the wrapping element. Use 'div' for block content or 'span' for inline use.",
        table: { category: "Appearance" },
      },
      reveal: {
        control: "inline-radio",
        options: ["none", "tooltip", "expand"],
        description:
          "How clipped text is revealed: tooltip on hover/focus, expand/collapse button, or clipping only.",
        table: { category: "Behavior" },
      },
      tooltipAlign: {
        control: "select",
        options: [
          "top",
          "top-start",
          "top-end",
          "bottom",
          "bottom-start",
          "bottom-end",
          "left",
          "left-start",
          "left-end",
          "right",
          "right-start",
          "right-end",
        ],
        description:
          "Tooltip placement in floating-ui form (side, then start/end along it). Only applies when reveal is 'tooltip'.",
        table: { category: "Behavior" },
      },
      expanded: {
        control: "boolean",
        description:
          "Bindable expanded state showing the full text. Only applies when reveal is 'expand'.",
        table: { category: "State" },
      },
      expandLabel: {
        control: "text",
        description:
          "Label of the button that shows the full text (falls back to the truncate.expand locale message, 'View more').",
        table: { category: "Content" },
      },
      collapseLabel: {
        control: "text",
        description:
          "Label of the button that clamps the text again (falls back to the truncate.collapse locale message, 'View less').",
        table: { category: "Content" },
      },
      id: {
        control: "text",
        description:
          'Unique ID base for the tooltip element (auto-generated via useId("truncate") when omitted).',
        table: { category: "Accessibility" },
      },
      ref: {
        control: false,
        description: "Bindable reference to the wrapping element rendered with tag.",
        table: { category: "Accessibility" },
      },
    },
  });
</script>

<script lang="ts">
  let truncateExpanded = $state(false);
</script>

{#snippet template(args: ComponentProps<typeof AtlTruncate>)}
  <div style="max-width: 20rem;">
    <AtlTruncate {...args}>
      Deployment of revision 214 failed because the container image
      registry.acme.dev/payments-api:2.4.1-rc3 exceeded the memory limit
      configured for the production namespace.
    </AtlTruncate>
  </div>
{/snippet}

<Story
  name="BasicUsage"
  parameters={{
    docs: {
      description: {
        story:
          "Default single-line truncation (`clamp=\"end\"`, `lines={1}`): overflowing text is clipped with an ellipsis at the end of the line.",
      },
    },
  }}
  play={async ({ canvasElement }) => {
    const text = canvasElement.querySelector(
      ".atl-truncate__text",
    ) as HTMLElement;
    await expect(text).toBeVisible();
    await expect(getComputedStyle(text).whiteSpace).toBe("nowrap");
    await expect(getComputedStyle(text).textOverflow).toBe("ellipsis");
    await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
  }}
/>

<Story
  name="ClampFront"
  args={{ clamp: "front" }}
  parameters={{
    docs: {
      description: {
        story:
          '`clamp="front"` keeps the end of the text visible (useful for file paths and URLs). Only takes effect when `lines` is `1`; content is wrapped in `<bdi>` so punctuation stays in place.',
      },
    },
  }}
  play={async ({ canvasElement }) => {
    const text = canvasElement.querySelector(
      ".atl-truncate__text",
    ) as HTMLElement;
    await expect(getComputedStyle(text).direction).toBe("rtl");
    await expect(getComputedStyle(text).textAlign).toBe("left");
    await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
    await expect(text.querySelector("bdi")).not.toBeNull();
  }}
>
  {#snippet template()}
    <div style="max-width: 20rem;">
      <AtlTruncate clamp="front">
        /var/log/clusters/production/payments-api/pods/payments-api-7f9c8d6b4d-x2kql/container.log
      </AtlTruncate>
    </div>
  {/snippet}
</Story>

<Story
  name="Multiline"
  args={{ lines: 3 }}
  parameters={{
    docs: {
      description: {
        story:
          "`lines={3}` clamps the text to three visible lines. Multiline mode always clamps from the end, regardless of `clamp`.",
      },
    },
  }}
  play={async ({ canvasElement }) => {
    const text = canvasElement.querySelector(
      ".atl-truncate__text",
    ) as HTMLElement;
    await expect(["-webkit-box", "flow-root"]).toContain(
      getComputedStyle(text).display,
    );
    await expect(
      getComputedStyle(text).getPropertyValue("-webkit-line-clamp"),
    ).toBe("3");
    await expect(text.scrollHeight).toBeGreaterThan(text.clientHeight);
  }}
>
  {#snippet template()}
    <div style="max-width: 20rem;">
      <AtlTruncate lines={3}>
        The nightly reconciliation job stopped after three retries because the
        upstream billing service returned inconsistent invoice totals for 42
        accounts. The support team has been notified and a manual review is
        underway.
      </AtlTruncate>
    </div>
  {/snippet}
</Story>

<Story
  name="Tooltip"
  args={{ reveal: "tooltip" }}
  parameters={{
    docs: {
      description: {
        story:
          '`reveal="tooltip"` shows the full text in a tooltip on hover and focus. While clipped, the text joins the tab order; press `Escape` to hide the tooltip. Use `tooltipAlign` to change the placement.',
      },
    },
  }}
  play={async ({ canvas, canvasElement, userEvent }) => {
    const text = canvasElement.querySelector(
      ".atl-truncate__text",
    ) as HTMLElement;
    await expect(text).toHaveAttribute("tabindex", "0");

    await userEvent.hover(text);
    const tooltip = await canvas.findByRole("tooltip");
    await expect(tooltip).toHaveTextContent(
      "registry.acme.dev/payments-api:2.4.1-rc3",
    );
    await expect(text).toHaveAttribute("aria-describedby", tooltip.id);

    await userEvent.keyboard("{Escape}");
    await userEvent.unhover(text);
    await expect(canvas.queryByRole("tooltip")).toBeNull();

    await userEvent.tab();
    await expect(text).toHaveFocus();
    await expect(await canvas.findByRole("tooltip")).toBeVisible();

    await userEvent.tab();
    await expect(canvas.queryByRole("tooltip")).toBeNull();
  }}
/>

<Story
  name="FitsWithoutClipping"
  args={{ reveal: "tooltip" }}
  parameters={{
    docs: {
      description: {
        story:
          "Text that fits stays plain even with `reveal=\"tooltip\"`: no tooltip is shown and the text does not join the tab order.",
      },
    },
  }}
  play={async ({ canvas, canvasElement, userEvent }) => {
    const text = canvasElement.querySelector(
      ".atl-truncate__text",
    ) as HTMLElement;
    await expect(text).not.toHaveAttribute("tabindex");

    await userEvent.hover(text);
    await expect(canvas.queryByRole("tooltip")).toBeNull();
  }}
>
  {#snippet template()}
    <div style="max-width: 20rem;">
      <AtlTruncate reveal="tooltip">All systems operational.</AtlTruncate>
    </div>
  {/snippet}
</Story>

<Story
  name="Expand"
  args={{ reveal: "expand", lines: 2 }}
  parameters={{
    docs: {
      description: {
        story:
          '`reveal="expand"` adds a ghost button that removes the clamp, shown only while the text is clipped (or expanded). Bind `expanded` to read or set the state; `expandLabel` and `collapseLabel` change the button text.',
      },
    },
  }}
  play={async ({ canvas, canvasElement, userEvent }) => {
    const text = canvasElement.querySelector(
      ".atl-truncate__text",
    ) as HTMLElement;
    await expect(
      getComputedStyle(text).getPropertyValue("-webkit-line-clamp"),
    ).toBe("2");

    const expandButton = canvas.getByRole("button", { name: "View more" });
    await userEvent.click(expandButton);
    await expect(
      canvas.getByRole("button", { name: "View less" }),
    ).toBeVisible();
    await expect(canvas.getByTestId("truncate-expanded-state")).toHaveTextContent(
      "expanded=true",
    );
    await expect(getComputedStyle(text).overflow).toBe("visible");

    await userEvent.click(canvas.getByRole("button", { name: "View less" }));
    await expect(
      canvas.getByRole("button", { name: "View more" }),
    ).toBeVisible();
    await expect(canvas.getByTestId("truncate-expanded-state")).toHaveTextContent(
      "expanded=false",
    );
    await expect(
      getComputedStyle(text).getPropertyValue("-webkit-line-clamp"),
    ).toBe("2");
  }}
>
  {#snippet template()}
    <div style="max-width: 20rem;">
      <AtlTruncate reveal="expand" lines={2} bind:expanded={truncateExpanded}>
        The nightly reconciliation job stopped after three retries because the
        upstream billing service returned inconsistent invoice totals for 42
        accounts. The support team has been notified and a manual review is
        underway.
      </AtlTruncate>
      <p
        data-testid="truncate-expanded-state"
        style="margin: 8px 0 0; font-size: 0.875rem;"
      >
        expanded={String(truncateExpanded)}
      </p>
    </div>
  {/snippet}
</Story>

<Story
  name="InlineSpan"
  parameters={{
    docs: {
      description: {
        story:
          '`tag="span"` truncates text mid-sentence. Give the span a constrained inline-flex wrapper inside a normal block ancestor so the surrounding line height is preserved and descenders are not clipped.',
      },
    },
  }}
  play={async ({ canvasElement }) => {
    const text = canvasElement.querySelector(
      ".atl-truncate__text",
    ) as HTMLElement;
    await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
    await expect(canvasElement.textContent).toContain(
      "while health checks run.",
    );
  }}
>
  {#snippet template()}
    <p style="max-width: 20rem;">
      Rollout paused for image
      <span style="display: inline-flex; max-width: 9rem; min-width: 0; overflow: hidden; vertical-align: bottom;">
        <AtlTruncate tag="span">
          registry.acme.dev/payments-api:2.4.1-rc3
        </AtlTruncate>
      </span>
      while health checks run.
    </p>
  {/snippet}
</Story>

<Story
  name="NestedBlock"
  parameters={{
    docs: {
      description: {
        story:
          'Set `tag="div"` when the content is itself a block element, since paragraphs cannot nest.',
      },
    },
  }}
  play={async ({ canvasElement }) => {
    const root = canvasElement.querySelector(".atl-truncate") as HTMLElement;
    await expect(root.tagName).toBe("DIV");
    await expect(root.querySelector("p")).not.toBeNull();
    const text = canvasElement.querySelector(
      ".atl-truncate__text",
    ) as HTMLElement;
    await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
  }}
>
  {#snippet template()}
    <div style="max-width: 20rem;">
      <AtlTruncate tag="div">
        <p style="margin: 0;">
          Deployment of revision 214 failed because the container image
          registry.acme.dev/payments-api:2.4.1-rc3 exceeded the memory limit
          configured for the production namespace.
        </p>
      </AtlTruncate>
    </div>
  {/snippet}
</Story>

<Story
  name="ActionBasic"
  parameters={{
    docs: {
      description: {
        story:
          "The `truncate` action applies the same single-line end clipping to any element, without the component's wrapper markup.",
      },
    },
  }}
  play={async ({ canvasElement }) => {
    const heading = canvasElement.querySelector("h4") as HTMLElement;
    await expect(getComputedStyle(heading).whiteSpace).toBe("nowrap");
    await expect(getComputedStyle(heading).textOverflow).toBe("ellipsis");
    await expect(heading.scrollWidth).toBeGreaterThan(heading.clientWidth);
  }}
>
  {#snippet template()}
    <div style="max-width: 20rem;">
      <h4 use:truncate style="margin: 0;">
        Deployment of revision 214 failed because the container image
        registry.acme.dev/payments-api:2.4.1-rc3 exceeded the memory limit
        configured for the production namespace.
      </h4>
    </div>
  {/snippet}
</Story>

<Story
  name="ActionClampFront"
  parameters={{
    docs: {
      description: {
        story:
          'Pass `clamp: "front"` to the action to keep the end of the text visible. Wrap the text in `<bdi>`, as the component does, so a leading slash or trailing period stays in place.',
      },
    },
  }}
  play={async ({ canvasElement }) => {
    const heading = canvasElement.querySelector("h4") as HTMLElement;
    await expect(getComputedStyle(heading).direction).toBe("rtl");
    await expect(getComputedStyle(heading).textAlign).toBe("left");
    await expect(heading.scrollWidth).toBeGreaterThan(heading.clientWidth);
  }}
>
  {#snippet template()}
    <div style="max-width: 20rem;">
      <h4 use:truncate={{ clamp: "front" }} style="margin: 0;">
        <bdi>/var/log/clusters/production/payments-api/pods/payments-api-7f9c8d6b4d-x2kql/container.log</bdi>
      </h4>
    </div>
  {/snippet}
</Story>

<Story
  name="ActionMultiline"
  parameters={{
    docs: {
      description: {
        story: "Pass `lines` to the action for multiline truncation.",
      },
    },
  }}
  play={async ({ canvasElement }) => {
    const paragraph = canvasElement.querySelector("p") as HTMLElement;
    await expect(["-webkit-box", "flow-root"]).toContain(
      getComputedStyle(paragraph).display,
    );
    await expect(
      getComputedStyle(paragraph).getPropertyValue("-webkit-line-clamp"),
    ).toBe("3");
    await expect(paragraph.scrollHeight).toBeGreaterThan(
      paragraph.clientHeight,
    );
  }}
>
  {#snippet template()}
    <div style="max-width: 20rem;">
      <p use:truncate={{ lines: 3 }} style="margin: 0;">
        The nightly reconciliation job stopped after three retries because the
        upstream billing service returned inconsistent invoice totals for 42
        accounts. The support team has been notified and a manual review is
        underway.
      </p>
    </div>
  {/snippet}
</Story>