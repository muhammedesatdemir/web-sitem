---
{
  "title": "WhatsApp CRM & Sales Assistant",
  "label": "Commercial product · Closed source · Afinitem",
  "summary": "A WhatsApp sales assistant that answers from verified CRM records and hands over to a person when needed.",
  "role": "Developer, Afinitem",
  "problem": "When CRM data is incomplete, a language model may invent prices or product details.",
  "solution": "I bound the assistant to a conditional flow that answers only from verified records, guides the customer to fill gaps and hands control to the team when needed.",
  "highlights": [
    "Orchestrated with n8n",
    "OpenAI and Supabase CRM integration",
    "Human handoff step",
    "Client name and links are masked in screenshots"
  ],
  "flow": [
    [
      "WhatsApp",
      "Customer message"
    ],
    [
      "n8n + OpenAI",
      "Conditional assistant"
    ],
    [
      "Supabase CRM",
      "Verified record"
    ],
    [
      "Handoff",
      "Controlled sales"
    ]
  ],
  "shotAlts": [
    "Masked WhatsApp assistant summary reply",
    "Masked WhatsApp profile update conversation",
    "Masked WhatsApp updated summary reply"
  ]
}
---
