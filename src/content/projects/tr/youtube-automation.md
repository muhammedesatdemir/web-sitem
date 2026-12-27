---
{
  "title": "YouTube İçerik Fabrikası",
  "label": "Ticari ürün · Özel repo · Afinitem",
  "summary": "Senaryodan YouTube yüklemesine kadar uzun (16:9) ve Shorts (9:16) video üretimini otomatikleştiren hat.",
  "role": "Geliştirici, Afinitem",
  "problem": "Seslendirme, medya veya render adımlarından biri hata verdiğinde tüm üretimi baştan yapmak pahalı.",
  "solution": "Hattı adım adım ayrı aşamalara böldüm: senaryo, seslendirme, stok video, render, doğrulama ve yükleme. Kesilen koşu kaldığı yerden sürdürülebiliyor.",
  "highlights": [
    "OpenAI ile senaryo ve sahne planı",
    "Gemini TTS seslendirme, Edge yedeği",
    "Pixabay’den sahne bazlı stok video",
    "YouTube Data API ile yükleme"
  ],
  "flow": [
    [
      "Senaryo",
      "OpenAI"
    ],
    [
      "Ses + müzik",
      "Gemini TTS"
    ],
    [
      "Render",
      "Video ve altyazı"
    ],
    [
      "Yayın",
      "YouTube Data API"
    ]
  ],
  "shotAlts": [
    "Video üretim hattı arayüzünde adımlar ve canlı log",
    "Video üretim hattı arayüzü yükleme aşaması"
  ]
}
---
