<script lang="ts">
  import Icons from '#lib/components/Icons.svelte';
  import '../app.css';
  import Sidebar from '#lib/components/Sidebar.svelte';
  import type { LayoutProps } from './$types';

  let { data, children }: LayoutProps = $props();
</script>

<Icons />
<Sidebar characters={data.characters} builds={data.builds} weapons={data.weapons} echoes={data.echoes} sonatas={data.sonatas} />

<main>
  <div class="content">{@render children()}</div>
</main>

<style>
  :global(body) {
    overflow: hidden;
  }

  main {
    height: 100vh;
    height: 100dvh;
    overflow-y: auto;
    overflow-x: hidden;
    max-width: var(--max-content);
    margin: 0 auto;
    padding: var(--content-pad);
    padding-bottom: calc(var(--nav-h) + var(--content-pad) + env(safe-area-inset-bottom));
  }
  main::-webkit-scrollbar { display: none; }
  .content { max-width: none; margin: 0 auto; }

  @media (min-width: 832px) {
    main {
      height: 100dvh;
      max-width: none;
      margin: 0 auto 0 var(--nav-w, 240px);
      padding-top: var(--content-pad);
      padding-bottom: var(--content-pad);
    }
  }
</style>
