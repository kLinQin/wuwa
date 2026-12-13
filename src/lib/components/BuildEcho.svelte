<script lang="ts">
  import DataTable from '#lib/components/DataTable.svelte';

  let { build, echoes = [], sonatas = [], onnote }: { build: any; echoes?: any[]; sonatas?: any[]; onnote?: () => void } = $props();

  function toSlug(s: string) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'set';
  }

  let sonataIndex = $state(0);
  let echoIndex = $state(0);

  function nextEcho(max: number) {
    echoIndex = Math.min(echoIndex + 1, max - 1);
  }
  function prevEcho() {
    echoIndex = Math.max(echoIndex - 1, 0);
  }

  function nextSonata(max: number) {
    sonataIndex = Math.min(sonataIndex + 1, max - 1);
  }
  function prevSonata() {
    sonataIndex = Math.max(sonataIndex - 1, 0);
  }

  function getEchoBySlug(ref: string | number) {
    if (ref == null || ref === '') return null;
    const id = Number(ref);
    return echoes.find((e: any) =>
      (Number.isFinite(id) && e.id === id) || e.slug === ref
    ) || null;
  }

  function getEchoImage(ref: string | number) {
    if (ref == null || ref === '') return '';
    const id = Number(ref);
    const found = echoes.find((e: any) =>
      (Number.isFinite(id) && e.id === id) ||
      e.slug === ref ||
      (typeof ref === 'string' && e.name?.toLowerCase() === ref.toLowerCase())
    );
    return found ? found.image : '';
  }

  function getSonataImage(ref: string | number) {
    if (ref == null || ref === '') return '';
    const id = Number(ref);
    const found = sonatas.find((s: any) =>
      (Number.isFinite(id) && s.id === id) ||
      s.slug === ref ||
      (typeof ref === 'string' && s.name?.toLowerCase() === ref.toLowerCase())
    );
    return found ? found.image : '';
  }
  function getSonataName(ref: string | number) {
    if (ref == null || ref === '') return '';
    const id = Number(ref);
    const found = sonatas.find((s: any) =>
      (Number.isFinite(id) && s.id === id) ||
      s.slug === ref ||
      (typeof ref === 'string' && s.name?.toLowerCase() === ref.toLowerCase())
    );
    return found ? found.name : String(ref);
  }
</script>

