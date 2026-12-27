---
{
  "title": "Explainable Sentiment Analysis of Turkish Hotel Reviews",
  "label": "IEEE publication · Patent application",
  "summary": "Transformer models trained under a leakage-free protocol, with explanations of their decisions. Presented at IDAP 2026 and published on IEEE Xplore.",
  "role": "Researcher and developer · Patent application no. 2026/001506",
  "problem": "When duplicate and templated reviews land in both training and test sets, model performance looks better than it is.",
  "solution": "We built a leakage-free split protocol, compared ELECTRA-tr, BERTurk, mBERT and XLM-RoBERTa with weighted cross-entropy, and explained decisions with SHAP and LIME.",
  "highlights": [
    "Paper: “Leakage-Aware and Explainable Sentiment Analysis of Turkish Hotel Reviews Using Transformer Models”",
    "Dataset of 14,337 reviews",
    "0.841 macro F1 and 90.1% accuracy with ELECTRA-tr",
    "IEEE Xplore document 11727897",
    "Interactive demo with FastAPI and React"
  ],
  "flow": [
    [
      "Raw reviews",
      "14,337 rows"
    ],
    [
      "Leakage-free split",
      "Cleaning"
    ],
    [
      "Transformer",
      "ELECTRA-tr + WCE"
    ],
    [
      "SHAP + LIME",
      "Explanation"
    ]
  ],
  "shotAlts": []
}
---
