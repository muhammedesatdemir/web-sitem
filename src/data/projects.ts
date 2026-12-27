/** Language-independent project facts. Texts live in src/content/projects/{tr,en}. */
export type Group = 'apps' | 'products' | 'enterprise' | 'research';
export type LinkKind = 'web' | 'play' | 'repo' | 'paper' | 'nasa' | 'site' | 'linkedin';

export interface Project {
  slug: string;
  group: Group;
  stack: string[];
  links: { kind: LinkKind; href: string }[];
  /** false = closed test, not yet public on Google Play */
  live?: boolean;
  /** image folder under src/assets/shots when it differs per language */
  shotsByLang?: Partial<Record<'en', string>>;
  wide?: boolean;
}

const play = (id: string) => ({ kind: 'play' as const, href: `https://play.google.com/store/apps/details?id=${id}` });

export const projects: Project[] = [
  // Demrivo apps and games
  { slug: 'derbygoal', group: 'apps', live: true, stack: ['Next.js', 'React Native', 'TypeScript', 'Ably', 'Neon Postgres'], links: [{ kind: 'web', href: 'https://derbygoal.com' }, play('com.derbygoal.app')] },
  { slug: 'vardiya-plani', group: 'apps', live: true, stack: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'Vitest'], links: [play('com.demrivo.vardiyaplani'), { kind: 'site', href: 'https://muhammedesatdemir.github.io/vardiya_plani/' }] },
  { slug: 'englearn', group: 'apps', live: true, stack: ['React Native', 'Expo', 'TypeScript', 'Zustand'], links: [play('com.demrivo.englearn'), { kind: 'linkedin', href: 'https://www.linkedin.com/in/kevser-demirr/' }] },
  { slug: 'sunpath', group: 'apps', live: true, stack: ['TypeScript', 'PixiJS', 'Capacitor', 'Vite'], links: [play('com.demrivo.sunpath')] },
  { slug: 'dewstep', group: 'apps', live: true, stack: ['TypeScript', 'Canvas 2D', 'Web Audio', 'Capacitor'], links: [play('com.demrivo.dewstep')] },
  { slug: 'time-thief', group: 'apps', live: true, stack: ['React', 'TypeScript', 'Canvas 2D', 'Capacitor'], links: [play('com.demrivo.timethief')] },
  { slug: 'time-market', group: 'apps', live: true, stack: ['React', 'TypeScript', 'Canvas 2D', 'Capacitor'], links: [play('com.demrivo.timemarket')] },
  { slug: 'slow-dodge', group: 'apps', live: true, stack: ['React', 'TypeScript', 'Canvas 2D', 'Capacitor'], links: [play('com.demrivo.slowdodge')] },
  { slug: 'qslice', group: 'apps', live: false, shotsByLang: { en: 'qslice-en' }, stack: ['React Native', 'Expo', 'SQLite', 'pdf.js', 'Cloudflare Workers'], links: [] },
  { slug: 'goal-pop', group: 'apps', live: false, stack: ['React', 'Three.js', 'Zustand', 'Capacitor', 'Vitest'], links: [] },

  // Web and AI products
  { slug: 'startmetrics', group: 'products', wide: true, stack: ['Python', 'FastAPI', 'Random Forest', 'GPT-4o', 'React'], links: [{ kind: 'web', href: 'https://start-metrics.vercel.app/' }, { kind: 'repo', href: 'https://github.com/YZTABOOTCAMPGROUP123/StartMetrics' }] },
  { slug: 'kura', group: 'products', stack: ['FastAPI', 'React Native', 'Async SQLAlchemy', 'Monorepo'], links: [] },
  { slug: 'whatsapp-crm', group: 'products', stack: ['n8n', 'OpenAI', 'Supabase', 'WhatsApp'], links: [] },
  { slug: 'youtube-automation', group: 'products', wide: true, stack: ['Python', 'OpenAI', 'Gemini TTS', 'Pixabay', 'MoviePy'], links: [] },
  { slug: 'script-to-sub', group: 'products', wide: true, stack: ['Python', 'faster-whisper', 'Demucs', 'Gemini', 'FFmpeg'], links: [{ kind: 'repo', href: 'https://github.com/muhammedesatdemir/ScriptToSub-AI' }] },

  // Enterprise and public sector
  { slug: 'merzigo-enterprise', group: 'enterprise', stack: ['.NET 8', 'CQRS', 'Ocelot', 'PostgreSQL', 'React', 'Cloudflare R2'], links: [] },
  { slug: 'social-aid', group: 'enterprise', stack: ['Django 5', 'Django REST Framework', 'React 18'], links: [] },
  { slug: 'belgem', group: 'enterprise', stack: ['JavaScript', 'WYSIWYG', 'Client-side'], links: [] },

  // Research
  { slug: 'patent-ieee', group: 'research', stack: ['PyTorch', 'ELECTRA-tr', 'SHAP', 'LIME', 'FastAPI'], links: [{ kind: 'paper', href: 'https://ieeexplore.ieee.org/document/11727897' }, { kind: 'repo', href: 'https://github.com/muhammedesatdemir/turkish-hotel-sentiment-xai' }] },
  { slug: 'nasavior', group: 'research', wide: true, stack: ['Python', 'Streamlit', 'Rank-BM25', 'pytest'], links: [{ kind: 'web', href: 'https://nasavior.streamlit.app/' }, { kind: 'repo', href: 'https://github.com/muhammedesatdemir/nasavior' }, { kind: 'nasa', href: 'https://www.spaceappschallenge.org/2026/find-a-team/nasavior' }] },
];

export const groups: Group[] = ['apps', 'products', 'enterprise', 'research'];
export const featured = ['derbygoal', 'startmetrics', 'merzigo-enterprise', 'patent-ieee'];
