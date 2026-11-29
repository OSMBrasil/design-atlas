<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, within } from "storybook/test";
  import AtlRadioGroup from "@atlas/Radio/AtlRadioGroup.svelte";
  import AtlRadio from "@atlas/Radio/AtlRadio.svelte";

  const { Story } = defineMeta({
    title: "Components/Radio",
    component: AtlRadioGroup,
    tags: ["!autodocs"],
    render: template,
    args: {
      selected: "standard",
      label: "Map style",
      description: "",
      optional: false,
      optionalLabel: "",
      visuallyHidden: false,
      isLegend: true,
      required: false,
      disabled: false,
      readonly: false,
      error: false,
      errorMessage: "",
      orientation: "horizontal",
      labelPosition: "end",
      name: "",
      id: "",
    },
    argTypes: {
      label: {
        control: "text",
        description:
          "Group legend text rendered via `<AtlLabel {isLegend}>`.",
        table: { category: "Content" },
      },
      description: {
        control: "text",
        description:
          "Plain-text helper description displayed below the group legend when the description slot is not provided.",
        table: { category: "Content" },
      },
      errorMessage: {
        control: "text",
        description:
          "Group validation error message displayed below the radio options when error is true (linked via aria-describedby).",
        table: { category: "Content" },
      },
      optionalLabel: {
        control: "text",
        description:
          "Custom text for the optional indicator when optional is true.",
        table: { category: "Content" },
      },
      orientation: {
        control: "inline-radio",
        options: ["horizontal", "vertical"],
        description: "Layout direction of the grouped radio options.",
        table: { category: "Appearance" },
      },
      labelPosition: {
        control: "inline-radio",
        options: ["end", "start"],
        description:
          "Placement of option labels relative to each radio control.",
        table: { category: "Appearance" },
      },
      optional: {
        control: "boolean",
        description:
          "Displays the localized optional indicator next to the group legend.",
        table: { category: "Appearance" },
      },
      required: {
        control: "boolean",
        description:
          "Marks the group as required (required on child radio inputs for native validation). No visual asterisk is shown.",
        table: { category: "Appearance" },
      },
      selected: {
        control: "text",
        description:
          "Currently selected child <AtlRadio> value (bindable via bind:selected).",
        table: { category: "Behavior" },
      },
      value: {
        control: "text",
        description:
          "Synced alias for selected supporting bind:value.",
        table: { category: "Behavior" },
      },
      name: {
        control: "text",
        description:
          "Shared name attribute inherited by child <AtlRadio> inputs (defaults to `${id}-radio`).",
        table: { category: "Behavior" },
      },
      disabled: {
        control: "boolean",
        description:
          "Disables the entire <fieldset> and propagates disabled state to all child radios.",
        table: { category: "State" },
      },
      readonly: {
        control: "boolean",
        description:
          'Sets aria-readonly="true" on child radios and blocks click, Space, and Arrow-key mutation while keeping radios focusable.',
        table: { category: "State" },
      },
      error: {
        control: "boolean",
        description:
          "Applies group error state (exempting disabled and read-only child radios).",
        table: { category: "State" },
      },
      id: {
        control: "text",
        description:
          'Unique ID for the <fieldset> element (auto-generated via createIdScope when omitted).',
        table: { category: "Accessibility" },
      },
      visuallyHidden: {
        control: "boolean",
        description:
          "Visually hides the group legend with .sr-only while keeping its accessible name active.",
        table: { category: "Accessibility" },
      },
      isLegend: {
        control: "boolean",
        description:
          "Renders the group label as a semantic <legend> inside <fieldset> when true.",
        table: { category: "Accessibility" },
      },
      ref: {
        control: false,
        description: "Bindable reference to the root <fieldset> element.",
        table: { category: "Accessibility" },
      },
    },
  });
</script>

<script lang="ts">
  let horizontalValue = $state<string>("mercator");
  let verticalValue = $state<string>("walk");
  let verticalChangeCount = $state(0);
  let lastVerticalChange = $state<string>("walk");
  let descValue = $state<string>("daily");
  let disabledOptionValue = $state<string>("a");
  let readonlyValue = $state<string>("monthly");
  let errorValue = $state<string>("standard");
  let standaloneChoice = $state<string>("geojson");
