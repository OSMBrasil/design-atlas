<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import { icons } from "@design-atlas/ms-icons";
  import AtlMessage from "@atlas/Message/AtlMessage.svelte";
  import AtlButton from "@atlas/Button/AtlButton.svelte";
  import AtlLink from "@atlas/AtlLink.svelte";

  const fillIconNames = Object.keys(icons).filter((name) =>
    name.endsWith("-fill"),
  );
  const outlineIconNames = Object.keys(icons).filter(
    (name) => !name.endsWith("-fill"),
  );
  const iconOptions = ["", ...fillIconNames, ...outlineIconNames];

  const { Story } = defineMeta({
    title: "Components/Message",
    component: AtlMessage,
    tags: ["!autodocs"],
    render: template,
    args: {
      kind: "info",
      inline: false,
      icon: "",
      title: "Scheduled maintenance",
      hideTitle: false,
      subtitle:
        "Map tile exports will be read-only on Saturday from 02:00 to 04:00 UTC.",
      allowUserDismiss: false,
      dismissButtonLabel: "",
      fadeIn: false,
      timeout: false,
    },
    argTypes: {
      kind: {
        control: "select",
        options: ["neutral", "info", "success", "warning", "error"],
        description: "Semantic visual style and status icon of the message.",
        table: { category: "Appearance" },
      },
      inline: {
        control: "boolean",
        description:
          "Renders a compact, borderless single-line message without a title (used for form field validation).",
        table: { category: "Appearance" },
      },
      icon: {
        control: {
          type: "select",
          labels: { "": "Default (info-fill)" },
        },
        options: iconOptions,
        description:
          'Custom icon from @design-atlas/ms-icons (IconDefinition or icon name). Only applies when kind is "info" or "neutral".',
        table: { category: "Appearance" },
      },
      title: {
        control: "text",
        description:
          "Optional heading text displayed above the message body (ignored when inline or hideTitle is true).",
        table: { category: "Content" },
      },
      hideTitle: {
        control: "boolean",
        description:
          'Hides the heading block even when title or slot="title" is provided.',
        table: { category: "Content" },
      },
      subtitle: {
        control: "text",
        description:
          "Plain-text body content used when the default slot is not provided.",
        table: { category: "Content" },
      },
      allowUserDismiss: {
        control: "boolean",
        description:
          "Displays the AtlCloseButton so the user can dismiss boxed messages.",
        table: { category: "Behavior" },
      },
      dismissButtonLabel: {
        control: "text",
        description:
          'Accessible label for the dismiss button. Omit to use the default locale value ("Close").',
        table: { category: "Accessibility" },
      },
      fadeIn: {
        control: "boolean",
        description:
          "Fades the message in when dynamically displayed (respects prefers-reduced-motion).",
        table: { category: "Behavior" },
      },
      timeout: {
        control: "boolean",
        description:
          'Enables automatic dismissal (true = 4000ms, or pass a number of ms). Ignored for kind="error". Always pauses on hover or focus.',
        table: { category: "Behavior" },
      },
      role: {
        control: "text",
        description:
          'ARIA role override. Defaults to "alert" for error/warning and "status" for neutral/info/success.',
        table: { category: "Accessibility" },
      },
    },
  });
</script>

<script lang="ts">
  let showDismissible = $state(true);
  let showFadeIn = $state(false);
  let showTimeout = $state(false);
  let showErrorTimeout = $state(false);
</script>

{#snippet template(args: ComponentProps<typeof AtlMessage>)}
  <AtlMessage {...args} />
{/snippet}

<Story
  name="BasicUsage"
  parameters={{
    docs: {
      description: {
        story:
          'Default informational callout (`kind="info"`). Automatically sets `role="status"` and displays an icon, optional title, and body text.',
      },
    },
  }}
  play={async ({ canvas }) => {
    const message = canvas.getByRole("status");
    await expect(message).toBeVisible();
    await expect(canvas.getByText("Scheduled maintenance")).toBeVisible();
  }}
/>

<Story
  name="Neutral"
  args={{
    kind: "neutral",
    title: "Title",
    subtitle: "A simple primary Info—check it out!",
  }}
  parameters={{
    docs: {
      description: {
        story:
          'Neutral callout (`kind="neutral"`) using base surface (`--bgn-base`), border (`--border-color-base`), and icon/text (`--color-base`) tokens with `role="status"`.',
      },
    },
  }}
  play={async ({ canvas }) => {
    const message = canvas.getByRole("status");
    await expect(message).toBeVisible();
    await expect(message).toHaveClass("bgn-base", "border-color-base");
    await expect(canvas.getByText("Title")).toBeVisible();
  }}
/>

<Story
  name="Success"
  args={{
    kind: "success",
    title: "Changes saved",
    subtitle: "Your layer visibility settings have been updated.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          'Positive confirmation callout (`kind="success"`) with `role="status"`.',
      },
    },
  }}
  play={async ({ canvas }) => {
    const message = canvas.getByRole("status");
    await expect(message).toBeVisible();
    await expect(canvas.getByText("Changes saved")).toBeVisible();
  }}
