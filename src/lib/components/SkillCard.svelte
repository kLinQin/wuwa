<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    icon,
    typeLabel,
    name,
    stage,
    actions,
    children
  }: {
    icon?: string;
    typeLabel: string;
    name: string;
    stage?: string;
    actions?: Snippet;
    children?: Snippet;
  } = $props();
</script>

<div class="skill-card surface">
  <div class="header">
    {#if icon}
      <img src={icon} alt={name} class="icon" onerror={(e) => ((e.currentTarget as HTMLImageElement).style.display = 'none')} />
    {/if}
    <div class="title">
      <h2 class="type" id={stage ? 'stage-' + stage.replace(/[^a-z0-9]+/g, '-') : typeLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'skill'}>{typeLabel}</h2>
      <span class="name">{name}</span>
    </div>
    {#if actions}<div class="actions">{@render actions()}</div>{/if}
  </div>

  <div class="body">
    {@render children?.()}
  </div>
</div>

<style>
  .skill-card {
    padding: var(--sp-3);
    display: flex;
    flex-direction: column;
    gap: var(--sp-2);
    justify-content: flex-start;
    height: 100%;
  }

  .header {
    display: flex;
    align-items: center;
    gap: var(--sp-2);
    border-bottom: 1px solid var(--border);
    padding-bottom: var(--sp-2);
    flex-shrink: 0;
  }

  .icon {
    width: 40px;
    height: 40px;
    object-fit: contain;
    background: var(--bg-elev);
    border-radius: var(--radius);
    padding: 2px;
    border: 1px solid var(--border);
  }

  .title {
    display: flex;
    flex-direction: column;
  }

  .type {
    font-size: var(--fs-xs);
    color: var(--text-secondary);
    text-transform: uppercase;
    font-weight: var(--fw-medium, 500);
    margin: 0;
    line-height: 1.4;
    scroll-margin-top: calc(var(--nav-h, 56px) + 16px);
  }

  .name {
    font-size: var(--fs-md);
    font-weight: var(--fw-medium);
    color: var(--accent);
  }

  .actions { margin-left: auto; display: flex; align-items: center; gap: var(--sp-1); }

  .body {
    display: flex;
    flex-direction: column;
    gap: var(--sp-2);
  }
</style>
