export type Lang = 'tr' | 'en';

const tr = {
  locale: 'tr_TR',
  role: 'Full-Stack Yazılım Mühendisi · Web, Mobil & AI',
  skip: 'İçeriğe atla',
  navLabel: 'Ana menü',
  theme: 'Koyu tema',
  nav: { projects: 'Projeler', demrivo: 'Demrivo', about: 'Hakkımda', contact: 'İletişim' },
  switchTo: 'EN',
  switchLabel: 'Read this page in English',
  home: {
    title: 'Muhammed Esat Demir — Full-Stack Yazılım Mühendisi · Web, Mobil & AI',
    description: 'Google Play’de Demrivo ile 8 uygulama. Web, mobil, .NET 8 / FastAPI backend ve yapay zekâ akışlarıyla fikri yayındaki ürüne dönüştüren full-stack mühendis.',
    headline: 'Fikri alıp yayındaki ürüne dönüştürüyorum.',
    lede: 'Demrivo markasıyla Google Play’de 8 uygulama ve oyun yayında. Kurumsal tarafta .NET 8 ve React ile, start-up tarafında FastAPI ve yapay zekâ akışlarıyla üretim sistemleri geliştirdim.',
    ctaProjects: 'Projeleri incele',
    ctaMail: 'E-posta gönder',
    open: 'Tam zamanlı rollere açık · İstanbul',
    facts: [['8', 'uygulama ve oyun Google Play’de'], ['2', 'uygulama ve oyun kapalı testte'], ['1', 'IEEE yayını ve patent başvurusu'], ['3', 'farklı ortam: kamu, kurumsal, start-up']],
    featured: 'Öne çıkan işler',
    allProjects: 'Tüm projeler',
    demrivoTitle: 'Demrivo: kendi markamda yayınladığım ürünler',
    demrivoLede: '8 uygulama Google Play’de, 2 tanesi kapalı testte. Tasarımdan mağaza yayınına kadar.',
    demrivoMore: 'Demrivo sayfası',
    more: 'Diğer projeler',
    experience: 'Deneyim',
    aboutMore: 'Deneyimin ve yetkinliklerin tamamı',
  },
  projects: {
    title: 'Projeler — Muhammed Esat Demir',
    description: 'Mobil uygulamalar, web ve yapay zekâ ürünleri, kurumsal sistemler ve araştırma: her biri için problem, çözüm ve mimari.',
    headline: 'Projeler',
    lede: 'Her projede çözülen problemi, yaklaşımı ve mimariyi bulabilirsin. Bir kısmı ticari ya da gizlilik sözleşmesi nedeniyle kapalı kaynaktır.',
    jump: 'Bölüme git',
    other: 'Diğer çalışmalar',
    tooling: 'Kurumsal araçlar (T.C. İletişim Başkanlığı)',
  },
  groups: { apps: 'Uygulamalar ve oyunlar', products: 'Web ve yapay zekâ ürünleri', enterprise: 'Kurumsal ve kamu', research: 'Araştırma ve yarışma' },
  project: {
    crumbs: 'Sayfa yolu', role: 'Rol', stack: 'Teknolojiler', links: 'Bağlantılar', shots: 'Ekran görüntüleri',
    problem: 'Problem', solution: 'Çözüm', highlights: 'Öne çıkanlar', flow: 'Mimari akış',
    prev: 'Önceki proje', next: 'Sonraki proje', enlarge: 'Görseli tam boy aç', testing: 'Henüz herkese açık değil: Google Play kapalı testinde.',
  },
  links: { web: 'Canlı uygulamayı aç', play: 'Google Play', repo: 'GitHub deposu', paper: 'IEEE Xplore', nasa: 'NASA Space Apps', site: 'Tanıtım sitesi', linkedin: 'Kevser Demir · LinkedIn' },
  demrivo: {
    title: 'Demrivo — mobil uygulamalar ve oyunlar · Muhammed Esat Demir',
    description: 'Demrivo: Muhammed Esat Demir’in Google Play markası. Yayında 8 uygulama ve oyun, kapalı testte 2 uygulama.',
    headline: 'Demrivo',
    lede: 'Demrivo, uygulama ve oyunlarımı Google Play’de yayınladığım markam. Çoğu internetsiz çalışır; EngLearn’ü Kevser Demir ile birlikte geliştirdik.',
    store: 'Google Play geliştirici sayfası',
    live: 'Yayında',
    testing: 'Kapalı testte',
  },
  about: {
    title: 'Hakkımda — Muhammed Esat Demir',
    description: 'Muhammed Esat Demir’in deneyimi, eğitimi, yetkinlikleri, sertifikaları ve referansları.',
    headline: 'Hakkımda',
    intro: [
      'Kamu (T.C. İletişim Başkanlığı), kurumsal (Merzigo) ve start-up (Afinitem) ortamlarında uçtan uca ürün geliştirdim: backend, web ve mobil.',
      'Yazılım Mühendisliği lisansımı Haziran 2026’da 3.62 / 4.00 ortalamayla tamamladım. Tam zamanlı rollere açığım.',
      'Kod yazmaktan çok, yazılanın kullanıcıya ulaşıp işe yaramasını önemsiyorum. Kendi markam Demrivo’da fikirden mağaza yayınına kadar her adımı yürütüyorum.',
    ],
    photoAlt: 'Muhammed Esat Demir portre fotoğrafı',
    experience: 'Deneyim', education: 'Eğitim', skills: 'Yetkinlikler', certs: 'Sertifikalar ve programlar', moreCerts: 'Diğer sertifikalar',
    refs: 'Referanslar', refsNote: 'İletişim bilgileri başvuru sürecinde talep üzerine paylaşılır.',
  },
  footer: { title: 'Birlikte çalışalım', lede: 'Tam zamanlı roller, freelance işler ve teknik iş birlikleri için en hızlı kanal e-posta.', github: 'GitHub', linkedin: 'LinkedIn', play: 'Demrivo · Google Play', place: 'İstanbul, Türkiye' },
  notFound: { title: 'Sayfa bulunamadı', lede: 'Aradığın sayfa taşınmış ya da hiç olmamış.', back: 'Ana sayfaya dön' },
};

