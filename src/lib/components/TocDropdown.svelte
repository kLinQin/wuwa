<script lang="ts">
  type TocItem = { level: number; id: string; label: string };

  let {
    selector = '.md'
  }: { selector?: string } = $props();

  let open = $state(false);
  let items = $state<TocItem[]>([]);
  let root: HTMLElement;
  let dropdown = $state<HTMLElement | null>(null);

  function collect() {
    const host = document.querySelector(selector);
    if (!host) { items = []; return; }
    items = Array.from(host.querySelectorAll('h1, h2')).map((h) => ({
      level: Number(h.tagName.slice(1)),
      id: h.id || '',
      label: h.textContent?.replace(/s+/g, ' ').trim() || ''
    })).filter((x) => x.id && x.label);
  }

  $effect(() => { collect(); });

  function toggle() {
    open = !open;
    if (open) collect();
    if (!open) return;
    setTimeout(() => dropdown?.focus(), 0);
  }

  function onClick(e: MouseEvent) {
    const target = (e.target as HTMLElement)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!target) return;
    e.preventDefault();
    open = false;
    const el = document.getElementById(target.getAttribute('href')!.slice(1));
    el?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<svelte:window onclick={(e: MouseEvent) => { if (open && !root.contains(e.target as Node)) open = false; }} />

<div class="toc-bar" bind:this={root}>
  <div class="toc-anchor">
    <button
      type="button"
      class="raised toc-btn"
      aria-expanded={open}
      aria-haspopup="true"
      onclick={toggle}
    >
      <span class="toc-label">On This Page</span>
      <svg class="toc-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

    {#if open}
      <div class="toc-dropdown" bind:this={dropdown} tabindex="-1" role="list">
        {#if items.length === 0}
          <div class="toc-empty">No headings found.</div>
        {:else}
          {#each items as item, i (item.id + '-' + i)}
            <a
              href={'#' + item.id}
              class="toc-link"
              class:toc-h2={item.level === 2}
              onclick={onClick}
            >
              {item.label}
            </a>
          {/each}
        {/if}
      </div>
    {/if}
  </div>
</div>

<style>
  .toc-bar {
    position: sticky;
    top: calc(-1 * var(--content-pad));
    z-index: 40;
    background: var(--bg);
    padding: 4px 0;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-shrink: 0;
  }

  .toc-anchor {
    position: relative;
    display: inline-flex;
  }

  .toc-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 36px;
    padding: 0 var(--sp-3);
    font-size: var(--fs-sm);
    white-space: nowrap;
    cursor: pointer;
  }
  .toc-btn[aria-expanded="true"] { color: var(--accent); }
  .toc-chevron { transition: transform 0.15s; flex-shrink: 0; }
  .toc-btn[aria-expanded="true"] .toc-chevron { transform: rotate(180deg); }

  .toc-dropdown {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    min-width: 260px;
    max-width: 320px;
    max-height: 60vh;
    overflow-y: auto;
    padding: 6px;
    background: var(--bg-elev);
    border: 1px solid var(--border);
    border-radius: 12px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
    display: flex;
    flex-direction: column;
  }
  .toc-link {
    display: block;
    padding: 7px 10px;
    border-radius: 8px;
    color: var(--text-body);
    text-decoration: none;
    font-size: var(--fs-sm);
    line-height: 1.4;
  }
  .toc-link:hover { background: var(--bg-hover); color: var(--accent); }
  .toc-h2 { padding-left: 22px; color: var(--text-secondary); }
  .toc-empty { padding: 10px; color: var(--text-secondary); font-size: var(--fs-sm); }
</style>
