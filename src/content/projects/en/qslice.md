---
{
  "title": "QSlice",
  "label": "Closed testing · Android",
  "summary": "An app that turns two-column exam PDFs into solvable, resettable quizzes on your phone.",
  "role": "Developer (Demrivo)",
  "problem": "PDF text is scattered across page coordinates, and in two-column layouts questions and answer keys mix easily.",
  "solution": "I wrote a TypeScript parser, independent of React Native, that works from pdf.js coordinates. Scanned PDFs are read with on-device OCR; an optional cloud repair runs through a Cloudflare Worker.",
  "highlights": [
    "Import and solving happen on the device; no account",
    "Practice and exam modes with attempt history",
    "On-device OCR (ML Kit and Tesseract)",
    "Turkish and English interface"
  ],
  "flow": [
    [
      "Local PDF",
      "File picker"
    ],
    [
      "Extractor",
      "pdf.js coordinates"
    ],
    [
      "Parser",
      "Pure TypeScript"
    ],
    [
      "SQLite + Quiz",
      "Offline solving"
    ]
  ],
  "shotAlts": [
    "QSlice store image: PDF library",
    "QSlice store image: instant right and wrong",
    "QSlice store image: result summary"
  ]
}
---
