# CGB · Cão-Guia Bombeiro

> **Independent, local-first prototype.** A management dashboard for dogs in guide-dog and service-dog training. CGB is an independent project and is not an official institutional product.

[Open the dashboard](https://enoguarana.github.io/CGB-Cao-Guia-Bombeiro/) · [Feature overview](docs/features.md) · [Mobile view](docs/screenshots/dashboard-mobile.png)

![CGB operational dashboard](docs/screenshots/dashboard-desktop.png)

### Interface preview

| Dog tracking | Feed operations | Mobile dashboard |
| --- | --- | --- |
| ![Dog list](docs/screenshots/dogs-desktop.png) | ![Feed ledger and projection](docs/screenshots/feed-desktop.png) | ![Mobile dashboard](docs/screenshots/dashboard-mobile.png) |

## Working modules

- **Dogs:** profiles, stage and operational phase, breed, sex, trainer, family and litter links, photos, documents, and a combined timeline.
- **Behavior:** transparent 0–100 score from five instructor-entered criteria; score history and a 43-field monthly socialization questionnaire covering home and walks. Draft and completed reports are separate.
- **Training:** sessions and next dates, configurable blocks and exercises, per-exercise scores, session notes, and trend views.
- **Health:** consultations, vaccines, deworming, medication and other care; next doses, veterinary contact, weights, and heat-cycle observations.
- **Families:** volunteer profiles, status, household information, dog placement history, and feed withdrawals.
- **Litters:** parent dogs, birth information, offspring counts, and batch weighing.
- **Feed:** types and bag weights, restocks, internal consumption, family withdrawals, current balances, monthly outflow and a simple 30-day projection. Stock cannot go below zero through the form.
- **Alerts:** overdue or upcoming care, low feed stock, upcoming family withdrawals, and birthdays.
- **Operations:** global search, date and dog filters, CSV export, JSON backup/restore, print view, installable offline shell, and a local team directory.

The attached user-provided photo appears in the dashboard. Demo dogs, families and measurements are clearly fictional and remain separate from personal records.

## How the score works

Each criterion is rated 1–5. The normalized weighted sum uses focus (25%), distractions (20%), recovery (20%), commands (20%) and welfare (15%). All ones produce 0; all fives produce 100. This is **not an AI prediction, diagnostic result, or automatic aptitude verdict**. The instructor interprets trends and context.

The earlier `src/predict.py` returned a fixed 84% success probability for any video. That placeholder was removed. No trained or validated video model is included.

## Run and test

```bash
python -m http.server 8000 --directory web
node --test tests/core.test.mjs
```

Open `http://localhost:8000/`. No build step or Python packages are needed for the dashboard. The research scaffold in `src/` has separate dependencies in `requirements.txt`.

Records and uploaded small files are kept in **this browser's local storage**. Export a JSON backup before clearing browser data. Offline support caches the interface, not a shared database. The local team directory records roles but **does not enforce access permissions**. Do not put sensitive operational or veterinary data in a public browser profile.

## Current limits

CGB stores records in the current browser. It has no sign-in, shared database, enforced team permissions, cloud file storage, or audit log. These capabilities need a managed backend and account system before multiple people can use it together.

## Next implementation priorities

1. Authorized institutional review of the workflows and questionnaire, with screenshots of authenticated screens.
2. Authenticated multi-user backend with role enforcement, audit logs, backups and retention policy.
3. Encrypted storage and privacy review for health and family information.
4. Instructor validation of the behavior rubric, inter-rater agreement, and outcome studies before any predictive model is considered.

See [LICENSE](LICENSE).
