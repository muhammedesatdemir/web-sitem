---
{
  "title": "Slow Dodge",
  "label": "Google Play · Android",
  "summary": "An arcade dodger: lift your finger and time slows down, but your life clock drains twice as fast.",
  "role": "Developer (Demrivo)",
  "problem": "Allocating memory inside a loop full of hazards and particles causes stutter on low-end phones.",
  "solution": "I used fixed-size object pools, so the simulation step creates no new objects or arrays. The simulation is independent of rendering and testable.",
  "highlights": [
    "Drag-to-dodge control with a slow-motion trade-off",
    "Security cameras, lasers and turrets",
    "Floor mode and endless mode, 18 achievements",
    "Five languages"
  ],
  "flow": [
    [
      "Touch",
      "Target follow"
    ],
    [
      "Pure simulation",
      "Fixed step"
    ],
    [
      "Object pools",
      "Allocation-free loop"
    ],
    [
      "Canvas 2D",
      "Corridor scene"
    ]
  ],
  "shotAlts": [
    "Slow Dodge main menu",
    "Slow motion moment in the Slow Dodge corridor"
  ]
}
---
