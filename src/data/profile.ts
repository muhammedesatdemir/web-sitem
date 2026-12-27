import type { Lang } from '../i18n/ui';
type T = Record<Lang, string>;
const t = (tr: string, en: string): T => ({ tr, en });
const same = (s: string): T => ({ tr: s, en: s });

export const experience: { company: T; role: T; date: T; place: T; text: T }[] = [
  { company: same('Merzigo'), role: t('Yazılım Mühendisi', 'Software Engineer'), date: t('Haziran – Ekim 2026', 'June – October 2026'), place: t('İstanbul · Uzaktan', 'Istanbul · Remote'),
    text: t('Helpdesk ve operasyon platformlarında durum makinesi tabanlı onaylar, denetim izi ve olay güdümlü bildirimler; React ve TypeScript arayüzleri; presigned URL ile büyük dosya aktarımı.', 'State-machine approvals, audit trails and event-driven notifications on helpdesk and operations platforms; React and TypeScript interfaces; large file transfer with presigned URLs.') },
  { company: same('Merzigo'), role: t('Yazılım Stajyeri', 'Software Intern'), date: t('Mart – Haziran 2026', 'March – June 2026'), place: t('İstanbul · Uzaktan', 'Istanbul · Remote'),
    text: t('.NET 8, C# ve PostgreSQL ile Clean Architecture / CQRS servisleri, Ocelot API Gateway, EF Core 8 ve rol bazlı yetkilendirme. Staj sonunda kadroya geçtim.', 'Clean Architecture / CQRS services with .NET 8, C# and PostgreSQL, Ocelot API Gateway, EF Core 8 and role-based authorisation. Moved to a full-time position after the internship.') },
  { company: same('Afinitem LLC'), role: t('Yazılım Geliştirici', 'Software Developer'), date: t('Ekim 2025 – Haziran 2026', 'October 2025 – June 2026'), place: t('İstanbul · Yarı zamanlı', 'Istanbul · Part-time'),
    text: t('Kura platformu (FastAPI + React Native + web), WhatsApp CRM asistanı ve video üretim hattının backend ve mobil tarafı.', 'Backend and mobile work on the Kura platform (FastAPI + React Native + web), a WhatsApp CRM assistant and a video production pipeline.') },
  { company: t('T.C. İletişim Başkanlığı', 'Turkish Presidency, Directorate of Communications'), role: t('Yazılım Stajyeri', 'Software Intern'), date: t('Temmuz – Eylül 2025', 'July – September 2025'), place: same('Ankara'),
    text: t('React, TypeScript ve Node.js ile rol tabanlı yetkilendirmeli kurumsal uygulamalar ve dosya işleme araçları.', 'Internal applications with role-based access using React, TypeScript and Node.js, plus file-processing tools.') },
  { company: t('Google Developer Groups on Campus · İstinye', 'Google Developer Groups on Campus · Istinye'), role: t('Proje Koordinatörü', 'Project Coordinator'), date: t('Ekim 2024 – Haziran 2025', 'October 2024 – June 2025'), place: same('İstanbul'),
    text: t('SQL ve yapay zekâ odaklı etkinlikler; TechNova Zirvesi organizasyon ekibi.', 'SQL and AI focused events; organising team of the TechNova Summit.') },
  { company: t('Boğaziçi Üniversitesi × AVD Consultancy', 'Boğaziçi University × AVD Consultancy'), role: t('Yazılım Stajyeri', 'Software Intern'), date: t('Ağustos – Eylül 2024', 'August – September 2024'), place: same('İstanbul'),
    text: t('Streamlit, Pandas, Altair ve SQLite ile yapay zekâ destekli KPI analiz arayüzü.', 'AI-assisted KPI analysis interface with Streamlit, Pandas, Altair and SQLite.') },
];

export const education: { name: T; detail: T; date: T }[] = [
  { name: t('İstinye Üniversitesi', 'Istinye University'), detail: t('Lisans, Yazılım Mühendisliği · 3.62 / 4.00', 'B.Sc. Software Engineering · GPA 3.62 / 4.00'), date: t('2022 – Haziran 2026', '2022 – June 2026') },
  { name: t('Yapay Zeka ve Teknoloji Akademisi', 'AI & Technology Academy'), detail: t('Bursiyer programı · Sanayi ve Teknoloji Bakanlığı, Google, T3, Girişimcilik Vakfı', 'Scholarship programme · Ministry of Industry and Technology, Google, T3, Entrepreneurship Foundation'), date: t('Aralık 2025 – Eylül 2026', 'December 2025 – September 2026') },
  { name: t('Veri Analizi Okulu', 'Data Analysis School'), detail: t('Yapay zeka ve makine öğrenmesi · YÖK, Marmara, ODTÜ, İTÜ, Boğaziçi', 'AI and machine learning · CoHE, Marmara, METU, ITU, Boğaziçi'), date: t('Ekim 2025 – Haziran 2026', 'October 2025 – June 2026') },
];

export const skills: { name: T; items: string }[] = [
  { name: t('Diller', 'Languages'), items: 'TypeScript, JavaScript, C#, Python, SQL' },
  { name: t('Web ve mobil', 'Web and mobile'), items: 'React, Next.js, React Native, Expo, Capacitor, Tailwind CSS, Ant Design, React Query, Redux, Zustand' },
  { name: same('Backend'), items: '.NET 8, ASP.NET Core, EF Core, FastAPI, Node.js, Django, Ocelot API Gateway, REST' },
  { name: t('Veri ve yapay zekâ', 'Data and AI'), items: 'PostgreSQL, Supabase, SQLite, Redis, PyTorch, Hugging Face, Whisper, Gemini API, OpenAI API, n8n' },
  { name: t('Mimari ve DevOps', 'Architecture and DevOps'), items: 'Clean Architecture, CQRS, Docker, GitHub Actions, Azure DevOps, Cloudflare R2, Vitest, pytest' },
  { name: t('Konuşma dilleri', 'Spoken languages'), items: 'Türkçe (ana dil / native), English (B2), Deutsch (A1)' },
];

