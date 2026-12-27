# muhammedesatdemir.com

Muhammed Esat Demir'in kişisel sitesi. [Astro](https://astro.build) ile tamamen statik HTML üretir; Türkçe ve İngilizce ayrı URL'lerdedir.

## Komutlar

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # dist/ üretir ve scripts/verify.mjs ile denetler
npm run preview   # derlenen siteyi yerelde sunar
```

## Yapı

| Yol | İçerik |
| --- | --- |
| `src/content/projects/{tr,en}/` | Proje vaka çalışmaları (dil başına bir dosya) |
| `src/data/projects.ts` | Dilden bağımsız proje bilgisi: grup, teknoloji, bağlantılar |
| `src/data/profile.ts` | Deneyim, eğitim, yetkinlik, sertifika, referans |
| `src/i18n/ui.ts` | Arayüz metinleri ve adresler |
| `src/assets/shots/<slug>/` | Ekran görüntüleri (dosya adı sırasıyla gösterilir) |
| `src/pages/` | Rotalar (TR kökte, EN `/en/` altında) |

## Yeni proje ekleme

1. `src/data/projects.ts` içine bir kayıt ekleyin.
2. `src/content/projects/tr/<slug>.md` ve `en/<slug>.md` dosyalarını yazın.
3. Görselleri `src/assets/shots/<slug>/01.webp …` olarak koyun; `shotAlts` sayısı görsel sayısına eşit olmalı.
4. `npm run build` — eksik çeviri, alt metin veya kırık bağlantı varsa derleme durur.

## Portre fotoğrafı

`src/assets/private/vesikalik.webp` bilerek git dışındadır. Dosya yoksa site fotoğrafsız derlenir
(ana sayfada baş harfler görünür). GitHub Actions ile yayında da fotoğraf bu yüzden **görünmez**.

## Yayın

`main` dalına yapılan push, `.github/workflows/pages.yml` ile GitHub Pages'e derlenip dağıtılır.
