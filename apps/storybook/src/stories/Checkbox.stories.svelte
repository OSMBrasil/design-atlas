<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, within } from "storybook/test";
  import AtlCheckbox from "@atlas/Checkbox/AtlCheckbox.svelte";
  import AtlCheckboxGroup from "@atlas/Checkbox/AtlCheckboxGroup.svelte";

  const { Story } = defineMeta({
    title: "Components/Checkbox",
    component: AtlCheckbox,
    tags: ["!autodocs"],
    render: template,
    args: {
      checked: false,
      indeterminate: false,
      disabled: false,
      readonly: false,
      required: false,
      error: false,
      errorMessage: "",
      label: "",
      description: "",
      hideLabel: false,
      visuallyHidden: false,
      value: undefined,
      name: "",
      id: "",
    },
    argTypes: {
      label: {
        control: "text",
        description:
          "Plain-text label fallback rendered when the default slot is not provided.",
        table: { category: "Content" },
      },
      description: {
        control: "text",
        description:
          "Plain-text helper description displayed below the checkbox when the description slot is not provided.",
        table: { category: "Content" },
      },
      errorMessage: {
        control: "text",
        description:
          "Inline validation error message displayed below the checkbox when error is true (linked via aria-describedby).",
        table: { category: "Content" },
      },
      value: {
        control: "text",
        description:
          "Value associated with this checkbox when used with bind:group or inside <AtlCheckboxGroup>.",
        table: { category: "Content" },
      },
      checked: {
        control: "boolean",
        description:
          "Bindable checked state for standalone usage (ignored when group or <AtlCheckboxGroup> manages selection).",
        table: { category: "Behavior" },
      },
      indeterminate: {
        control: "boolean",
        description:
          "Bindable mixed/indeterminate visual and DOM state. Automatically cleared to false when the user toggles the checkbox.",
        table: { category: "Behavior" },
      },
      name: {
        control: "text",
        description:
          "Native name attribute for the input element (inherits from <AtlCheckboxGroup> when omitted).",
        table: { category: "Behavior" },
      },
      group: {
        control: false,
        description:
          "Bindable array of selected values for standalone multi-checkbox binding (bind:group).",
        table: { category: "Behavior" },
      },
      disabled: {
        control: "boolean",
        description:
          "Disables interaction and removes the checkbox from tab order.",
        table: { category: "State" },
      },
      readonly: {
        control: "boolean",
        description:
          'Sets aria-readonly="true" and blocks user toggling while keeping the checkbox focusable.',
        table: { category: "State" },
      },
      required: {
        control: "boolean",
        description: "Marks the checkbox input as required.",
        table: { category: "State" },
      },
      error: {
        control: "boolean",
        description:
          'Sets aria-invalid="true" and applies error styling (exempted when disabled or readonly).',
        table: { category: "State" },
      },
      id: {
        control: "text",
        description:
          'Unique ID for the <input type="checkbox"> element (auto-generated via useId("checkbox") when omitted).',
        table: { category: "Accessibility" },
      },
      hideLabel: {
        control: "boolean",
        description:
          "Visually hides the <label> element with .sr-only while preserving its accessible name.",
        table: { category: "Accessibility" },
      },
      visuallyHidden: {
        control: "boolean",
        description:
          "Alias for hideLabel: visually hides the <label> element with .sr-only.",
        table: { category: "Accessibility" },
      },
      ref: {
        control: false,
        description: "Bindable reference to the underlying <input> element.",
        table: { category: "Accessibility" },
      },
    },
  });
</script>

<script lang="ts">
  let verticalSelected = $state<Array<string | number>>(["streets"]);
  let verticalChangeCount = $state(0);
  let lastVerticalChange = $state<Array<string | number>>(["streets"]);

  let horizontalSelected = $state<Array<string | number>>(["bus", "rail"]);
  let exemptedGroupSelected = $state<Array<string | number>>(["active-1"]);
  let standaloneGroup = $state<Array<string | number>>(["gpx"]);
</script>

