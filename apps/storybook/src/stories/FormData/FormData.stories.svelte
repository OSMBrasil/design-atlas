<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import AtlTextInput from "@atlas/TextInput/AtlTextInput.svelte";
  import AtlTextArea from "@atlas/TextArea/AtlTextArea.svelte";
  import AtlSelect from "@atlas/Select/AtlSelect.svelte";
  import AtlMultiSelect from "@atlas/MultiSelect/AtlMultiSelect.svelte";
  import AtlCheckbox from "@atlas/Checkbox/AtlCheckbox.svelte";
  import AtlRadio from "@atlas/Radio/AtlRadio.svelte";
  import AtlToggleSwitch from "@atlas/ToggleSwitch/AtlToggleSwitch.svelte";

  const { Story } = defineMeta({
    title: "Patterns/FormData",
    tags: ["!autodocs"],
  });
</script>

<Story
  name="AllControlsFormDataAndReset"
  play={async ({ canvas, userEvent }) => {
    const form = canvas.getByTestId("full-form") as HTMLFormElement;

    // 1. Initial FormData reflects default values and excludes disabled controls
    const initial = new FormData(form);
    await expect(initial.get("username")).toBe("atlas");
    await expect(initial.get("bio")).toBe("Initial bio");
    await expect(initial.get("country")).toBe("Brazil");
    await expect(initial.getAll("interests")).toEqual(["OSM"]);
    await expect(initial.get("terms")).toBe("accepted");
    await expect(initial.get("plan")).toBe("pro");
    await expect(initial.get("newsletter")).toBe("on");
    await expect(initial.get("disabledCountry")).toBeNull();
    await expect(initial.get("disabledInput")).toBeNull();

    // 2. Verify required / aria-required attributes
    const countryCombo = canvas.getByRole("combobox", { name: /country/i });
    const interestsCombo = canvas.getByRole("combobox", { name: /interests/i });
    await expect(countryCombo).toHaveAttribute("aria-required", "true");
    await expect(interestsCombo).toHaveAttribute("aria-required", "true");

    // 3. Mutate Select and MultiSelect via UI
    await userEvent.click(countryCombo);
    await userEvent.click(canvas.getByRole("option", { name: "Argentina" }));
    await userEvent.click(interestsCombo);
    await userEvent.click(canvas.getByRole("option", { name: "GIS" }));

    const updated = new FormData(form);
    await expect(updated.get("country")).toBe("Argentina");
    await expect(updated.getAll("interests")).toEqual(["OSM", "GIS"]);

    // 4. Native form.reset() restores Select and MultiSelect to initial values
    form.reset();
    await new Promise((r) => setTimeout(r, 0));
    const afterReset = new FormData(form);
    await expect(afterReset.get("country")).toBe("Brazil");
    await expect(afterReset.getAll("interests")).toEqual(["OSM"]);
  }}
>
  <form data-testid="full-form" onsubmit={(e) => e.preventDefault()}>
    <AtlTextInput name="username" value="atlas" required aria-label="Username" />
    <AtlTextInput name="disabledInput" value="ignored" disabled aria-label="Disabled input" />
    <AtlTextArea name="bio" label="Bio" value="Initial bio" required />
    <AtlSelect
      name="country"
      label="Country"
      options={["Brazil", "Argentina", "Chile"]}
      index={0}
      required
    />
    <AtlSelect
      name="disabledCountry"
      label="Locked region"
      options={["Brazil"]}
      index={0}
      disabled
    />
    <AtlMultiSelect
      name="interests"
      label="Interests"
      options={["OSM", "GIS", "Maps"]}
      value={["OSM"]}
      required
    />
    <AtlCheckbox name="terms" value="accepted" label="Accept terms" checked required />
    <AtlRadio name="plan" value="pro" label="Pro plan" checked required />
    <AtlToggleSwitch name="newsletter" label="Newsletter" toggled />
  </form>
</Story>
