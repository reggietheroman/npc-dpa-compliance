# NPC Data Privacy Act Compliance Kit

Reusable documentation, Cursor rules, agent skills, and CI gates for **Republic Act No. 10173** (Philippine Data Privacy Act of 2012) and National Privacy Commission (NPC) circulars.

This kit is meant to be copied into any product that processes personal data of Philippine residents — names, emails, phone numbers, identifiers, and similar fields — so privacy compliance is part of day-to-day development, not a late-stage review.

This is **not legal advice**. Confirm DPO designation, NPCRS registration, and product-specific notices with qualified counsel.

## What you get

```
npc-dpa-compliance/
├── docs/                                 # Research, plan, and fill-in templates
├── .cursor/rules/privacy-compliance.mdc  # Always-on coding guardrails
├── .cursor/skills/dpa-compliance-check/  # On-demand audit skill
├── .github/pull_request_template.md
└── scripts/verify-privacy-gates.js       # Static PII / artifact scan
```

Open this repository in Cursor to use the rules and skill here. To apply them to another product, copy the files into that product's repo (Cursor only loads `.cursor/` from the workspace you have open).

## Adopt in another project

From the consuming repo root:

```bash
KIT=/path/to/npc-dpa-compliance

mkdir -p .cursor/rules .cursor/skills/dpa-compliance-check docs scripts .github

cp "$KIT/.cursor/rules/privacy-compliance.mdc" .cursor/rules/
cp "$KIT/.cursor/skills/dpa-compliance-check/SKILL.md" .cursor/skills/dpa-compliance-check/
cp "$KIT/docs/"*.md docs/
cp "$KIT/scripts/verify-privacy-gates.js" scripts/
cp "$KIT/.github/pull_request_template.md" .github/
```

Then:

1. Fill `docs/privacy-impact-assessment-template.md` and `docs/privacy-notice-template.md` for **your** product.
2. Add `"privacy-check": "node ./scripts/verify-privacy-gates.js"` to `package.json` scripts.
3. Run `npm run privacy-check` in CI and before merge.
4. Point `AGENTS.md` (or equivalent) at `.cursor/rules/privacy-compliance.mdc`.

## Layers

| Layer | Path in this kit | Role |
| :--- | :--- | :--- |
| **Docs** | `docs/` | Shared legal summary, plan, and fill-in templates |
| **Rules** | `cursor/rules/` | Persistent AI/developer guardrails once copied to `.cursor/rules/` |
| **Skills** | `cursor/skills/` | On-demand privacy audit workflow |
| **Gates** | `scripts/` + `github/` | Automated scan + PR checklist |

## Official sources

- [RA 10173](https://privacy.gov.ph/data-privacy-act/)
- [IRR](https://privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012/)
- [NPC circulars and advisories](https://privacy.gov.ph/pips-and-pics/advisories-circulars/)