{#snippet template(args: ComponentProps<typeof AtlCheckbox>)}
  <AtlCheckbox {...args}>I accept the terms</AtlCheckbox>
{/snippet}

<Story
  name="BasicUsage"
  parameters={{
    docs: {
      description: {
        story:
          "Default unchecked checkbox supporting pointer click and `Space` key toggling.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: /i accept the terms/i,
    });
    await expect(checkbox).toBeVisible();
    await expect(checkbox).not.toBeChecked();

    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();

    checkbox.focus();
    await expect(checkbox).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(checkbox).not.toBeChecked();

    await userEvent.keyboard(" ");
    await expect(checkbox).toBeChecked();
  }}
/>

<Story
  name="Indeterminate"
  args={{ indeterminate: true }}
  parameters={{
    docs: {
      description: {
        story:
          "Mixed/indeterminate visual and DOM state (`indeterminate={true}`). Activating the checkbox clears `indeterminate` to `false` and toggles `checked`.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: /select all map layers/i,
    }) as HTMLInputElement;

    await expect(checkbox.indeterminate).toBe(true);
    await expect(checkbox).not.toBeChecked();

    await userEvent.click(checkbox);
    await expect(checkbox.indeterminate).toBe(false);
    await expect(checkbox).toBeChecked();
  }}
>
  {#snippet template(args)}
    <AtlCheckbox {...args}>Select all map layers</AtlCheckbox>
  {/snippet}
</Story>

<Story
  name="Disabled"
  args={{ disabled: true }}
  parameters={{
    docs: {
      description: {
        story:
          "Disables interaction, applies disabled tokens, and removes the checkbox from keyboard focus order.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: /unavailable option/i,
    });
    await expect(checkbox).toBeDisabled();
    await expect(checkbox).not.toBeChecked();

    checkbox.focus();
    await expect(checkbox).not.toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(checkbox).not.toBeChecked();
  }}
>
  {#snippet template(args)}
    <AtlCheckbox {...args}>Unavailable option</AtlCheckbox>
  {/snippet}
</Story>

<Story
  name="ReadOnly"
  args={{ readonly: true, checked: false }}
  parameters={{
    docs: {
      description: {
        story:
          'Read-only mode (`readonly={true}`) sets `aria-readonly="true"` and keeps the checkbox focusable while blocking click and `Space` toggles.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: /locked preference/i,
    });
    await expect(checkbox).not.toBeDisabled();
    await expect(checkbox).toHaveAttribute("aria-readonly", "true");
    await expect(checkbox).not.toBeChecked();

    checkbox.focus();
    await expect(checkbox).toHaveFocus();

    await userEvent.click(checkbox);
    await expect(checkbox).not.toBeChecked();

    await userEvent.keyboard(" ");
    await expect(checkbox).not.toBeChecked();
  }}
>
  {#snippet template(args)}
    <AtlCheckbox {...args}>Locked preference</AtlCheckbox>
  {/snippet}
</Story>

<Story
  name="Error"
  args={{
    error: true,
    errorMessage: "You must accept the terms before continuing.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          'Validation error state (`error={true}`) sets `aria-invalid="true"` and links `errorMessage` via `aria-describedby`.',
      },
    },
  }}
  play={async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: /i accept the terms/i,
    });
    await expect(checkbox).toHaveAttribute("aria-invalid", "true");

    const errMsg = canvas.getByText(
      "You must accept the terms before continuing.",
    );
    await expect(errMsg).toBeVisible();
    await expect(checkbox).toHaveAccessibleDescription(
      "You must accept the terms before continuing.",
    );
  }}
>
  {#snippet template(args)}
    <AtlCheckbox {...args}>I accept the terms</AtlCheckbox>
  {/snippet}
</Story>

<Story
  name="WithDescription"
  args={{
    description: "We will only notify you about important changes.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Displays supporting helper text below the checkbox label, linked automatically via `aria-describedby`.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: /receive email updates/i,
    });
    const desc = canvas.getByText(
      "We will only notify you about important changes.",
    );
    await expect(desc).toBeVisible();
    await expect(checkbox).toHaveAccessibleDescription(
      "We will only notify you about important changes.",
    );
  }}