<div class="section">

  {#if build?.echoDetails?.sets?.length > 0}
    {#each build.echoDetails.sets as activeSet, si}
      <h2 id={toSlug(activeSet.label || 'Set ' + (si + 1))}>{activeSet.label || 'Set ' + (si + 1)}</h2>
      <div class="echo-card">
        <div class="echo-top-grid">
          <div class="echo-img-box">
            {#if getEchoBySlug(activeSet.echoSlug)}
              {@const primaryEcho = getEchoBySlug(activeSet.echoSlug)}
              <img src={primaryEcho.image} alt={primaryEcho.name} class="main-echo-img" />
              <span class="main-echo-name">{primaryEcho.name}</span>
            {:else if build.bestEcho && build.bestEcho.length > 0}
              {@const activeEchoName = build.bestEcho[echoIndex] || build.bestEcho[0]}
              {@const mainImg = getEchoImage(activeEchoName)}
              {#if mainImg}
                <img src={mainImg} alt={activeEchoName} class="main-echo-img" />
              {/if}
              <span class="main-echo-name">{activeEchoName}</span>
            {:else}
              <div class="no-echo">No Main Echo</div>
            {/if}

            {#if !activeSet.echoSlug && build.bestEcho && build.bestEcho.length > 0}
            <div class="sonata-nav">
              <button class="raised" onclick={() => prevEcho()} disabled={!build.bestEcho || build.bestEcho.length <= 1 || echoIndex === 0} aria-label="Previous echo"><svg width="16" height="16" style="display:inline-block;vertical-align:middle"><use href="#arrow-left" /></svg></button>
              <span class="sonata-indicator">{build.bestEcho?.length > 0 ? echoIndex + 1 : 0} / {build.bestEcho?.length || 1}</span>
              <button class="raised" onclick={() => nextEcho(build.bestEcho?.length || 1)} disabled={!build.bestEcho || build.bestEcho.length <= 1 || echoIndex >= build.bestEcho.length - 1} aria-label="Next echo"><svg width="16" height="16" style="display:inline-block;vertical-align:middle"><use href="#arrow-right" /></svg></button>
            </div>
            {/if}
          </div>

          <div class="sonata-box">
            {#if activeSet.sonataCustom && activeSet.sonataCustom.length > 0}
              {@const sonata = activeSet.sonataCustom[sonataIndex] || activeSet.sonataCustom[0]}
              {@const img = getSonataImage(sonata.id ?? sonata.name)}
              <div class="echo-img-box">
                {#if img}
                  <img src={img} alt={sonata.id ? getSonataName(sonata.id) : sonata.name} class="main-echo-img" />
                {/if}
                <span class="main-echo-name">{sonata.id ? getSonataName(sonata.id) : sonata.name} ({sonata.set})</span>
              </div>
            {:else}
              <div class="no-echo">No Sonata</div>
            {/if}

            <div class="sonata-nav">
              <button class="raised" onclick={() => prevSonata()} disabled={!activeSet.sonataCustom || activeSet.sonataCustom.length <= 1 || sonataIndex === 0} aria-label="Previous sonata"><svg width="16" height="16" style="display:inline-block;vertical-align:middle"><use href="#arrow-left" /></svg></button>
              <span class="sonata-indicator">{activeSet.sonataCustom?.length > 0 ? sonataIndex + 1 : 0} / {activeSet.sonataCustom?.length || 1}</span>
              <button class="raised" onclick={() => nextSonata(activeSet.sonataCustom?.length || 1)} disabled={!activeSet.sonataCustom || activeSet.sonataCustom.length <= 1 || sonataIndex >= activeSet.sonataCustom.length - 1} aria-label="Next sonata"><svg width="16" height="16" style="display:inline-block;vertical-align:middle"><use href="#arrow-right" /></svg></button>
            </div>
          </div>
        </div>

        <div class="echo-bottom-grid">
          <div class="stats-box">
            <DataTable title="Main Stats" headers={['Cost', { label: 'Stat', align: 'right' }]}>
                {#each activeSet.stats as st}
                  <tr>
                    <td class="k">C{st.cost}</td>
                    <td class="num">{st.stat}</td>
                  </tr>
                {/each}
              </DataTable>
          </div>

          <div class="substats-box">
            {#if build.echoDetails.substats}
              <DataTable title="Substats" headers={['No', { label: 'Stat', align: 'right' }]}>
                  {#each build.echoDetails.substats as sub, i}
                    <tr>
                      <td class="k">{i + 1}.</td>
                      <td class="num">{sub}</td>
                    </tr>
                  {/each}
                </DataTable>
            {/if}
          </div>
        </div>
      </div>
    {/each}
  {/if}
</div>

<style>

  .echo-card {
    background: var(--bg-elev);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: var(--sp-3);
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
  }

  .echo-top-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--sp-4);
    align-items: center;
    border-bottom: 1px solid var(--border);
    padding-bottom: var(--sp-3);
    margin-left: calc(var(--sp-3) * -1);
    margin-right: calc(var(--sp-3) * -1);
    padding-left: var(--sp-3);
    padding-right: var(--sp-3);
  }

  .echo-img-box, .sonata-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  .main-echo-img {
    width: 64px;
    height: 64px;
    object-fit: contain;
    border-radius: var(--radius);
    background: var(--bg-hover);
    border: 1px solid var(--border);
    padding: 4px;
  }
  .main-echo-name { font-size: var(--fs-xs); text-align: center; line-height: 1.2; }
  .sonata-box .main-echo-name { color: var(--accent); }

  .sonata-nav {
    display: flex;
    align-items: center;
    gap: var(--sp-1);
    margin-top: var(--sp-1);
  }

  .sonata-nav button {
    width: 20px;
    height: 20px;
    padding: 0;
    font-size: var(--fs-2xs);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .sonata-nav button:disabled {
    opacity: 0.3;
  }

  .sonata-indicator {
    font-size: var(--fs-2xs);
    color: var(--text-secondary);
  }
  .no-echo { width: 64px; height: 64px; border-radius: var(--radius); background: var(--bg-hover); display: flex; align-items: center; justify-content: center; font-size: var(--fs-2xs); color: var(--text-secondary); text-align: center; border: 1px solid var(--border); }

  .echo-bottom-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--sp-3);
    padding-top: 4px;
    font-size: var(--fs-sm);
    align-items: start;
  }

  .stats-box, .substats-box {
    display: flex;
    flex-direction: column;
    gap: var(--sp-2);
  }


  .section {
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
    min-width: 0;
  }
  .section h2 {
    scroll-margin-top: calc(var(--nav-h, 56px) + 16px);
    margin: 0;
    color: var(--text-body);
    border-left: 4px solid var(--accent);
    padding-left: var(--sp-2);
    font-size: var(--fs-lg);
  }
</style>