/>

<Story
  name="Warning"
  args={{
    kind: "warning",
    title: "Offline cache almost full",
    subtitle: "This area has used 90% of its allocated offline map storage.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          'Cautionary callout (`kind="warning"`) with automatic `role="alert"`.',
      },
    },
  }}
  play={async ({ canvas }) => {
    const message = canvas.getByRole("alert");
    await expect(message).toBeVisible();
    await expect(canvas.getByText("Offline cache almost full")).toBeVisible();
  }}
/>

<Story
  name="Error"
  args={{
    kind: "error",
    title: "Unable to publish changeset",
    subtitle: "Resolve the conflicting road segments before uploading again.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          'Critical error callout (`kind="error"`) with automatic `role="alert"`.',
      },
    },
  }}
  play={async ({ canvas }) => {
    const message = canvas.getByRole("alert");
    await expect(message).toBeVisible();
    await expect(
      canvas.getByText("Unable to publish changeset"),
    ).toBeVisible();
  }}
/>

<Story
  name="WithoutTitle"
  args={{
    kind: "info",
    title: "Hidden heading",
    hideTitle: true,
    subtitle: "Coordinates are displayed in WGS 84 decimal degrees.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Set `hideTitle={true}` (or omit `title`) to render a single-block callout with only the icon and message body.",
      },
    },
  }}
  play={async ({ canvas }) => {
    await expect(canvas.queryByText("Hidden heading")).toBeNull();
    await expect(
      canvas.getByText("Coordinates are displayed in WGS 84 decimal degrees."),
    ).toBeVisible();
  }}
/>

<Story
  name="Inline"
  args={{
    inline: true,
    kind: "error",
    title: "Ignored in inline mode",
    subtitle: "This field is required.",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Compact, borderless inline variant (`inline={true}`) designed for form field validation inside `AtlField`. Titles are automatically hidden.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const message = canvas.getByRole("alert");
    await expect(message).toBeVisible();
    await expect(canvas.getByText("This field is required.")).toBeVisible();
    await expect(canvas.queryByText("Ignored in inline mode")).toBeNull();
  }}
/>