export type UI = typeof tr;

const en: UI = {
  locale: 'en_US',
  role: 'Full-Stack Software Engineer · Web, Mobile & AI',
  skip: 'Skip to content',
  navLabel: 'Main menu',
  theme: 'Dark theme',
  nav: { projects: 'Projects', demrivo: 'Demrivo', about: 'About', contact: 'Contact' },
  switchTo: 'TR',
  switchLabel: 'Bu sayfayı Türkçe oku',
  home: {
    title: 'Muhammed Esat Demir — Full-Stack Software Engineer · Web, Mobile & AI',
    description: '8 apps on Google Play under Demrivo. A full-stack engineer who ships web and mobile products with .NET 8 / FastAPI backends and AI workflows.',
    headline: 'I turn ideas into products people can use.',
    lede: 'Eight apps and games are live on Google Play under my Demrivo brand. I have also built production systems with .NET 8 and React in corporate teams, and with FastAPI and AI workflows in a start-up.',
    ctaProjects: 'See the projects',
    ctaMail: 'Send an email',
    open: 'Open to full-time roles · Istanbul',
    facts: [['8', 'apps and games on Google Play'], ['2', 'apps and games in closed testing'], ['1', 'IEEE paper and patent application'], ['3', 'sectors: public, corporate, start-up']],
    featured: 'Selected work',
    allProjects: 'All projects',
    demrivoTitle: 'Demrivo: products I publish under my own brand',
    demrivoLede: '8 apps on Google Play and 2 in closed testing, from design to store release.',
    demrivoMore: 'Demrivo page',
    more: 'More projects',
    experience: 'Experience',
    aboutMore: 'Full experience and skills',
  },
  projects: {
    title: 'Projects — Muhammed Esat Demir',
    description: 'Mobile apps, web and AI products, enterprise systems and research: the problem, solution and architecture of each.',
    headline: 'Projects',
    lede: 'Each project explains the problem, the approach and the architecture. Some are closed source because they are commercial or under NDA.',
    jump: 'Jump to section',
    other: 'Other work',
    tooling: 'Internal tools (Turkish Presidency, Directorate of Communications)',
  },
  groups: { apps: 'Apps and games', products: 'Web and AI products', enterprise: 'Enterprise and public sector', research: 'Research and competitions' },
  project: {
    crumbs: 'Breadcrumb', role: 'Role', stack: 'Technologies', links: 'Links', shots: 'Screenshots',
    problem: 'Problem', solution: 'Solution', highlights: 'Highlights', flow: 'Architecture flow',
    prev: 'Previous project', next: 'Next project', enlarge: 'Open full-size image', testing: 'Not public yet: in Google Play closed testing.',
  },
  links: { web: 'Open the live app', play: 'Google Play', repo: 'GitHub repository', paper: 'IEEE Xplore', nasa: 'NASA Space Apps', site: 'Product website', linkedin: 'Kevser Demir · LinkedIn' },
  demrivo: {
    title: 'Demrivo — mobile apps and games · Muhammed Esat Demir',
    description: 'Demrivo is Muhammed Esat Demir’s Google Play brand: 8 apps and games live, 2 in closed testing.',
    headline: 'Demrivo',
    lede: 'Demrivo is the brand I publish my apps and games under on Google Play. Most work offline; EngLearn was built together with Kevser Demir.',
    store: 'Google Play developer page',
    live: 'Live',
    testing: 'Closed testing',
  },
  about: {
    title: 'About — Muhammed Esat Demir',
    description: 'Experience, education, skills, certificates and references of Muhammed Esat Demir.',
    headline: 'About',
    intro: [
      'I have built products end to end in the public sector (Turkish Presidency, Directorate of Communications), in a corporate team (Merzigo) and in a start-up (Afinitem): backend, web and mobile.',
      'I completed my Software Engineering degree in June 2026 with a GPA of 3.62 / 4.00 and I am open to full-time roles.',
      'I care less about writing code for its own sake than about it reaching users and being useful. With Demrivo I run every step from idea to store release.',
    ],
    photoAlt: 'Portrait of Muhammed Esat Demir',
    experience: 'Experience', education: 'Education', skills: 'Skills', certs: 'Certificates and programmes', moreCerts: 'Other certificates',
    refs: 'References', refsNote: 'Contact details are shared on request during the application process.',
  },
  footer: { title: 'Let’s work together', lede: 'Email is the fastest way to reach me about full-time roles, freelance work and technical collaboration.', github: 'GitHub', linkedin: 'LinkedIn', play: 'Demrivo · Google Play', place: 'Istanbul, Türkiye' },
  notFound: { title: 'Page not found', lede: 'The page you are looking for has moved or never existed.', back: 'Back to home' },
};

export const ui: Record<Lang, UI> = { tr, en };

export const contact = {
  email: 'demirmuhammedesat@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhammed-esat-demir',
  github: 'https://github.com/muhammedesatdemir',
  play: 'https://play.google.com/store/apps/developer?id=Demrivo',
};

export const paths = {
  home: { tr: '/', en: '/en/' },
  projects: { tr: '/projeler/', en: '/en/projects/' },
  demrivo: { tr: '/demrivo/', en: '/en/demrivo/' },
  about: { tr: '/hakkimda/', en: '/en/about/' },
} as const;

export const projectPath = (lang: Lang, slug: string) => `${paths.projects[lang]}${slug}/`;
