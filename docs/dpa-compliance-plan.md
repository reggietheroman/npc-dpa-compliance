# Data Privacy Act (RA 10173) Compliance & Privacy-by-Design Plan

> **Applicable Authority:** National Privacy Commission (NPC) of the Philippines  
> **Objective:** Make RA 10173 and NPC circulars (especially 2023-06, 2023-04, 2022-04, and 16-03) part of the development process through **Privacy-by-Design**, using persistent **Rules**, **Skills**, and **Gates**.

Copy this kit into the product repository, then replace placeholders with the product’s actual data flows.

---

## 1. Gap analysis template

Fill this table for the consuming product:

```
┌──────────────────────────────────────┬───────────────────────────────┬──────────────────────────────────────────┐
│ Privacy Dimension                    │ Current State                 │ Typical Gap (RA 10173 / NPC Circular)    │
├──────────────────────────────────────┼───────────────────────────────┼──────────────────────────────────────────┤
│ 1. Data Schema & Minimization        │ Fields collected today        │ New PI fields need purpose, validation,  │
│                                      │                               │ and masking.                             │
├──────────────────────────────────────┼───────────────────────────────┼──────────────────────────────────────────┤
│ 2. Storage at Rest                   │ Where records live            │ NPC Circular 2023-06 requires encryption │
│                                      │                               │ of personal data at rest (AES-256).      │
├──────────────────────────────────────┼───────────────────────────────┼──────────────────────────────────────────┤
│ 3. Transparency & Privacy Notice     │ Notice / consent UI present?  │ Sec. 16(1) & Circular 2023-04 require    │
│                                      │                               │ notice prior to collection.              │
├──────────────────────────────────────┼───────────────────────────────┼──────────────────────────────────────────┤
│ 4. Data Subject Rights               │ Create / read only?           │ Need delete (Erasure), edit              │
│                                      │                               │ (Rectification), and JSON/CSV export.    │
├──────────────────────────────────────┼───────────────────────────────┼──────────────────────────────────────────┤
│ 5. Data Retention & Auto-Purge       │ Indefinite storage?           │ Proportionality requires a retention     │
│                                      │                               │ timeline and disposal method.            │
├──────────────────────────────────────┼───────────────────────────────┼──────────────────────────────────────────┤
│ 6. Developer & CI/CD Gates           │ Lint / unit tests only?       │ Need automated PII-leak and privacy      │
│                                      │                               │ regression checks.                       │
└──────────────────────────────────────┴───────────────────────────────┴──────────────────────────────────────────┘
```

---

## 2. The 4-phase compliance roadmap

```
  ┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
  │     PHASE 1     │       │     PHASE 2     │       │     PHASE 3     │       │     PHASE 4     │
  │   Governance &  │ ────► │  Privacy-by-    │ ────► │  Rules, Skills  │ ────► │  Incident Prep  │
  │   Assessment    │       │  Design Code    │       │    & CI Gates   │       │   & Continuous  │
  │   (Weeks 1-2)   │       │   (Weeks 3-4)   │       │   (Weeks 5-6)   │       │      Audit      │
  └─────────────────┘       └─────────────────┘       └─────────────────┘       └─────────────────┘
```

### Phase 1: Governance & Privacy Impact Assessment (Weeks 1-2)
1. **Designate a Data Protection Officer (DPO)** or Compliance Officer for Privacy (COP).
2. **Conduct Privacy Impact Assessment (PIA)** using `docs/privacy-impact-assessment-template.md`.
3. **Draft core documents**:
   - In-app Privacy Notice (`docs/privacy-notice-template.md`)
   - Data retention and disposal policy
   - NPCRS registration evaluation (NPC Circular 2022-04 thresholds)

### Phase 2: Technical architecture & Privacy-by-Design (Weeks 3-4)

#### A. Data minimization & schema
Only store fields required for the declared purpose. Normalize emails (lowercase, trim) and phone numbers (E.164). Record `createdAt` so retention can be enforced.

```typescript
export type PersonalRecord = {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber?: string;
  createdAt: string;
};
```

#### B. Storage encryption at rest (NPC Circular 2023-06)
- Encrypt personal records before writing to disk or a database (AES-256-GCM).
- Keep encryption keys in a hardware-backed store (Keychain/Keystore, KMS, or equivalent).
- On web, prefer Web Crypto with non-extractable keys.

