<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import { icons } from "@design-atlas/ms-icons";
  import AtlLabel from "@atlas/Label/AtlLabel.svelte";
  import AtlLink from "@atlas/AtlLink.svelte";

  const fillIconNames = Object.keys(icons).filter((name) =>
    name.endsWith("-fill"),
  );
  const outlineIconNames = Object.keys(icons).filter(
    (name) => !name.endsWith("-fill"),
  );
  const iconOptions = ["", ...fillIconNames, ...outlineIconNames];

  const { Story } = defineMeta({
    title: "Components/Label",
    component: AtlLabel,
    tags: ["!autodocs"],
    render: template,
    args: {
      id: "",
      inputId: "label-demo",
      descriptionId: "",
      label: "Label",
      icon: "",
      optional: false,
      optionalLabel: "",
      visuallyHidden: false,
      isLegend: false,
      disabled: false,
      required: false,
      description: "",
    },
    argTypes: {
      label: {
        control: "text",
        description:
          "Plain-text label content displayed when the default slot is not provided.",
        table: { category: "Content" },
      },
      description: {
        control: "text",
        description:
          "Supporting helper text displayed below the label when the description slot is not provided.",
        table: { category: "Content" },
      },
      optionalLabel: {
        control: "text",
        description:
          'Custom text for the optional indicator. Omit to use the active locale default ("(optional)").',
        table: { category: "Content" },
      },
      icon: {
        control: {
          type: "select",
          labels: { "": "None" },
        },
        options: iconOptions,
        description:
          "Optional decorative icon from @design-atlas/ms-icons (IconDefinition or icon name) rendered before the label text.",
        table: { category: "Appearance" },
      },
      optional: {
        control: "boolean",
        description: "Displays the optional indicator next to the label text.",
        table: { category: "Appearance" },
      },
      required: {
        control: "boolean",
        description:
          'Displays a decorative required asterisk ("*", aria-hidden="true") next to the label text.',
        table: { category: "Appearance" },
      },
      isLegend: {
        control: "boolean",
        description:
          "Renders a semantic <legend> element (without a for attribute) instead of <div> + <label> for use inside a <fieldset>.",
        table: { category: "Behavior" },
      },
      disabled: {
        control: "boolean",
        description:
          "Applies disabled styling (reduced opacity and not-allowed cursor) to match a disabled form control.",
        table: { category: "State" },
      },
      inputId: {
        control: "text",
        description:
          "ID of the associated form control, mapped to the <label> element's for attribute (ignored when isLegend is true).",
        table: { category: "Accessibility" },
      },
      id: {
        control: "text",
        description:
          "Fallback ID used for the <label> for attribute when inputId is not provided.",
        table: { category: "Accessibility" },
      },
      descriptionId: {
        control: "text",
        description:
          "ID applied to the description element so the associated control can reference it via aria-describedby.",
        table: { category: "Accessibility" },
      },
      visuallyHidden: {
        control: "boolean",
        description:
          "Visually hides the label and description with .sr-only while keeping them available to screen readers.",
        table: { category: "Accessibility" },
      },
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlLabel>)}
  <AtlLabel {...args} />
{/snippet}

<Story
  name="BasicUsage"
  parameters={{
    docs: {
      description: {
        story:
          'Default visible `<label>` element linked via `inputId="label-demo"`.',
      },
    },
  }}
  play={async ({ canvas }) => {
    const labelEl = canvas.getByText("Label");
    await expect(labelEl).toBeVisible();
    await expect(labelEl.tagName).toBe("LABEL");
    await expect(labelEl).toHaveAttribute("for", "label-demo");
  }}
/>

<Story
  name="WithDescription"
  args={{
    inputId: "email-input",
    descriptionId: "email-description",
    label: "Email address",
    description: "We will only use this address for account recovery.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Displays supporting helper text below the label with `descriptionId` for `aria-describedby` association.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const labelEl = canvas.getByText("Email address");
    await expect(labelEl).toBeVisible();
    await expect(labelEl).toHaveAttribute("for", "email-input");

    const descEl = canvas.getByText(
      "We will only use this address for account recovery.",
    );
    await expect(descEl).toBeVisible();
    await expect(descEl).toHaveAttribute("id", "email-description");
  }}
/>

<Story
  name="WithIcon"
  args={{
    inputId: "location-input",
    label: "Search location",
    icon: "location_on",
  }}
  parameters={{
    docs: {
      description: {
        story:
          'Leading decorative icon from `@design-atlas/ms-icons` (`icon="location_on"`).',
      },
    },
  }}
  play={async ({ canvas }) => {
    const labelEl = canvas.getByText("Search location");
    await expect(labelEl).toBeVisible();

    const iconWrapper = labelEl.querySelector(".atl-label__icon");
    await expect(iconWrapper).not.toBeNull();
    await expect(iconWrapper).toHaveAttribute("aria-hidden", "true");

    const svg = iconWrapper?.querySelector("svg");
    await expect(svg).not.toBeNull();
    await expect(svg).toHaveAttribute("aria-hidden", "true");
  }}
/>

<Story
  name="Required"
  args={{
    inputId: "required-input",
    label: "Full name",
    required: true,
  }}
  parameters={{
    docs: {
      description: {
        story:
          'Marks the field as required with a decorative asterisk (`*`, `aria-hidden="true"`).',
      },
    },
  }}
  play={async ({ canvas }) => {
    const labelEl = canvas.getByText("Full name");
    await expect(labelEl).toBeVisible();

    const requiredMark = labelEl.querySelector(".atl-label__required");
    await expect(requiredMark).not.toBeNull();
    await expect(requiredMark).toBeVisible();
    await expect(requiredMark).toHaveTextContent("*");
    await expect(requiredMark).toHaveAttribute("aria-hidden", "true");
  }}
/>

<Story
  name="Optional"
  args={{
    inputId: "optional-input",
    label: "Middle name",
    optional: true,
  }}
  parameters={{
    docs: {
      description: {
        story:
          'Appends the localized optional indicator (`"(optional)"` by default via `getAtlLocale()`).',
      },
    },
  }}
  play={async ({ canvas }) => {
    const labelEl = canvas.getByText("Middle name");
    await expect(labelEl).toBeVisible();

    const optionalEl = canvas.getByText("(optional)");
    await expect(optionalEl).toBeVisible();
  }}
/>

<Story
  name="CustomOptionalLabel"
  args={{
    inputId: "nickname-input",
    label: "Nickname",
    optional: true,
    optionalLabel: "(if applicable)",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Overrides the default locale optional text via the `optionalLabel` prop.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const labelEl = canvas.getByText("Nickname");
    await expect(labelEl).toBeVisible();
    await expect(canvas.getByText("(if applicable)")).toBeVisible();
    await expect(canvas.queryByText("(optional)")).toBeNull();
  }}
/>

<Story
  name="Disabled"
  args={{
    inputId: "disabled-input",
    label: "Organization ID",
    description: "Assigned automatically by your administrator.",
    disabled: true,
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Applies disabled visual styling (`opacity: var(--opacity-50)` and `not-allowed` cursor) to match a disabled input.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const labelEl = canvas.getByText("Organization ID");
    await expect(labelEl).toBeVisible();

    const root = labelEl.closest(".atl-label");
    await expect(root).not.toBeNull();
    await expect(root).toHaveClass("disabled");
  }}
/>

<Story
  name="Legend"
  args={{
    isLegend: true,
    label: "Preferred contact method",
    description: "Select how you would like to receive updates.",
    descriptionId: "contact-desc",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Renders a semantic `<legend>` element (with no `for` attribute) for grouping controls inside a `<fieldset>`.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const labelText = canvas.getByText("Preferred contact method");
    await expect(labelText).toBeVisible();

    const legend = labelText.closest("legend");
    await expect(legend).not.toBeNull();
    await expect(labelText.closest("label")).toBeNull();
    await expect(legend).not.toHaveAttribute("for");
    await expect(labelText).not.toHaveAttribute("for");

    const descEl = canvas.getByText(
      "Select how you would like to receive updates.",
    );
    await expect(descEl).toBeVisible();
    await expect(descEl).toHaveAttribute("id", "contact-desc");
  }}
>
  {#snippet template(args)}
    <fieldset style="border: 0; padding: 0; margin: 0;">
      <AtlLabel {...args} />
    </fieldset>
  {/snippet}
</Story>

<Story
  name="VisuallyHidden"
  args={{
    inputId: "search-field",
    descriptionId: "search-desc",
    label: "Search map features",
    description: "Enter a street, city, or coordinate pair.",
    visuallyHidden: true,
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Visually hides the label and description with `.sr-only` while keeping the accessible name and description active for screen readers.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const input = canvas.getByLabelText(/search map features/i);
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute("aria-describedby", "search-desc");
    await expect(input).toHaveAccessibleDescription(
      "Enter a street, city, or coordinate pair.",
    );

    const labelText = canvas.getByText("Search map features");
    const root = labelText.closest(".atl-label");
    await expect(root).not.toBeNull();
    await expect(root).toHaveClass("sr-only");
  }}
>
  {#snippet template(args)}
    <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px;">
      <AtlLabel {...args} />
      <input
        id="search-field"
        type="search"
        aria-describedby="search-desc"
        placeholder="Search map features..."
        style="padding: 8px 12px; border: 1px solid var(--border-color-base); border-radius: var(--border-radius-4); font: inherit; color: var(--color-base); background: transparent;"
      />
    </div>
  {/snippet}
</Story>

<Story
  name="AssociatedControl"
  parameters={{
    docs: {
      description: {
        story:
          "Demonstrates clicking `<label>` to move focus to the associated `<input>` and linking helper text via `descriptionId` + `aria-describedby`.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const labelEl = canvas.getByText("Username");
    await userEvent.click(labelEl);

    const input = canvas.getByRole("textbox", { name: /username/i });
    await expect(input).toHaveFocus();
    await expect(input).toBeRequired();
    await expect(input).toHaveAccessibleDescription(
      "Must be at least 3 characters.",
    );

    await userEvent.type(input, "osm_mapper");
    await expect(input).toHaveValue("osm_mapper");
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px;">
      <AtlLabel
        inputId="username-field"
        descriptionId="username-desc"
        label="Username"
        description="Must be at least 3 characters."
        required
      />
      <input
        id="username-field"
        type="text"
        required
        aria-describedby="username-desc"
        style="padding: 8px 12px; border: 1px solid var(--border-color-base); border-radius: var(--border-radius-4); font: inherit; color: var(--color-base); background: transparent;"
      />
    </div>
  {/snippet}
</Story>

<Story
  name="WithSlots"
  parameters={{
    docs: {
      description: {
        story:
          "Using the `default` slot for custom label markup and the named `description` slot for rich helper content such as `AtlLink`.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const labelText = canvas.getByText("OSM Tags");
    await expect(labelText).toBeVisible();

    const link = canvas.getByRole("link", {
      name: /OpenStreetMap tagging guidelines/i,
    });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "https://wiki.openstreetmap.org");

    await userEvent.tab();
    await expect(link).toHaveFocus();
  }}
>
  {#snippet template()}
    <AtlLabel inputId="tags-field" descriptionId="tags-desc">
      OSM Tags
      <svelte:fragment slot="description">
        Follow the
        <AtlLink href="https://wiki.openstreetmap.org" size="sm" external>
          OpenStreetMap tagging guidelines
        </AtlLink>.
      </svelte:fragment>
    </AtlLabel>
  {/snippet}
</Story>
