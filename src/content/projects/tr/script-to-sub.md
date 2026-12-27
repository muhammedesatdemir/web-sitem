---
{
  "title": "Script-to-Sub",
  "label": "Ar-Ge · Açık kaynak",
  "summary": "Verdiğin metne hizalı ya da tamamen otomatik Türkçe altyazı üreten video aracı.",
  "role": "Geliştirici",
  "problem": "Model transkripsiyonu özgün metni değiştirmemeli; otomatik modda ise düzeltmeler zaman kodlarından kopmamalı.",
  "solution": "İki modu ayrı sorumluluklarla kurdum. Gemini tarafındaki hatalar sınıflandırılıp yedek modellerle yeniden deneniyor.",
  "highlights": [
    "faster-whisper ile zaman kodlama",
    "Demucs ile vokal ayırma",
    "Model yedekleme zinciri",
    "FFmpeg ile altyazı gömme"
  ],
  "flow": [
    [
      "Kullanıcı metni",
      "Kaynak"
    ],
    [
      "Whisper",
      "Zaman kodu"
    ],
    [
      "Gemini",
      "Türkçe düzeltme"
    ],
    [
      "FFmpeg",
      "Render"
    ]
  ],
  "shotAlts": [
    "Script-to-Sub yükleme arayüzü"
  ]
}
---