</script>

{#snippet template(args: ComponentProps<typeof AtlRadioGroup>)}
  <AtlRadioGroup {...args}>
    <AtlRadio value="standard">Standard</AtlRadio>
    <AtlRadio value="satellite">Satellite</AtlRadio>
    <AtlRadio value="terrain">Terrain</AtlRadio>
  </AtlRadioGroup>
{/snippet}

<Story
  name="BasicUsage"
  parameters={{
    docs: {
      description: {
        story:
          "Default compositional `<AtlRadioGroup>` with `<AtlRadio>` options supporting pointer selection, single-tab-stop `Tab` navigation, and Arrow-key cycling.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: /map style/i });
    await expect(group).toBeVisible();

    const standard = within(group).getByRole("radio", { name: /standard/i });
    const satellite = within(group).getByRole("radio", { name: /satellite/i });
    const terrain = within(group).getByRole("radio", { name: /terrain/i });

    await expect(standard).toBeChecked();
    await expect(satellite).not.toBeChecked();
    await expect(terrain).not.toBeChecked();

    await userEvent.click(satellite);
    await expect(satellite).toBeChecked();
    await expect(standard).not.toBeChecked();

    satellite.focus();
    await expect(satellite).toHaveFocus();
    await userEvent.tab();
    await expect(standard).not.toHaveFocus();
    await expect(terrain).not.toHaveFocus();

    satellite.focus();
    await expect(satellite).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(terrain).toHaveFocus();
    await expect(terrain).toBeChecked();
    await expect(satellite).not.toBeChecked();
  }}
/>

<Story
  name="Horizontal"
  parameters={{
    docs: {
      description: {
        story:
          'Horizontal `<AtlRadioGroup orientation="horizontal">` layout with `ArrowRight` / `ArrowLeft` cycling and wrap-around.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: /map projection/i });
    await expect(group).toHaveClass("atl-radio-group--horizontal");

    const mercator = within(group).getByRole("radio", { name: /mercator/i });
    const equalEarth = within(group).getByRole("radio", {
      name: /equal earth/i,
    });
    const polar = within(group).getByRole("radio", { name: /polar/i });

    await expect(mercator).toBeChecked();

    mercator.focus();
    await expect(mercator).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(equalEarth).toHaveFocus();
    await expect(equalEarth).toBeChecked();

    await userEvent.keyboard("{ArrowLeft}");
    await expect(mercator).toHaveFocus();
    await expect(mercator).toBeChecked();

    await userEvent.keyboard("{ArrowLeft}");
    await expect(polar).toHaveFocus();
    await expect(polar).toBeChecked();
  }}
>
  {#snippet template()}
    <AtlRadioGroup
      orientation="horizontal"
      label="Map projection"
      name="radio-horizontal"
      bind:selected={horizontalValue}
    >
      <AtlRadio value="mercator">Mercator</AtlRadio>
      <AtlRadio value="equal-earth">Equal Earth</AtlRadio>
      <AtlRadio value="polar">Polar</AtlRadio>
    </AtlRadioGroup>
  {/snippet}
</Story>

<Story
  name="Vertical"
  parameters={{
    docs: {
      description: {
        story:
          'Vertical `<AtlRadioGroup orientation="vertical">` layout demonstrating `bind:value` synchronization and single `change` event dispatch per selection change.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: /travel mode/i });
    await expect(group).toHaveClass("atl-radio-group--vertical");

    const walk = within(group).getByRole("radio", { name: /walk/i });
    const bike = within(group).getByRole("radio", { name: /bike/i });
    const car = within(group).getByRole("radio", { name: /car/i });
    const stateEl = canvas.getByTestId("radio-vertical-state");

    await expect(walk).toBeChecked();
    await expect(stateEl).toHaveTextContent(
      "Selected: walk (changes: 0; last: walk)",
    );

    await userEvent.click(bike);
    await expect(bike).toBeChecked();
    await expect(stateEl).toHaveTextContent(
      "Selected: bike (changes: 1; last: bike)",
    );

    bike.focus();
    await expect(bike).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(car).toHaveFocus();
    await expect(car).toBeChecked();
    await expect(stateEl).toHaveTextContent(
      "Selected: car (changes: 2; last: car)",
    );

    await userEvent.keyboard("{ArrowUp}");
    await expect(bike).toHaveFocus();
    await expect(bike).toBeChecked();
    await expect(stateEl).toHaveTextContent(
      "Selected: bike (changes: 3; last: bike)",
    );
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <AtlRadioGroup
        orientation="vertical"
        label="Travel mode"
        name="radio-vertical"
        bind:value={verticalValue}
        on:change={(event) => {
          verticalChangeCount += 1;
          lastVerticalChange = String(event.detail);
        }}
      >
        <AtlRadio value="walk">Walk</AtlRadio>
        <AtlRadio value="bike">Bike</AtlRadio>
        <AtlRadio value="car">Car</AtlRadio>
      </AtlRadioGroup>
      <p
        data-testid="radio-vertical-state"
        style="margin: 0; font-size: 0.875rem;"
      >
        Selected: {verticalValue} (changes: {verticalChangeCount}; last: {lastVerticalChange})
      </p>
    </div>
  {/snippet}
</Story>

<Story
  name="LabelStart"
  args={{
    labelPosition: "start",
    label: "Label placement",
    name: "radio-label-start",
  }}
  parameters={{
    docs: {
      description: {
        story:
          'Places each option label before its radio circle (`labelPosition="start"`).',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: /label placement/i });
    await expect(group).toHaveClass("atl-radio-group--label-start");

    const standard = within(group).getByRole("radio", { name: /standard/i });
    const satellite = within(group).getByRole("radio", { name: /satellite/i });

    await expect(standard.closest(".atl-radio")).toHaveClass(
      "atl-radio--label-start",
    );
    await expect(satellite.closest(".atl-radio")).toHaveClass(
      "atl-radio--label-start",
    );

    await userEvent.click(satellite);
    await expect(satellite).toBeChecked();
    await expect(standard).not.toBeChecked();
  }}
/>

<Story
  name="WithDescriptions"
  parameters={{
    docs: {
      description: {
        story:
          "Displays supporting helper text on both `<AtlRadioGroup>` and individual `<AtlRadio>` options, linked automatically via `aria-describedby`.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", {
      name: /notification frequency/i,
    });
    await expect(group).toHaveAccessibleDescription(
      "Choose how often you want to receive summaries.",
    );

    const daily = within(group).getByRole("radio", { name: /daily/i });
    const weekly = within(group).getByRole("radio", { name: /weekly/i });

    await expect(daily).toHaveAccessibleDescription(
      "A digest sent every morning.",
    );
    await expect(weekly).toHaveAccessibleDescription(
      "A single summary on Mondays.",
    );

    await userEvent.click(weekly);
    await expect(weekly).toBeChecked();
    await expect(daily).not.toBeChecked();
  }}
>
  {#snippet template()}
    <AtlRadioGroup
      orientation="vertical"
      label="Notification frequency"
      description="Choose how often you want to receive summaries."
      name="radio-descriptions"
      bind:selected={descValue}
    >
      <AtlRadio value="daily" description="A digest sent every morning.">
        Daily
      </AtlRadio>
      <AtlRadio value="weekly" description="A single summary on Mondays.">
        Weekly
      </AtlRadio>
    </AtlRadioGroup>
  {/snippet}
</Story>

<Story
  name="Disabled"
  args={{
    disabled: true,
    label: "Unavailable delivery options",
    name: "radio-disabled",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Disables the entire `<fieldset>` and removes all child radio buttons from keyboard focus order.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", {
      name: /unavailable delivery options/i,
    });
    const standard = within(group).getByRole("radio", { name: /standard/i });
    const satellite = within(group).getByRole("radio", { name: /satellite/i });
    const terrain = within(group).getByRole("radio", { name: /terrain/i });

    await expect(standard).toBeDisabled();
    await expect(satellite).toBeDisabled();
    await expect(terrain).toBeDisabled();
    await expect(standard).toBeChecked();

    satellite.focus();
    await expect(satellite).not.toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(standard).toBeChecked();
    await expect(satellite).not.toBeChecked();
  }}
/>

<Story
  name="DisabledOption"
  parameters={{
    docs: {
      description: {
        story:
          "Disables a single `<AtlRadio disabled>` option while Arrow-key navigation automatically skips over it.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: /routing engine/i });
    const optA = within(group).getByRole("radio", { name: /option a/i });
    const optB = within(group).getByRole("radio", { name: /option b/i });
    const optC = within(group).getByRole("radio", { name: /option c/i });

    await expect(optA).toBeEnabled();
    await expect(optB).toBeDisabled();
    await expect(optC).toBeEnabled();

    optA.focus();
    await expect(optA).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(optC).toHaveFocus();
    await expect(optC).toBeChecked();
    await expect(optB).not.toBeChecked();

    await userEvent.keyboard("{ArrowUp}");
    await expect(optA).toHaveFocus();
    await expect(optA).toBeChecked();

    await userEvent.keyboard("{ArrowRight}");
    await expect(optC).toHaveFocus();
    await expect(optC).toBeChecked();

    await userEvent.keyboard("{ArrowLeft}");
    await expect(optA).toHaveFocus();
    await expect(optA).toBeChecked();
  }}
>
  {#snippet template()}
    <AtlRadioGroup
      label="Routing engine"
      name="radio-disabled-option"
      bind:selected={disabledOptionValue}
    >
      <AtlRadio value="a">Option A</AtlRadio>
      <AtlRadio value="b" disabled>Option B</AtlRadio>
      <AtlRadio value="c">Option C</AtlRadio>
    </AtlRadioGroup>
  {/snippet}
</Story>

<Story
  name="ReadOnly"
  parameters={{
    docs: {
      description: {
        story:
          'Read-only mode (`readonly={true}`) sets `aria-readonly="true"` and keeps options focusable while blocking selection changes via click, `Space`, and Arrow keys.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: /locked billing cycle/i });
    const monthly = within(group).getByRole("radio", { name: /monthly/i });
    const annual = within(group).getByRole("radio", { name: /annual/i });

    await expect(monthly).not.toBeDisabled();
    await expect(annual).not.toBeDisabled();
    await expect(monthly).toHaveAttribute("aria-readonly", "true");
    await expect(annual).toHaveAttribute("aria-readonly", "true");
    await expect(monthly).toBeChecked();
    await expect(annual).not.toBeChecked();

    monthly.focus();
    await expect(monthly).toHaveFocus();

    await userEvent.click(annual);
    await expect(monthly).toBeChecked();
    await expect(annual).not.toBeChecked();

    monthly.focus();
    await expect(monthly).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(annual).toHaveFocus();
    await expect(monthly).toBeChecked();
    await expect(annual).not.toBeChecked();

    await userEvent.keyboard("{ArrowLeft}");
    await expect(monthly).toHaveFocus();
    await expect(monthly).toBeChecked();

    await userEvent.keyboard("{ArrowRight}");
    await expect(annual).toHaveFocus();
    await expect(monthly).toBeChecked();
    await expect(annual).not.toBeChecked();
  }}
>
  {#snippet template()}
    <AtlRadioGroup
      readonly={true}
      label="Locked billing cycle"
      name="radio-readonly"
      bind:selected={readonlyValue}
    >
      <AtlRadio value="monthly">Monthly</AtlRadio>
      <AtlRadio value="annual">Annual</AtlRadio>
    </AtlRadioGroup>
  {/snippet}
</Story>

<Story
  name="Error"
  parameters={{
    docs: {
      description: {
        story:
          'Group error state (`error={true}`) displays `errorMessage`, links it via `aria-describedby`, and sets `aria-invalid="true"` on active options while exempting disabled and read-only options.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: /shipping method/i });
    const errMsg = canvas.getByText("Please select a shipping method.");
    await expect(errMsg).toBeVisible();
    await expect(group).toHaveAccessibleDescription(
      "Please select a shipping method.",
    );

    const standard = within(group).getByRole("radio", { name: /standard/i });
    const express = within(group).getByRole("radio", { name: /express/i });
    const overnight = within(group).getByRole("radio", {
      name: /overnight \(disabled\)/i,
    });
    const pickup = within(group).getByRole("radio", {
      name: /in-store pickup \(read-only\)/i,
    });

    await expect(standard).toHaveAttribute("aria-invalid", "true");
    await expect(standard.closest(".atl-radio")).toHaveClass(
      "atl-radio--error",
    );
    await expect(express).toHaveAttribute("aria-invalid", "true");
    await expect(express.closest(".atl-radio")).toHaveClass("atl-radio--error");

    await expect(overnight).toBeDisabled();
    await expect(overnight).not.toHaveAttribute("aria-invalid", "true");
    await expect(overnight.closest(".atl-radio")).not.toHaveClass(
      "atl-radio--error",
    );

    await expect(pickup).toHaveAttribute("aria-readonly", "true");
    await expect(pickup).not.toHaveAttribute("aria-invalid", "true");
    await expect(pickup.closest(".atl-radio")).not.toHaveClass(
      "atl-radio--error",
    );

    await userEvent.click(express);
    await expect(express).toBeChecked();
  }}
>
  {#snippet template()}
    <AtlRadioGroup
      orientation="vertical"
      label="Shipping method"
      required={true}
      error={true}
      errorMessage="Please select a shipping method."
      name="radio-error"
      bind:selected={errorValue}
    >
      <AtlRadio value="standard">Standard</AtlRadio>
      <AtlRadio value="express">Express</AtlRadio>
      <AtlRadio value="overnight" disabled>Overnight (disabled)</AtlRadio>
      <AtlRadio value="pickup" readonly>In-store pickup (read-only)</AtlRadio>
    </AtlRadioGroup>
  {/snippet}
</Story>

<Story
  name="VisuallyHiddenLegend"
  args={{
    visuallyHidden: true,
    label: "Filter results by status",
    name: "radio-hidden-legend",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Visually hides the group `<legend>` with `.sr-only` (`visuallyHidden={true}`) while preserving the `<fieldset>` accessible name.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", {
      name: /filter results by status/i,
    });
    await expect(group).toBeVisible();

    const legendLabel = canvas.getByText("Filter results by status");
    await expect(legendLabel.closest(".atl-label")).toHaveClass("sr-only");

    const satellite = within(group).getByRole("radio", { name: /satellite/i });
    await userEvent.click(satellite);
    await expect(satellite).toBeChecked();
  }}
/>

<Story
  name="Standalone"
  parameters={{
    docs: {
      description: {
        story:
          "Standalone `<AtlRadio>` inputs rendered outside `<AtlRadioGroup>`, coordinated via shared `name` and `on:change` or `bind:checked`.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole("group")).toBeNull();

    const geojson = canvas.getByRole("radio", { name: /geojson/i });
    const gpx = canvas.getByRole("radio", { name: /gpx/i });
    const stateEl = canvas.getByTestId("standalone-radio-state");

    await expect(geojson).toBeChecked();
    await expect(gpx).not.toBeChecked();
    await expect(geojson).toHaveAccessibleDescription(
      "Vector features in JSON format.",
    );
    await expect(stateEl).toHaveTextContent("Selected format: geojson");

    await userEvent.click(gpx);
    await expect(gpx).toBeChecked();
    await expect(geojson).not.toBeChecked();
    await expect(stateEl).toHaveTextContent("Selected format: gpx");

    gpx.focus();
    await expect(gpx).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    await expect(geojson).toHaveFocus();
    await expect(geojson).toBeChecked();
    await expect(stateEl).toHaveTextContent("Selected format: geojson");
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <AtlRadio
          name="standalone-export"
          value="geojson"
          checked={standaloneChoice === "geojson"}
          description="Vector features in JSON format."
          on:change={() => {
            standaloneChoice = "geojson";
          }}
        >
          GeoJSON
        </AtlRadio>
        <AtlRadio
          name="standalone-export"
          value="gpx"
          checked={standaloneChoice === "gpx"}
          description="GPS exchange waypoints and tracks."
          on:change={() => {
            standaloneChoice = "gpx";
          }}
        >
          GPX
        </AtlRadio>
      </div>
      <p
        data-testid="standalone-radio-state"
        style="margin: 0; font-size: 0.875rem;"
      >
        Selected format: {standaloneChoice}
      </p>
    </div>
  {/snippet}
</Story>
