<script lang="ts">
  import AtlButton from "@atlas/Button/AtlButton.svelte";
  import AtlButtonGroup from "@atlas/AtlButtonGroup.svelte";
  let { labels = ["First", "Second", "Third"] }: { labels?: string[] } = $props();
</script>

<AtlButtonGroup>
  {#snippet children()}
    {#each labels as text}
      <AtlButton>
        {#snippet children()}{text}{/snippet}
      </AtlButton>
    {/each}
  {/snippet}
</AtlButtonGroup>
