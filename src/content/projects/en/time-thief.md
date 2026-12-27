---
{
  "title": "Time Thief",
  "label": "Google Play · Android",
  "summary": "A reflex game: stop the spinning needle in the green zone to crack vaults. Every hit earns seconds, every miss costs them.",
  "role": "Developer (Demrivo)",
  "problem": "If time accumulates the game gets easy and dull; if the penalty is too harsh, players quit on the first run.",
  "solution": "I capped the time economy per level, so hits can never push the clock above its ceiling. Rules live in pure functions, which makes the balance testable.",
  "highlights": [
    "Level and Master modes plus a daily heist",
    "Three jokers, themes and badges",
    "Canvas 2D rendering, sound effects synthesised with Web Audio",
    "Shareable score card drawn on canvas"
  ],
  "flow": [
    [
      "Tap",
      "Timing"
    ],
    [
      "Game core",
      "Time economy"
    ],
    [
      "Canvas 2D",
      "Dial and effects"
    ],
    [
      "Wallet",
      "Local save"
    ]
  ],
  "shotAlts": [
    "Time Thief dial gameplay",
    "Time Thief main menu"
  ]
}
---
