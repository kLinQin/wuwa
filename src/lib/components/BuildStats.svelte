<script lang="ts">
  import DataTable from '#lib/components/DataTable.svelte';
  let { stats }: { stats: any } = $props();
</script>

<DataTable title="Stat Priority">
    {#each Object.entries(stats) as [k, v]}
      <tr>
        <td class="k">{k}</td>
        <td class="num">{v}</td>
      </tr>
    {/each}
  </DataTable>