#### C. Privacy notice & express consent (NPC Circular 2023-04 & Advisory 2023-01)
- Show the notice **before** first collection.
- Equal visual weight for accept vs decline; no pre-checked boxes; unbundled optional purposes.

#### D. Data subject rights
Every personal-data entity needs:
1. **Access & Rectification** — view and edit
2. **Erasure** — delete one record and wipe all product data
3. **Portability** — export JSON or CSV
4. **Informed** — durable privacy policy entry point in the UI

#### E. Masking
Default list/admin-lite views should mask emails (`j***@example.com`) and phones (`+63 917 *** 4567`). Full values require an intentional reveal.

### Phase 3: Rules, skills, and gates (Weeks 5-6)
Install this kit’s Cursor rule, agent skill, privacy-check script, and PR template. See section 3.

### Phase 4: Operations (ongoing)
72-hour breach playbook, quarterly PIA review, annual NPCRS renewal.

---

## 3. Rules, skills, and gates

```
                                  ┌────────────────────────────────┐
                                  │   DEVELOPMENT WORKFLOW GATES   │
                                  └───────────────┬────────────────┘
                                                  │
                 ┌────────────────────────────────┼────────────────────────────────┐
                 ▼                                ▼                                ▼
       ┌───────────────────┐            ┌───────────────────┐            ┌───────────────────┐
       │   LAYER 1: RULES  │            │  LAYER 2: SKILLS  │            │  LAYER 3: GATES   │
       │                   │            │                   │            │                   │
       │ Persistent AI     │            │ Reusable Audit &  │            │ Pre-commit & CI/CD│
       │ Coding Guardrails │            │ Verification Tools│            │ Automated Checks  │
       │ (.cursor/rules/)  │            │ (.cursor/skills/) │            │ (Scripts & Tests) │
       └───────────────────┘            └───────────────────┘            └───────────────────┘
```

### Layer 1: Rules
Copy `.cursor/rules/privacy-compliance.mdc` into the product repo (`alwaysApply: true`).

Enforces:
1. Zero raw PII in logs and telemetry
2. No unencrypted writes of personal data
3. Privacy notice updates when collection points change
4. Erasure, rectification, and portability for new personal-data entities

### Layer 2: Skills
Copy `.cursor/skills/dpa-compliance-check/` into the product repo. Use it on PRs and schema changes.

### Layer 3: Gates

```
Code Change ──► [Gate 1: Pre-Commit] ──► [Gate 2: CI Tests] ──► [Gate 3: PR Checklist] ──► [Gate 4: Release]
                   (PII scan)              (privacy unit tests)     (DPO / security)          (NPC seal / audit)
```

#### Gate 1: Static scan
`scripts/verify-privacy-gates.js` via `npm run privacy-check`.

#### Gate 2: Product test suite
Add tests in the consuming app for erasure, export format, masking, consent-before-ingest, and sanitized logs.

#### Gate 3: Pull request
Copy `.github/pull_request_template.md` into the product repo.

#### Gate 4: Release
Confirm DPO contact, active privacy policy URL, dependency audit, and retention job.

---

## 4. Cadence

| Cadence | Activity | Owner |
| :--- | :--- | :--- |
| **Per commit / PR** | Privacy gates and PR checklist | Developer / CI |
| **Monthly** | Review crash/telemetry for PII leakage | Engineering lead |
| **Quarterly** | PIA vs backlog; dependency audit | DPO & tech lead |
| **Bi-annually** | Mock data-subject request (erase / export) | DPO |
| **Annually** | NPCRS renewal and incident summary | DPO & management |
| **As needed (72-hour SLA)** | Breach protocol (NPC Circular 16-03) | Incident response |

---

## 5. Kit inventory

| # | Deliverable | Path in this repository |
| :--- | :--- | :--- |
| 1 | Statutory research summary | `docs/npc-data-privacy-act-summary.md` |
| 2 | Compliance & architecture plan | `docs/dpa-compliance-plan.md` |
| 3 | Privacy notice template | `docs/privacy-notice-template.md` |
| 4 | Privacy Impact Assessment template | `docs/privacy-impact-assessment-template.md` |
| 5 | Cursor privacy rule | `.cursor/rules/privacy-compliance.mdc` |
| 6 | Cursor audit skill | `.cursor/skills/dpa-compliance-check/SKILL.md` |
| 7 | Privacy gate scanner | `scripts/verify-privacy-gates.js` |
| 8 | PR checklist | `.github/pull_request_template.md` |
