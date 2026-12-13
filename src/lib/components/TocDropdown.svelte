<script lang="ts">
  type TocItem = { level: number; id: string; label: string };
  type TreeNode = { item: TocItem; children: TreeNode[] };
  type Row = { item: TocItem; depth: number; children: number; open: boolean };

  let {
    selector = '.md'
  }: { selector?: string } = $props();

  let open = $state(false);
  let tree = $state<TreeNode[]>([]);
  let collapsed = $state<string[]>([]);
  let root: HTMLElement;
  let dropdown = $state<HTMLElement | null>(null);
  let savedScroll = 0;
  let selected = $state('');

  function collect() {
    const host = document.querySelector(selector);
    if (!host) { tree = []; return; }
    const hs = Array.from(host.querySelectorAll('h1, h2, h3')).map((h) => ({
      level: Number(h.tagName.slice(1)),
      id: h.id || '',
      label: h.textContent?.replace(/\s+/g, ' ').trim() || ''
    })).filter((x) => x.id && x.label);
    const roots: TreeNode[] = [];
    const stack: TreeNode[] = [];
    for (const item of hs) {
      const node: TreeNode = { item, children: [] };
      while (stack.length && stack[stack.length - 1].item.level >= item.level) stack.pop();
      const parent = stack.length ? stack[stack.length - 1] : null;
      if (parent) parent.children.push(node); else roots.push(node);
      stack.push(node);
    }
    tree = roots;
  }

  function flatten(nodes: TreeNode[], depth = 0): Row[] {
    return nodes.flatMap((n) => {
      const kids = n.children;
      const isOpen = !collapsed.includes(n.item.id);
      const row: Row = { item: n.item, depth, children: kids.length, open: isOpen };
      return isOpen ? [row, ...flatten(kids, depth + 1)] : [row];
    });
  }

  function toggleNode(id: string) {
    collapsed = collapsed.includes(id) ? collapsed.filter((x) => x !== id) : [...collapsed, id];
  }

  function onTreeWheel(e: WheelEvent) {
    e.preventDefault();
    const el = e.currentTarget as HTMLElement;
    el.scrollTop += e.deltaY;
  }

  function getScroller(): HTMLElement {
    const host = document.querySelector(selector);
    let el = host ? host.parentElement : null;
    while (el) {
      if (el.scrollHeight > el.clientHeight) {
        const oy = getComputedStyle(el).overflowY;
        if (/(auto|scroll|overlay)/.test(oy)) return el;
      }
      el = el.parentElement;
    }
    return document.documentElement;
  }

  $effect(() => { collect(); });

  function saveWrapScroll() {
    const wrap = dropdown?.querySelector('.toc-tree-wrap') as HTMLElement | null;
    if (wrap) savedScroll = wrap.scrollTop;
  }

  function restoreWrapScroll() {
    const wrap = dropdown?.querySelector('.toc-tree-wrap') as HTMLElement | null;
    if (wrap) wrap.scrollTop = savedScroll;
  }

  function toggle() {
    if (open) {
      saveWrapScroll();
      open = false;
      return;
    }
    open = true;
    collect();
    setTimeout(() => { restoreWrapScroll(); dropdown?.focus(); }, 0);
  }

  function onClick(e: MouseEvent) {
    const target = (e.target as HTMLElement)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!target) return;
    e.preventDefault();
    const id = target.getAttribute('href')!.slice(1);
    selected = id;
    saveWrapScroll();
    open = false;
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  function scrollTop() { getScroller().scrollTo({ top: 0, behavior: 'smooth' }); }
  function scrollBottom() { const s = getScroller(); s.scrollTo({ top: s.scrollHeight, behavior: 'smooth' }); }
</script>

<svelte:window
  onclick={(e: MouseEvent) => { if (open && root && !root.contains(e.target as Node)) { saveWrapScroll(); open = false; } }}
  onwheel={(e: WheelEvent) => { if (open && root && !root.contains(e.target as Node)) { saveWrapScroll(); open = false; } }}