>
  {#snippet template(args)}
    <AtlCheckbox {...args}>Receive email updates</AtlCheckbox>
  {/snippet}
</Story>

<Story
  name="VisuallyHiddenLabel"
  args={{ hideLabel: true }}
  parameters={{
    docs: {
      description: {
        story:
          "Hides the visible `<label>` with `.sr-only` (`hideLabel={true}` or `visuallyHidden={true}`) while preserving the checkbox's accessible name.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: /select row/i });
    await expect(checkbox).toBeVisible();

    const labelEl = canvas.getByText("Select row");
    await expect(labelEl.closest("label")).toHaveClass("sr-only");

    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
  }}
>
  {#snippet template(args)}
    <AtlCheckbox {...args}>Select row</AtlCheckbox>
  {/snippet}
</Story>

<Story
  name="GroupVertical"
  parameters={{
    docs: {
      description: {
        story:
          'Default vertical `<AtlCheckboxGroup>` with `<AtlLabel isLegend={true}>`, `bind:selected`, and single `change` event dispatch per user toggle.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: /map layers/i });
    await expect(group).toBeVisible();
    await expect(group).toHaveAccessibleDescription(
      "Choose which layers appear on the canvas.",
    );

    const streets = within(group).getByRole("checkbox", { name: /streets/i });
    const buildings = within(group).getByRole("checkbox", {
      name: /buildings/i,
    });
    const waterways = within(group).getByRole("checkbox", {
      name: /waterways/i,
    });
    const stateEl = canvas.getByTestId("group-vertical-state");

    await expect(streets).toBeChecked();
    await expect(buildings).not.toBeChecked();
    await expect(waterways).not.toBeChecked();

    await userEvent.click(buildings);
    await expect(buildings).toBeChecked();
    await expect(stateEl).toHaveTextContent(
      "Selected: streets, buildings (changes: 1; last: streets, buildings)",
    );

    waterways.focus();
    await expect(waterways).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(waterways).toBeChecked();
    await expect(stateEl).toHaveTextContent(
      "Selected: streets, buildings, waterways (changes: 2; last: streets, buildings, waterways)",
    );

    await userEvent.click(streets);
    await expect(streets).not.toBeChecked();
    await expect(stateEl).toHaveTextContent(
      "Selected: buildings, waterways (changes: 3; last: buildings, waterways)",
    );
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <AtlCheckboxGroup
        label="Map layers"
        description="Choose which layers appear on the canvas."
        bind:selected={verticalSelected}
        on:change={(event) => {
          verticalChangeCount += 1;
          lastVerticalChange = event.detail;
        }}
      >
        <AtlCheckbox value="streets">Streets</AtlCheckbox>
        <AtlCheckbox value="buildings">Buildings</AtlCheckbox>
        <AtlCheckbox value="waterways">Waterways</AtlCheckbox>
      </AtlCheckboxGroup>
      <p data-testid="group-vertical-state" style="margin: 0; font-size: 0.875rem;">
        Selected: {verticalSelected.join(", ") || "none"} (changes: {verticalChangeCount}; last: {lastVerticalChange.join(", ") || "none"})
      </p>
    </div>
  {/snippet}
</Story>

<Story
  name="GroupHorizontal"
  parameters={{
    docs: {
      description: {
        story:
          'Horizontal `<AtlCheckboxGroup orientation="horizontal">` layout recommended for short, consistent option labels.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: /transit filters/i });
    await expect(group).toHaveClass("atl-checkbox-group--horizontal");

    const bus = within(group).getByRole("checkbox", { name: /bus/i });
    const ferry = within(group).getByRole("checkbox", { name: /ferry/i });

    await expect(bus).toBeChecked();
    await expect(ferry).not.toBeChecked();

    await userEvent.click(ferry);
    await expect(ferry).toBeChecked();
  }}
>
  {#snippet template()}
    <AtlCheckboxGroup
      orientation="horizontal"
      label="Transit filters"
      bind:selected={horizontalSelected}
    >
      <AtlCheckbox value="bus">Bus</AtlCheckbox>
      <AtlCheckbox value="rail">Rail</AtlCheckbox>
      <AtlCheckbox value="ferry">Ferry</AtlCheckbox>
    </AtlCheckboxGroup>
  {/snippet}
</Story>

<Story
  name="GroupErrorExemption"
  parameters={{
    docs: {
      description: {
        story:
          "When `<AtlCheckboxGroup error={true}>` is set, disabled and read-only child checkboxes are automatically exempted from error styling and `aria-invalid`.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: /required permissions/i });
    await expect(
      canvas.getByText("Select at least one active permission."),
    ).toBeVisible();

    const active1 = within(group).getByRole("checkbox", {
      name: /read geometry/i,
    });
    const active2 = within(group).getByRole("checkbox", { name: /edit tags/i });
    const disabledChild = within(group).getByRole("checkbox", {
      name: /admin override \(disabled\)/i,
    });
    const readonlyChild = within(group).getByRole("checkbox", {
      name: /audit log \(read-only\)/i,
    });

    await expect(active1).toHaveAttribute("aria-invalid", "true");
    await expect(active1.closest(".atl-checkbox")).toHaveClass(
      "atl-checkbox--error",
    );
    await expect(active2).toHaveAttribute("aria-invalid", "true");
    await expect(active2.closest(".atl-checkbox")).toHaveClass(
      "atl-checkbox--error",
    );

    await expect(disabledChild).toBeDisabled();
    await expect(disabledChild).not.toHaveAttribute("aria-invalid", "true");
    await expect(disabledChild.closest(".atl-checkbox")).not.toHaveClass(
      "atl-checkbox--error",
    );

    await expect(readonlyChild).toHaveAttribute("aria-readonly", "true");
    await expect(readonlyChild).not.toHaveAttribute("aria-invalid", "true");
    await expect(readonlyChild.closest(".atl-checkbox")).not.toHaveClass(
      "atl-checkbox--error",
    );
  }}
>
  {#snippet template()}
    <AtlCheckboxGroup
      label="Required permissions"
      error={true}
      errorMessage="Select at least one active permission."
      bind:selected={exemptedGroupSelected}
    >
      <AtlCheckbox value="active-1">Read geometry</AtlCheckbox>
      <AtlCheckbox value="active-2">Edit tags</AtlCheckbox>
      <AtlCheckbox value="disabled-opt" disabled>
        Admin override (disabled)
      </AtlCheckbox>
      <AtlCheckbox value="readonly-opt" readonly>
        Audit log (read-only)
      </AtlCheckbox>
    </AtlCheckboxGroup>
  {/snippet}
</Story>

<Story
  name="StandaloneGroupBinding"
  parameters={{
    docs: {
      description: {
        story:
          "Standalone `<AtlCheckbox bind:group={...} value=\"...\">` array binding without an `<AtlCheckboxGroup>` wrapper.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const gpx = canvas.getByRole("checkbox", { name: /gpx/i });
    const geojson = canvas.getByRole("checkbox", { name: /geojson/i });
    const kml = canvas.getByRole("checkbox", { name: /kml/i });
    const stateEl = canvas.getByTestId("standalone-group-state");

    await expect(gpx).toBeChecked();
    await expect(geojson).not.toBeChecked();
    await expect(kml).not.toBeChecked();
    await expect(stateEl).toHaveTextContent("Export formats: gpx");

    await userEvent.click(geojson);
    await expect(geojson).toBeChecked();
    await expect(stateEl).toHaveTextContent("Export formats: gpx, geojson");

    await userEvent.click(gpx);
    await expect(gpx).not.toBeChecked();
    await expect(stateEl).toHaveTextContent("Export formats: geojson");
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <AtlCheckbox bind:group={standaloneGroup} value="gpx">GPX</AtlCheckbox>
        <AtlCheckbox bind:group={standaloneGroup} value="geojson">
          GeoJSON
        </AtlCheckbox>
        <AtlCheckbox bind:group={standaloneGroup} value="kml">KML</AtlCheckbox>
      </div>
      <p data-testid="standalone-group-state" style="margin: 0; font-size: 0.875rem;">
        Export formats: {standaloneGroup.join(", ") || "none"}
      </p>
    </div>
  {/snippet}
</Story>
