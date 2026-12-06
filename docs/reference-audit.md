# Reference functionality audit

Audited on 6 December 2026 against the publicly delivered client code of [CBMDF Cão Guia](https://cbmdf-cao-guia.web.app/). The live application requires Google authentication, so the route and form inventory is observable, while authenticated behavior and data rules are not. CGB is an independent prototype.

| Reference area visible in client | CGB implementation | Current limit |
| --- | --- | --- |
| Dashboard and global navigation | Operational dashboard, metrics, alerts, search, responsive navigation | Data is local to one browser |
| Dogs and detailed profile | Profiles, family and litter links, score history, health, training, socialization, timeline, files | No shared cloud profile |
| Monthly socialization | 43 question fields for home and walks, draft/completed state, four scored dimensions | Questions are adapted; no verified official form wording or workflow |
| Families | Volunteer directory, status, dog placement history, next withdrawal, contact | No authentication or role-specific view |
| Litters | Parents, dates, counts, offspring list, batch weighing | No notifications to external parties |
| Feed | Types, bag weights, stock ledger, restock, consumption, family withdrawal, charts and projection | Projection is a simple recent-rate estimate |
| Alerts | Health due dates, low feed stock, family withdrawals, birthdays | In-app only; no push or email delivery |
| Training configuration and sessions | Configurable blocks and exercises, per-exercise scores, session history | No instructor approval workflow |
| Profile and users | Local profile and team directory with displayed roles | Roles are metadata only, not access controls |
| Installable app | Web manifest and offline interface cache | Records remain in browser storage |

## Verified scope

The reference client exposes routes for dashboard, dogs, families, litters, feed history and types, alerts, users, profile, and training configuration. Its dog profile presents general, health, socialization, training, timeline, photos, documents, and puppy-related sections. The client also exposes role labels for administrator, internal staff, socializer, and veterinarian.

An authenticated account is required to verify permission rules, field validation, exact questionnaire wording, server reports, notifications, and interactions with existing records. Those functions are **not claimed as equivalent**. The CGB screens implement the visible workflows as a usable local prototype and distinguish sample data from personal records.

## Next production steps

1. Provision a managed backend with Google sign-in and enforced roles for administrators, instructors, socializers, and veterinarians.
2. Move dog records and media from browser storage to encrypted shared storage, with consent, retention rules, access logs, and tested backups.
3. Validate behavior questions and score weights with qualified trainers; compare ratings across assessors before operational use.
4. Add scheduled reminders and approval workflows for vaccinations, family transfers, feed withdrawals, and training milestones.
5. Add longitudinal outcomes, cohort comparisons, and data quality indicators, with explicit definitions and no invented performance claims.
