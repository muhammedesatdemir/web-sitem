---
{
  "title": "Script-to-Sub",
  "label": "R&D · Open source",
  "summary": "A video tool that produces Turkish subtitles aligned to your script or fully automatically.",
  "role": "Developer",
  "problem": "Transcription must not alter the original text, and in automatic mode corrections must stay aligned to timestamps.",
  "solution": "I built the two modes with separate responsibilities. Gemini errors are classified and retried with fallback models.",
  "highlights": [
    "Timestamps with faster-whisper",
    "Vocal isolation with Demucs",
    "Model fallback chain",
    "Subtitle burn-in with FFmpeg"
  ],
  "flow": [
    [
      "User script",
      "Source"
    ],
    [
      "Whisper",
      "Timestamps"
    ],
    [
      "Gemini",
      "Turkish correction"
    ],
    [
      "FFmpeg",
      "Render"
    ]
  ],
  "shotAlts": [
    "Script-to-Sub upload interface"
  ]
}
---
