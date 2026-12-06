# CanineVision AI · Dog training operations dashboard

> **A working, local-first prototype.** Track dogs, instructor observations, training sessions, goals and care follow-ups in one responsive interface. The dashboard is an independent project and is **not an official CBMDF system**.

![CanineVision dashboard on desktop](docs/screenshots/dashboard-desktop.png)

[Mobile screen](docs/screenshots/dashboard-mobile.png) · [Open the web app](https://enoguarana.github.io/CanineVision-AI/)

## What works today

- Register and edit dog profiles, including stage, trainer, status, notes and an optional compressed photo.
- Search and filter profiles; inspect a dog's assessment, training, goal and care history.
- Record behavior on five observable criteria. The 0–100 score is calculated from **instructor-entered ratings**, not video inference.
- Record training sessions, outcomes, duration and next date. Track goals and mark them complete.
- Record consultations, vaccines and other care with optional follow-up dates; flag overdue or upcoming items.
- Filter reports by dog and date, print a summary, export a CSV, and back up or restore the complete local dataset as JSON.
- Explore separate **fictional** demo records without mixing them into personal records.

The user-provided photo is used in the dashboard hero and sidebar. It does not identify any of the fictional demo dogs.

## Behavioral score

Each criterion is rated from 1 to 5. The weighted, normalized sum maps all ones to 0 and all fives to 100:

| Criterion | Weight |
| --- | ---: |
| Focus | 25% |
| Response to distractions | 20% |
| Recovery after a disruption | 20% |
| Commands | 20% |
| Welfare | 15% |

The score supports **trend review** only. It is not a probability of success, a diagnosis, or an automated admission/discharge decision. The instructor remains responsible for interpreting observations. Care dates do not replace veterinary records or advice.

## Run locally

No build step or Python dependency is needed for the dashboard:

```bash
python -m http.server 8000 --directory web
```

Open `http://localhost:8000/`. Records are saved to this browser's local storage. They do not sync across devices or users. Export a JSON backup before clearing browser data. Do not use this static prototype for shared or sensitive operational records without authentication, managed storage, audit history and an agreed retention policy.

Run the rubric and backup validation tests with Node.js 20+:

```bash
node --test tests/core.test.mjs
```

## Project status and next steps

The earlier `src/predict.py` returned a fixed 84% success probability regardless of video. That placeholder has been removed: the module now raises an explicit `NotImplementedError`. There is **no trained or validated video model** in this repository. The Python dependencies and `src/utils.py` remain as an experimental research scaffold. A future inference release would require consented footage, a documented dataset, instructor agreement, model evaluation across settings and appropriate privacy controls before displaying any prediction.

The reference CBMDF guide-dog app was accessible only at its Google sign-in screen during implementation. This dashboard follows the visible visual direction and the requested workflow areas, but does not claim feature-for-feature parity with authenticated screens.

## License

See [LICENSE](LICENSE).