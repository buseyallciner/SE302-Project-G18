# G18 · Simply Schedule Appointments

International University of Sarajevo · SE302 Software Testing and Maintenance<br>
**Scope** — Booking Flow – Express View<br>
**Deadline** — 6 January 2027 at 23:59 Sarajevo time<br>
[GitHub repository](https://github.com/buseyallciner/SE302-Project-G18)

Phase 1 provides the Playwright Test infrastructure. No application cases have been implemented. Until matching specs exist, Playwright exits with “No tests found” and CI fails.

## Planned responsibilities

| Member | Area | Spec directory |
| --- | --- | --- |
| Buse | Contact Form & Validation and initial infrastructure | `tests/contact/` |
| Irmak | Calendar & Date Selection | `tests/calendar/` |
| Ayşe | Time Slots & Timezone | `tests/time-slots/` |
| Amina | Appointment Types & Navigation | `tests/appointment-types/` |

Each member should use their own GitHub identity and descriptive commits. Record completed work and pair contributions in the [contribution table](docs/templates/contributions.md).

## Local setup

Install Git and Node.js 24 with npm. From a terminal run

```sh
git clone https://github.com/buseyallciner/SE302-Project-G18.git
cd SE302-Project-G18
npm ci
npx playwright install chromium firefox
cp .env.example .env
```

Set `BASE_URL` in your local `.env` to the exact G18 entry link from the registration workbook’s Websites tab. Keep the full path and query. Additional entry steps and reset rules await verification. Keep credentials, private links and session state out of Git.

**Stop before final submission or payment.** Never book appointments, send messages or emails, or create accounts. Use fictional data only. Leave shared records untouched. Exclude load and security testing. If access is blocked, save evidence and notify the course assistant without bypassing restrictions.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Check TypeScript without opening a browser |
| `npm test` | Run the full Chromium suite |
| `npm run smoke:chromium` | Run Chromium cases tagged `@smoke` |
| `npm run smoke:firefox` | Run Firefox cases tagged `@smoke` |
| `npm run report` | Open the most recent HTML report |

Each run replaces `playwright-report/` and may clear `test-results/`. Save the Firefox summary and browser versions separately, then run full Chromium last. Preserve the entire HTML folder including linked assets. Screenshots and traces are retained on failure. Review evidence for sensitive data before sharing.

## Adding cases in the next phase

1. Document the [case](docs/templates/test-case.md) first. Use the same ID in the title of a `*.spec.ts` file in your area. Add `{ tag: '@smoke' }` as the second argument to `test` for the five selected cases.
2. Import `test` and `expect` from `../../fixtures/test`. Request `expressView` and call `await expressView.open()` for the configured entry. Reuse the fixture across tests. Add verified locators and actions in `pages/` across at least two distinct page or component objects. Keep outcome assertions in specs.
3. Use independent setup, awaited actions, precise locators and retrying assertions. Avoid fixed sleeps and mocked application behaviour. Include two supported interaction types beyond fill/click and a data-driven test using [justified rows](test-data/README.md).
4. Design and manually execute at least 20 distinct cases including successful flows, five or more negative/validation cases and three or more boundary cases. Explain partitions and boundaries for two inputs. Automate at least 15 cases including all five smoke cases, three negative/validation cases and one boundary case.
5. Record manual and automated totals separately. Count each distinct case once across retries and browsers. Investigate failures using the [defect template](docs/templates/defect.md). Preserve valid expectations when defects are suspected.

## GitHub Actions

Before running application cases, add the verified link as the repository Actions secret `BASE_URL`. Every push runs Chromium smoke. For manual runs choose **Actions → Chromium smoke → Run workflow**. The upload step runs even after failure and publishes the HTML folder when available. Use only public-safe test data since reports and traces can expose URLs and entered values. Save the completed run link and any access-blocker logs for the report.
