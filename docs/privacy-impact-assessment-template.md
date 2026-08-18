# Privacy Impact Assessment (PIA) Report

> **Standard:** National Privacy Commission (NPC) Advisory No. 2017-01 & NPC Circular 2023-06  
> **Project / System Name:** [Product Name]  
> **Personal Information Controller (PIC):** [Organization Name]  
> **Date of Assessment:** [YYYY-MM-DD]  
> **Lead Assessor / DPO:** [DPO Name / Security Lead]

Complete a new PIA before launching a processing system or a substantial change to one.

---

## 1. Description of the processing operation

### 1.1 Purpose of the project
[One paragraph: what the system does and why personal data is needed.]

### 1.2 Data elements processed
| Category | Specific Data Elements | Classification | Source |
| :--- | :--- | :--- | :--- |
| **Personal Identifiers** | First Name, Last Name | Personal Information (PI) | [Form / import / API] |
| **Contact Data** | Email Address, Mobile Phone Number | Personal Information (PI) | [Form / import / API] |
| **Operational Metadata** | User ID, timestamps | Personal Information (Linked) | System generated |

*Note whether Sensitive Personal Information (SPI) is in or out of scope.*

### 1.3 Data flow lifecycle
```
[1. Collection] ──► [2. Validation] ──► [3. Encrypted Storage]
                                              │
                                              ▼
[5. Deletion / Export] ◄── [4. Use for declared purpose]
```

---

## 2. Privacy principles

| Principle | NPC Requirement | Implementation | Status |
| :--- | :--- | :--- | :--- |
| **Transparency** | Informed prior to collection | [Notice / consent UI] | [ ] |
| **Legitimate Purpose** | Specified, explicit, lawful | [Purpose statement] | [ ] |
| **Proportionality** | Minimization and retention limits | [Fields + retention window] | [ ] |
| **Data Quality** | Accurate and up to date | [Edit / rectification] | [ ] |
| **Fairness** | No deceptive design | [NPC Advisory 2023-01] | [ ] |

---

## 3. Risk assessment & treatment

| Risk ID | Threat Scenario | Impact | Likelihood | Inherent Risk | Mitigation | Residual Risk |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **R-01** | Device or database compromise exposing personal records | High | Medium | **HIGH** | Encrypt at rest; access control | [ ] |
| **R-02** | Names, emails, or phones in logs or crash reports | Medium | High | **HIGH** | Privacy gates; masking helpers | [ ] |
| **R-03** | Indefinite retention | Medium | High | **HIGH** | Retention policy + purge | [ ] |
| **R-04** | No erasure or correction path | Medium | Medium | **MEDIUM** | In-product delete / edit / export | [ ] |
| **R-05** | Identifiers leaking PII in URLs, QR codes, or shares | Medium | Low | **MEDIUM** | Opaque IDs; no PII in payloads | [ ] |

---

## 4. Safeguards (NPC Circular 2023-06)

1. **Organizational:** DPO, published privacy policy, staff training.
2. **Technical:** TLS 1.2+, AES-256 at rest, PII masking in non-privileged views.
3. **Breach management:** 72-hour notification via NPC DBNMS (Circular 16-03).

---

## 5. Sign-off

- **Assessment Status:** [DRAFT / APPROVED / APPROVED WITH CONDITIONS]
- **Next Review Date:** [Annual, or on major schema change]

| Role | Name | Signature / Timestamp |
| :--- | :--- | :--- |
| **Lead Developer** | | |
| **Data Protection Officer (DPO)** | | |
