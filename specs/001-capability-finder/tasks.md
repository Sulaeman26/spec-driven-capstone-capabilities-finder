# Tasks: Consulting Capability Finder

**Input**: [plan.md](plan.md), [spec.md](spec.md), research, data model, and contracts.
**Tests**: Required, red before green. No commits authorized.

## Phase 1: Setup

- [x] T001 Initialize official Spec Kit Copilot integration in `.specify/` and `.github/skills/`; document context in `docs/` and constitution.
- [x] T002 Configure React/Vite/Jest/RTL in `package.json`, `babel.config.cjs`, `src/testSetup.js`, and `index.html`; generate npm lockfile.

## Phase 2: Foundation

- [x] T003 Write failing storage tests in `src/services/profileStorage.test.js` for FR-001/004/008/009, including absent versus empty data and read/write/schema failures.
- [x] T004 Implement `src/services/profileStorage.js` and `src/data/sampleProfiles.js` per `data-model.md` Profile.id, Profile.name, Profile.skills, Profile.summary; pass T003.

## Phase 3: US1 - Browse and discover (P1)

**Independent test**: Browse saved/sample profiles; name/summary search and skill
selection work separately/together; no results and read errors are clear.

- [x] T005 [US1] Write failing discovery and blocking-error tests in `src/App.test.jsx` for FR-001/005/006/007/009/010.
- [x] T006 [US1] Implement `src/App.jsx`, `src/components/ProfileList.jsx`, `src/components/ProfileFilters.jsx`, and `src/main.jsx`; pass T005.

## Phase 4: US2 - Add and retain (P2)

**Independent test**: Invalid values fail; valid profile without summary survives
remount; failed writes preserve draft/list and allow retry.

- [x] T007 [US2] Add failing required-field, normalization, add/persistence, and failed-save/retry tests in `src/App.test.jsx` for FR-002/003/004/008/010.
- [x] T008 [US2] Implement `src/components/ProfileForm.jsx` and add-save wiring in `src/App.jsx`; apply `data-model.md` Profile.id, Profile.name, Profile.skills, Profile.summary; pass T007.

## Phase 5: US3 - Edit and correct (P3)

**Independent test**: Edit prefilled data without duplication; refresh retains;
cancel/failure do not change saved data; focus supports keyboard use.

- [x] T009 [US3] Add failing edit/persistence, cancel/focus, and failed-edit tests in `src/App.test.jsx` for FR-003/004/008/010.
- [x] T010 [US3] Implement edit selection, replacement, cancellation, and focus in `src/App.jsx`, `src/components/ProfileForm.jsx`, `src/components/ProfileList.jsx`; preserve `data-model.md` Profile.id; pass T009.

## Phase 6: Polish and verification

- [x] T011 [P] Add responsive styling and visible focus in `src/styles.css`; check keyboard/browser journeys in `quickstart.md`.
- [x] T012 [P] Add PR CI in `.github/workflows/ci.yml` and setup/demo/limitations in `README.md`.
- [x] T013 Run full tests/build; review all FRs, constitution, and `checklists/requirements.md`; update `spec.md` and `tasks.md` with final evidence.

## Dependencies & Execution Order

T001 -> T002 -> T003 -> T004. US1: T004 -> T005 -> T006.
US2: T006 -> T007 -> T008. US3: T008 -> T009 -> T010.
T011 depends on T010; T012 depends on T002 and can run alongside story work.
T013 depends on T010, T011, T012.

Stories share the App integration, so implement sequentially rather than creating
conflicting edits. Once delivered, each story is independently demonstrable.
Within US1, list and filters may be authored separately after tests; within US2
form and storage contract review can proceed separately; within US3 focus review
can accompany edit tests. No agents are needed for this small codebase.

## Implementation Strategy

Deliver storage foundation, then working read-only discovery, then add, then edit.
Keep earlier tests green; do not broaden MVP or add infrastructure.
13 tasks total: setup 2, foundation 2, US1 2, US2 2, US3 2, polish 3.

## Verification Evidence

- Storage red: missing service; first implementation exposed unavailable jsdom
  structuredClone. Replaced with explicit sample copying; 17 storage cases pass.
- US1 red: missing App; green: 22 total tests pass across storage and discovery.
- US2 red: three missing-form failures; green: 25 total tests pass, including
  keyboard add, remount persistence, invalid-field focus, and failed-write retry.
- US3 red: four missing-edit failures; green: 29 total tests pass, including
  prefill, replacement without duplication, remount, cancel, failure/retry, and focus
  when the edited profile stops matching active search.
- Review found a form-key collision for the valid saved ID `new`. A focused
  regression failed on the empty prefill; separate edit/new key namespaces fixed
  it. Final result: **30 tests pass across 2 suites**, no snapshots.
- Reproducibility: `npm ci` passed, followed by full tests and `npm run build`.
  Re-ran full tests/build after the review fix; both pass.
- CI YAML parsed successfully; PR trigger and install/test/build steps verified.
  Remote Actions execution is not claimed: no repository, remote, or PR exists.
- Browser verification: first-use samples; combined React/customer discovery;
  empty results; invalid-name focus; keyboard Tab to skills and Enter submission;
  actual add and edit surviving reload; edit/save focus restoration; 390px viewport
  without horizontal overflow. Created browser test profile removed by its exact
  ID afterward, preserving the three samples.
- One initial browser automation sequence failed because keyboard focus was not
  explicitly re-established across calls. No changes were saved by it. The draft
  was canceled; explicit element focus/press checks passed on retry.
- npm install reported 18 moderate dev-tool dependency advisories. Compatible
  `npm audit fix` was attempted; advisories remain. Production-only audit is clean.

### Final acceptance and consistency review (2026-12-18)

| Requirement | Delivered evidence |
| --- | --- |
| FR-001 | Storage absent-key/empty/saved preservation tests; browser samples |
| FR-002 | Form required-field/normalization tests; optional-summary storage/add |
| FR-003 | Add/edit/prefill/cancel tests; stable ID regression; browser journeys |
| FR-004 | Storage roundtrip and UI remount tests; actual browser reloads |
| FR-005/006 | Case-insensitive name/summary and separate/AND skill tests |
| FR-007 | Saved-empty and no-match tests; browser no-results check |
| FR-008 | Failed add/edit/initialization tests; retained drafts/data and retry |
| FR-009 | Invalid JSON/schema/IDs/read errors leave bytes intact; blocking UI tests |
| FR-010 | Role/label/description/focus tests, keyboard checks, CSS focus, live feedback |
| FR-011 | Source/dependency review: fictional data, local-only architecture, no runtime API |

All 13 tasks complete. All 11 functional requirements and 4 success criteria
reviewed against code/tests/browser evidence; all five constitution principles
and named plan components satisfied. No uncovered acceptance work or unresolved
product decision. Documentation uses the actual generated Spec Kit 1.5.1 skill
names and records direct workflow execution rather than invented slash runs.
Known nonfunctional limitation: upstream development dependency advisories above.
No commit, push, remote, Git initialization, or cloud deployment performed.