export const certsFeatured: T[] = [
  t('NASA Space Apps Challenge 2026 katılım sertifikası (Galactic Problem Solver)', 'NASA Space Apps Challenge 2026 participation certificate (Galactic Problem Solver)'),
  t('IDAP’26 katılım belgesi · İnönü Üniversitesi, IEEE', 'IDAP’26 certificate of participation · İnönü University, IEEE'),
  t('Google Proje Yönetimi Professional Certificate', 'Google Project Management Professional Certificate'),
  t('AI Agent Geliştirme ve MCP Temelleri · Siber Kulüpler Birliği, 2026', 'AI Agent Development and MCP Fundamentals · Cyber Clubs Association, 2026'),
  t('LEVEL UP AI — ROKETSAN Yapay Zekâ Hackathonu AI Workshop, 2026', 'LEVEL UP AI — ROKETSAN AI Hackathon workshop, 2026'),
  t('Train the Trainer: AI & ML on Google Cloud, 2024', 'Train the Trainer: AI & ML on Google Cloud, 2024'),
];
export const certsMore: T[] = [
  same('Foundations: Data, Data, Everywhere · Google, 2026'),
  same('Start Writing Prompts like a Pro · Google, 2026'),
  t('Garanti BBVA Teknoloji Serisi (GenAI, ML, Prompt) · 2025', 'Garanti BBVA Technology Series (GenAI, ML, Prompt) · 2025'),
  same('Cloud & DevOps MiniCamp · Globally Check, 2025'),
  t('DevSecOps Eğitimi · Siber Yaz Kampı, 2025', 'DevSecOps training · Cyber Summer Camp, 2025'),
  t('Web Uygulamaları Geliştirme Eğitimi · 2026', 'Web application development training · 2026'),
  t('Girişimcilik, finans, hukuk ve İK eğitimleri · 2026', 'Entrepreneurship, finance, law and HR training · 2026'),
  t('Temel Liderlik Programı · BireBir İnsan Akademisi, 2026', 'Fundamentals of Leadership · BireBir Human Academy, 2026'),
  t('TechNova Zirvesi Organizasyon Sertifikası · 2025', 'TechNova Summit organisation certificate · 2025'),
];

export const references: { name: string; role: T }[] = [
  { name: 'Dr. Buğra Ayan', role: t('Bilgi İşlem Daire Başkanı · T.C. İletişim Başkanlığı', 'Head of IT Department · Directorate of Communications') },
  { name: 'Dr. İlkay Yelmen', role: t('Teknoloji Ekibi Lideri (CTO) · Merzigo', 'Technology Team Lead (CTO) · Merzigo') },
  { name: 'Gizem Merve Cifgüvercin', role: t('Geliştirici Ekibi Lideri · Merzigo', 'Software Development Lead · Merzigo') },
  { name: 'Tolga Kurtuluş', role: t('Frontend Ekibi Lideri · Merzigo', 'Frontend Lead · Merzigo') },
  { name: 'Oğuzhan Nari', role: t('Genel Müdür · Afinitem', 'General Manager · Afinitem') },
];

export const otherWork: { name: T; text: T }[] = [
  { name: same('Castlyo'), text: t('Casting ve yetenek eşleştirme platformu · Next.js, NestJS, Drizzle, Redis, Docker', 'Casting and talent matching platform · Next.js, NestJS, Drizzle, Redis, Docker') },
  { name: t('Akıllı OCR Sistemi', 'Smart OCR System'), text: t('Görüntüden metin ayıklama · TensorFlow, OpenCV, Flask', 'Text extraction from images · TensorFlow, OpenCV, Flask') },
  { name: t('Belge İmza Süreci Yönetimi', 'Document Signing Workflow'), text: same('Node.js, Express, MySQL, React · JWT') },
  { name: t('Evrak Takip Sistemi', 'Document Tracking System'), text: same('Flask, MySQL · RBAC') },
  { name: t('İnşaat Yönetim Sistemi', 'Construction Management System'), text: same('Flask, MySQL · PDF') },
  { name: t('Yapay Zekâ Destekli KPI Asistanı', 'AI KPI Assistant'), text: same('Gemini API, Streamlit') },
  { name: t('Yapay Zekâ Seslendirme Aracı', 'AI Voiceover Tool'), text: same('Gemini TTS, Flask') },
];

export const tools: T[] = [
  t('Metin temizleyici ve standartlaştırıcı', 'Text cleaner and standardiser'),
  t('Salt okunur belge kilitleyici', 'Read-only document locker'),
  t('Kişisel veri maskeleme aracı', 'Personal data masking tool'),
  t('Video logo ve başlık ekleme aracı', 'Video logo and title overlay tool'),
  t('Anket sonuç analizcisi', 'Survey result analyser'),
  t('XML / JSON veri dönüştürücü', 'XML / JSON data converter'),
  t('PDF ayrıştırıcı', 'PDF splitter'),
  t('Zamanlayıcı ve hatırlatıcı', 'Scheduler and reminder'),
  t('Barkod oluşturucu', 'Barcode generator'),
  t('Belge / PDF dönüştürücü', 'Document / PDF converter'),
];
