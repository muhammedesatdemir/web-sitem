---
{
  "title": "Merzigo Enterprise Platforms",
  "label": "Enterprise · Closed source (NDA)",
  "summary": ".NET 8 services and React interfaces for helpdesk, intranet and operations platforms.",
  "role": "Software intern, then software engineer (March – October 2026)",
  "problem": "Approval processes had to be traceable, and large files had to move without loading the application server.",
  "solution": "I built state-machine approval flows with an audit trail and routed file transfers straight to object storage with time-limited presigned URLs.",
  "highlights": [
    "Services based on Clean Architecture and CQRS",
    "Ocelot API Gateway and role-based authorisation",
    "React and TypeScript; migrated legacy JSX screens to TSX",
    "Event-driven notifications and task assignment"
  ],
  "flow": [
    [
      "React UI",
      "Request and upload"
    ],
    [
      "Ocelot Gateway",
      "Routing and auth"
    ],
    [
      ".NET 8 + CQRS",
      "Business rules"
    ],
    [
      "R2 / S3",
      "Signed transfer"
    ]
  ],
  "shotAlts": []
}
---