<Story
  name="InlineKinds"
  parameters={{
    docs: {
      description: {
        story:
          "All five semantic kinds (`neutral`, `info`, `success`, `warning`, `error`) rendered in compact `inline` mode.",
      },
    },
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <AtlMessage inline kind="neutral">
        Standard projection applied to this layer.
      </AtlMessage>
      <AtlMessage inline kind="info">
        Optional postal code for regional search.
      </AtlMessage>
      <AtlMessage inline kind="success">
        Address verified on OpenStreetMap.
      </AtlMessage>
      <AtlMessage inline kind="warning">
        Coordinates fall outside the selected bounding box.
      </AtlMessage>
      <AtlMessage inline kind="error">
        Enter a valid latitude between -90 and 90.
      </AtlMessage>
    </div>
  {/snippet}
</Story>

<Story
  name="CustomIcon"
  parameters={{
    docs: {
      description: {
        story:
          'Customizing the leading icon with `icon` from `@design-atlas/ms-icons`. Icon overrides are only applied to `"info"` and `"neutral"`—`"success"`, `"warning"`, and `"error"` always preserve their canonical status icon.',
      },
    },
  }}
  play={async ({ canvas }) => {
    const statuses = canvas.getAllByRole("status");
    await expect(statuses).toHaveLength(2);
    const errorAlert = canvas.getByRole("alert");
    await expect(errorAlert).toBeVisible();
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <AtlMessage
        kind="info"
        icon="layers-fill"
        title="Custom map layers"
        subtitle="You can switch between satellite and vector tile overlays at any time."
      />
      <AtlMessage
        kind="neutral"
        icon="map-fill"
        title="Offline area selected"
        subtitle="This region will remain available without an active connection."
      />
      <AtlMessage
        kind="error"
        icon="map-fill"
        title="Semantic icon locked"
        subtitle="Even when a custom icon is passed, error messages keep their canonical status icon."
      />
    </div>
  {/snippet}
</Story>

<Story
  name="Dismissible"
  parameters={{
    docs: {
      description: {
        story:
          "User-dismissible message (`allowUserDismiss={true}`) using `AtlCloseButton`. Click the close button to dismiss, or click the button below to show it again.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const closeBtn = canvas.getByRole("button", { name: /close/i });
    await expect(closeBtn).toBeVisible();
    await userEvent.click(closeBtn);
    await expect(canvas.queryByRole("status")).toBeNull();
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      {#if showDismissible}
        <AtlMessage
          kind="info"
          allowUserDismiss
          bind:open={showDismissible}
          title="Dismissible message"
          subtitle="Click the circular close button in the top corner to dismiss this message."
        />
      {:else}
        <div>
          <AtlButton on:click={() => (showDismissible = true)}>
            Show dismissible message
          </AtlButton>
        </div>
      {/if}
    </div>
  {/snippet}
</Story>

<Story
  name="FadeIn"
  parameters={{
    docs: {
      description: {
        story:
          "Dynamic message with `fadeIn={true}` triggered by a button. Respects `prefers-reduced-motion`.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", {
      name: /show message with fade-in/i,
    });
    await userEvent.click(trigger);
    await expect(canvas.getByRole("status")).toBeVisible();
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <div>
        <AtlButton on:click={() => (showFadeIn = true)}>
          Show message with fade-in
        </AtlButton>
      </div>
      {#if showFadeIn}
        <AtlMessage
          kind="info"
          fadeIn
          allowUserDismiss
          bind:open={showFadeIn}
          title="Dynamically displayed"
          subtitle="This message fades in smoothly when triggered by a user action."
        />
      {/if}
    </div>
  {/snippet}
</Story>

<Story
  name="AutoDismiss"
  parameters={{
    docs: {
      description: {
        story:
          'Auto-dismissing message (`timeout={true}`, 4000 ms) triggered by a button. Hovering over the message or focusing inside it automatically pauses the countdown until both pointer and focus leave. Error messages (`kind="error"`) always ignore `timeout`.',
      },
    },
  }}
>
  {#snippet template()}
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        <AtlButton on:click={() => (showTimeout = true)}>
          Trigger auto-dismiss (4s)
        </AtlButton>
        <AtlButton
          variant="outline"
          on:click={() => (showErrorTimeout = true)}
        >
          Trigger error with timeout (ignored)
        </AtlButton>
      </div>
      {#if showTimeout}
        <AtlMessage
          kind="success"
          fadeIn
          timeout={true}
          allowUserDismiss
          bind:open={showTimeout}
          title="Changes synced"
          subtitle="This message dismisses automatically after 4 seconds. Hover over it or focus the close button to pause the timer."
        />
      {/if}
      {#if showErrorTimeout}
        <AtlMessage
          kind="error"
          fadeIn
          timeout={true}
          allowUserDismiss
          bind:open={showErrorTimeout}
          title="Upload failed"
          subtitle="Error messages ignore timeout and remain visible until dismissed by the user."
        />
      {/if}
    </div>
  {/snippet}
</Story>

<Story
  name="WithRichContent"
  parameters={{
    docs: {
      description: {
        story:
          "Using the named `title` slot and default slot to compose formatted text and interactive Design Atlas components such as `AtlLink`.",
      },
    },
  }}
>
  {#snippet template()}
    <AtlMessage kind="info">
      <svelte:fragment slot="title">
        New tagging guidelines available
      </svelte:fragment>
      Review the updated highway classification rules in the
      <AtlLink href="https://wiki.openstreetmap.org" target="_blank">
        OpenStreetMap Wiki
      </AtlLink>
      before mapping new segments.
    </AtlMessage>
  {/snippet}
</Story>
