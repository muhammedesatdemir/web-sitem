---
{
  "title": "Vardiya Planı (Shift Planner)",
  "label": "Google Play · Android",
  "summary": "A free, ad-free shift calendar and overtime tracker for rotating-shift and on-call workers that works without a network.",
  "role": "Developer (Demrivo)",
  "problem": "A rotating cycle must not drift at month boundaries, and days edited or locked by hand must survive when a new plan is generated.",
  "solution": "The scheduling engine carries the cycle offset across months and skips locked days. Storage sits behind a repository interface, so the business logic is testable without a device.",
  "highlights": [
    "All data stays on the device; no account, no server",
    "Built-in and custom shift templates",
    "Monthly overtime summary, notes and public holidays",
    "CSV export and sharing"
  ],
  "flow": [
    [
      "Shift template",
      "Recurring day pattern"
    ],
    [
      "Cycle engine",
      "Month-boundary offsets"
    ],
    [
      "Local store",
      "File and memory"
    ],
    [
      "Calendar + CSV",
      "Plan and export"
    ]
  ],
  "shotAlts": [
    "Today's shift on the Vardiya Planı home screen",
    "Monthly calendar view in Vardiya Planı",
    "Shift template list in Vardiya Planı"
  ]
}
---
