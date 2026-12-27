---
{
  "title": "YouTube Content Factory",
  "label": "Commercial product · Private repo · Afinitem",
  "summary": "A pipeline that automates long-form (16:9) and Shorts (9:16) video production, from script to YouTube upload.",
  "role": "Developer, Afinitem",
  "problem": "When a voiceover, media or render step fails, redoing the whole production is expensive.",
  "solution": "I split the pipeline into separate stages: script, voiceover, stock video, render, validation and upload. An interrupted run can be resumed.",
  "highlights": [
    "Script and scene plan with OpenAI",
    "Gemini TTS voiceover with an Edge fallback",
    "Scene-based stock video from Pixabay",
    "Upload through the YouTube Data API"
  ],
  "flow": [
    [
      "Script",
      "OpenAI"
    ],
    [
      "Voice + music",
      "Gemini TTS"
    ],
    [
      "Render",
      "Video and subtitles"
    ],
    [
      "Publish",
      "YouTube Data API"
    ]
  ],
  "shotAlts": [
    "Pipeline steps and live log in the production tool",
    "Production tool during upload"
  ]
}
---
