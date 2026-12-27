import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { projects, type Project } from './projects';
import type { Lang } from '../i18n/ui';

export type Entry = Project & { data: CollectionEntry<'projects'>['data']; shots: ImageMetadata[] };

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*/*.webp', { eager: true });

const shotsFor = (dir: string) =>
  Object.keys(images)
    .filter((k) => k.includes(`/shots/${dir}/`))
    .sort()
    .map((k) => images[k].default);

/** Every project in one language. Fails the build if a translation is missing. */
export async function getProjects(lang: Lang): Promise<Entry[]> {
  const all = await getCollection('projects');
  return projects.map((p) => {
    const doc = all.find((d) => d.id === `${lang}/${p.slug}`);
    if (!doc) throw new Error(`Missing ${lang} content for "${p.slug}"`);
    const shots = shotsFor((lang === 'en' && p.shotsByLang?.en) || p.slug);
    if (shots.length && doc.data.shotAlts.length !== shots.length)
      throw new Error(`${lang}/${p.slug}: ${shots.length} images but ${doc.data.shotAlts.length} alt texts`);
    return { ...p, data: doc.data, shots };
  });
}

export const pick = (list: Entry[], slugs: string[]) => slugs.map((s) => list.find((p) => p.slug === s)!);
