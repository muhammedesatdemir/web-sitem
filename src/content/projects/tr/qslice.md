---
{
  "title": "QSlice",
  "label": "Kapalı testte · Android",
  "summary": "İki sütunlu sınav PDF’lerini telefonda çözülebilir, sıfırlanabilir testlere dönüştüren uygulama.",
  "role": "Geliştirici (Demrivo)",
  "problem": "PDF’te metin, sayfadaki koordinatlara dağılmış durumda; iki sütun düzeninde sorular ve cevap anahtarı kolayca karışıyor.",
  "solution": "pdf.js’ten gelen koordinatları kullanan, React Native’den bağımsız bir TypeScript ayrıştırıcı yazdım. Taranmış PDF’ler cihaz içi OCR ile okunur; isteğe bağlı bulut onarımı Cloudflare Worker üzerinden çalışır.",
  "highlights": [
    "İçe aktarma ve çözme cihazda, hesap gerekmez",
    "Pratik ve sınav modları, deneme geçmişi",
    "Cihaz içi OCR (ML Kit ve Tesseract)",
    "Türkçe ve İngilizce arayüz"
  ],
  "flow": [
    [
      "Yerel PDF",
      "Dosya seçimi"
    ],
    [
      "Çıkarıcı",
      "pdf.js koordinatları"
    ],
    [
      "Ayrıştırıcı",
      "Saf TypeScript"
    ],
    [
      "SQLite + Test",
      "Yerel çözüm"
    ]
  ],
  "shotAlts": [
    "QSlice mağaza görseli: PDF listesi",
    "QSlice mağaza görseli: anında doğru ve yanlış",
    "QSlice mağaza görseli: sonuç özeti"
  ]
}
---
