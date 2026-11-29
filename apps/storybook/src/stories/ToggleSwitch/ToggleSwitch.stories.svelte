<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import AtlToggleSwitch from "@atlas/ToggleSwitch/AtlToggleSwitch.svelte";

  const { Story } = defineMeta({
    title: "Components/ToggleSwitch",
    component: AtlToggleSwitch,
    tags: ["!autodocs"],
    render: template,
    args: {
      toggled: false,
      size: "md",
      label: "Notifications",
      description: "Receive email alerts",
      labelA: "",
      labelB: "",
      hideLabel: false,
      visuallyHidden: false,
      disabled: false,
      readonly: false,
      name: "",
      id: "",
    },
    argTypes: {
      label: {
        control: "text",
        description:
          "Plain-text label fallback rendered via <AtlLabel> when the default slot is not provided.",
        table: { category: "Content" },
      },
      description: {
        control: "text",
        description:
          "Plain-text helper description linked via aria-describedby when the description slot is not provided.",
        table: { category: "Content" },
      },
      labelA: {
        control: "text",
        description:
          "Visual state text shown next to the switch when toggled off (fallback when labelA slot is omitted).",
        table: { category: "Content" },
      },
      labelB: {
        control: "text",
        description:
          "Visual state text shown next to the switch when toggled on (fallback when labelB slot is omitted).",
        table: { category: "Content" },
      },
      size: {
        control: "inline-radio",
        options: ["md", "sm"],
        description: "Visual size of the switch track and thumb.",
        table: { category: "Appearance" },
      },
      toggled: {
        control: "boolean",
        description:
          "Bindable checked state (synchronized with value: true <-> 'on', false <-> 'off').",
        table: { category: "Behavior" },
      },
      value: {
        control: "inline-radio",
        options: ["off", "on"],
        description:
          "Bindable string state ('on' | 'off') synchronized with toggled.",
        table: { category: "Behavior" },
      },
      name: {
        control: "text",
        description:
          "Optional form field name; renders a hidden <input type='hidden'> when non-empty.",
        table: { category: "Behavior" },
      },
      onchange: {
        control: false,
        description:
          "Optional legacy callback invoked with 'on' or 'off' on user toggle.",
        table: { category: "Events" },
      },
      disabled: {
        control: "boolean",
        description:
          "Disables interaction and removes the switch button from keyboard tab order.",
        table: { category: "State" },
      },
      readonly: {
        control: "boolean",
        description:
          'Sets aria-readonly="true" and blocks user toggling on click, Space, and Enter while remaining focusable.',
        table: { category: "State" },
      },
      id: {
        control: "text",
        description:
          'Unique ID for the <button role="switch"> element (auto-generated via useId("toggle") when omitted).',
        table: { category: "Accessibility" },
      },
      hideLabel: {
        control: "boolean",
        description:
          "Visually hides the label with .sr-only while keeping its accessible name active.",
        table: { category: "Accessibility" },
      },
      visuallyHidden: {
        control: "boolean",
        description:
          "Alias for hideLabel: visually hides the label with .sr-only.",
        table: { category: "Accessibility" },
      },
      ref: {
        control: false,
        description:
          "Bindable reference to the underlying <button role='switch'> element.",
        table: { category: "Accessibility" },
      },
    },
  });
</script>

<script lang="ts">
  let syncedValue = $state<"on" | "off">("on");
  let syncedToggled = $state<boolean>(true);
  let toggleEventCount = $state(0);
  let changeEventCount = $state(0);
  let lastEventDetail = $state<{ toggled: boolean; value: "on" | "off" }>({
    toggled: true,
    value: "on",
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlToggleSwitch>)}
  <AtlToggleSwitch {...args} />
{/snippet}

<Story
  name="BasicUsage"
  parameters={{
    docs: {
      description: {
        story:
          "Default binary toggle switch supporting pointer click, label click, `Space`, and `Enter` key toggling.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Notifications" });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-checked", "false");
    await expect(toggle).toHaveAccessibleName("Notifications");
    await expect(toggle).toHaveAccessibleDescription("Receive email alerts");

    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "true");

    toggle.focus();
    await expect(toggle).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(toggle).toHaveAttribute("aria-checked", "false");

    await userEvent.keyboard("{Enter}");
    await expect(toggle).toHaveAttribute("aria-checked", "true");

    const label = canvas.getByText("Notifications");
    await userEvent.click(label);
    await expect(toggle).toHaveAttribute("aria-checked", "false");
  }}
