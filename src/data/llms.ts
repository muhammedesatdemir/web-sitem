import { getProjects } from './content';
import { groups } from './projects';
import { experience, education, skills } from './profile';
import { ui, contact, projectPath, paths, type Lang } from '../i18n/ui';

const SITE = 'https://muhammedesatdemir.com';

/** Plain-text profile for AI agents. `full` adds every case study. */
export async function llmsText(full: boolean) {
  const lang: Lang = 'en';
  const t = ui[lang];
  const all = await getProjects(lang);
  const out = [
    '# Muhammed Esat Demir',
    '',
    `> ${t.role}. ${t.home.lede}`,
    '',
    `Location: Istanbul, Türkiye. ${t.home.open.split('·')[0].trim()}.`,
    `Email: ${contact.email}`,
    `LinkedIn: ${contact.linkedin}`,
    `GitHub: ${contact.github}`,
    `Google Play (Demrivo): ${contact.play}`,
    `Turkish site: ${SITE}${paths.home.tr} · English site: ${SITE}${paths.home.en}`,
    '',
    '## Experience',
    ...experience.map((e) => `- ${e.role[lang]}, ${e.company[lang]} (${e.date[lang]}): ${e.text[lang]}`),
    '',
    '## Education',
    ...education.map((e) => `- ${e.name[lang]}: ${e.detail[lang]} (${e.date[lang]})`),
    '',
    '## Skills',
    ...skills.map((s) => `- ${s.name[lang]}: ${s.items}`),
  ];
  for (const g of groups) {
    out.push('', `## ${t.groups[g]}`);
    for (const p of all.filter((x) => x.group === g)) {
      if (!full) {
        out.push(`- [${p.data.title}](${SITE}${projectPath(lang, p.slug)}) — ${p.data.label}: ${p.data.summary}`);
        continue;
      }
      out.push(
        '', `### ${p.data.title}`, `${p.data.label}. ${p.data.summary}`,
        `Role: ${p.data.role}`, `Technologies: ${p.stack.join(', ')}`,
        `Problem: ${p.data.problem}`, `Solution: ${p.data.solution}`,
        ...p.data.highlights.map((h) => `- ${h}`),
        `Page: ${SITE}${projectPath(lang, p.slug)}`,
        ...p.links.map((l) => `Link: ${l.href}`),
      );
    }
  }
  if (!full) out.push('', `Full case studies: ${SITE}/llms-full.txt`);
  return new Response(out.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
