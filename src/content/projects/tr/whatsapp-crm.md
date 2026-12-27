---
{
  "title": "WhatsApp CRM & Satış Asistanı",
  "label": "Ticari ürün · Kapalı kaynak · Afinitem",
  "summary": "CRM kayıtlarıyla doğrulanan yanıtlar veren, gerektiğinde insana devreden WhatsApp satış asistanı.",
  "role": "Geliştirici, Afinitem",
  "problem": "Eksik CRM verisi olduğunda dil modeli fiyat veya ürün bilgisi uydurabilir.",
  "solution": "Asistanı yalnızca doğrulanmış kayıtlardan yanıt verecek koşullu bir akışa bağladım; eksik bilgide müşteriyi yönlendirir, gerektiğinde kontrolü ekibe devreder.",
  "highlights": [
    "n8n ile orkestrasyon",
    "OpenAI ve Supabase CRM entegrasyonu",
    "İnsana devir adımı",
    "Müşteri adı ve bağlantılar ekran görüntülerinde maskelendi"
  ],
  "flow": [
    [
      "WhatsApp",
      "Müşteri mesajı"
    ],
    [
      "n8n + OpenAI",
      "Koşullu asistan"
    ],
    [
      "Supabase CRM",
      "Doğrulanmış kayıt"
    ],
    [
      "İnsan devri",
      "Kontrollü satış"
    ]
  ],
  "shotAlts": [
    "Maskelenmiş WhatsApp asistanı özet yanıtı",
    "Maskelenmiş WhatsApp bilgi güncelleme konuşması",
    "Maskelenmiş WhatsApp güncel özet yanıtı"
  ]
}
---