/>

<Story
  name="ToggledOn"
  args={{
    toggled: true,
    label: "Auto-save",
    description: "Automatically save draft changes.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Pre-toggled switch (`toggled={true}`) starting in the active `'on'` state.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Auto-save" });
    await expect(toggle).toHaveAttribute("aria-checked", "true");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "false");
  }}
/>

<Story
  name="ValueSync"
  parameters={{
    docs: {
      description: {
        story:
          "Demonstrates initialization from `value=\"on\"` without `toggled`, bidirectional `bind:value` and `bind:toggled` synchronization, hidden `<input type=\"hidden\">` form value updates, and `toggle` / `change` event payloads.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const valueOnlySwitch = canvas.getByRole("switch", {
      name: "Value-only initial on",
    });
    const valueOnlyWrapper = valueOnlySwitch.closest(".atl-toggle-switch");
    const valueOnlyHidden = valueOnlyWrapper?.querySelector(
      'input[type="hidden"][name="value_only_on"]',
    ) as HTMLInputElement | null;

    await expect(valueOnlySwitch).toHaveAttribute("aria-checked", "true");
    await expect(valueOnlyHidden?.value).toBe("on");

    await userEvent.click(valueOnlySwitch);
    await expect(valueOnlySwitch).toHaveAttribute("aria-checked", "false");
    await expect(valueOnlyHidden?.value).toBe("off");

    const syncedSwitch = canvas.getByRole("switch", { name: "Synced switch" });
    const syncedWrapper = syncedSwitch.closest(".atl-toggle-switch");
    const syncedHidden = syncedWrapper?.querySelector(
      'input[type="hidden"][name="email_digest"]',
    ) as HTMLInputElement | null;
    const stateEl = canvas.getByTestId("toggle-value-sync-state");

    await expect(syncedSwitch).toHaveAttribute("aria-checked", "true");
    await expect(syncedHidden?.value).toBe("on");
    await expect(stateEl).toHaveTextContent(
      "toggled=true | value=on | toggle=0 | change=0",
    );

    await userEvent.click(syncedSwitch);
    await expect(syncedSwitch).toHaveAttribute("aria-checked", "false");
    await expect(syncedHidden?.value).toBe("off");
    await expect(stateEl).toHaveTextContent(
      "toggled=false | value=off | toggle=1 | change=1 | last=false/off",
    );
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <AtlToggleSwitch
        label="Value-only initial on"
        value="on"
        name="value_only_on"
      />
      <AtlToggleSwitch
        label="Synced switch"
        name="email_digest"
        bind:value={syncedValue}
        bind:toggled={syncedToggled}
        on:toggle={(event) => {
          toggleEventCount += 1;
          lastEventDetail = event.detail;
        }}
        on:change={(event) => {
          changeEventCount += 1;
          lastEventDetail = event.detail;
        }}
      />
      <p
        data-testid="toggle-value-sync-state"
        style="margin: 0; font-size: 0.875rem;"
      >
        toggled={String(syncedToggled)} | value={syncedValue} | toggle={toggleEventCount} | change={changeEventCount} | last={String(lastEventDetail.toggled)}/{lastEventDetail.value}
      </p>
    </div>
  {/snippet}
</Story>

<Story
  name="Sizes"
  parameters={{
    docs: {
      description: {
        story:
          'Supports default medium (`size="md"`) and compact small (`size="sm"`) track and thumb dimensions.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const mdSwitch = canvas.getByRole("switch", { name: "Medium (md)" });
    const smSwitch = canvas.getByRole("switch", { name: "Small (sm)" });

    await expect(mdSwitch.closest(".atl-toggle-switch")).toHaveClass(
      "atl-toggle-switch--md",
    );
    await expect(smSwitch.closest(".atl-toggle-switch")).toHaveClass(
      "atl-toggle-switch--sm",
    );

    await userEvent.click(mdSwitch);
    await userEvent.click(smSwitch);
    await expect(mdSwitch).toHaveAttribute("aria-checked", "true");
    await expect(smSwitch).toHaveAttribute("aria-checked", "true");
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <AtlToggleSwitch label="Medium (md)" size="md" />
      <AtlToggleSwitch label="Small (sm)" size="sm" />
    </div>
  {/snippet}
</Story>

<Story
  name="WithStateLabels"
  args={{
    label: "Background sync",
    description: "",
    labelA: "Off",
    labelB: "On",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Optional `labelA` (off) and `labelB` (on) visual state labels rendered with `aria-hidden=\"true\"` beside the switch so the button accessible name stays clean.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Background sync" });
    await expect(toggle).toHaveAccessibleName("Background sync");
    await expect(toggle).toHaveAttribute("aria-checked", "false");

    const stateEl = canvas.getByText("Off");
    await expect(stateEl).toBeVisible();
    await expect(stateEl).toHaveAttribute("aria-hidden", "true");

    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "true");
    await expect(canvas.getByText("On")).toBeVisible();
  }}
/>

<Story
  name="WithDescription"
  args={{
    label: "Email notifications",
    description: "Receive weekly activity summaries in your inbox.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Helper description text is linked via `aria-describedby` and excluded from the button's accessible name.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const toggle = canvas.getByRole("switch", {
      name: "Email notifications",
    });
    const desc = canvas.getByText(
      "Receive weekly activity summaries in your inbox.",
    );
    await expect(desc).toBeVisible();
    await expect(toggle).toHaveAccessibleName("Email notifications");
    await expect(toggle).toHaveAccessibleDescription(
      "Receive weekly activity summaries in your inbox.",
    );
  }}
/>

<Story
  name="Disabled"
  args={{
    disabled: true,
    toggled: true,
    label: "Location services",
    description: "Managed by your system administrator.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Disables the switch button, applies disabled tokens, and removes it from keyboard focus order.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Location services" });
    await expect(toggle).toBeDisabled();
    await expect(toggle).toHaveAttribute("aria-checked", "true");

    toggle.focus();
    await expect(toggle).not.toHaveFocus();
    await userEvent.keyboard(" ");
    await userEvent.keyboard("{Enter}");
    await expect(toggle).toHaveAttribute("aria-checked", "true");
  }}
/>

<Story
  name="ReadOnly"
  args={{
    readonly: true,
    toggled: true,
    label: "Audit logging",
    description: "Locked by workspace policy.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          'Read-only mode (`readonly={true}`) sets `aria-readonly="true"` and keeps the switch focusable while blocking click, `Space`, and `Enter` toggles.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Audit logging" });
    await expect(toggle).not.toBeDisabled();
    await expect(toggle).toHaveAttribute("aria-readonly", "true");
    await expect(toggle).toHaveAttribute("aria-checked", "true");

    toggle.focus();
    await expect(toggle).toHaveFocus();

    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "true");

    await userEvent.keyboard(" ");
    await expect(toggle).toHaveAttribute("aria-checked", "true");

    await userEvent.keyboard("{Enter}");
    await expect(toggle).toHaveAttribute("aria-checked", "true");
  }}
/>

<Story
  name="VisuallyHiddenLabel"
  args={{
    hideLabel: true,
    label: "Compact mode",
    description: "",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Visually hides `<AtlLabel>` with `.sr-only` (`hideLabel={true}` or `visuallyHidden={true}`) while keeping the switch's accessible name intact.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Compact mode" });
    await expect(toggle).toBeVisible();

    const labelEl = canvas.getByText("Compact mode");
    await expect(labelEl.closest(".atl-label")).toHaveClass("sr-only");

    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "true");
  }}
/>

<Story
  name="AriaLabelOnly"
  parameters={{
    docs: {
      description: {
        story:
          "When `label` and the `default` slot are omitted, `aria-label` is forwarded directly to the `<button role=\"switch\">` without rendering a fallback `<AtlLabel>`.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Mute audio" });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAccessibleName("Mute audio");
    await expect(canvas.queryByText("Label")).toBeNull();

    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "true");
  }}
>
  {#snippet template()}
    <AtlToggleSwitch aria-label="Mute audio" />
  {/snippet}
</Story>
