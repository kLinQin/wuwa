<script lang="ts">
  import BuildStats from '#lib/components/BuildStats.svelte';
  import BuildEcho from '#lib/components/BuildEcho.svelte';
  import BuildWeapon from '#lib/components/BuildWeapon.svelte';
  import BuildTalent from '#lib/components/BuildTalent.svelte';
  import BuildRotation from '#lib/components/BuildRotation.svelte';
  import DataSection from '#lib/components/DataSection.svelte';
  import BottomSheet from '#lib/components/BottomSheet.svelte';

  let { stats, build, echoes = [], sonatas = [], weapons = [] }: { stats?: any; build?: any; echoes?: any[]; sonatas?: any[]; weapons?: any[] } = $props();

  let isNoteOpen = $state(false);
  let isWeaponNoteOpen = $state(false);
  let isTalentNoteOpen = $state(false);
</script>

<div class="build-view">
  {#if stats}
    <DataSection title="Recommended Stats" id="recommended-stats">
      <BuildStats {stats} />
    </DataSection>
  {/if}

  {#if build?.bestEcho || build?.echoDetails}
    <DataSection title="Echo Setup" id="echo-setup" level={1}>
      {#snippet actions()}
        {#if build?.echoDetails?.note}
          <button class="raised small-btn" onclick={() => isNoteOpen = true}>ℹ Note</button>
        {/if}
      {/snippet}
      <BuildEcho {build} {echoes} {sonatas} />
    </DataSection>
  {/if}

  {#if build?.bestWeapon || build?.weaponOptions || build?.weaponNote}
    <DataSection title="Weapon" id="weapon" level={1}>
      {#snippet actions()}
        {#if build?.weaponNote}
          <button class="raised small-btn" onclick={() => isWeaponNoteOpen = true}>ℹ Note</button>
        {/if}
      {/snippet}
      <BuildWeapon {build} {weapons} />
    </DataSection>
  {/if}

  {#if build?.talentPriority}
    <DataSection title="Talent Priority" id="talent-priority" level={1}>
      {#snippet actions()}
        {#if build?.talentPriority?.note}
          <button class="raised small-btn" onclick={() => isTalentNoteOpen = true}>ℹ Note</button>
        {/if}
      {/snippet}
      <BuildTalent {build} />
    </DataSection>
  {/if}

  {#if build?.rotations}
    <DataSection title="Rotations" id="rotations" level={1}>
      <BuildRotation {build} />
    </DataSection>
  {/if}

  <BottomSheet bind:open={isNoteOpen} title="Echo Setup Note">
    {#if build?.echoDetails?.note}
      <p class="note-text">{build.echoDetails.note}</p>
    {/if}
  </BottomSheet>

  <BottomSheet bind:open={isWeaponNoteOpen} title="Weapon Note">
    {#if build?.weaponNote}
      <p class="note-text">{build.weaponNote}</p>
    {/if}
  </BottomSheet>

  <BottomSheet bind:open={isTalentNoteOpen} title="Talent Priority Note">
    {#if build?.talentPriority?.note}
      <p class="note-text">{build.talentPriority.note}</p>
    {/if}
  </BottomSheet>
</div>

<style>
  .build-view {
    display: flex;
    flex-direction: column;
    gap: var(--sp-5);
  }

  .note-text {
    font-size: var(--fs-xs);
    color: var(--text-secondary);
    margin: 0;
    white-space: pre-line;
    font-style: italic;
  }
</style>
