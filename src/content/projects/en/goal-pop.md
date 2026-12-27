---
{
  "title": "Goal Pop: Soccer Swarm",
  "label": "Closed testing · Android",
  "summary": "A 3D football pinball game: aim with a slingshot and watch a swarm of balls bounce off the defenders.",
  "role": "Developer (Demrivo)",
  "problem": "With dozens of balls bouncing at once, physics must give the same result on every device and stay smooth.",
  "solution": "I wrote a deterministic 60 Hz fixed-step simulation independent of rendering; Three.js only reads the state and draws it.",
  "highlights": [
    "Cup rounds and a career mode",
    "Country packs and permanent upgrades",
    "Synthesised effects with no audio files",
    "Game core covered by Vitest"
  ],
  "flow": [
    [
      "Aim",
      "Slingshot input"
    ],
    [
      "Simulation",
      "Deterministic 60 Hz"
    ],
    [
      "Session",
      "Rules and score"
    ],
    [
      "Three.js",
      "3D view"
    ]
  ],
  "shotAlts": [
    "Aiming on the Goal Pop pitch",
    "Goal Pop main menu",
    "Balls bouncing on the Goal Pop pitch"
  ]
}
---
