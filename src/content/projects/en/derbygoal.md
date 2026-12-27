---
{
  "title": "DerbyGoal",
  "label": "Live · Web + Android",
  "summary": "A football card and prediction game with 10 modes, built on data for 8,912 players and 6,240 clubs. Every mode can be played as real-time multiplayer.",
  "role": "Product owner and developer (Demrivo)",
  "problem": "In an online match the game is pointless if the correct answer leaks to the client early, and two moves arriving at once can corrupt the state.",
  "solution": "The server owns the game state: atomic matchmaking, version-checked (optimistic lock) move validation and Ably hybrid push for live events. The game engine is pure TypeScript and deterministic through seeded randomness.",
  "highlights": [
    "All 10 modes are playable online; Imposter is online-only (3-5 players)",
    "The web app (derbygoal.com) and the Android app share one game engine",
    "Answers never reach the client before reveal",
    "Web interface in 17 languages"
  ],
  "flow": [
    [
      "Player",
      "Account and match actions"
    ],
    [
      "Pure TS engine",
      "Seeded, deterministic state"
    ],
    [
      "Server API",
      "Atomic move validation"
    ],
    [
      "Ably + Neon",
      "Realtime events and persistence"
    ]
  ],
  "shotAlts": [
    "Player cards on the DerbyGoal duel screen",
    "DerbyGoal full-time squad result screen",
    "Club grid in the DerbyGoal grid-capture mode",
    "Game mode selection on the DerbyGoal website"
  ]
}
---
