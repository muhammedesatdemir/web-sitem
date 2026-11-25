(() => {
  'use strict';

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------- i18n dictionary ----------- */
  const I18N = {
    tr: {
      'skip': 'İçeriğe atla',
      'nav.about': 'Hakkımda',
      'nav.experience': 'Deneyim',
      'nav.skills': 'Yetenekler',
      'nav.projects': 'Projeler',
      'nav.education': 'Eğitim',
      'nav.references': 'Referanslar',
      'nav.contact': 'İletişim',

      'hero.badge': 'Yazılım Mühendisi · Tam Zamanlı Rollere Açık',
      'hero.role': 'Yazılım Mühendisi · <span class="accent">Ürün, Backend & AI</span>',
      'hero.lede': 'Kamu, kurumsal ve start-up ortamlarında üretime çıkan ürünler geliştirdim. Clean Architecture, React / React Native, FastAPI ve .NET 8 ile ölçeklenebilir sistemler kuruyor; Gemini, Whisper ve iş akışı otomasyonunu birleştiren çoklu-model AI akışları tasarlıyorum.',
      'hero.cta.projects': 'Öne Çıkan Projeleri Gör',
      'hero.cta.contact': 'İletişime Geç',
      'hero.meta.location': 'İstanbul, Türkiye',
      'hero.meta.edu': 'İstinye Üniversitesi · AGNO 3.62',
      'hero.meta.work': 'Kamu · Kurumsal · Start-up',
      'hero.meta.availability': 'Tam zamanlı rollere açık',

      'about.kicker': '01 — Hakkımda',
      'about.title': 'Koddan çok, <span class="accent">ürün etkisi</span> yaratmayı önemsiyorum.',
      'about.p1': 'Kamu (T.C. İletişim Başkanlığı), kurumsal (Merzigo) ve start-up (Afinitem) ortamlarında uçtan uca ürün geliştiren; backend, frontend ve mobil taraflarında canlı sistemler teslim etmiş bir Yazılım Mühendisiyim.',
      'about.availability': '<strong>Mevcut durum:</strong> Yazılım Mühendisliği lisansımı Haziran 2026\'da tamamladım; <strong>tam zamanlı</strong> rollere açığım.',
      'about.p2': 'Kurumsal tarafta <strong>.NET 8, Clean Architecture, CQRS ve Ocelot</strong> ile servisler; web ve mobilde <strong>React, React Native, TypeScript, React Query, Redux ve React Hook Form</strong> ile üretim kalitesinde arayüzler geliştiriyorum. Ayrıca <strong>FastAPI, PostgreSQL, Azure DevOps ve GitHub Actions</strong> ile ölçeklenebilir iş akışları kuruyor; <strong>Gemini, Whisper, OpenAI ve n8n</strong> ile hata toleranslı AI otomasyonları tasarlıyorum.',
      'about.stat.gpa': 'AGNO · 4.00',
      'about.stat.intern': 'Farklı Ekosistem<br><em class="stat__sub">Kamu · Kurumsal · Start-up</em>',
      'about.stat.shipped': 'Canlı & Kurumsal Sistem',
      'about.stat.certs': 'Patent & IEEE Yayını<br><em class="stat__sub">Patent No: 2026/001506 · <a href="https://ieeexplore.ieee.org/document/11727897" target="_blank" rel="noopener">IEEE Xplore: 11727897</a></em>',

      'filter.all': 'Tümü',
      'filter.live': 'Canlı Ürünler',
      'filter.mobile': 'Mobil',
      'filter.enterprise': '.NET & Kurumsal',
      'filter.ai': 'AI & Otomasyon',
      'filters.label': 'Proje filtreleri',
      'bento.live': 'Canlı Ürün · Web + Mobil',
      'bento.kura.eyebrow': 'Afinitem · Ürün',
      'bento.merzigo': 'Merzigo · Kurumsal Mühendislik',
      'bento.research': 'Ar-Ge · Otel Duygu Analizi + XAI',
      'bento.badge.kura': 'Ticari Ürün · Özel Repo',
      'bento.badge.closed': 'Ticari Ürün · Kapalı Kaynak',
      'bento.badge.private': 'Ticari Ürün · Özel Repo',
      'bento.badge.rd': 'Ar-Ge · Açık Kaynak',
      'bento.badge.nda': 'Kurumsal · Kapalı Kaynak (NDA)',
      'bento.badge.public': 'Kamu Kurumu · İç Kullanım',
      'bento.aria.derbygoal': 'DerbyGoal mimarisini incele',
      'bento.aria.derbygoal.visual': 'DerbyGoal görselini aç',
      'bento.aria.startmetrics': 'StartMetrics mimarisini incele',
      'bento.aria.startmetrics.visual': 'StartMetrics görselini aç',
      'bento.aria.vardiya-plani': 'Vardiya Planı mimarisini incele',
      'bento.aria.vardiya-plani.visual': 'Vardiya Planı görselini aç',
      'bento.aria.kura': 'Kura mimarisini incele',
      'bento.aria.nasavior': 'Nasavior projesini incele',
      'bento.aria.patent-ieee': 'Patent ve IEEE yayını incele',
      'bento.aria.whatsapp-crm': 'WhatsApp CRM vaka incelemesi',
      'bento.aria.youtube-automation': 'YouTube içerik otomasyonunu incele',
      'bento.aria.script-to-sub': 'Script-to-Sub mimarisini incele',
      'bento.aria.merzigo-enterprise': 'Kurumsal sistem mimarisini incele',
      'bento.aria.social-aid': 'Sosyal Yardım Takip Sistemi vaka incelemesi',
      'bento.aria.belgem': 'Belgem WYSIWYG editör vaka incelemesi',
      'bento.alt.derbygoal': 'DerbyGoal mobil oyun ekranı',
      'bento.alt.startmetrics': 'StartMetrics ürün ve analiz paneli',
      'bento.alt.vardiya-plani': 'Vardiya Planı mobil takvim ekranı',
      'bento.alt.kura': 'Kura temiz mobil atama ekranı',
      'bento.alt.nasavior': 'Nasavior Mission Control ISS 0g yanma analizi',
      'bento.alt.whatsapp-automation': 'Kurumsal müşteri için maskelenmiş WhatsApp CRM ekranı',
      'bento.alt.youtube-automation': 'YouTube otomasyon iş akışı',
      'bento.alt.script-to-sub': 'Script-to-Sub altyazı uygulaması',
      'bento.m.orchestration': 'Orkestrasyon',
      'bento.m.assistant': 'Asistan',
      'bento.m.crmdata': 'CRM verisi',
      'bento.m.verticalvideo': 'dikey video',
      'bento.m.story': 'senaryo',
      'bento.m.render': 'render',
      'bento.m.geminifallback': 'Gemini yedekleme',
      'bento.m.audio': 'ses',
      'bento.m.api': 'API',
      'bento.m.rest': 'REST',
      'bento.m.access': 'erişim',
      'bento.m.externaldeps': 'harici bağımlılık',
      'bento.m.clientside': 'istemci tarafı',
      'bento.m.editor': 'editör',
      'bento.preview': 'Web Önizleme',
      'bento.aria.orbacle': 'Orbacle mimarisini incele',
      'bento.alt.orbacle': 'Orbacle mobil kristal küre ekranı',
      'bento.orbacle.eyebrow': 'Mobil Ürün · iOS + Android',
      'bento.orbacle.summary': 'Expo SDK 54 ve katı tipli TypeScript ile geliştirilmiş, tamamen çevrim dışı çalışan mistik kehanet uygulaması. Reanimated ile katmanlı animasyonlu kristal küre, TR/EN arayüz ve yerel geçmiş.',
      'bento.m.sdk': 'SDK',
      'bento.m.bilingual': 'iki dilli',
      'bento.m.offline': 'çevrim dışı',
      'bento.badge.soon': 'Yakında Yayında · Mobil',
      'bento.open': 'Mimarisi İncele',
      'bento.web': 'Web\'i Aç',
      'bento.play': 'Google Play',
      'bento.liveLink': 'Canlı Ürünü Aç',
      'bento.ieee': 'IEEE Xplore\'da Gör',
      'bento.repo': 'GitHub Repo',
      'bento.nasa': 'NASA Space Apps',
      'bento.liveApp': 'Canlı Uygulama',
      'bento.local': 'Yerel uygulama önizlemesi',
      'bento.derby.summary': '8.912 futbolcu ve 6.240 kulüpten oluşan doğrulanmış veri setiyle 10 oyun modu. Ably hibrit push ve Neon Postgres üzerinde sunucu-otoriteli, hileye dayanıklı multiplayer; seedable PRNG ile deterministik oyun motoru.',
      'bento.derby.tag1': 'Ably Hibrit Push',
      'bento.derby.tag2': 'Seedable PRNG Motor',
      'bento.derby.metric1': 'oyuncu',
      'bento.derby.metric2': 'oyun modu',
      'bento.derby.metric3': 'online mod',
      'bento.startmetrics.summary': '%40 kural tabanlı ve makine öğrenmesi: 50.000 girişim verisiyle eğitilmiş, veri sızıntısız Random Forest (0.9305 ROC-AUC). %60 GPT-4o hibrit karar motoru ve PDF sertifikasyonu.',
      'bento.startmetrics.metric1': 'girişim verisi',
      'bento.startmetrics.metric3': 'hibrit motor',
      'bento.shift.title': 'Vardiya Planı',
      'bento.shift.summary': 'Ağ bağlantısı olmadan çalışan, local-first vardiya planlayıcı.',
      'bento.shift.metric1': 'offline-first',
      'bento.shift.metric2': 'dışa aktarım',
      'bento.shift.metric3': 'testli',
      'bento.kura.summary': 'Aile hekimliği yerleştirmesi için cascading atama ve monorepo.',
      'bento.kura.metric1': 'uygulama paketi',
      'bento.kura.metric2': 'monorepo',
      'bento.kura.metric3': 'FastAPI',
      'bento.nasavior.summary': 'NASA Space Apps 2026 Galactic Problem Solver: 26 mikro-yerçekimi yanma deneyi, ISS/Ay/Mars yangın güvenliği atlası, Rank-BM25 kaynak atıflı arama ve 98 pytest doğrulama testi.',
      'bento.nasavior.metric1': 'NASA deneyi',
      'bento.nasavior.metric2': 'ölçüm',
      'bento.nasavior.metric3': 'test',
      'bento.patent.title': 'Patent & IEEE Xplore — Türkçe Otel Yorumları Duygu Analizi & XAI',
      'bento.patent.summary': 'BERTurk ve LIME/SHAP tabanlı açıklanabilir yapay zeka ile Türkçe otel yorumlarında duygu analizi ve sahte yorum tespiti. Resmi Patent Başvuru No: 2026/001506.',
      'bento.patent.metric1': 'patent no.',
      'bento.patent.metric3': 'yayın',
      'bento.whatsapp.title': 'Otonom WhatsApp CRM & Satış Asistanı · Afinitem',
      'bento.whatsapp.summary': 'n8n + OpenAI + Supabase orkestrasyonuyla çalışan, doğrulanmış CRM verisi kullanan sıfır halüsinasyonlu koşullu satış asistanı.',
      'bento.video.summary': 'Gemini 2.5 Flash + FLUX.1 Schnell + InsightFace + MoviePy ile uçtan uca 9:16 dikey video üretim otomasyonu.',
      'bento.script.title': 'Script-to-Sub — İki Modlu Türkçe Altyazı Orkestrasyonu',
      'bento.script.summary': 'faster-whisper + Demucs v4, 3×3 Gemini Flash fallback matrisi ve FFmpeg libass ile Türkçe altyazı üretimi.',
      'bento.enterprise.title': 'YouTube Kanal Yönetimi API & Operasyon Platformu',
      'bento.enterprise.summary': '.NET 8, Clean Architecture, CQRS, Ocelot API Gateway, Cloudflare R2/S3 presigned URL ve state-machine onay akışları.',
      'bento.enterprise.metric2': 'imzalı yükleme',
      'bento.enterprise.metric3': 'mimari',
      'bento.social.title': 'Sosyal Yardım Takip Sistemi · T.C. İletişim Başkanlığı',
      'bento.social.summary': 'Django 5 + DRF + React 18 ile RBAC tabanlı başvuru yaşam döngüsü ve kurum içi takip platformu.',
      'bento.belgem.title': 'Belgem · Güvenli Client-Side WYSIWYG Editör',
      'bento.belgem.summary': 'T.C. İletişim Başkanlığı için sıfır dış bağımlılıklı, veri güvenliğini önceliklendiren saf Vanilla JS belge editörü.',
      'bento.script.metric2': 'işleme modu',
      'bento.video.title': 'YouTube İçerik Fabrikası — Video Üretim Pipeline\'ı',
      'cert.featured': 'Seçili Başarılar',
      'cert.archive': 'Diğer Sertifikaları Gör (10)',
      'cert.nasa': '<strong>NASA Space Apps Challenge 2026 — Galactic Problem Solver</strong><em>Nasavior · NASA</em>',
      'case.close': 'Çekmeceyi kapat',
      'case.previous': 'Önceki ekran görüntüsü',
      'case.next': 'Sonraki ekran görüntüsü',
      'case.screenshots': 'Proje ekran görüntüleri',
      'case.links': 'Proje bağlantıları',
      'case.architecture': 'Sistem Mimarisi',
      'case.problemTitle': 'Çözülen En Zor Mühendislik Problemi',
      'lightbox.close': 'Görseli kapat',
      'a11y.home': 'Ana sayfa',
      'a11y.lang': 'Dil seçici',
      'a11y.theme': 'Tema değiştir',
      'a11y.menu': 'Menüyü aç/kapat',
      'a11y.scroll': 'Aşağı kaydır',
      'a11y.preview': 'Görsel önizlemesi',
      'a11y.top': 'Yukarı çık',
      'case.zoom': 'Görseli büyüt',

      'exp.kicker': '02 — Deneyim',
      'exp.title': 'Uçtan uca geliştirme · <span class="accent">backend\'den mobile</span>.',
      'exp.role.intern': 'Yazılım Stajyeri',
      'exp.role.dev': 'Yazılım Mühendisi',
      'exp.role.afinitem': 'Yazılım Geliştirici',
      'exp.role.gdg': 'Proje Koordinatörü · Core Team',
      'date.mar2026now': 'Mart 2026 — Haziran 2026',
      'date.jun2026now': 'Haziran 2026 — Ekim 2026',
      'date.oct2025now': 'Ekim 2025 — Haziran 2026',

      /* --- experience items --- */
      'exp.merzigo.loc': 'İstanbul · Uzaktan · Yazılım Stajyeri',
      'exp.merzigo.company': 'Merzigo',
      'exp.merzigo.intern.desc': 'Staj döneminin ilk haftalarından itibaren üretim seviyesinde sorumluluk alarak tam zamanlı geliştirici görevlerini üstlendim ve Haziran ayında kadroya geçiş yaptım. .NET 8, C# ve PostgreSQL ile Clean Architecture ve CQRS prensiplerine uygun intranet servislerinin backend omurgasını geliştirdim. Ocelot API Gateway üzerinde çoklu ortam yönlendirmelerini, SuccessFactors API entegrasyonundaki asenkron veri akışlarını, EF Core 8 migration süreçlerini ve rol bazlı yetkilendirme / TreeView filtreleme senaryolarını yönettim. Azure DevOps, Pull Request ve StyleCop disiplinleriyle temiz, bakımı kolay kod üretimine katkı sağladım.',
      'exp.merzigo.dev.desc': 'Helpdesk ve kurumsal operasyon platformlarında state-machine tabanlı onay akışları, denetim izi mimarisi, event-driven bildirimler ve kategori bazlı görev atama mekanizmaları geliştirdim. React, TypeScript ve modern frontend pratikleriyle React Query, Redux, React Hook Form, i18n, Ant Design ve Tailwind CSS kullanarak yeniden kullanılabilir arayüzler ürettim; legacy JS/JSX ekranlarını TSX\'e taşıdım, güvenli dosya yükleme akışlarını kurguladım ve URL tabanlı filtreleme, arama ve sayfalama yapılarıyla kullanıcı deneyimini güçlendirdim. Cloudflare R2 / S3 presigned URL ile büyük dosya aktarım bant genişliğini optimize ettim ve Claude Code + MCP + Agentic AI iş akışlarını geliştirme süreçlerine entegre ettim.',
      'exp.merzigo.dev.loc': 'İstanbul · Uzaktan · Tam Zamanlı',
      'exp.merzigo.dev.company': 'Merzigo',
      'exp.afinitem.loc': 'İstanbul · Ofiste · Yarı Zamanlı',
      'exp.afinitem.company': 'Afinitem LLC',
      'exp.afinitem.desc': 'Hızlı tempolu bir start-up ortamında; Kura platformu (FastAPI + React Native + Web), otonom WhatsApp CRM asistanı (n8n + OpenAI + Supabase) ve otonom YouTube içerik fabrikası (n8n + Gemini) olmak üzere üç farklı ürünün backend / API mimarisini ve mobil deneyimini uçtan uca geliştirdim.',
      'exp.cb.date': 'Temmuz 2025 — Eylül 2025',
      'exp.cb.loc': 'Ankara · Ofiste · Tam Zamanlı',
      'exp.cb.company': 'T.C. İletişim Başkanlığı — Bilgi İşlem Dairesi',
      'exp.cb.desc': 'React, TypeScript ve Node.js kullanarak kurumsal ihtiyaçlara yönelik, ölçeklenebilir web uygulamaları geliştirdim. Rol tabanlı yetkilendirme, kimlik doğrulama ve güvenli veri işleme süreçleri üzerinde çalıştım. Dosya işleme, veri dönüştürme ve otomasyon odaklı yardımcı araçlar tasarlayıp sistemlere entegre ettim.',
      'exp.gdg.date': 'Ekim 2024 — Haziran 2025',
      'exp.gdg.loc': 'İstinye Üniversitesi',
      'exp.gdg.company': 'Google Developer Groups on Campus · İstinye Üniversitesi',
      'exp.gdg.desc': 'SQL ve AI odaklı teknik etkinlikleri organize ettim; TechNova Zirvesi organizasyon ekibinde görev aldım.',
      'exp.bogazici.date': 'Ağustos 2024 — Eylül 2024',
      'exp.bogazici.loc': 'Boğaziçi Üniversitesi × AVD Consultancy',
      'exp.bogazici.company': 'Boğaziçi Üniversitesi · Feed Forward Talent',
      'exp.bogazici.desc': 'AI destekli KPI hesaplama ve analiz süreçlerine ekip içinde katkı sağladım. Streamlit tabanlı kullanıcı arayüzü, Altair / Pandas / SQLite ile veri işleme ve raporlama çalışmalarında görev aldım.',
      'exp.chip.securedata': 'Güvenli Veri İşleme',
      'exp.chip.pm': 'Proje Yönetimi',
      'exp.chip.event': 'Etkinlik Organizasyonu',
      'exp.chip.content': 'İçerik Üretimi',

      'skills.kicker': '03 — Yetenekler',
      'skills.title': 'Kullandığım <span class="accent">teknoloji ve ürün geliştirme yığını</span>.',
      'skills.cat.langs': 'Diller',
      'skills.cat.frontend': 'Frontend & Mobil',
      'skills.cat.backend': 'Backend',
      'skills.cat.db': 'Veritabanı & Cache',
      'skills.cat.ai': 'AI & Veri',
      'skills.cat.arch': 'Mimari & DevOps',
      'skills.langs': 'Diller:',
      'skills.lang.tr': '<strong>Türkçe</strong> · Ana dil',
      'skills.lang.en': '<strong>İngilizce</strong> · B2',
      'skills.lang.de': '<strong>Almanca</strong> · A1',

      'proj.kicker': '04 — Projeler',
      'proj.title': 'Öne çıkan projeler · <span class="accent">ürün, kurumsal, derin teknoloji</span>.',
      'proj.lede': 'Faz 01: üretime çıkan ürünler · Faz 02: kurumsal mimari · Faz 03: AI otomasyonu ve veri işleme.',
      'proj.disclaimer': '<strong>Not:</strong> Aşağıda listelenen projelerin bir kısmı ticari ürün (SaaS) statüsünde olduğundan veya kamu/kurumsal gizlilik sözleşmeleri (NDA) gereğince kapalı kaynaktır. Mimarilerini detaylıca dokümante ettiğim açık kaynaklı projelerimi ve kodlama pratiklerimi incelemek isterseniz, <a href="https://github.com/muhammedesatdemir" target="_blank" rel="noopener">GitHub profilimi</a> ziyaret edebilirsiniz.',

      'minor.title': 'Diğer Çalışmalar',
      'minor.lede': 'Ürün geliştirmeden kurumsal otomasyona uzanan, farklı problem alanları için inşa ettiğim çözümler.',
      'minor.cat.fullstack': 'Full-Stack Uygulamalar',
      'minor.cat.tooling': 'Kurumsal Araç Geliştirme',
      'minor.cat.toolingSub': '· T.C. İletişim Başkanlığı',
      'minor.cat.toolingHint': '(10 araç · göster)',

      'edu.kicker': '05 — Eğitim & Sertifikalar',
      'edu.title': 'Akademik temel ve <span class="accent">sürekli öğrenme</span>.',
      'edu.col.education': 'Eğitim',
      'edu.col.certs': 'Sertifikalar & Programlar',

      /* --- education items --- */
      'edu.isu.name': 'İstinye Üniversitesi',
      'edu.isu.role': 'Lisans · Yazılım Mühendisliği',
      'edu.isu.meta': '2022 — Haziran 2026 (Mezun) <br> AGNO: <strong>3.62 / 4.00</strong>',
      'edu.aia.name': 'Yapay Zeka ve Teknoloji Akademisi',
      'edu.aia.role': 'Bursiyer Programı · Yapay Zeka',
      'edu.aia.meta': 'T.C. Sanayi ve Teknoloji Bakanlığı · Google · T3 · Girişimcilik Vakfı<br>Aralık 2025 — Eylül 2026',
      'edu.das.name': 'Veri Analizi Okulu',
      'edu.das.role': 'Yapay Zeka ve Makine Öğrenmesi Modülü',
      'edu.das.meta': 'YÖK · Marmara Üni. (NSAE) · ODTÜ · İTÜ · Boğaziçi<br>Ekim 2025 — Haziran 2026',

      /* --- certificate group titles --- */
      'edu.cert.grp.tech': 'AI & Teknik',
      'edu.cert.grp.biz': 'Ürün, Proje Yönetimi & İş',
      'edu.cert.grp.lead': 'Liderlik & İletişim',

      /* --- certificates --- */
      'cert.mcp': '<strong>AI Agent Geliştirme ve MCP Temelleri</strong><em>Siber Kulüpler Birliği · 2026</em>',
      'cert.idap': '<strong>Certificate of Participation: 10th International Artificial Intelligence and Data Processing Symposium (IDAP\'26)</strong><em>İnönü Üniversitesi · IEEE · 2026</em>',
      'cert.roketsan1': '<strong>LEVEL UP AI | ROKETSAN Yapay Zekâ Hackathonu - AI Workshop</strong><em>Coderspace · 2026</em>',
      'cert.foundations': '<strong>Foundations: Data, Data, Everywhere</strong><em>Google · Coursera · 2026</em>',
      'cert.webdev': '<strong>Web Uygulamaları Geliştirme Eğitimi</strong><em>Yapay Zeka ve Teknoloji Akademisi · 2026</em>',
      'cert.promptpro': '<strong>Start Writing Prompts like a Pro</strong><em>Google · 2026</em>',
      'cert.garanti': '<strong>Garanti BBVA — Teknoloji Serisi (GenAI · ML · Prompt)</strong><em>Coderspace · 2025</em>',
      'cert.clouddevops': '<strong>Cloud & DevOps MiniCamp</strong><em>Globally Check · 2025</em>',
      'cert.devsecops': '<strong>DevSecOps Eğitimi — 2025 Siber Yaz Kampı</strong><em>Siber Kulüpler Birliği · 2025</em>',
      'cert.ttt': '<strong>Train the Trainer: AI & ML on Google Cloud</strong><em>Google for Developers · 2024</em>',
      'cert.entrep': '<strong>Temel Girişimcilik Eğitimi</strong><em>Yapay Zeka ve Teknoloji Akademisi · 2026</em>',
      'cert.finance': '<strong>Girişimciler için Finans Eğitimi</strong><em>Yapay Zeka ve Teknoloji Akademisi · 2026</em>',
      'cert.law': '<strong>Girişimciler için Hukuk Eğitimi</strong><em>Yapay Zeka ve Teknoloji Akademisi · 2026</em>',
      'cert.hr': '<strong>Girişimciler için İK Eğitimi</strong><em>Yapay Zeka ve Teknoloji Akademisi · 2026</em>',
      'cert.gpm': '<strong>Google Proje Yönetimi Professional Certificate</strong><em>Google · 2026</em><small>5 Uzmanlık Modülü: Temeller, Planlama, Yürütme, Çevik Yönetim, Uygulama</small>',
      'cert.leadership': '<strong>Temel Liderlik Programı</strong><em>BireBir İnsan Akademisi · 2026</em>',
      'cert.technova': '<strong>TechNova Zirvesi Organizasyon Sertifikası</strong><em>GDG on Campus İstinye · 2025</em>',

      'ref.kicker': '06 — Referanslar',
      'ref.title': 'Birlikte çalıştığım <span class="accent">değerli isimler</span>.',
      'ref.lede': 'Staj ve proje süreçlerinde birlikte çalıştığım; teknik yönümü, teslim disiplinimi ve çalışma biçimimi şekillendiren ekip liderleri ve mentorlar. İletişim bilgileri talep üzerine paylaşılır.',
      'ref.ba.role': 'Bilgi İşlem Daire Başkanı · T.C. İletişim Başkanlığı',
      'ref.ba.meta': 'Öğretim Görevlisi · Ankara & Gazi Üniversitesi',
      'ref.ba.ctx': 'Cumhurbaşkanlığı İletişim Başkanlığı Bilgi İşlem Dairesi stajı süresince doğrudan yönetiminde kurumsal yazılım projelerinde görev aldım.',
      'ref.iy.role': 'Teknoloji Ekibi Lideri (CTO) · Merzigo',
      'ref.iy.meta': 'Öğretim Üyesi · İstinye Üniversitesi',
      'ref.iy.ctx': 'Merzigo\'daki .NET 8 · Clean Architecture · CQRS odaklı stajımın teknik liderliğini geçmişte yürüttü.',
      'ref.on.role': 'Genel Müdür · Afinitem',
      'ref.on.meta': 'Yazılım Mühendisi',
      'ref.on.ctx': 'Afinitem\'deki start-up çevikliği içinde ürün odaklı mühendislik vizyonunu kendisinden edindim.',
      'ref.gizem.name': 'Gizem Merve Cifgüvercin',
      'ref.gizem.role': 'Geliştirici Ekibi Lideri · Merzigo',
      'ref.gizem.meta': 'Software Development Lead',
      'ref.gizem.ctx': 'Merzigo\'daki backend akışlarında, servis tasarımında ve ekip içi teknik önceliklendirme süreçlerinde yön verici katkı sağladı; geliştirme disiplinimi ve karar alma refleksimi güçlendirdi.',
      'ref.tolga.name': 'Tolga Kurtuluş',
      'ref.tolga.role': 'Frontend Ekibi Lideri · Merzigo',
      'ref.tolga.meta': 'Frontend Lead',
      'ref.tolga.ctx': 'Frontend tarafındaki akış, component mimarisi ve kullanıcı deneyimi kararlarında birlikte çalıştığım; arayüz geliştirme yaklaşımıma doğrudan katkı sunan ekip lideri oldu.',
      'ref.note': 'Referans iletişim bilgileri başvuru sürecinde talep üzerine paylaşılır.',

      'contact.kicker': '07 — İletişim',
      'contact.title': 'Birlikte çalışalım mı? <span class="accent">Açığım.</span>',
      'contact.lede': 'Tam zamanlı roller, freelance çalışmalar ve teknik işbirlikleri için en hızlı iletişim kanalı e-postadır.',
      'contact.label.email': 'E-posta',

      'footer.copy': '© <span id="year"></span> Muhammed Esat Demir. Tüm hakları saklıdır.',
      'footer.built': 'İstanbul, Türkiye',

      /* --- Full-Stack minor cards --- */
      'fs.intranet.name': 'Kurumsal İntranet Platformu',
      'fs.intranet.desc': 'Merzigo · .NET 8 + PostgreSQL · Clean Architecture / CQRS mikroservis ekibinde geliştirici olarak; Ocelot API Gateway route\'ları, SuccessFactors API entegrasyonu, EF Core 8 ve Rol Yönetimi (RBAC + Treeview filtreleme) backend süreçlerine katkı verdim.',
      'fs.ocr.name': 'Akıllı OCR Sistemi',
      'fs.ocr.desc': 'TensorFlow / Keras ile eğitilmiş derin öğrenme modeli + OpenCV görüntü işleme (binarizasyon, contour detection, gürültü azaltma) · Flask Web-OCR arayüzü ile görüntüden anlamlı metin ayıklama.',
      'fs.castlyo.name': 'Castlyo Platform',
      'fs.castlyo.desc': 'Next.js 14 + NestJS + Drizzle ORM + Redis + Docker · monorepo mimarisiyle geliştirdiğim, casting ve yetenek eşleştirme platformu.',
      'fs.insaat.name': 'İnşaat Yönetim Sistemi',
      'fs.insaat.desc': 'Flask + MySQL · token tabanlı güvenlik, otomatik PDF raporlama, kaynak yönetimi.',
      'fs.imza.name': 'Kurum İçi Belge İmza Süreci Yönetim Sistemi',
      'fs.imza.desc': 'T.C. İletişim Başkanlığı · Node.js + Express + MySQL + React · dinamik imza sırası, JWT rol tabanlı yetkilendirme, PDF önizleme ve e-posta bildirimleri ile dijital imza iş akışı.',
      'fs.evrak.name': 'Evrak Takip Sistemi',
      'fs.evrak.desc': 'T.C. İletişim Başkanlığı · Flask + MySQL tabanlı full-stack evrak yönetimi · evrak yaşam döngüsü (kayıt → onay / red / iade), RBAC ve istatistik dashboard\'u.',
      'fs.kpi.name': 'AI Destekli KPI Asistanı',
      'fs.kpi.desc': 'Gemini API + Streamlit · şirket verilerini analiz edip görsel KPI önerileri sunar.',
      'fs.tts.name': 'AI Tabanlı Seslendirme Aracı',
      'fs.tts.desc': 'Gemini Generative AI ile çoklu ses seçeneği ve dinamik dosya yönetimi sunan TTS uygulaması.',

      /* --- Corporate tooling --- */
      'tool.textcleaner.name': 'Metin Temizleyici / Standardlaştırıcı',
      'tool.textcleaner.desc': 'Veri kalitesi için Türkçe-duyarlı metin normalize aracı · Tkinter GUI, kurumsal kimlik paleti.',
      'tool.locker.name': 'Salt Okunur Belge Kilitleyici',
      'tool.locker.desc': '.docx ve .xlsx dosyalarını parola korumalı salt okunur sürümlere dönüştüren masaüstü aracı.',
      'tool.masking.name': 'Kişisel Veri Maskeleme Aracı',
      'tool.masking.desc': 'TXT / PDF / DOCX\'te TCKN, IBAN, telefon, e-posta tespiti ve PDF redaction (karartma).',
      'tool.videologo.name': 'Video Logo & İçerik Ekleme Aracı',
      'tool.videologo.desc': 'MoviePy + PIL · kurumsal videolara otomatik logo, tarih ve başlık ekleme; ses korumalı.',
      'tool.survey.name': 'Anket Sonuç Analizcisi',
      'tool.survey.desc': 'Excel / CSV\'den otomatik istatistiksel analiz · dinamik Bar / Pie grafik, Excel + PNG dışa aktarım.',
      'tool.xmljson.name': 'XML / JSON Veri Dönüştürücü',
      'tool.xmljson.desc': 'Kurumlar arası veri alışverişi için XML ve JSON dosyalarını CSV / Excel\'e dönüştüren GUI aracı.',
      'tool.pdfsplitter.name': 'PDF Ayrıştırıcı',
      'tool.pdfsplitter.desc': 'GUI ile sayfa aralığı seçip yeni PDF üretme aracı · orijinal dosya bozulmadan çıktı üretir.',
      'tool.scheduler.name': 'Zamanlayıcı / Hatırlatıcı',
      'tool.scheduler.desc': 'Sistem tepsisi ikonuyla çalışan; zamanlanmış görevler, sesli + görsel bildirim, JSON kalıcılık.',
      'tool.barcode.name': 'Barkod Oluşturucu',
      'tool.barcode.desc': 'CLI üzerinden EAN13 / Code128 / ISBN13 destekli PNG barkod üretici.',
      'tool.docconverter.name': 'Belge / PDF Dönüştürücü',
      'tool.docconverter.desc': 'Word, Excel, PowerPoint ve görselleri PDF\'e dönüştüren Flask + Tailwind tabanlı araç.'
    },
    en: {
      'skip': 'Skip to content',
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.education': 'Education',
      'nav.references': 'References',
      'nav.contact': 'Contact',

      'hero.badge': 'Software Engineer · Open to Full-Time Roles',
      'hero.role': 'Software Engineer · <span class="accent">Product, Backend & AI</span>',
      'hero.lede': 'I have shipped products across public, corporate, and start-up environments. I design scalable systems with Clean Architecture, React / React Native, FastAPI, and .NET 8; and multi-model AI workflows that combine Gemini, Whisper, and automation.',
      'hero.cta.projects': 'View Featured Projects',
      'hero.cta.contact': 'Get in Touch',
      'hero.meta.location': 'Istanbul, Türkiye',
      'hero.meta.edu': 'Istinye University · GPA 3.62',
      'hero.meta.work': 'Public · Corporate · Start-up',
      'hero.meta.availability': 'Open to full-time roles',

      'about.kicker': '01 — About',
      'about.title': 'I care more about <span class="accent">product impact</span> than writing code for its own sake.',
      'about.p1': 'I\'m a Software Engineer who has delivered live systems end to end across public sector (T.C. Presidential Communications), corporate (Merzigo), and start-up (Afinitem) environments, spanning backend, frontend, and mobile.',
      'about.availability': '<strong>Current status:</strong> I completed my Software Engineering degree in June 2026 and am open to <strong>full-time</strong> roles.',
      'about.p2': 'On the corporate side, I build services with <strong>.NET 8, Clean Architecture, CQRS, and Ocelot</strong>; production-grade interfaces with <strong>React, React Native, TypeScript, React Query, Redux, and React Hook Form</strong>. I also design scalable workflows with <strong>FastAPI, PostgreSQL, Azure DevOps, and GitHub Actions</strong>, and fault-tolerant AI automations with <strong>Gemini, Whisper, OpenAI, and n8n</strong>.',
      'about.stat.gpa': 'GPA · 4.00',
      'about.stat.intern': 'Ecosystems<br><em class="stat__sub">Public · Corporate · Start-up</em>',
      'about.stat.shipped': 'Production Systems',
      'about.stat.certs': 'Patent & IEEE Publication<br><em class="stat__sub">Patent No: 2026/001506 · <a href="https://ieeexplore.ieee.org/document/11727897" target="_blank" rel="noopener">IEEE Xplore: 11727897</a></em>',

      'filter.all': 'All',
      'filter.live': 'Live Products',
      'filter.mobile': 'Mobile',
      'filter.enterprise': '.NET & Enterprise',
      'filter.ai': 'AI & Automation',
      'filters.label': 'Project filters',
      'bento.live': 'Live Product · Web + Mobile',
      'bento.kura.eyebrow': 'Afinitem · Product',
      'bento.merzigo': 'Merzigo · Enterprise Engineering',
      'bento.research': 'R&D · Hotel Sentiment Analysis + XAI',
      'bento.badge.kura': 'Commercial Product · Private Repo',
      'bento.badge.closed': 'Commercial Product · Closed Source',
      'bento.badge.private': 'Commercial Product · Private Repo',
      'bento.badge.rd': 'R&D · Open Source',
      'bento.badge.nda': 'Enterprise · Closed Source (NDA)',
      'bento.badge.public': 'Public Sector · Internal Use',
      'bento.aria.derbygoal': 'Explore DerbyGoal architecture',
      'bento.aria.derbygoal.visual': 'Open DerbyGoal image',
      'bento.aria.startmetrics': 'Explore StartMetrics architecture',
      'bento.aria.startmetrics.visual': 'Open StartMetrics image',
      'bento.aria.vardiya-plani': 'Explore Shift Planner architecture',
      'bento.aria.vardiya-plani.visual': 'Open Shift Planner image',
      'bento.aria.kura': 'Explore Kura architecture',
      'bento.aria.nasavior': 'Explore the Nasavior project',
      'bento.aria.patent-ieee': 'Explore the patent and IEEE publication',
      'bento.aria.whatsapp-crm': 'WhatsApp CRM case study',
      'bento.aria.youtube-automation': 'Explore the YouTube content automation',
      'bento.aria.script-to-sub': 'Explore Script-to-Sub architecture',
      'bento.aria.merzigo-enterprise': 'Explore the enterprise system architecture',
      'bento.aria.social-aid': 'Social Assistance Tracking System case study',
      'bento.aria.belgem': 'Belgem WYSIWYG editor case study',
      'bento.alt.derbygoal': 'DerbyGoal mobile game screen',
      'bento.alt.startmetrics': 'StartMetrics product and analysis dashboard',
      'bento.alt.vardiya-plani': 'Shift Planner mobile calendar screen',
      'bento.alt.kura': 'Kura clean mobile placement screen',
      'bento.alt.nasavior': 'Nasavior Mission Control ISS 0g combustion analysis',
      'bento.alt.whatsapp-automation': 'Masked WhatsApp CRM screen for a corporate client',
      'bento.alt.youtube-automation': 'YouTube automation workflow',
      'bento.alt.script-to-sub': 'Script-to-Sub subtitle application',
      'bento.m.orchestration': 'Orchestration',
      'bento.m.assistant': 'Assistant',
      'bento.m.crmdata': 'CRM data',
      'bento.m.verticalvideo': 'vertical video',
      'bento.m.story': 'story',
      'bento.m.render': 'render',
      'bento.m.geminifallback': 'Gemini fallback',
      'bento.m.audio': 'audio',
      'bento.m.api': 'API',
      'bento.m.rest': 'REST',
      'bento.m.access': 'access',
      'bento.m.externaldeps': 'external deps',
      'bento.m.clientside': 'client-side',
      'bento.m.editor': 'editor',
      'bento.preview': 'Web Preview',
      'bento.aria.orbacle': 'Explore Orbacle architecture',
      'bento.alt.orbacle': 'Orbacle mobile crystal ball screen',
      'bento.orbacle.eyebrow': 'Mobile Product · iOS + Android',
      'bento.orbacle.summary': 'A fully offline mystical divination app built with Expo SDK 54 and strict TypeScript. Layered, Reanimated-driven crystal ball, TR/EN interface and local history.',
      'bento.m.sdk': 'SDK',
      'bento.m.bilingual': 'bilingual',
      'bento.m.offline': 'offline',
      'bento.badge.soon': 'Coming Soon · Mobile',
      'bento.open': 'Explore Architecture',
      'bento.web': 'Open Website',
      'bento.play': 'Google Play',
      'bento.liveLink': 'Open Live Product',
      'bento.ieee': 'View on IEEE Xplore',
      'bento.repo': 'GitHub Repo',
      'bento.nasa': 'NASA Space Apps',
      'bento.liveApp': 'Open Live App',
      'bento.local': 'Local application preview',
      'bento.derby.summary': 'Ten game modes built on a verified dataset of 8,912 players and 6,240 clubs. Server-authoritative, cheat-resistant multiplayer runs on Ably hybrid push and Neon Postgres, with a deterministic seedable-PRNG game engine.',
      'bento.derby.tag1': 'Ably Hybrid Push',
      'bento.derby.tag2': 'Seedable PRNG Engine',
      'bento.derby.metric1': 'players',
      'bento.derby.metric2': 'game modes',
      'bento.derby.metric3': 'online modes',
      'bento.startmetrics.summary': '40% rules and ML: leakage-free Random Forest trained on 50,000 startup records (0.9305 ROC-AUC). 60% GPT-4o hybrid decision engine with PDF certification.',
      'bento.startmetrics.metric1': 'startup records',
      'bento.startmetrics.metric3': 'hybrid engine',
      'bento.shift.title': 'Shift Planner',
      'bento.shift.summary': 'A local-first shift planner that works without a network connection.',
      'bento.shift.metric1': 'offline-first',
      'bento.shift.metric2': 'export',
      'bento.shift.metric3': 'tested',
      'bento.kura.summary': 'Cascading placement and monorepo architecture for family-medicine assignments.',
      'bento.kura.metric1': 'app packages',
      'bento.kura.metric2': 'monorepo',
      'bento.kura.metric3': 'FastAPI',
      'bento.nasavior.summary': 'NASA Space Apps 2026 Galactic Problem Solver: a fire-safety atlas for 26 microgravity combustion experiments across ISS/Moon/Mars, with Rank-BM25 cited search and 98 pytest validation tests.',
      'bento.nasavior.metric1': 'NASA experiments',
      'bento.nasavior.metric2': 'measurements',
      'bento.nasavior.metric3': 'tests',
      'bento.patent.title': 'Patent & IEEE Xplore — Turkish Hotel Review Sentiment & XAI',
      'bento.patent.summary': 'BERTurk and LIME/SHAP explainable AI for Turkish hotel-review sentiment analysis and fake-review detection. Official patent application no. 2026/001506.',
      'bento.patent.metric1': 'patent no.',
      'bento.patent.metric3': 'publication',
      'bento.whatsapp.title': 'Autonomous WhatsApp CRM & Sales Assistant · Afinitem',
      'bento.whatsapp.summary': 'An n8n + OpenAI + Supabase workflow designed to ground conditional sales steps in verified CRM data and avoid hallucinations.',
      'bento.video.summary': 'End-to-end 9:16 vertical video automation with Gemini 2.5 Flash, FLUX.1 Schnell, InsightFace, and MoviePy.',
      'bento.script.title': 'Script-to-Sub — Dual-Mode Turkish Subtitle Orchestration',
      'bento.script.summary': 'Turkish subtitle generation with faster-whisper, Demucs v4, a 3×3 Gemini Flash fallback matrix, and FFmpeg libass.',
      'bento.enterprise.title': 'YouTube Channel Management API & Operations Platform',
      'bento.enterprise.summary': '.NET 8, Clean Architecture, CQRS, Ocelot API Gateway, Cloudflare R2/S3 presigned URLs, and state-machine approval workflows.',
      'bento.enterprise.metric2': 'presigned upload',
      'bento.enterprise.metric3': 'architecture',
      'bento.social.title': 'Social Assistance Tracking System · T.C. Presidential Communications',
      'bento.social.summary': 'An RBAC-based application lifecycle and internal tracking platform built with Django 5, DRF, and React 18.',
      'bento.belgem.title': 'Belgem · Secure Client-Side WYSIWYG Editor',
      'bento.belgem.summary': 'A dependency-free Vanilla JS document editor for T.C. Presidential Communications, designed around institutional data security.',
      'bento.script.metric2': 'processing modes',
      'bento.video.title': 'YouTube Content Factory — Video Production Pipeline',
      'cert.featured': 'Selected Highlights',
      'cert.archive': 'View Other Certificates (10)',
      'cert.nasa': '<strong>NASA Space Apps Challenge 2026 — Galactic Problem Solver</strong><em>Nasavior · NASA</em>',
      'case.close': 'Close case study',
      'case.previous': 'Previous screenshot',
      'case.next': 'Next screenshot',
      'case.screenshots': 'Project screenshots',
      'case.links': 'Project links',
      'case.architecture': 'System Architecture',
      'case.problemTitle': 'The Hardest Engineering Problem Solved',
      'lightbox.close': 'Close image',
      'a11y.home': 'Home',
      'a11y.lang': 'Language selector',
      'a11y.theme': 'Toggle theme',
      'a11y.menu': 'Open/close menu',
      'a11y.scroll': 'Scroll down',
      'a11y.preview': 'Image preview',
      'a11y.top': 'Back to top',
      'case.zoom': 'Enlarge image',

      'exp.kicker': '02 — Experience',
      'exp.title': 'End-to-end development · <span class="accent">backend to mobile</span>.',
      'exp.role.intern': 'Software Intern',
      'exp.role.dev': 'Software Engineer',
      'exp.role.afinitem': 'Software Developer',
      'exp.role.gdg': 'Project Coordinator · Core Team',
      'date.mar2026now': 'Mar 2026 — Jun 2026',
      'date.jun2026now': 'Jun 2026 — Oct 2026',
      'date.oct2025now': 'Oct 2025 — Jun 2026',

      /* --- experience items --- */
      'exp.merzigo.loc': 'Istanbul · Remote · Software Intern',
      'exp.merzigo.company': 'Merzigo',
      'exp.merzigo.intern.desc': 'From the first weeks of my internship, I took production-level ownership, performed full-time developer responsibilities, and transitioned to a full-time role in June. I built the backend backbone of intranet services with .NET 8, C#, and PostgreSQL under Clean Architecture and CQRS. On Ocelot API Gateway, I managed multi-environment routing, asynchronous data flows for SuccessFactors API integration, EF Core 8 migration processes, and role-based authorization / TreeView filtering scenarios. I also contributed to clean, maintainable code delivery through Azure DevOps, pull requests, and StyleCop discipline.',
      'exp.merzigo.dev.desc': 'I worked on helpdesk and corporate operations platforms, building state-machine-based approval flows, audit-trail architecture, event-driven notifications, and category-based task assignment mechanisms. Using React, TypeScript, and modern frontend practices, I delivered reusable interfaces with React Query, Redux, React Hook Form, i18n, Ant Design, and Tailwind CSS; migrated legacy JS/JSX screens to TSX; designed secure file-upload flows; and strengthened the user experience with URL-based filtering, search, and pagination. I optimized bandwidth for large-file transfers with Cloudflare R2 / S3 presigned URLs and integrated Claude Code + MCP + Agentic AI workflows into development.',
      'exp.merzigo.dev.loc': 'Istanbul · Remote · Full-time',
      'exp.merzigo.dev.company': 'Merzigo',
      'exp.afinitem.loc': 'Istanbul · On-site · Part-time',
      'exp.afinitem.company': 'Afinitem LLC',
      'exp.afinitem.desc': 'In a fast-paced start-up environment, I built the backend / API architecture and mobile experience of three different products end to end: the Kura platform (FastAPI + React Native + Web), an autonomous WhatsApp CRM assistant (n8n + OpenAI + Supabase), and an autonomous YouTube content factory (n8n + Gemini).',
      'exp.cb.date': 'Jul 2025 — Sep 2025',
      'exp.cb.loc': 'Ankara · On-site · Full-time',
      'exp.cb.company': 'T.C. Presidential Communications — IT Department',
      'exp.cb.desc': 'Built scalable web applications for corporate needs using React, TypeScript, and Node.js. Worked on role-based authorization, authentication, and secure data-processing flows. Designed and integrated file-processing, data-transformation, and automation-focused utility tools into the systems.',
      'exp.gdg.date': 'Oct 2024 — Jun 2025',
      'exp.gdg.loc': 'Istinye University',
      'exp.gdg.company': 'Google Developer Groups on Campus · Istinye University',
      'exp.gdg.desc': 'Organized SQL- and AI-focused technical events; served on the organizing team of the TechNova Summit.',
      'exp.bogazici.date': 'Aug 2024 — Sep 2024',
      'exp.bogazici.loc': 'Boğaziçi University × AVD Consultancy',
      'exp.bogazici.company': 'Boğaziçi University · Feed Forward Talent',
      'exp.bogazici.desc': 'Contributed within the team to AI-powered KPI computation and analysis processes. Worked on a Streamlit-based user interface and on data-processing and reporting with Altair / Pandas / SQLite.',
      'exp.chip.securedata': 'Secure Data Processing',
      'exp.chip.pm': 'Project Management',
      'exp.chip.event': 'Event Organization',
      'exp.chip.content': 'Content Creation',

      'skills.kicker': '03 — Skills',
      'skills.title': 'My <span class="accent">technology and product development stack</span>.',
      'skills.cat.langs': 'Languages',
      'skills.cat.frontend': 'Frontend & Mobile',
      'skills.cat.backend': 'Backend',
      'skills.cat.db': 'Database & Cache',
      'skills.cat.ai': 'AI & Data',
      'skills.cat.arch': 'Architecture & DevOps',
      'skills.langs': 'Languages:',
      'skills.lang.tr': '<strong>Turkish</strong> · Native',
      'skills.lang.en': '<strong>English</strong> · B2',
      'skills.lang.de': '<strong>German</strong> · A1',

      'proj.kicker': '04 — Projects',
      'proj.title': 'Featured work · <span class="accent">product, corporate, deep tech</span>.',
      'proj.lede': 'Phase 01: production systems · Phase 02: corporate architecture · Phase 03: AI automation and data processing.',
      'proj.disclaimer': '<strong>Note:</strong> Some of the projects below are closed-source due to their status as commercial products (SaaS) or corporate/public-sector non-disclosure agreements (NDAs). To explore my open-source work and coding practices — where I\'ve documented architectures in detail — please visit my <a href="https://github.com/muhammedesatdemir" target="_blank" rel="noopener">GitHub profile</a>.',

      'minor.title': 'Other Work',
      'minor.lede': 'Solutions I\'ve built across product delivery and corporate automation for a wide range of problem spaces.',
      'minor.cat.fullstack': 'Full-Stack Applications',
      'minor.cat.tooling': 'Corporate Tooling',
      'minor.cat.toolingSub': '· T.C. Presidential Communications',
      'minor.cat.toolingHint': '(10 tools · show)',

      'edu.kicker': '05 — Education & Certificates',
      'edu.title': 'Academic foundation and <span class="accent">continuous learning</span>.',
      'edu.col.education': 'Education',
      'edu.col.certs': 'Certificates & Programs',

      /* --- education items --- */
      'edu.isu.name': 'Istinye University',
      'edu.isu.role': 'B.Sc. · Software Engineering',
      'edu.isu.meta': '2022 — Jun 2026 (Graduated) <br> GPA: <strong>3.62 / 4.00</strong>',
      'edu.aia.name': 'AI & Technology Academy',
      'edu.aia.role': 'Scholarship Program · Artificial Intelligence',
      'edu.aia.meta': 'Ministry of Industry and Technology · Google · T3 · Entrepreneurship Foundation<br>Dec 2025 — Sep 2026',
      'edu.das.name': 'Data Analysis School',
      'edu.das.role': 'AI & Machine Learning Module',
      'edu.das.meta': 'YÖK (CoHE) · Marmara Univ. (NSAE) · METU · ITU · Boğaziçi<br>Oct 2025 — Jun 2026',

      /* --- certificate group titles --- */
      'edu.cert.grp.tech': 'AI & Technical',
      'edu.cert.grp.biz': 'Product, Project Management & Business',
      'edu.cert.grp.lead': 'Leadership & Communication',

      /* --- certificates --- */
      'cert.mcp': '<strong>AI Agent Development & MCP Fundamentals</strong><em>Cyber Clubs Association · 2026</em>',
      'cert.idap': '<strong>Certificate of Participation: 10th International Artificial Intelligence and Data Processing Symposium (IDAP\'26)</strong><em>Inönü University · IEEE · 2026</em>',
      'cert.roketsan1': '<strong>LEVEL UP AI | ROKETSAN AI Hackathon - AI Workshop</strong><em>Coderspace · 2026</em>',
      'cert.foundations': '<strong>Foundations: Data, Data, Everywhere</strong><em>Google · Coursera · 2026</em>',
      'cert.webdev': '<strong>Web Application Development Training</strong><em>AI & Technology Academy · 2026</em>',
      'cert.promptpro': '<strong>Start Writing Prompts like a Pro</strong><em>Google · 2026</em>',
      'cert.garanti': '<strong>Garanti BBVA — Technology Series (GenAI · ML · Prompt)</strong><em>Coderspace · 2025</em>',
      'cert.clouddevops': '<strong>Cloud & DevOps MiniCamp</strong><em>Globally Check · 2025</em>',
      'cert.devsecops': '<strong>DevSecOps Training — 2025 Cyber Summer Camp</strong><em>Cyber Clubs Association · 2025</em>',
      'cert.ttt': '<strong>Train the Trainer: AI & ML on Google Cloud</strong><em>Google for Developers · 2024</em>',
      'cert.entrep': '<strong>Fundamentals of Entrepreneurship</strong><em>AI & Technology Academy · 2026</em>',
      'cert.finance': '<strong>Finance for Entrepreneurs</strong><em>AI & Technology Academy · 2026</em>',
      'cert.law': '<strong>Law for Entrepreneurs</strong><em>AI & Technology Academy · 2026</em>',
      'cert.hr': '<strong>HR for Entrepreneurs</strong><em>AI & Technology Academy · 2026</em>',
      'cert.gpm': '<strong>Google Project Management Professional Certificate</strong><em>Google · 2026</em><small>5 Specialization Modules: Foundations, Planning, Execution, Agile, Applied Project</small>',
      'cert.leadership': '<strong>Fundamentals of Leadership Program</strong><em>BireBir Human Academy · 2026</em>',
      'cert.technova': '<strong>TechNova Summit Organization Certificate</strong><em>GDG on Campus Istinye · 2025</em>',

      'ref.kicker': '06 — References',
      'ref.title': 'People I\'ve <span class="accent">worked closely with</span>.',
      'ref.lede': 'Team leads and mentors I worked with during internships and projects — people who shaped my technical direction, delivery discipline, and working style. Contact details are available on request.',
      'ref.ba.role': 'IT Department Director · T.C. Presidential Communications',
      'ref.ba.meta': 'Lecturer · Ankara & Gazi University',
      'ref.ba.ctx': 'During my internship at the Presidential Communications IT Department, I worked on corporate software projects directly under his supervision.',
      'ref.iy.role': 'Tech Lead (CTO) · Merzigo',
      'ref.iy.meta': 'Lecturer · Istinye University',
      'ref.iy.ctx': 'He led the technical side of my Merzigo internship focused on .NET 8 · Clean Architecture · CQRS.',
      'ref.on.role': 'General Manager · Afinitem',
      'ref.on.meta': 'Software Engineer',
      'ref.on.ctx': 'At Afinitem, I\'ve absorbed his product-driven engineering vision within start-up agility.',
      'ref.gizem.name': 'Gizem Merve Cifgüvercin',
      'ref.gizem.role': 'Development Team Lead · Merzigo',
      'ref.gizem.meta': 'Software Development Lead',
      'ref.gizem.ctx': 'She had a guiding role in backend flows, service design, and technical prioritization at Merzigo; her leadership strengthened my development discipline and decision-making reflexes.',
      'ref.tolga.name': 'Tolga Kurtuluş',
      'ref.tolga.role': 'Frontend Team Lead · Merzigo',
      'ref.tolga.meta': 'Frontend Lead',
      'ref.tolga.ctx': 'I worked with him on frontend flows, component architecture, and user-experience decisions; he had a direct influence on the way I approach interface development.',
      'ref.note': 'Reference contact details will be shared upon request during the application process.',

      'contact.kicker': '07 — Contact',
      'contact.title': 'Want to work together? <span class="accent">I\'m open.</span>',
      'contact.lede': 'For full-time roles, freelance work, and technical collaboration, email is the fastest way to reach me.',
      'contact.label.email': 'Email',

      'footer.copy': '© <span id="year"></span> Muhammed Esat Demir. All rights reserved.',
      'footer.built': 'Istanbul, Türkiye',

      /* --- Full-Stack minor cards --- */
      'fs.intranet.name': 'Corporate Intranet Platform',
      'fs.intranet.desc': 'Merzigo · .NET 8 + PostgreSQL · As a developer on the Clean Architecture / CQRS microservice team, I contributed to backend processes including Ocelot API Gateway routes, SuccessFactors API integration, EF Core 8, and Role Management (RBAC + Treeview filtering).',
      'fs.ocr.name': 'Smart OCR System',
      'fs.ocr.desc': 'A deep learning model trained with TensorFlow / Keras + OpenCV image processing (binarization, contour detection, noise reduction) · extracting meaningful text from images via a Flask Web-OCR interface.',
      'fs.castlyo.name': 'Castlyo Platform',
      'fs.castlyo.desc': 'A casting and talent-matching platform I built with a Next.js 14 + NestJS + Drizzle ORM + Redis + Docker · monorepo architecture.',
      'fs.insaat.name': 'Construction Management System',
      'fs.insaat.desc': 'Flask + MySQL · token-based security, automatic PDF reporting, resource management.',
      'fs.imza.name': 'Internal Document Signing Workflow System',
      'fs.imza.desc': 'T.C. Presidential Communications · Node.js + Express + MySQL + React · a digital signing workflow with a dynamic signature order, JWT role-based access control, PDF preview, and email notifications.',
      'fs.evrak.name': 'Document Tracking System',
      'fs.evrak.desc': 'T.C. Presidential Communications · A full-stack document management system based on Flask + MySQL · document lifecycle (registration → approval / rejection / return), RBAC, and a statistics dashboard.',
      'fs.kpi.name': 'AI-Powered KPI Assistant',
      'fs.kpi.desc': 'Gemini API + Streamlit · analyzes company data and offers visual KPI recommendations.',
      'fs.tts.name': 'AI-Based Voiceover Tool',
      'fs.tts.desc': 'A TTS app offering multiple voice options and dynamic file management with Gemini Generative AI.',

      /* --- Corporate tooling --- */
      'tool.textcleaner.name': 'Text Cleaner / Standardizer',
      'tool.textcleaner.desc': 'A Turkish-aware text normalization tool for data quality · Tkinter GUI, corporate identity palette.',
      'tool.locker.name': 'Read-Only Document Locker',
      'tool.locker.desc': 'A desktop tool that converts .docx and .xlsx files into password-protected, read-only versions.',
      'tool.masking.name': 'Personal Data Masking Tool',
      'tool.masking.desc': 'Detection of national IDs, IBANs, phone numbers, and emails in TXT / PDF / DOCX, plus PDF redaction.',
      'tool.videologo.name': 'Video Logo & Overlay Tool',
      'tool.videologo.desc': 'MoviePy + PIL · automatically adds logos, dates, and titles to corporate videos; audio preserved.',
      'tool.survey.name': 'Survey Result Analyzer',
      'tool.survey.desc': 'Automatic statistical analysis from Excel / CSV · dynamic Bar / Pie charts, Excel + PNG export.',
      'tool.xmljson.name': 'XML / JSON Data Converter',
      'tool.xmljson.desc': 'A GUI tool that converts XML and JSON files to CSV / Excel for inter-agency data exchange.',
      'tool.pdfsplitter.name': 'PDF Splitter',
      'tool.pdfsplitter.desc': 'A tool to select a page range via GUI and produce a new PDF · outputs without corrupting the original file.',
      'tool.scheduler.name': 'Scheduler / Reminder',
      'tool.scheduler.desc': 'Runs with a system tray icon; scheduled tasks, audible + visual notifications, JSON persistence.',
      'tool.barcode.name': 'Barcode Generator',
      'tool.barcode.desc': 'A CLI PNG barcode generator supporting EAN13 / Code128 / ISBN13.',
      'tool.docconverter.name': 'Document / PDF Converter',
      'tool.docconverter.desc': 'A Flask + Tailwind tool that converts Word, Excel, PowerPoint, and images to PDF.'
    }
  };

  const projectCases = {
    'derbygoal': {
      images: ['assets/images/projects/derbygoal-01.webp', 'assets/images/projects/derbygoal-13.webp', 'assets/images/projects/derbygoal-03.webp'],
      links: [
        { href: 'https://derbygoal.com', label: { tr: 'Canlı web ürünü', en: 'Live web product' } },
        { href: 'https://play.google.com/store/apps/details?id=com.derbygoal.app', label: { tr: 'Google Play', en: 'Google Play' } }
      ],
      flow: {
        tr: ['Oyuncu|Hesap ve maç hamleleri', 'Saf TS motoru|Seed’li, deterministik state', 'Sunucu-otoriteli API|Atomik hamle doğrulama', 'Ably + Neon|Canlı yayın ve kalıcılık'],
        en: ['Player|Account and match actions', 'Pure TS engine|Seeded, deterministic state', 'Server-authoritative API|Atomic move validation', 'Ably + Neon|Realtime events and persistence']
      },
      copy: {
        tr: {
          eyebrow: 'Canlı Ürün · Next.js + TypeScript',
          title: 'DerbyGoal',
          summary: '8.912 oyuncu ve 6.240 kulüp verisi üzerinde 10 oyun modlu futbol kartı ve tahmin oyunu. Dokuz mod gerçek zamanlı, sunucu-otoriteli multiplayer olarak çalışır.',
          problem: 'Online maçlarda doğru cevabın istemciye erken sızmasını ve aynı anda gelen hamlelerin durumu bozmasını önlemek. Oyun motoru, atomik matchmaking, optimistic-lock sürüm kontrolü ve Ably push akışıyla hileye dayanıklı oturumlar tasarlandı.'
        },
        en: {
          eyebrow: 'Live Product · Next.js + TypeScript',
          title: 'DerbyGoal',
          summary: 'A football card and prediction game with 10 modes, built on data for 8,912 players and 6,240 clubs. Nine modes run as real-time, server-authoritative multiplayer.',
          problem: 'Preventing answers from leaking to clients before reveal and avoiding state corruption from concurrent moves. The game engine combines atomic matchmaking, optimistic-lock version checks, and Ably push for cheat-resistant sessions.'
        }
      }
    },
    'orbacle': {
      images: [1, 2, 3, 4, 5, 6, 7, 8].map(n => `assets/images/projects/orbacle-0${n}.webp`),
      links: [],
      flow: {
        tr: ['Kullanıcı|Soru ve dokunuş', 'Reanimated küre|Açılış sekansı ve nabız', 'Yerel içerik|Çevrimdışı, TR/EN', 'AsyncStorage|Yerel geçmiş'],
        en: ['User|Question and touch', 'Reanimated orb|Opening sequence and pulse', 'Local content|Offline, TR/EN', 'AsyncStorage|Local history']
      },
      copy: {
        tr: {
          eyebrow: 'Mobil Ürün · Expo + TypeScript',
          title: 'Orbacle',
          summary: 'Expo SDK 54 ve katı tipli TypeScript ile geliştirilmiş, tamamen çevrim dışı çalışan minimalist kehanet uygulaması. Reanimated tabanlı kristal küre, TR/EN arayüz, yerel geçmiş ve EAS derleme profilleri içerir.',
          problem: 'Ağ bağlantısı olmadan akıcı, katmanlı animasyonu erişilebilirlik ve iki dilli arayüzle birlikte korumak. Küre animasyonu Reanimated 4 ile yönetilir; yanıt geçmişi AsyncStorage üzerinde yerel olarak tutulur ve EAS profilleriyle geliştirme, ön izleme ve canlı sürümler ayrıştırılır.'
        },
        en: {
          eyebrow: 'Mobile Product · Expo + TypeScript',
          title: 'Orbacle',
          summary: 'A fully offline minimalist divination app built with Expo SDK 54 and strict TypeScript. It features a Reanimated crystal ball, a TR/EN interface, local history, and EAS build profiles.',
          problem: 'Keeping fluid, layered animation together with accessibility and a bilingual interface without any network connection. The orb is driven by Reanimated 4, answer history is stored locally in AsyncStorage, and EAS profiles separate development, preview, and production builds.'
        }
      }
    },
    'startmetrics': {
      images: ['assets/images/projects/startmetrics-03.webp', 'assets/images/projects/startmetrics-10.webp'],
      links: [
        { href: 'https://start-metrics.vercel.app/', label: { tr: 'Canlı ürünü aç', en: 'Open live product' } },
        { href: 'https://github.com/YZTABOOTCAMPGROUP123/StartMetrics', label: { tr: 'GitHub Repo', en: 'GitHub repository' } }
      ],
      flow: {
        tr: ['50K veri seti|Girişim kayıtları', 'Random Forest|Risk sınıflandırma modeli', 'GPT-4o|Kanıta dayalı açıklama', 'Risk çıktısı|Skor ve gerekçeler'],
        en: ['50K dataset|Startup records', 'Random Forest|Risk classification model', 'GPT-4o|Evidence-based explanation', 'Risk output|Score and rationale']
      },
      copy: {
        tr: {
          eyebrow: 'Canlı Ürün · Makine Öğrenmesi + LLM',
          title: 'StartMetrics',
          summary: '%40 kural tabanlı değerlendirme ve sızıntısız Random Forest (50.000 girişim verisi, 0.9305 ROC-AUC); %60 GPT-4o hibrit karar motoru ve PDF sertifikasyonu.',
          problem: 'İstatistiksel risk skorunu kullanıcıya anlaşılır ve kanıta dayalı bir değerlendirmeye dönüştürmek. Sızıntısız Random Forest skoru ile GPT-4o karar/anlatım katmanı ayrıştırıldı; sonuç PDF sertifikasyonuna bağlandı.'
        },
        en: {
          eyebrow: 'Live Product · Machine Learning + LLM',
          title: 'StartMetrics',
          summary: '40% rules and leakage-free Random Forest (50,000 startup records, 0.9305 ROC-AUC); a 60% GPT-4o hybrid decision engine with PDF certification.',
          problem: 'Turning statistical risk into an understandable, evidence-based assessment. Leakage-free Random Forest scoring is separated from the GPT-4o decision and narrative layer, with results attached to PDF certification.'
        }
      }
    },
    'vardiya-plani': {
      images: ['assets/images/projects/vardiya-plani-01.webp', 'assets/images/projects/vardiya-plani-02.webp', 'assets/images/projects/vardiya-plani-03.webp'],
      links: [
        { href: 'https://play.google.com/store/apps/details?id=com.demrivo.vardiyaplani', label: { tr: 'Google Play uygulaması', en: 'Google Play app' } },
        { href: 'https://muhammedesatdemir.github.io/vardiya_plani/', label: { tr: 'Canlı web önizleme', en: 'Live web preview' } }
      ],
      flow: {
        tr: ['Vardiya şablonu|Tekrarlanan gün düzeni', 'Cycle motoru|Ay sınırı ofseti', 'Yerel repository|Dosya ve bellek depoları', 'Takvim + CSV|Çevrimdışı plan ve aktarım'],
        en: ['Shift template|Recurring day pattern', 'Cycle engine|Month-boundary offsets', 'Local repository|File and memory stores', 'Calendar + CSV|Offline plan and export']
      },
      copy: {
        tr: {
          eyebrow: 'Google Play · React Native + Expo',
          title: 'Vardiya Planı',
          summary: 'Vardiyalı çalışanlar için çevrimdışı kullanılabilen, aylık takvim ve CSV dışa aktarımı sunan local-first mobil uygulama.',
          problem: 'Ay sınırlarında döngü (cycle) sürekliliğini korurken elle düzenlenen aralıkları ve kilitlenmiş günleri bozmamak. Hesaplama motoru ay geçişi ofsetini temel alır; File ve Memory repository arayüzleriyle aynı iş mantığı test edilebilir.'
        },
        en: {
          eyebrow: 'Google Play · React Native + Expo',
          title: 'Shift Planner',
          summary: 'A local-first mobile app for shift workers, with offline monthly calendars and CSV export.',
          problem: 'Maintaining shift-cycle continuity across month boundaries without overwriting manually revised ranges or locked days. The scheduling engine uses cycle offsets, while File and Memory repository implementations keep the business logic testable.'
        }
      }
    },
    'kura': {
      images: ['assets/images/projects/kura-main.webp', 'assets/images/projects/kura-01.webp', 'assets/images/projects/kura-02.webp'],
      links: [],
      flow: {
        tr: ['Resmi listeler|Hekimler ve pozisyonlar', 'Tercih toplama|Sıralı seçimler', 'Cascading atama|Kontenjana göre yerleştirme', 'Web + mobil|Ortak iş kuralları'],
        en: ['Official lists|Physicians and positions', 'Preference intake|Ranked choices', 'Cascading placement|Capacity-aware assignment', 'Web + mobile|Shared business rules']
      },
      copy: {
        tr: {
          eyebrow: 'Ticari Ürün · Özel Repo · Afinitem',
          title: 'Kura — Afinitem',
          summary: 'Resmi hekim ve boş pozisyon listelerinden tercih toplayıp dinamik zincirleme yerleştirme yapan; FastAPI, web ve mobil paketlerini tek monorepo içinde sunan platform.',
          problem: 'Sıralı tercihleri, pozisyon kontenjanlarını ve her atamanın sonraki tercihleri etkilediği cascading davranışını tutarlı biçimde çözmek. İş akışı asenkron API ve merkezi atama mantığı çevresinde düzenlenerek web ve mobil istemcilerin aynı kuralları kullanması sağlandı.'
        },
        en: {
          eyebrow: 'Commercial Product · Private Repository · Afinitem',
          title: 'Kura — Afinitem',
          summary: 'A platform that collects preferences from official physician and open-position lists, then runs cascading placement across FastAPI, web, and mobile packages in one monorepo.',
          problem: 'Resolving ranked preferences and position capacity consistently when each assignment changes the options available to later participants. The workflow centers on asynchronous APIs and shared placement logic so web and mobile clients follow the same rules.'
        }
      }
    },
    'nasavior': {
      images: ['assets/images/projects/nasavior-mission-control.webp'],
      links: [
        { href: 'https://nasavior.streamlit.app/', label: { tr: 'Canlı Uygulama', en: 'Live application' } },
        { href: 'https://www.spaceappschallenge.org/2026/find-a-team/nasavior', label: { tr: 'NASA Space Apps', en: 'NASA Space Apps' } },
        { href: 'https://github.com/muhammedesatdemir/nasavior', label: { tr: 'GitHub Repo', en: 'GitHub repository' } }
      ],
      flow: {
        tr: ['NASA PSI / NTRS|Deney kaynakları', 'Atıflı arama|Rank-BM25 ve referanslar', 'Ortam filtreleri|Veri boşluğu analizi', 'ISS · Ay · Mars|Yangın güvenliği atlası'],
        en: ['NASA PSI / NTRS|Experiment sources', 'Cited search|Rank-BM25 and references', 'Environment filters|Data-gap analysis', 'ISS · Moon · Mars|Fire-safety atlas']
      },
      copy: {
        tr: {
          eyebrow: 'NASA Space Apps Challenge 2026 · Galactic Problem Solver',
          title: 'Nasavior',
          summary: '26 NASA yanma deneyini ve 55 ölçümü ISS, Ay ve Mars koşullarına göre özetleyen, sıralayan ve yorumlayan yangın güvenliği atlası.',
          problem: 'Farklı kaynaklardaki deney verilerini uzay ortamına göre karşılaştırılabilir ve izlenebilir tutmak. Kaynak atıflı rank-bm25 araması, veri boşluğu analizi ve 98 otomatik test ile sonuçların doğrulanabilirliği korundu.'
        },
        en: {
          eyebrow: 'NASA Space Apps Challenge 2026 · Galactic Problem Solver',
          title: 'Nasavior',
          summary: 'A fire-safety atlas that summarizes, ranks, and interprets 26 NASA combustion experiments and 55 measurements for ISS, Moon, and Mars conditions.',
          problem: 'Making experiments from different sources comparable across space environments while keeping every result traceable. Cited rank-bm25 search, data-gap analysis, and 98 automated tests support verifiable results.'
        }
      }
    },
    'patent-ieee': {
      images: [],
      links: [
        { href: 'https://ieeexplore.ieee.org/document/11727897', label: { tr: 'IEEE Xplore Bildiri', en: 'IEEE Xplore paper' } },
        { href: 'https://github.com/muhammedesatdemir/turkish-hotel-sentiment-xai', label: { tr: 'GitHub Repo', en: 'GitHub repository' } }
      ],
      flow: {
        tr: ['Araştırma|Yöntem ve kanıt', 'Patent başvurusu|2026/001506', 'Hakemli yayın|IEEE çalışması', 'IEEE Xplore|Belge 11727897'],
        en: ['Research|Method and evidence', 'Patent application|2026/001506', 'Peer-reviewed paper|IEEE publication', 'IEEE Xplore|Document 11727897']
      },
      copy: {
        tr: {
          eyebrow: 'Patent No: 2026/001506 · IEEE Xplore: 11727897',
          title: 'Türkçe Otel Yorumları Duygu Analizi & XAI',
          summary: 'BERTurk ve LIME/SHAP tabanlı açıklanabilir yapay zeka ile duygu analizi ve sahte yorum tespiti; Patent Başvuru No: 2026/001506.',
          problem: 'Model kararlarını yorumlanabilir hale getirirken Türkçe otel yorumlarındaki sahte içerikleri tespit etmek. BERTurk sınıflandırması LIME/SHAP açıklamalarıyla desteklenir ve araştırma çıktısı IEEE Xplore bildirisiyle yayınlanmıştır.'
        },
        en: {
          eyebrow: 'Patent No: 2026/001506 · IEEE Xplore: 11727897',
          title: 'Turkish Hotel Review Sentiment Analysis & XAI',
          summary: 'BERTurk and LIME/SHAP explainable AI for sentiment analysis and fake-review detection; patent application no. 2026/001506.',
          problem: 'Detecting fake Turkish hotel reviews while making model decisions interpretable. BERTurk classification is paired with LIME/SHAP explanations and the research is published as an IEEE Xplore paper.'
        }
      }
    },
    'merzigo-enterprise': {
      images: [],
      links: [],
      flow: {
        tr: ['React arayüz|İmzalı yükleme başlatma', '.NET 8 API|Kimlik ve iş kuralları', 'Ocelot + CQRS|Gateway ve komutlar', 'Cloudflare R2 / S3|Presigned URL aktarımı'],
        en: ['React interface|Start signed upload', '.NET 8 API|Identity and business rules', 'Ocelot + CQRS|Gateway and commands', 'Cloudflare R2 / S3|Presigned URL transfer']
      },
      copy: {
        tr: {
          eyebrow: 'Kurumsal · Kapalı Kaynak (NDA)',
          title: 'YouTube Kanal Yönetimi API & Operasyon Platformu',
          summary: '.NET 8, Clean Architecture, CQRS, Ocelot API Gateway, Cloudflare R2/S3 presigned URL ve state-machine onay akışları.',
          problem: 'Büyük dosyaların uygulama sunucusundan geçirilmesinin yarattığı bant genişliği ve ölçeklenme yükünü azaltmak. Dosya aktarımı imzalı, süreli URL ile depolamaya yönlendirilerek uygulama API’sinin medya baytlarını proxy etmesi önlendi.'
        },
        en: {
          eyebrow: 'Enterprise · Closed Source (NDA)',
          title: 'YouTube Channel Management API & Operations Platform',
          summary: '.NET 8, Clean Architecture, CQRS, Ocelot API Gateway, Cloudflare R2/S3 presigned URLs, and state-machine approval workflows.',
          problem: 'Reducing bandwidth and scaling pressure caused by passing large files through the application server. Signed, time-limited URLs direct uploads to object storage so the application API does not proxy media bytes.'
        }
      }
    },
    'script-to-sub': {
      images: ['assets/images/projects/script-to-sub-01.webp'],
      links: [{ href: 'https://github.com/muhammedesatdemir/ScriptToSub-AI', label: { tr: 'GitHub deposu', en: 'GitHub repository' } }],
      flow: {
        tr: ['Kullanıcı scripti|Kaynak metin', 'Whisper|Zaman kodlu altyazı', 'Gemini fallback|Türkçe düzeltme', 'ASS + FFmpeg|Render çıktısı'],
        en: ['User script|Source text', 'Whisper|Timestamped subtitles', 'Gemini fallback|Turkish correction', 'ASS + FFmpeg|Rendered output']
      },
      copy: {
        tr: {
          eyebrow: 'AI · Türkçe Altyazı İşleme',
          title: 'Script-to-Sub',
          summary: 'Kullanıcı scriptiyle hizalı altyazı veya otonom transkripsiyon sunan, çoklu model fallback’li video işleme aracı.',
          problem: 'Script-aware modda model transkripsiyonunun özgün metni değiştirmesini; otonom modda ise Türkçe düzeltmelerin zaman kodlarından kopmasını önlemek. İki modun sorumlulukları ayrıştırıldı ve fallback katmanı hataları sınıflandırıp tekrar deneyebiliyor.'
        },
        en: {
          eyebrow: 'AI · Turkish Subtitle Processing',
          title: 'Script-to-Sub',
          summary: 'A multi-model-fallback video tool offering script-aligned subtitles or autonomous transcription.',
          problem: 'Preventing model transcription from changing the source text in script-aware mode, and keeping Turkish corrections aligned to timestamps in autonomous mode. The modes separate these responsibilities, while fallback handling classifies errors and retries appropriately.'
        }
      }
    },
    'youtube-automation': {
      images: ['assets/images/projects/youtube-automation-01.webp', 'assets/images/projects/youtube-automation-02.webp'],
      links: [],
      flow: {
        tr: ['Gemini senaryo|İçerik taslağı', 'Stok medya + TTS|Görsel ve ses', 'FFmpeg birleştirme|Video ve altyazı', 'YouTube Data API|Metadata ve yayın'],
        en: ['Gemini script|Content draft', 'Stock media + TTS|Visuals and voice', 'FFmpeg assembly|Video and subtitles', 'YouTube Data API|Metadata and publish']
      },
      copy: {
        tr: {
          eyebrow: 'Ticari Ürün · Özel Repo · Afinitem',
          title: 'YouTube İçerik Fabrikası',
          summary: 'Gemini 2.5 Flash + FLUX.1 Schnell + InsightFace + MoviePy ile uçtan uca 9:16 dikey video üretim otomasyonu.',
          problem: 'Üretken görsel, ses ve video adımlarını tutarlı bir dikey video çıktısına dönüştürürken her aşamanın tekrar çalıştırılabilir olmasını sağlamak. Pipeline içerik, medya üretimi, render ve yayın adımlarını ayrı görevler halinde orkestre eder.'
        },
        en: {
          eyebrow: 'Commercial Product · Private Repository · Afinitem',
          title: 'YouTube Content Factory',
          summary: 'End-to-end 9:16 vertical video automation using Gemini 2.5 Flash, FLUX.1 Schnell, InsightFace, and MoviePy.',
          problem: 'Turning generated imagery, audio, and video into a consistent vertical-video output while keeping each stage restartable. The pipeline orchestrates content, media generation, rendering, and publishing as separate tasks.'
        }
      }
    },
    'whatsapp-crm': {
      images: [1, 2, 3, 4, 5, 6, 7, 8].map(n => `assets/images/projects/whatsapp-automation-0${n}.webp`),
      links: [],
      flow: {
        tr: ['WhatsApp|Müşteri konuşması', 'n8n + OpenAI|Koşullu asistan', 'Supabase CRM|Doğrulanmış kayıtlar', 'İnsan devri|Kontrollü satış'],
        en: ['WhatsApp|Customer conversation', 'n8n + OpenAI|Conditional assistant', 'Supabase CRM|Verified records', 'Human handoff|Controlled sales']
      },
      copy: {
        tr: {
          eyebrow: 'Ticari Ürün · Kapalı Kaynak · Afinitem',
          title: 'Otonom WhatsApp CRM & Satış Asistanı',
          summary: 'n8n + OpenAI + Supabase orkestrasyonlu, CRM verisiyle doğrulanan koşullu satış asistanı. Müşteri markası ve konuşma verileri NDA gereği maskelenmiştir.',
          problem: 'Fiyat ve ürün önerilerinin eksik CRM verisinden uydurulmasını önlemek. Asistan yalnızca doğrulanmış kayıtları kullanır; eksik profil verisinde müşteriyi yönlendirir ve gerektiğinde kontrolü insana devreder.'
        },
        en: {
          eyebrow: 'Commercial Product · Closed Source · Afinitem',
          title: 'Autonomous WhatsApp CRM & Sales Assistant',
          summary: 'A conditional sales assistant orchestrated with n8n, OpenAI, and Supabase, with CRM-verified answers. Client identity and conversation details are masked under NDA.',
          problem: 'Preventing prices and product recommendations from being invented when CRM data is incomplete. The assistant uses verified records, guides customers to complete missing profile data, and hands control to a person when needed.'
        }
      }
    },
    'social-aid': {
      images: [],
      links: [],
      flow: {
        tr: ['Başvuru|Vatandaş kaydı', 'Django 5 + DRF|API ve iş kuralları', 'RBAC|Rol bazlı erişim', 'React 18|İzleme arayüzü'],
        en: ['Application|Citizen record', 'Django 5 + DRF|API and business rules', 'RBAC|Role-based access', 'React 18|Tracking interface']
      },
      copy: {
        tr: {
          eyebrow: 'Kamu Kurumu · İç Kullanım',
          title: 'Sosyal Yardım Takip Sistemi',
          summary: 'T.C. İletişim Başkanlığı için Django 5, Django REST Framework ve React 18 ile geliştirilen RBAC tabanlı başvuru yaşam döngüsü yönetimi.',
          problem: 'Başvuruların farklı kullanıcı rolleri ve süreç durumları boyunca güvenli ve izlenebilir biçimde yönetilmesi. API ve arayüzde rol bazlı erişimle başvurunun yaşam döngüsü kuralları tutarlı şekilde uygulanır.'
        },
        en: {
          eyebrow: 'Public Sector · Internal Use',
          title: 'Social Assistance Tracking System',
          summary: 'RBAC-based application lifecycle management for the Presidency of Communications, built with Django 5, Django REST Framework, and React 18.',
          problem: 'Managing applications securely and traceably across different user roles and process states. Role-based access in the API and interface keeps lifecycle rules consistent.'
        }
      }
    },
    'belgem': {
      images: [],
      links: [],
      flow: {
        tr: ['Kullanıcı|Belge düzenleme', 'Vanilla JS|WYSIWYG etkileşimleri', 'İstemci tarafı|Veri işleme', 'Belge çıktısı|Kurumsal güvenlik'],
        en: ['User|Document editing', 'Vanilla JS|WYSIWYG interactions', 'Client-side|Data processing', 'Document output|Enterprise security']
      },
      copy: {
        tr: {
          eyebrow: 'Kamu Kurumu · İç Kullanım',
          title: 'Belgem — Güvenli Client-Side WYSIWYG Editör',
          summary: 'T.C. İletişim Başkanlığı için, sıfır harici bağımlılıkla kurumsal veri güvenliğini önceliklendiren saf Vanilla JS belge editörü.',
          problem: 'Hassas kurumsal içeriği dış servis ve üçüncü taraf editör bağımlılığı olmadan düzenlemek. Belge etkileşimleri istemci tarafında Vanilla JS ile işlenerek dış bağımlılık ve veri aktarımı gereksinimi ortadan kaldırılır.'
        },
        en: {
          eyebrow: 'Public Sector · Internal Use',
          title: 'Belgem — Secure Client-Side WYSIWYG Editor',
          summary: 'A pure Vanilla JS document editor for the Presidency of Communications, prioritizing enterprise data security with zero external dependencies.',
          problem: 'Editing sensitive enterprise content without external services or third-party editor dependencies. Document interactions run client-side in Vanilla JS, eliminating external dependencies and data transfer requirements.'
        }
      }
    }
  };

  let activeCaseSlug = null;
  let activeCaseTrigger = null;
  let currentLang = 'tr';
  const caseDialog = $('#caseDialog');
  const caseCarousel = $('#caseCarousel');
  const caseGallery = $('.case-carousel', caseDialog);
  const caseLightbox = $('#caseLightbox');
  const caseLightboxImage = $('#caseLightboxImage');
  const isProjectSlug = slug => Object.prototype.hasOwnProperty.call(projectCases, slug);

  const createFlowDiagram = (nodes) => {
    const flow = document.createElement('span');
    flow.className = 'arch-flow';
    flow.setAttribute('role', 'list');
    flow.setAttribute('aria-label', currentLang === 'en' ? 'System flow diagram' : 'Sistem akış diyagramı');
    nodes.forEach((label, index) => {
      const [title, detail = ''] = label.split('|', 2);
      const node = document.createElement('span');
      node.className = 'arch-node';
      node.setAttribute('role', 'listitem');
      const heading = document.createElement('strong');
      heading.className = 'arch-node__title';
      heading.textContent = title;
      const description = document.createElement('span');
      description.className = 'arch-node__detail';
      description.textContent = detail;
      node.append(heading, description);
      flow.appendChild(node);
      if (index < nodes.length - 1) {
        const connector = document.createElement('span');
        connector.className = 'arch-flow__connector';
        connector.setAttribute('aria-hidden', 'true');
        flow.appendChild(connector);
      }
    });
    return flow;
  };

  const renderArchitecturePreviews = () => {
    $$('[data-project-flow]').forEach(container => {
      const slug = container.getAttribute('data-project-flow');
      const project = projectCases[slug];
      if (project) container.replaceChildren(createFlowDiagram(project.flow[currentLang]));
    });
  };

  const renderCaseStudy = (slug) => {
    const project = projectCases[slug];
    if (!isProjectSlug(slug) || !caseDialog) return;
    const copy = project.copy[currentLang];
    $('#caseEyebrow').textContent = copy.eyebrow;
    $('#caseTitle').textContent = copy.title;
    $('#caseSummary').textContent = copy.summary;
    $('#caseProblem').textContent = copy.problem;

    const diagram = createFlowDiagram(project.flow[currentLang]);
    const caseDiagram = $('#caseDiagram');
    caseDiagram.replaceChildren(diagram);
    caseCarousel.replaceChildren();
    const images = project.images;
    caseGallery.hidden = images.length === 0;
    caseGallery.classList.toggle('is-single', images.length === 1);
    images.forEach((src, index) => {
      const slide = document.createElement('figure');
      slide.className = 'case-carousel__slide';
      slide.setAttribute('aria-label', `${copy.title} ${index + 1}/${images.length}`);
      const image = document.createElement('img');
      image.src = src;
      image.alt = `${copy.title} — ${currentLang === 'en' ? 'screenshot' : 'ekran görüntüsü'} ${index + 1}`;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `${I18N[currentLang]['case.zoom']}: ${image.alt}`);
      slide.appendChild(image);
      caseCarousel.appendChild(slide);
    });
    $$('.case-carousel__control', caseDialog).forEach(button => {
      button.hidden = images.length < 2;
    });

    const links = $('#caseLinks');
    links.replaceChildren();
    project.links.forEach(item => {
      const link = document.createElement('a');
      link.href = item.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = item.label[currentLang];
      links.appendChild(link);
    });
  };

  const applyI18n = (lang) => {
    const dict = I18N[lang] || I18N.tr;
    currentLang = I18N[lang] ? lang : 'tr';
    $$('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.textContent = dict[key];
    });
    $$('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    $$('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] != null) el.setAttribute('aria-label', dict[key]);
    });
    $$('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key] != null) el.setAttribute('title', dict[key]);
    });
    $$('[data-i18n-alt]').forEach(el => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] != null) el.setAttribute('alt', dict[key]);
    });
    document.documentElement.setAttribute('lang', currentLang);
    renderArchitecturePreviews();
    if (activeCaseSlug) renderCaseStudy(activeCaseSlug);

    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    $$('.lang-switch__btn').forEach(btn => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.title = currentLang === 'en'
      ? 'Muhammed Esat Demir — Software Engineer'
      : 'Muhammed Esat Demir — Yazılım Mühendisi';
  };

  const storedLang = localStorage.getItem('med-lang') || 'tr';
  applyI18n(storedLang);

  $$('.lang-switch__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (!lang) return;
      localStorage.setItem('med-lang', lang);
      applyI18n(lang);
    });
  });

  /* ----------- Project filters and native case-study drawer ----------- */
  const projectCards = $$('.bento-card');
  /* Centers a lone last card when an odd number of half-width cards is visible. */
  const balanceProjectGrid = () => {
    let column = 0;
    let last = null;
    projectCards.forEach(card => {
      card.classList.remove('is-solo');
      if (card.hidden) return;
      last = card;
      column = card.classList.contains('bento-card--showcase') ? 0 : column ^ 1;
    });
    if (last && column === 1) last.classList.add('is-solo');
  };
  $$('.project-filter').forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter') || 'all';
      $$('.project-filter').forEach(item => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      projectCards.forEach(card => {
        const categories = (card.getAttribute('data-categories') || '').split(/\s+/);
        card.hidden = filter !== 'all' && !categories.includes(filter);
      });
      balanceProjectGrid();
    });
  });
  balanceProjectGrid();

  const openCaseStudy = (slug, options = {}) => {
    if (!isProjectSlug(slug) || !caseDialog) return;
    activeCaseSlug = slug;
    renderCaseStudy(slug);
    if (options.pushState) {
      const url = new URL(window.location.href);
      url.searchParams.set('project', slug);
      window.history.pushState({ project: slug }, '', url);
    }
    if (!caseDialog.open) {
      caseDialog.showModal();
      document.body.classList.add('has-case-dialog');
    }
    caseCarousel.scrollLeft = 0;
  };

  const closeCaseStudy = (updateUrl = true) => {
    if (!caseDialog || !caseDialog.open) return;
    if (updateUrl) {
      const url = new URL(window.location.href);
      if (url.searchParams.has('project')) {
        url.searchParams.delete('project');
        window.history.replaceState(window.history.state, '', url);
      }
    }
    caseDialog.close();
    activeCaseSlug = null;
    document.body.classList.remove('has-case-dialog');
    if (activeCaseTrigger && activeCaseTrigger.isConnected) activeCaseTrigger.focus();
    activeCaseTrigger = null;
  };

  $$('[data-project-open]').forEach(button => {
    button.addEventListener('click', () => {
      activeCaseTrigger = button;
      openCaseStudy(button.getAttribute('data-project-open'), { pushState: true });
    });
  });

  $('#caseClose')?.addEventListener('click', () => closeCaseStudy());
  caseDialog?.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    closeCaseStudy();
  });
  caseDialog?.addEventListener('cancel', event => {
    event.preventDefault();
    closeCaseStudy();
  });
  caseDialog?.addEventListener('click', event => {
    if (event.target !== caseDialog) return;
    const bounds = caseDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
      closeCaseStudy();
    }
  });
  caseDialog?.addEventListener('close', () => document.body.classList.remove('has-case-dialog'));

  const scrollCarousel = direction => {
    const firstSlide = $('.case-carousel__slide', caseCarousel);
    if (!firstSlide) return;
    caseCarousel.scrollBy({
      left: direction * firstSlide.getBoundingClientRect().width,
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  };
  $('.case-carousel__control--prev')?.addEventListener('click', () => scrollCarousel(-1));
  $('.case-carousel__control--next')?.addEventListener('click', () => scrollCarousel(1));
  caseCarousel?.addEventListener('keydown', event => {
    const focused = event.target.closest('img');
    if (focused && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      openLightbox(focused);
      return;
    }
    if (event.key === 'ArrowLeft') scrollCarousel(-1);
    if (event.key === 'ArrowRight') scrollCarousel(1);
  });
  const openLightbox = image => {
    if (!image || !caseLightbox || !caseLightboxImage) return;
    caseLightboxImage.src = image.src;
    caseLightboxImage.alt = image.alt;
    if (!caseLightbox.open) caseLightbox.showModal();
  };
  caseCarousel?.addEventListener('click', event => openLightbox(event.target.closest('img')));
  $('#caseLightboxClose')?.addEventListener('click', () => caseLightbox?.close());
  caseLightbox?.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    caseLightbox.close();
  });
  caseLightbox?.addEventListener('cancel', event => {
    event.preventDefault();
    caseLightbox.close();
  });
  caseLightbox?.addEventListener('click', event => {
    if (event.target === caseLightbox) caseLightbox.close();
  });
  caseLightbox?.addEventListener('close', () => {
    if (caseLightboxImage) caseLightboxImage.removeAttribute('src');
  });

  window.addEventListener('popstate', () => {
    const slug = new URL(window.location.href).searchParams.get('project');
    if (slug && isProjectSlug(slug)) {
      openCaseStudy(slug);
    } else if (caseDialog?.open) {
      closeCaseStudy(false);
    }
  });

  const initialProject = new URL(window.location.href).searchParams.get('project');
  if (initialProject && isProjectSlug(initialProject)) {
    openCaseStudy(initialProject);
  } else if (initialProject) {
    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.replaceState(window.history.state, '', url);
  }

  /* ----------- Year in footer ----------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----------- Theme toggle ----------- */
  const root = document.documentElement;
  const themeBtn = $('#themeToggle');
  const storedTheme = localStorage.getItem('med-theme');
  if (storedTheme) root.setAttribute('data-theme', storedTheme);

  const setThemeIcon = () => {
    if (!themeBtn) return;
    const icon = themeBtn.querySelector('i');
    if (!icon) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  };
  setThemeIcon();

  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('med-theme', next);
    setThemeIcon();
  });

  /* ----------- Mobile nav ----------- */
  const navLinks = $('#navLinks');
  const burger   = $('#navBurger');

  const closeMenu = () => {
    if (!navLinks || !burger) return;
    navLinks.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  };

  burger?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });

  $$('#navLinks a').forEach(a => a.addEventListener('click', closeMenu));

  /* ----------- Sticky nav shadow ----------- */
  const nav = $('#nav');
  const onScroll = () => {
    const y = window.scrollY;
    nav?.classList.toggle('is-scrolled', y > 10);
    toTop?.classList.toggle('is-visible', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ----------- Back to top ----------- */
  const toTop = $('#toTop');
  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });

  /* ----------- Scroll-reveal (IntersectionObserver) ----------- */
  const revealTargets = [
    '.section__head',
    '.about__text',
    '.about__stats',
    '.timeline__item',
    '.skill-card',
    '.langs',
    '.project',
    '.bento-card',
    '.minor-card',
    '.edu-item',
    '.cert',
    '.ref-card',
    '.contact-card'
  ].join(',');

  $$(revealTargets).forEach(el => el.classList.add('reveal'));

  if (!prefersReduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    $$('.reveal').forEach(el => io.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('is-visible'));
  }

  /* ----------- Active nav link on scroll ----------- */
  const sections = $$('main section[id]');
  const linkMap = new Map();
  $$('#navLinks a').forEach(a => {
    const id = a.getAttribute('href')?.replace('#', '');
    if (id) linkMap.set(id, a);
  });

  if ('IntersectionObserver' in window) {
    const navIo = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const id = entry.target.id;
        const link = linkMap.get(id);
        if (!link) return;
        if (entry.isIntersecting) {
          linkMap.forEach(l => l.classList.remove('is-active'));
          link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(s => navIo.observe(s));
  }

  /* ----------- Hero particles (lightweight custom canvas) ----------- */
  const canvas = $('#particles');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let rafId = null;
    let running = true;

    const DENSITY = 0.00007;
    const MAX_PARTICLES = 70;
    const LINK_DIST = 130;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width  = rect.width;
      height = rect.height;
      canvas.width  = Math.floor(width  * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(MAX_PARTICLES, Math.max(18, Math.floor(width * height * DENSITY)));
      particles = Array.from({ length: count }, () => spawn());
    };

    const spawn = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.6
    });

    const getAccent = () => {
      const styles = getComputedStyle(root);
      return (styles.getPropertyValue('--primary') || '#7C8CFF').trim();
    };

    const hexToRgb = (hex) => {
      const h = hex.replace('#', '');
      const full = h.length === 3
        ? h.split('').map(c => c + c).join('')
        : h;
      const v = parseInt(full, 16);
      return { r: (v >> 16) & 255, g: (v >> 8) & 255, b: v & 255 };
    };

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      const { r, g, b } = hexToRgb(getAccent().startsWith('#') ? getAccent() : '#7C8CFF');

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.55)`;
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b2 = particles[j];
          const dx = a.x - b2.x;
          const dy = a.y - b2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.22;
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b2.x, b2.y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId) return;
      running = true;
      tick();
    };
    const stop = () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    };

    resize();
    start();

    let rto = null;
    window.addEventListener('resize', () => {
      clearTimeout(rto);
      rto = setTimeout(resize, 150);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });

    const heroEl = $('#hero');
    if (heroEl && 'IntersectionObserver' in window) {
      const heroIo = new IntersectionObserver(entries => {
        entries.forEach(e => { e.isIntersecting ? start() : stop(); });
      }, { threshold: 0.01 });
      heroIo.observe(heroEl);
    }
  }

})();
