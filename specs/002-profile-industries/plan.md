# Implementation Plan: Profile Industries

**Branch**: `feature/002-profile-industries` | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Add an optional list of industries to fictional consultant profiles using the
existing React state model, profile form, localStorage service, and profile
cards. Use comma-separated input and the same trim/deduplicate behavior already
used for skills. Preserve backward compatibility with stored profiles that omit
the new field and never reseed or reset unreadable storage.

## Technical Context

**Language/Version**: Plain JavaScript/JSX; Node 20.19+ or 22.12+.

**Primary Dependencies**: React 19, React DOM 19, Vite 6.

**Storage**: Browser localStorage through `src/services/profileStorage.js`;
the existing versioned key remains unchanged.

**Testing**: Jest 30, jsdom, React Testing Library, jest-dom, and user-event.

**Target Platform**: Modern desktop/mobile browsers.

**Project Type**: Frontend-only web application.

**Performance Goals**: Small synchronous local directory; no additional
performance constraints.

**Constraints**: Fictional data, no backend, no external integration, no
destructive migration, and no changes to existing search or skill filters.

**Scale/Scope**: One existing screen, existing add/edit flows, and the existing
small profile array.

## Constitution Check

Pre-research gate:

- Fictional data only: PASS.
- React state, separate localStorage module, and no backend: PASS.
- Test-first Jest/React Testing Library: PASS.
- Persistence-before-state and accessible controls: PASS.
- Traceable spec, plan, tests, and documentation: PASS.

No constitution exception or architectural expansion is required.

## Project Structure

### Documentation (this feature)

```text
specs/002-profile-industries/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-storage.md
└── checklists/
    └── requirements.md
```

### Source Code (repository root)

```text
src/
├── App.jsx
├── App.test.jsx
├── components/
│   ├── ProfileFilters.jsx
│   ├── ProfileForm.jsx
│   └── ProfileList.jsx
├── data/
│   └── sampleProfiles.js
└── services/
    ├── profileStorage.js
    └── profileStorage.test.js
```

**Structure Decision**: Reuse the existing feature directory layout and small
component/service boundaries. No new framework or persistence module.

## Implementation Design

1. Extend the Profile shape with an optional `industries` array.
2. Allow the storage validator to accept:
   - missing `industries`, treating it as no industry experience
   - an empty array
   - arrays containing only nonblank strings
   Reject arrays containing invalid values or non-array industry fields.
3. Keep load behavior read-only: do not write back or seed existing saved data.
4. Normalize comma-separated industry input in `ProfileForm`, trim values,
   remove blank entries, and deduplicate ignoring case while preserving the
   first spelling.
5. Include normalized industries in add and edit drafts. Preserve the profile
   ID and existing fields by reusing the current map/append logic.
6. Render a labeled industries list or a clear fallback in `ProfileList`.
   Do not add industry search or filtering.
7. Reuse existing status, alert, validation, cancel, failed-save, and focus
   behavior. Add no destructive controls.
8. Update directly related documentation and sample profile fixture data.

## Research Decisions

See [research.md](./research.md).

## Complexity Tracking

No constitution violations or added infrastructure.
