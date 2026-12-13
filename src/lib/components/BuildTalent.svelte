<script lang="ts">
  import DataTable from '#lib/components/DataTable.svelte';
  let { build, onnote }: { build: any; onnote?: () => void } = $props();
</script>

{#if build?.talentPriority}
  <div class="section">
<DataTable title="Priority List">
          {#each build.talentPriority.priority as p, i}
            <tr>
              <td class="k">{i + 1}.</td>
              <td class="num">{p}</td>
            </tr>
          {/each}
        </DataTable>
      
      </div>
{/if}

<style>
  .section {
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
    min-width: 0;
  }

</style>
