---
name: dpa-compliance-check
description: Audit code changes, schemas, storage, and UI for Philippine Data Privacy Act (RA 10173) and National Privacy Commission (NPC) compliance. Use when reviewing PRs, adding PII fields, or auditing privacy safeguards.
disable-model-invocation: true
---

# Philippine DPA & NPC Compliance Audit Skill

Audit against **RA 10173**, **NPC Circular 2023-06**, and **NPC Advisory 2023-01**.

---

## Audit Checklist

### 1. Zero Plaintext PII in Logs & Telemetry
- [ ] Scan `console.log`, `console.warn`, `console.error`, and telemetry.
- [ ] Full names, emails, phone numbers, and complete user objects are not logged in plaintext.
- [ ] Catch blocks do not interpolate raw contact details.

### 2. Encryption at Rest & Secure Storage
- [ ] Personal records are not written as plaintext JSON to local storage or unencrypted tables.
- [ ] Encryption keys live in a hardware-backed store or KMS.

### 3. Data Minimization & Validation
- [ ] New fields are necessary for the declared purpose and listed in the PIA.
- [ ] Emails and phones are validated and normalized.
- [ ] Non-privileged views use `maskEmail` / `maskPhone` (or equivalent).

### 4. Data Subject Rights
- [ ] **Erasure:** Single-record delete and full wipe.
- [ ] **Rectification:** Edit/update.
- [ ] **Portability:** Structured CSV or JSON export.
- [ ] **Transparency:** New collection points appear in the privacy notice.

### 5. Consent & UI (No Dark Patterns)
- [ ] No coercive colors, sizes, or pre-ticked boxes.
- [ ] Equal prominence for Accept and Decline.

---

## Automated scan

```bash
node scripts/verify-privacy-gates.js
```

---

## Audit output template

```markdown
### NPC Data Privacy Act Audit Report

- **Audit Target:** [File / PR / Diff]
- **Compliance Status:** [PASS / FAIL / ACTION REQUIRED]

#### Findings:
1. **PII Logging:** [Passed / Found unmasked logging]
2. **Storage Security:** [Encrypted / Plaintext storage detected]
3. **Data Minimization:** [Verified / Excessive fields]
4. **Data Subject Rights:** [Supported / Missing deletion/export]
5. **UI & Consent:** [No dark patterns / Coercive UI]

#### Required Actions:
- [Action item]
```
