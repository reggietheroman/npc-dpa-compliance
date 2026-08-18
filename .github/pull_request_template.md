## Summary of Changes
<!-- Describe the changes and intent of this pull request -->

## Philippine Data Privacy Act (RA 10173) Compliance Gate

- [ ] **Data Minimization:** No new personal data fields without updating the Privacy Impact Assessment (`docs/privacy-impact-assessment-template.md`).
- [ ] **Zero PII Logging:** No unmasked names, emails, or phone numbers in `console.log`, crash telemetry, or error messages.
- [ ] **Storage Security:** Personal information is encrypted at rest.
- [ ] **Data Subject Rights:** Models still support delete (Erasure), update (Rectification), and export (Portability).
- [ ] **No Dark Patterns:** Consent UI follows NPC Advisory 2023-01 (equal button weight, no pre-checked boxes).
- [ ] **Automated Privacy Gate:** Passed `npm run privacy-check` (or `node scripts/verify-privacy-gates.js`).
