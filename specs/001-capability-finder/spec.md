# Feature Specification: Consulting Capability Finder

**Feature Branch**: None required; no Git extension, commits, or remote.
**Created**: 2026-12-18
**Status**: Implemented and locally verified
**Input**: Build a fictional consultant directory with add/edit, combined discovery,
browser-local persistence, accessible errors, focused tests, and traceable delivery.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse and discover capabilities (Priority: P1)

As a consulting team member, I can browse fictional profiles and find relevant
experience by text and skill without automated recommendations.

**Why this priority**: A useful read-only directory is the smallest working slice.
**Independent Test**: Open first-use samples, search, select a skill, and clear controls.

**Acceptance Scenarios**:
1. Given no saved data, opening the app displays and initializes fictional samples.
2. Given saved profiles, opening the app displays those profiles without reseeding.
3. Given search text, only names or summaries containing it ignoring case appear.
4. Given a selected skill, only profiles having that skill appear.
5. Given both controls, each result satisfies both; no match shows a clear message.

### User Story 2 - Add and retain a profile (Priority: P2)

As a user, I can save a fictional name, skills, and optional summary.

**Why this priority**: Makes the directory useful beyond samples.
**Independent Test**: Add a profile, reopen the app, and verify all entered values.

**Acceptance Scenarios**:
1. Given blank/whitespace name or no nonblank skills, submit shows field errors
   and does not save.
2. Given valid fields and no summary, submit saves and displays the profile.
3. Given a successful save, browser refresh retains it and does not restore samples.
4. Given a write failure, show an error, retain the draft and prior list, and
   do not announce success. Retrying after the failure clears can save.

### User Story 3 - Correct an existing profile (Priority: P3)

As a user, I can edit a profile without duplicating it or changing other profiles.

**Why this priority**: Maintains accurate fictional experience.
**Independent Test**: Edit seeded data, save, reopen, and verify changed fields and count.

**Acceptance Scenarios**:
1. Edit opens prefilled fields; save replaces that same profile.
2. Cancel discards unsaved edits without touching persistence.
3. Validation and write failure behave as in adding, without losing the draft.

### Edge Cases

- A saved empty list is valid and must not trigger samples.
- Invalid JSON, invalid profile shape, duplicate identifiers, or denied storage
  reads cause a visible blocking error; stored bytes remain untouched.
- Failure writing first-use samples is a visible initialization error.
- Comma-only/whitespace skills are invalid. Trim and deduplicate skills ignoring
  case; labels retain the first spelling. Duplicate profile names are permitted.
- Missing summary is treated as empty. Blank search and "All skills" remove restrictions.
- Skill equality ignores case; search is a trimmed literal substring, not regex.
- Save with active filters keeps filters; announce success even if the saved
  profile no longer matches.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Show fictional samples only when saved profile data is absent.
- **FR-002**: Every profile has a nonblank name, one or more nonblank skills, and
  an optional experience summary.
- **FR-003**: Add valid profiles and edit existing profiles, preserving identity.
- **FR-004**: Retain successful changes across refresh in the same browser.
- **FR-005**: Search names and summaries case-insensitively.
- **FR-006**: Filter by one skill and combine that filter with search using AND.
- **FR-007**: Show a clear message when no profiles match.
- **FR-008**: Failed writes show errors, retain drafts/prior saved state, and
  never report success.
- **FR-009**: Malformed/unreadable data shows an error without replacement;
  prevent editing until the user resolves the storage problem and reloads.
- **FR-010**: Provide labeled forms, associated validation errors, visible focus,
  keyboard-operable controls, and announced result/save/error feedback.
- **FR-011**: Use only fictional data and no credentials, account, server,
  integrations, AI feature, availability, ranking, or deployment.

### Key Entities

- **Profile**: stable unique identifier, trimmed name, nonempty list of trimmed
  skills, optional plain-text summary. No sensitive attributes.
- **Discovery controls**: ephemeral search text and one selected skill.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All three journeys complete with fictional profiles using a keyboard.
- **SC-002**: Added and edited values survive reopening; valid saved data is unchanged
  by reads; failed writes never produce a success message.
- **SC-003**: Every displayed search/filter result satisfies the active criteria,
  including the combined and empty-results cases.
- **SC-004**: Every FR has focused automated evidence or explicit browser/review
  evidence; all tests and the production build pass before handoff.

## Assumptions

- Single user/tab in a modern browser; small demonstration data set, not production
  staffing. Concurrent-tab conflict resolution is outside this MVP.
- Browser-specific storage can be cleared; no synchronization or durability guarantee.
- English UI; no pagination, deletion, reset, import/export, or new features.
- Architectural constraints (React, localStorage service, Jest/RTL, PR CI) belong
  in the plan; this specification defines observable behavior.

## Clarifications

### Session 2026-12-18

No material unanswered product/architecture questions were found. The supplied
requirements resolve scope, persistence, error policy, architecture, and testing.
The minor input normalization and single-tab assumptions above keep the MVP small.
Coverage scan: functional scope, data, interaction, quality, dependencies, failures,
constraints, terminology, and completion signals are clear. Production-scale
availability, rate limiting, and compliance are not applicable to this local demo.

## Delivery Review - 2026-12-18

All FR-001 through FR-011 and SC-001 through SC-004 are delivered. The final Jest
run passed 30 tests in 2 suites; the production build passed. Browser checks
confirmed combined discovery, empty results, validation focus, add/edit surviving
actual reload, keyboard activation, focus restoration, and responsive layout.
See [tasks and evidence](tasks.md) for traceability and the review regression fix.
PR CI is configured and locally checked, not remotely executed.
No product or architectural scope deviations; upstream dev-tool advisories remain
documented in the README and tasks.
