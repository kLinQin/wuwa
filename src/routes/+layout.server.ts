import type { LayoutServerLoad } from './$types';
import { listCharacters, listWeapons, listEchoes, listSonatas } from '../lib/server/adapters';
import { loadWuwaJSON } from '../lib/server/wuwa';

const slugify = (s: string) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const load: LayoutServerLoad = async ({ fetch }) => {
  const [characters, buildsIndex, weapons, echoes, sonatas] = await Promise.all([
    listCharacters().catch(() => []),
    loadWuwaJSON('builds/index.json', fetch),
    listWeapons().catch(() => []),
    listEchoes().catch(() => []),
    listSonatas().catch(() => [])
  ]);
  const buildSlugs = new Set<string>((buildsIndex || []).map((b: any) => b.slug || slugify(b.name)));
  const charSlug = (c: any) => {
    const base = slugify(c.name);
    const m = /^rover-(\w+)$/.exec(base);
    if (m) return m[1] + '-rover';
    return base;
  };
  const builds = characters.filter(c => buildSlugs.has(charSlug(c))).map(c => ({ name: c.name, id: c.id, slug: c.slug }));
  return { characters, builds, weapons, echoes, sonatas };
};
