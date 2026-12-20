# Feature Specification: Profile Industries

**Feature Branch**: `feature/002-profile-industries`

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "Add the ability to record and display the industries each fictional consultant has worked in. Support this when adding and editing profiles, and retain saved values after refresh. Preserve existing profile data and current application behavior. Treat this as a separate feature from 001-capability-finder."

## Clarifications

### Session 2026-12-20

- Q: Should industries be optional when saving a fictional consultant profile? → A: Optional

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Record industries while adding a profile (Priority: P1)

As a user, I can enter the industries a fictional consultant has worked in when
creating a profile, then see those industries displayed with the saved profile.

**Why this priority**: Recording and displaying industry experience is the core
value of this feature.

**Independent Test**: Add a fictional profile with one or more industries, save it,
and verify the industries appear on the profile card.

**Acceptance Scenarios**:

1. **Given** the add profile form, **When** the user enters multiple industries,
   **Then** the saved profile retains each entered industry and displays it on the
   profile card.
2. **Given** the add profile form, **When** the user leaves industries blank,
   **Then** the profile can still be saved without industries.
3. **Given** entered industry text containing extra surrounding whitespace,
   **When** the profile is saved, **Then** each industry is trimmed and surrounding
   blank entries are excluded.
4. **Given** the user enters duplicate industries with different letter casing,
   **When** the profile is saved, **Then** duplicate industries are retained once,
   with the first entered spelling preserved.

---

### User Story 2 - Correct industries while editing a profile (Priority: P2)

As a user, I can review, add, remove, or replace industries through the existing
profile editing journey without changing unrelated profile fields or identity.

**Why this priority**: Consultants' industry experience must remain accurate as
profiles are maintained.

**Independent Test**: Edit an existing profile's industries, save the changes,
and verify the industry list changes without duplicating or replacing the profile.

**Acceptance Scenarios**:

1. **Given** an existing profile with industries, **When** the user opens edit,
   **Then** the industries field is prefilled with its saved values.
2. **Given** an existing profile, **When** the user changes industries and saves,
   **Then** the same profile shows the updated industries and retains its existing
   name, skills, summary, and identity.
3. **Given** the user is editing industries, **When** cancel is selected,
   **Then** the unsaved industries are discarded and the saved profile remains unchanged.
4. **Given** a saved profile has no industries, **When** the user opens edit,
   **Then** the industries field is blank and can be completed or left blank.

---

### User Story 3 - Preserve industries across persistence and existing data (Priority: P3)

As a user, I can refresh the browser and continue to see saved industries, while
profiles saved before this feature remain usable without being overwritten.

**Why this priority**: This feature must add safely to existing saved data and
preserve current behavior.

**Independent Test**: Save industry values, refresh the application, and verify
they remain; then open a profile that has no industry field and verify it remains
valid and usable.

**Acceptance Scenarios**:

1. **Given** industries are saved on a profile, **When** the application is
   refreshed, **Then** the same industries remain displayed.
2. **Given** existing saved profile data that has no industries field,
   **When** the application loads, **Then** the existing profile remains valid,
   unchanged, and usable.
3. **Given** successful and failed industry saves, **Then** the current save
   behavior applies: successful writes update and retain the values, while failed
   writes preserve the draft and previously saved data without announcing success.

---

### Edge Cases

- Whitespace-only or comma-only industries result in no industries, not an error.
- Industry values are trimmed and surrounding blank entries are omitted.
- Duplicate industries are ignored when they differ only by letter casing.
- An empty industry list remains valid for a saved profile.
- Existing profiles without an industries field continue to load normally.
- Stored industry values that are not plain text or that represent invalid industry
  data block editing under the existing malformed-data policy.
- The name and skill search/filter behavior remains unchanged; industries are
  displayed but do not alter existing search or skill filter results.
- Saving a profile with updated industries must retain active search and skill
  filters and current focus behavior.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The add profile form MUST provide a labeled field for entering industries.
- **FR-002**: The edit profile form MUST prefill and allow changing the same industry field.
- **FR-003**: Industry entries MAY be blank; blank industries MUST NOT invalidate a profile.
- **FR-004**: Industry entries MUST be comma-separated, trimmed, and deduplicated ignoring case.
- **FR-005**: The profile display MUST show all saved industries for a profile.
- **FR-006**: Profiles with no industries MUST display a clear fallback rather than exposing
  an empty or misleading industry section.
- **FR-007**: Saved industry values MUST remain after refreshing the application.
- **FR-008**: Existing saved profiles without an industries field MUST remain valid and usable.
- **FR-009**: Adding or editing industries MUST preserve the profile's stable identity and
  all unrelated saved fields.
- **FR-010**: Canceling an industry edit MUST leave saved data unchanged.
- **FR-011**: Failed industry saves MUST preserve the unsaved form values and previously
  saved profile data without reporting success.
- **FR-012**: Industry text MUST be rendered as plain text and MUST NOT introduce HTML or
  external content.
- **FR-013**: The feature MUST preserve existing name search, skill filtering, add, edit,
  validation, persistence, error, keyboard, and focus behavior.

### Key Entities

- **Profile**: Existing fictional consultant record with a stable identity, name,
  skills, and optional experience summary. It gains an optional ordered list of
  plain-text industries worked in.
- **Industry**: A nonblank, trimmed plain-text value entered by the user. Industries
  on a profile are unique when compared ignoring case.
- **Discovery controls**: Existing search text and selected skill remain unchanged;
  industries do not add search or filtering requirements.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a focused browser or automated test, a user can add a profile with
  industries and see those industries on the profile card.
- **SC-002**: In a focused browser or automated test, a user can replace or remove
  industries in edit mode and preserve the profile identity and unrelated fields.
- **SC-003**: 100% of saved industry values survive an application refresh and
  remount in the same browser.
- **SC-004**: Existing profiles without industry data load and remain editable with
  no migration, replacement, or visible regression.
- **SC-005**: Duplicate and whitespace-only industry entries are normalized
  consistently in 100% of add and edit test cases.
- **SC-006**: Existing add, edit, search, skill-filter, persistence, error, keyboard,
  and focus tests remain passing.

## Assumptions

- Industries are optional, consistent with the existing optional summary field.
- The feature uses a free-text comma-separated input rather than a predefined
  industry catalog.
- Industries do not participate in search or filtering unless a later separate
  feature explicitly specifies that behavior.
- Industry values use the same one-browser, single-tab, fictional-data constraints
  as the existing application.
- Existing saved profile data will be read in backward-compatible form without
  automatic replacement or destructive migration.
