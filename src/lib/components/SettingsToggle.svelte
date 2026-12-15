<script lang="ts">
  import { theme } from '#lib/theme.svelte';
  import { fontMode } from '#lib/font.svelte';
</script>

<div class="settings">
  <div class="group">
    <span class="group-label">Theme</span>
    <div class="segmented">
      <button class="raised icon opt-btn" type="button" onclick={() => theme.set('dark')} aria-pressed={theme.value === 'dark'} aria-label="Dark theme"><svg width="18" height="18" fill="currentColor"><use href="#theme-dark" /></svg><span>Dark</span></button>
      <button class="raised icon opt-btn" type="button" onclick={() => theme.set('light')} aria-pressed={theme.value === 'light'} aria-label="Light theme"><svg width="18" height="18" fill="currentColor"><use href="#theme-light" /></svg><span>Light</span></button>
      <button class="raised icon opt-btn" type="button" onclick={() => theme.set('egg')} aria-pressed={theme.value === 'egg'} aria-label="Egg theme"><svg width="18" height="18" fill="currentColor"><use href="#theme-egg" /></svg><span>Egg</span></button>
    </div>
  </div>
  <div class="group">
    <span class="group-label">Font</span>
    <div class="segmented">
      <button class="raised icon opt-btn" type="button" onclick={() => fontMode.set('elegant')} aria-pressed={fontMode.value === 'elegant'} aria-label="Elegant font"><svg width="18" height="18" fill="currentColor"><use href="#font-elegant" /></svg><span>Elegant</span></button>
      <button class="raised icon opt-btn" type="button" onclick={() => fontMode.set('boring')} aria-pressed={fontMode.value === 'boring'} aria-label="Boring font"><svg width="18" height="18" fill="currentColor"><use href="#font-boring" /></svg><span>Boring</span></button>
    </div>
  </div>
</div>

<style>
  .settings {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: var(--sp-2);
  }
  .group {
    display: flex;
    flex-direction: column;
    gap: var(--sp-1);
    padding: var(--sp-1) var(--sp-3);
  }
  .group-label {
    font-size: var(--fs-xs);
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .segmented {
    display: flex;
    gap: var(--sp-1);
    width: 100%;
  }
  .segmented :global(.raised.icon) {
    flex: 1 1 0;
    width: auto;
  }


  .opt-btn {
    width: auto !important;
    height: auto !important;
    padding: var(--sp-2) 4px !important;
    flex-direction: column;
    gap: 4px;
  }
  .opt-btn span {
    font-size: var(--fs-xs);
    color: var(--text-secondary);
    line-height: 1.2;
    white-space: nowrap;
  }
  .opt-btn[aria-pressed="true"] span { color: var(--accent); }
</style>
