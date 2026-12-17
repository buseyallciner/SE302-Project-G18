# G18 · Simply Schedule Appointments

International University of Sarajevo · SE302 Software Testing and Maintenance<br>
**Booking Flow – Express View** · Due 6 January 2027, 23:59 Sarajevo time

## Team

| Member | Responsibility | Folder |
| --- | --- | --- |
| Buse | Contact form, validation and project setup | `tests/contact/` |
| Irmak | Calendar and date selection | `tests/calendar/` |
| Ayşe | Time slots and timezone | `tests/time-slots/` |
| Amina | Appointment types and navigation | `tests/appointment-types/` |

## Setup

Install Git and Node.js 24 with npm. Run these commands in a terminal.

```sh
git clone https://github.com/buseyallciner/SE302-Project-G18.git
cd SE302-Project-G18
npm ci
npx playwright install chromium firefox
cp .env.example .env
```

The example includes the [demo URL](https://simplyscheduleappointments.com/demos/). Open **Booking Flows → Booking Flow - Express view**, then choose an available date and time.

Use fictional data. **Stop before “Book this appointment.”** Do not submit bookings, send messages, make payments or change shared data.

## Run locally

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Check TypeScript |
| `npm test` | Full Chromium suite |
| `npm run smoke:chromium` | Chromium smoke tests |
| `npm run smoke:firefox` | Firefox smoke tests |
| `npm run report` | Open the latest HTML report |

Until specs are added, test runs fail with “No tests found”.

Save the Firefox summary and browser versions before the final Chromium run. Each run replaces `playwright-report/`. Keep the full folder. Failed tests retain screenshots and traces.

## Course targets

| Suite | Cases | Negative or validation | Boundary |
| --- | --- | --- | --- |
| Manual | 20+ | 5+ | 3+ |
| Automated | 15+ including all five smoke cases | 3+ | 1+ |

Explain input classes and boundaries for two inputs. Use at least two page objects, two interaction types beyond fill/click and one [data-driven test](test-data/README.md) with three or more rows.

## Team workflow

- Use [test IDs](docs/templates/test-case.md) in spec titles. Tag the five smoke cases with `@smoke`.
- Import `test` and `expect` from `../../fixtures/test`. Reuse `expressView.open()` and keep shared actions in `pages/`.
- Link [defects](docs/templates/defect.md) to cases. Use your own commits and record [contributions](docs/templates/contributions.md), including pair work.

Set the GitHub Actions secret `BASE_URL` to the demo URL. Chromium smoke runs on push or via **Actions → Chromium smoke → Run workflow**. Save the run link and download the report even on failure.

OpenAI Codex helped prepare the initial setup and simplify this repository.
