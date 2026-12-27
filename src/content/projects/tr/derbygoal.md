---
{
  "title": "DerbyGoal",
  "label": "Canlı · Web + Android",
  "summary": "8.912 futbolcu ve 6.240 kulüp verisi üzerinde 10 oyun modlu futbol kartı ve tahmin oyunu. Tüm modlar gerçek zamanlı çok oyunculu oynanır.",
  "role": "Ürün sahibi ve geliştirici (Demrivo)",
  "problem": "Online maçta doğru cevap istemciye erken sızarsa oyun anlamını yitirir; aynı anda gelen iki hamle de oyun durumunu bozabilir.",
  "solution": "Oyun durumunu sunucu otoritesinde tuttum: atomik eşleştirme, sürüm kontrollü (optimistic lock) hamle doğrulama ve Ably hibrit push ile canlı yayın. Oyun motoru saf TypeScript ve tohumlu rastgelelikle deterministik çalışır.",
  "highlights": [
    "10 oyun modunun tamamı online; İmposter yalnızca online (3-5 kişi)",
    "Web (derbygoal.com) ve Android uygulaması aynı oyun motorunu kullanıyor",
    "Cevaplar açıklanana kadar istemciye gönderilmiyor",
    "17 dil destekli web arayüzü"
  ],
  "flow": [
    [
      "Oyuncu",
      "Hesap ve maç hamleleri"
    ],
    [
      "Saf TS motoru",
      "Tohumlu, deterministik durum"
    ],
    [
      "Sunucu API",
      "Atomik hamle doğrulama"
    ],
    [
      "Ably + Neon",
      "Canlı yayın ve kalıcılık"
    ]
  ],
  "shotAlts": [
    "DerbyGoal düello ekranında futbolcu kartları",
    "DerbyGoal maç sonucu kadro ekranı",
    "DerbyGoal Kareleri Kap modunda kulüp tablosu",
    "DerbyGoal web sürümünde oyun modu seçimi"
  ]
}
---
