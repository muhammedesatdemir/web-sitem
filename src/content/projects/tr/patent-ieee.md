---
{
  "title": "Türkçe Otel Yorumlarında Açıklanabilir Duygu Analizi",
  "label": "IEEE yayını · Patent başvurusu",
  "summary": "Veri sızıntısını engelleyen protokolle eğitilen transformer modelleri ve karar açıklamaları. IDAP 2026’da sunuldu, IEEE Xplore’da yayımlandı.",
  "role": "Araştırmacı ve geliştirici · Patent başvuru no: 2026/001506",
  "problem": "Tekrarlı ve şablon yorumlar eğitim ile test kümesine birlikte düştüğünde model başarısı olduğundan yüksek görünüyor.",
  "solution": "Sızıntısız bölme protokolü kurup ELECTRA-tr, BERTurk, mBERT ve XLM-RoBERTa’yı ağırlıklı çapraz entropiyle karşılaştırdık; kararları SHAP ve LIME ile açıkladık.",
  "highlights": [
    "Bildiri: “Leakage-Aware and Explainable Sentiment Analysis of Turkish Hotel Reviews Using Transformer Models”",
    "14.337 yorumluk veri kümesi",
    "ELECTRA-tr ile 0,841 makro F1 ve %90,1 doğruluk",
    "IEEE Xplore belge no: 11727897",
    "FastAPI ve React ile etkileşimli demo"
  ],
  "flow": [
    [
      "Ham yorumlar",
      "14.337 kayıt"
    ],
    [
      "Sızıntısız bölme",
      "Temizleme"
    ],
    [
      "Transformer",
      "ELECTRA-tr + WCE"
    ],
    [
      "SHAP + LIME",
      "Açıklama"
    ]
  ],
  "shotAlts": []
}
---