/>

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
      <div class="toc-dropdown" bind:this={dropdown} tabindex="-1" role="tree">
        <button type="button" class="toc-dd-head" onclick={scrollTop}>
          <span>return to top</span>
        </button>

        {#if tree.length === 0}
          <div class="toc-empty">No headings found.</div>
        {:else}
          <div class="toc-tree-wrap" onwheel={onTreeWheel}>
            <div class="toc-tree">
              {#each flatten(tree) as row, i (row.item.id + '-' + i)}
                {#if row.children}
                  <div
                    class="toc-row toc-folder"
                    class:toc-folder-open={row.open}
                    class:toc-guide={row.depth > 0}
                    class:toc-selected={row.item.id === selected}
                    style="--d:{row.depth}"
                    role="treeitem"
                    aria-selected={row.item.id === selected}
                  >
                    <a href={'#' + row.item.id} class="toc-anchorlink" onclick={onClick}>{row.item.label}</a>
                    <button
                      type="button"
                      class="toc-foldbtn"
                      aria-expanded={row.open}
                      aria-label="Toggle section"
                      onclick={(e: MouseEvent) => { e.stopPropagation(); toggleNode(row.item.id); }}
                    >
                      {#if row.open}
                        <svg class="toc-fold" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      {:else}
                        <svg class="toc-fold" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      {/if}
                    </button>
                  </div>
                {:else}
                  <a
                    href={'#' + row.item.id}
                    class="toc-row toc-leaf"
                    class:toc-guide={row.depth > 0}
                    class:toc-selected={row.item.id === selected}
                    style="--d:{row.depth}"
                    role="treeitem"
                    aria-selected={row.item.id === selected}
                    onclick={onClick}
                  >
                    {row.item.label}
                  </a>
                {/if}
              {/each}
            </div>
          </div>
        {/if}

        <button type="button" class="toc-dd-foot" onclick={scrollBottom}>
          <span>go to bottom</span>
        </button>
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
    margin-right: calc(-1 * var(--content-pad));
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
    top: calc(100% + 1px);
    right: 4px;
    z-index: 60;
    width: 320px;
    max-width: 340px;
    max-height: 60vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--bg-elev);
    border: 1px solid var(--border);
    border-radius: 2px;
  }
  .toc-dd-head {
    position: sticky;
    top: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px 10px;
    font-family: inherit;
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--text-secondary);
    background: var(--bg-elev);
    border: 0;
    border-bottom: 1px solid var(--border);
    cursor: pointer;
  }
  .toc-dd-head:hover { color: var(--accent); }
  .toc-dd-head:active { color: var(--accent); }
  .toc-empty { padding: 10px; color: var(--text-secondary); font-size: var(--fs-sm); }

  .toc-tree-wrap {
    flex: 1;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 6px;
  }
  .toc-tree {
    display: flex;
    flex-direction: column;
  }
  .toc-row {
    position: relative;
    display: flex;
    align-items: center;
    gap: 4px;
    padding-top: 2px;
    padding-bottom: 2px;
    padding-right: 4px;
    border-radius: 2px;
    color: var(--text-body);
    font-size: var(--fs-sm);
    line-height: 1.4;
    white-space: nowrap;
  }
  .toc-row.toc-guide::before {
    content: '';
    position: absolute;
    left: calc(6px + var(--d) * 16px - 8px);
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--border);
  }
  .toc-row:hover { background: var(--bg-hover); }
  .toc-anchorlink {
    flex: 1;
    display: block;
    padding-top: 4px;
    padding-bottom: 4px;
    padding-left: calc(8px + var(--d) * 16px);
    color: var(--text-body);
    font-weight: 500;
    text-decoration: none;
    border-radius: 2px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .toc-anchorlink:hover { color: var(--accent); }
  .toc-row.toc-selected > .toc-anchorlink { color: var(--accent); }
  .toc-foldbtn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    border: 0;
    padding: 0;
    background: none;
    color: var(--text-secondary);
    cursor: pointer;
    border-radius: 2px;
  }
  .toc-foldbtn:hover { background: var(--bg-hover); color: var(--accent); }
  .toc-fold { transition: transform 0.15s; }
  .toc-foldbtn[aria-expanded="true"] { color: var(--accent); background: var(--bg-hover); }
  .toc-leaf {
    display: block;
    padding-top: 4px;
    padding-bottom: 4px;
    padding-left: calc(8px + var(--d) * 16px);
    padding-right: 10px;
    color: var(--text-secondary);
    text-decoration: none;
  }
  .toc-leaf:hover { background: var(--bg-hover); color: var(--accent); }
  .toc-leaf.toc-selected { color: var(--accent); background: var(--bg-hover); }

  .toc-dd-foot {
    position: sticky;
    bottom: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px 10px;
    font-family: inherit;
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--text-secondary);
    background: var(--bg-elev);
    border: 0;
    border-top: 1px solid var(--border);
    cursor: pointer;
  }
  .toc-dd-foot:hover { color: var(--accent); }
  .toc-dd-foot:active { color: var(--accent); }
</style>
