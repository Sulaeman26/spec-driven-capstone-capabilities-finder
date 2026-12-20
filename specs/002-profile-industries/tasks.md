# Tasks: Profile Industries

**Input**: Design documents from `/specs/002-profile-industries/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/ui-storage.md](./contracts/ui-storage.md),
[quickstart.md](./quickstart.md)

**Tests**: Test-first work is required by the constitution and this feature plan.
Tests must fail before the corresponding implementation.

**Organization**: Tasks are grouped by user story so each story can be implemented
and verified independently.

## Phase 1: Setup (Shared Infrastructure)

- [X] T001 Verify the existing `feature/001-capability-finder` implementation and
  active feature branch are the source for `src/`, `docs/`, `README.md`, and test
  configuration before implementation begins.
- [X] T002 [P] Verify the existing Jest, React Testing Library, Vite, and npm
  scripts documented in [quickstart.md](./quickstart.md) remain usable.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Extend the shared profile and storage contract without changing
existing profile behavior.

**Warning**: No user story implementation should begin until this phase is complete.

- [X] T003 Add failing storage tests for legacy profiles missing `Profile.industries`,
  empty arrays, normalized arrays, and invalid present industry values in
  `src/services/profileStorage.test.js`, citing `data-model.md` for the optional
  `Profile.industries` contract.
- [X] T004 Implement backward-compatible validation for `Profile.industries` in
  `src/services/profileStorage.js`: accept a missing field or an array of nonblank
  strings, reject invalid present values, and keep `STORAGE_KEY` unchanged.
- [X] T005 Add a small fictional industry fixture or optional values to
  `src/data/sampleProfiles.js` without changing existing names, skills, summaries,
  IDs, or first-use behavior.

**Checkpoint**: Legacy and industry-aware profile data is valid, and existing
storage behavior remains read/write fail-safe.

---

## Phase 3: User Story 1 - Record industries while adding a profile (Priority: P1) 🎯 MVP

**Goal**: Users can enter optional industries in add mode and see normalized values
on newly saved profile cards.

**Independent Test**: Add a fictional profile with comma-separated industries,
save it, verify normalization and card display, and remount the app.

### Tests for User Story 1

- [X] T006 [P] [US1] Add failing add-form tests for an optional labeled industries
  field and no required-industry error in `src/App.test.jsx`.
- [X] T007 [P] [US1] Add failing tests for trimming, blank-entry removal,
  case-insensitive deduplication, and persistence of `Profile.industries` in
  `src/App.test.jsx`, citing `data-model.md`.
- [X] T008 [P] [US1] Add failing profile-card tests for displayed industry labels
  and the no-industries fallback in `src/App.test.jsx`.

### Implementation for User Story 1

- [X] T009 [US1] Extend `src/components/ProfileForm.jsx` with an optional
  `Industries (optional)` draft field and normalization for `Profile.industries`
  as defined in `data-model.md`.
- [X] T010 [US1] Extend add-save wiring in `src/App.jsx` to include normalized
  industries in the new draft while preserving ID generation and existing
  persistence-before-state behavior.
- [X] T011 [US1] Update `src/components/ProfileList.jsx` to render saved industries
  as plain text and show a clear fallback for missing or empty
  `Profile.industries`.
- [X] T012 [P] [US1] Add restrained industry presentation styles in
  `src/styles.css` without altering existing search/filter layout or focus styles.

**Checkpoint**: User Story 1 is demonstrable independently with an add, display,
remount, and normalization journey.

---

## Phase 4: User Story 2 - Correct industries while editing a profile (Priority: P2)

**Goal**: Users can prefill, replace, remove, and cancel industry values without
changing profile identity or unrelated fields.

**Independent Test**: Edit an existing profile's industries, save and cancel
separate drafts, and verify only the intended industries change.

### Tests for User Story 2

- [X] T013 [P] [US2] Add failing edit tests that prefill `Profile.industries`,
  replace normalized industries, and preserve ID, name, skills, summary, and active
  filters in `src/App.test.jsx`.
- [X] T014 [P] [US2] Add failing cancel and failed-edit tests proving unsaved
  industries are discarded or retained only in the draft and never reported saved
  in `src/App.test.jsx`.
- [X] T015 [P] [US2] Add failing legacy-edit tests that open profiles missing
  `Profile.industries` with a blank field and save without migrating unrelated
  data or changing existing stored values unexpectedly in `src/App.test.jsx`.

### Implementation for User Story 2

- [X] T016 [US2] Reuse `src/components/ProfileForm.jsx` edit prefill state for
  `Profile.industries`, treating a missing field or empty array as blank.
- [X] T017 [US2] Reuse edit replacement in `src/App.jsx` so `Profile.industries`
  is included in the saved copy while preserving stable ID and unrelated fields.
- [X] T018 [US2] Preserve existing cancel, failed-write, live feedback, and edit
  focus behavior in `src/App.jsx` and `src/components/ProfileForm.jsx` while
  industry drafts are changed.

**Checkpoint**: User Story 2 is independently testable for prefill, replacement,
removal, cancel, failed write, retry, and focus behavior.

---

## Phase 5: User Story 3 - Preserve industries and existing data (Priority: P3)

**Goal**: Industry values survive refresh, legacy profiles remain valid, and existing
search/filter behavior stays unchanged.

**Independent Test**: Save industry values, refresh/remount, load legacy profiles,
and verify existing discovery controls still return the same results.

### Tests for User Story 3

- [X] T019 [P] [US3] Add failing remount and refresh-equivalent storage tests for
  saved `Profile.industries` in `src/services/profileStorage.test.js` and
  `src/App.test.jsx`.
- [X] T020 [P] [US3] Add failing backward-compatibility tests showing stored
  profiles missing `Profile.industries` remain loadable, editable, and unchanged
  on reads in `src/services/profileStorage.test.js`.
- [X] T021 [P] [US3] Add regression tests confirming existing name/summary search,
  skill filtering, AND combination, empty results, and active-filter save behavior
  are unchanged in `src/App.test.jsx`.

### Implementation for User Story 3

- [X] T022 [US3] Complete storage read compatibility so missing
  `Profile.industries` is accepted without load-time writes or destructive
  migration in `src/services/profileStorage.js`.
- [X] T023 [US3] Verify complete-array save behavior preserves legacy profiles
  and new industry arrays in `src/services/profileStorage.js` and
  `src/App.jsx` without introducing industry search/filter state.
- [X] T024 [US3] Run existing and industry-aware application flows in
  `src/App.jsx` and `src/components/ProfileFilters.jsx` to confirm discovery
  behavior remains unchanged.

**Checkpoint**: User Story 3 is complete when industry persistence, legacy loading,
and all existing discovery behaviors are verified together.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T025 [P] Update [README.md](../../README.md) with the optional industries
  field, backward-compatibility behavior, and refreshed demo notes.
- [X] T026 [P] Update directly related project documentation in
  `docs/functional-requirements.md`, `docs/data-model.md` if present,
  `docs/ui-guidelines.md`, and `docs/testing-guidelines.md` with the industry
  form/display and test contracts.
- [X] T027 [P] Update the existing specification checklist or feature documentation
  in `specs/002-profile-industries/checklists/requirements.md` if acceptance
  evidence is added.
- [X] T028 Run focused storage and application suites for the industry feature
  using [quickstart.md](./quickstart.md).
- [X] T029 Run the complete Jest suite and `npm run build`, then record pass/fail
  evidence in `specs/002-profile-industries/quickstart.md`.
- [X] T030 Re-check all feature requirements, constitution principles, backward
  compatibility, and existing behavior against the implementation and test evidence.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; verify the existing implementation context.
- **Foundational (Phase 2)**: Depends on setup; blocks all user story work.
- **User Story 1 (Phase 3)**: Depends on Phase 2 and is the MVP increment.
- **User Story 2 (Phase 4)**: Depends on Phase 2; may integrate with US1
  presentation but must remain independently testable.
- **User Story 3 (Phase 5)**: Depends on Phase 2; verify remount and backward
  compatibility after US1/US2 implementation.
- **Polish (Phase 6)**: Depends on the desired user stories completing.

### User Story Dependencies

- **US1**: No dependency on US2 or US3; requires the foundational storage contract.
- **US2**: Reuses US1 form/card normalization; can be verified separately once US1
  is implemented or at the same final integration point.
- **US3**: Reuses storage and UI behavior from US1/US2; independently testable by
  remount and legacy fixtures.

### Within Each User Story

- Write failing tests before implementation.
- Extend shared storage/model behavior before form integration.
- Complete story implementation before moving to the next priority.
- Preserve earlier tests and discovery behavior in every increment.

## Parallel Opportunities

- T002 may run alongside setup verification.
- T006-T008 are separate test additions and may be written together.
- T013-T015 are independent edit/persistence test groups.
- T019-T021 are independent storage/UI regression test groups.
- T025-T027 are documentation-only edits in separate files.
- Different user stories may proceed after Phase 2 if team capacity allows.

## Parallel Example: User Story 1

```text
T006: Add optional-industries add-form tests
T007: Add normalization and persistence tests
T008: Add card display/fallback tests
T012: Add industry card styles
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 setup.
2. Complete Phase 2 storage and backward compatibility foundation.
3. Complete Phase 3 and stop to verify add/display/remount independently.
4. Use the US1 checkpoint before starting edit behavior.

### Incremental Delivery

1. Complete setup and foundation.
2. Add User Story 1: add and display industries.
3. Add User Story 2: edit and cancel industries.
4. Add User Story 3: verify refresh and legacy compatibility.
5. Run polish, complete tests/build, and documentation review.

## Format Validation

All tasks use the required checklist format: checkbox, sequential task ID,
optional `[P]` marker, `[USn]` marker for story tasks, exact file paths, and
clear dependency/test-first descriptions.
