---
{
  "title": "Sunpath",
  "label": "Google Play · Android",
  "summary": "An offline light puzzle: slide the stones and use mirrors to guide sunlight to the heart of the temple.",
  "role": "Developer (Demrivo)",
  "problem": "Hand testing cannot guarantee that all 100 levels and the endless variations are solvable.",
  "solution": "I separated the rules into a pure core with no rendering. Every packaged level is verified with breadth-first search (BFS) and recorded solutions are replayed in tests.",
  "highlights": [
    "100 levels across 4 worlds plus an endless stream",
    "Daily levels and 30 achievements",
    "2.5D scene rendered with PixiJS",
    "Turkish, English, German, Spanish, Portuguese"
  ],
  "flow": [
    [
      "Pure rules",
      "state + move"
    ],
    [
      "BFS solver",
      "Level verification"
    ],
    [
      "PixiJS",
      "2.5D scene"
    ],
    [
      "Capacitor",
      "Android package"
    ]
  ],
  "shotAlts": [
    "Sunpath main menu and puzzle board",
    "Sunpath level one gameplay"
  ]
}
---
