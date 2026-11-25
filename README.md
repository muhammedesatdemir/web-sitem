# Muhammed Esat Demir — Kişisel Portfolyo

**Canlı site:** [muhammedesatdemir.com](https://muhammedesatdemir.com)

Üç ekosistemde (kamu, kurumsal, start-up) geliştirilmiş ürünleri, deneyimi, patent ve IEEE yayınını tek sayfada sunan; build adımı, framework veya paket bağımlılığı olmayan statik bir portfolyo sitesidir. Mimari: **Zero-Build Vanilla HTML / CSS / JS**.

---

## Öne Çıkanlar

- **Bento proje vitrini (13 proje):** Üç amiral gemisi (DerbyGoal, StartMetrics, Vardiya Planı) tam genişlikli vitrin kartıdır; diğer 10 proje 2'li ızgarada listelenir. Kategori filtreleri (Canlı · Mobil · .NET & Kurumsal · AI & Otomasyon) vardır. Filtre sonrası tek kalan son kart otomatik ortalanır.
- **Case Study çekmecesi:** Native `<dialog>` ile açılır, `?project=<slug>` ile URL durumunu korur, geri tuşunu destekler. İçinde sistem mimarisi akışı, çözülen mühendislik problemi, bağlantılar ve görsel karuseli bulunur.
- **Lightbox:** Karusel görselleri fare ile veya klavyeyle (`Tab` → `Enter` / `Space`) büyütülür; `Esc` ile kapanır. Tek görselli projelerde oklar, görselsiz projelerde galeri gizlenir.
- **Tam iki dilli (TR / EN):** `data-i18n`, `data-i18n-html`, `data-i18n-aria`, `data-i18n-alt` ve `data-i18n-title` ile çalışan, sözlük tabanlı çalışma zamanı i18n. Tercih `localStorage` içinde saklanır.
- **Açık / koyu tema**, `prefers-reduced-motion` desteği, skip-link, semantik landmark yapısı.
- **SEO:** Canonical, Open Graph / Twitter kartları, favicon seti ve `Person` JSON-LD (patent ve IEEE Xplore tanımlayıcılarıyla).
- **Gizlilik odaklı görseller:** Müşteri verisi içeren ekran görüntüleri (WhatsApp CRM) yalnızca ilgili alanlar kutuyla maskelenerek yayınlanır; konuşma akışı okunur kalır.

## Teknoloji

| Alan | Kullanılanlar |
| :--- | :--- |
| Markup | Semantic HTML5 |
| Stil | Saf CSS3 (custom properties, `clamp()`, CSS Grid) |
| Betik | Vanilla JavaScript (ES2020, tek IIFE) |
| Görseller | WebP |
| Fontlar | Inter + JetBrains Mono (Google Fonts) |
| İkonlar | Font Awesome 6.5 (CDN, SRI korumalı) |
| Hosting | GitHub Pages — `CNAME`: `muhammedesatdemir.com` |

## Dizin Yapısı

```text
.
├── index.html                 # Tüm bölümler, JSON-LD ve <dialog> şablonları
├── CNAME                      # GitHub Pages custom domain
├── README.md
├── .github/workflows/pages.yml  # main'e push → GitHub Pages dağıtımı
└── assets/
    ├── css-new/style.css      # Tema token'ları, bento ızgara, çekmece, responsive kurallar
    ├── js-new/main.js         # I18N sözlüğü, projectCases, filtreler, dialog, lightbox, tema
    └── images/
        ├── projects/          # WebP proje ekran görüntüleri
        └── og-image.webp, favicon.svg, favicon-32x32.png, apple-touch-icon.png
```

`bilgilerim/` (CV, ham görseller, notlar) ve taslak dosyalar `.gitignore` ile yayın dışı tutulur.

## Proje Envanteri

| Proje | Tür | Bağlantılar |
| :--- | :--- | :--- |
| DerbyGoal *(vitrin)* | Canlı · Web + Mobil | derbygoal.com · Google Play |
| StartMetrics *(vitrin)* | Canlı · ML + GPT-4o | start-metrics.vercel.app · GitHub |
| Vardiya Planı *(vitrin)* | Canlı · React Native / Expo | Google Play · Web önizleme |
| Kura — Afinitem | Ticari ürün (özel repo) | — |
| Orbacle | Mobil, yakında yayında | — |
| Nasavior | NASA Space Apps 2026 | Canlı uygulama · NASA Space Apps · GitHub |
| Patent & IEEE — Türkçe Otel Yorumları Duygu Analizi & XAI | Ar-Ge | Patent Başvuru No: **2026/001506** · IEEE Xplore **11727897** · GitHub |
| Otonom WhatsApp CRM & Satış Asistanı | Ticari ürün (kapalı kaynak) | — |
| YouTube İçerik Fabrikası | Ticari ürün (özel repo) | — |
| Script-to-Sub | Ar-Ge | GitHub |
| YouTube Kanal Yönetimi API & Operasyon Platformu | Kurumsal (NDA) | — |
| Sosyal Yardım Takip Sistemi | Kamu kurumu, iç kullanım | — |
| Belgem — Client-Side WYSIWYG Editör | Kamu kurumu, iç kullanım | — |

Ayrıca "Diğer Çalışmalar" altında Full-Stack uygulamalar ve kurumsal araç geliştirme çalışmaları listelenir.

## Yeni Proje Ekleme

1. Görselleri WebP olarak `assets/images/projects/` altına ekleyin (`<slug>-01.webp`, …).
2. `index.html` içindeki `#projectGrid`'e bir `.bento-card` ekleyin (`data-project-open="<slug>"` ve `data-categories`).
3. `main.js` içindeki `projectCases` nesnesine aynı slug ile `images`, `links`, `flow` ve `copy.tr / copy.en` ekleyin.
4. Kartta kullanılan her `data-i18n*` anahtarını `I18N.tr` ve `I18N.en` içine ekleyin.

## i18n Kuralları

- TR ve EN sözlükleri **aynı anahtar kümesine** sahip olmalıdır.
- `index.html` içindeki bir çeviri metnini değiştirirken `main.js` içindeki TR + EN anahtarlarını da güncelleyin; aksi halde JS değeri HTML içeriğinin üzerine yazar.
- Görsel `alt`, `aria-label` ve `title` değerleri için sırasıyla `data-i18n-alt`, `data-i18n-aria`, `data-i18n-title` kullanın.

## Yerel Geliştirme

```bash
python -m http.server 8000
# veya
npx serve .
```

Ardından `http://localhost:8000` adresini açın. (`index.html` doğrudan tarayıcıda da açılabilir; `?project=` bağlantıları için yerel sunucu önerilir.)

## Yayın

`main` branch'ine yapılan her push, `.github/workflows/pages.yml` ile GitHub Pages'e dağıtılır. Yayın öncesi kontrol listesi:

- [ ] TR / EN sözlük anahtarları eşleşiyor
- [ ] Tüm görsel yolları geçerli
- [ ] Müşteri verisi içeren görseller maskelenmiş
- [ ] `git status` içinde `bilgilerim/` veya taslak dosya yok

## İletişim

- **E-posta:** [demirmuhammedesat@gmail.com](mailto:demirmuhammedesat@gmail.com)
- **LinkedIn:** [muhammed-esat-demir](https://www.linkedin.com/in/muhammed-esat-demir)
- **GitHub:** [@muhammedesatdemir](https://github.com/muhammedesatdemir)
