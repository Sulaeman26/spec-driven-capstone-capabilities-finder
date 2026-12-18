# Implementation Plan: Consulting Capability Finder

**Branch**: None (Spec Kit feature context: `001-capability-finder`)
**Date**: 2026-12-18 | **Spec**: [spec.md](./spec.md)

## Summary

Deliver a local React directory with three small components and a storage service.
Develop storage, discovery, add, and edit through failing focused tests, then verify
the production build and keyboard/browser demo.

## Technical Context

**Language/Version**: JavaScript/JSX; Node 20.19+ or 22.12+.
**Primary Dependencies**: React 19, React DOM 19, Vite 6.
**Storage**: Browser localStorage, versioned key, validated profile array.
**Testing**: Jest 30, jsdom, Babel JSX transform, React Testing Library/user-event.
**Target Platform**: Modern desktop/mobile browsers; development on macOS.
**Project Type**: Frontend-only web application.
**Performance Goals**: Synchronous in-memory discovery for a small demo directory;
no artificial benchmark or production scaling promise.
**Constraints**: Fictional data; no network calls at runtime, backend, or UI framework.
**Scale/Scope**: One screen, one browser/tab, a few sample profiles.

## Constitution Check

Pre-research and post-design gates PASS:
- Fictional fixtures only; no secrets or external runtime integrations.
- React state and one persistence module; no prohibited infrastructure.
- Explicit red/green tasks and PR test gate.
- Fail-closed reads, persistence-before-state writes, accessible native controls.
- Spec IDs mapped to tasks and final evidence; no commit/remote actions.

## Project Structure

### Documentation (this feature)

`spec.md`, `plan.md`, `tasks.md`, `research.md`, `data-model.md`,
`contracts/ui-storage.md`, `quickstart.md`, and `checklists/requirements.md`.
These small supporting artifacts are required by the installed planning workflow.

### Source Code (repository root)

```text
src/
  components/ProfileForm.jsx
  components/ProfileFilters.jsx
  components/ProfileList.jsx
  services/profileStorage.js
  services/profileStorage.test.js
  data/sampleProfiles.js
  App.jsx
  App.test.jsx
  main.jsx
  styles.css
  testSetup.js
```

**Structure Decision**: Use files rather than per-component folders. Configure
Vite and Jest in the package manifest where possible; Babel has one config file.

## Implementation Design

- Storage `loadProfiles()` gets the key; only `null` seeds samples via
  `saveProfiles()`. JSON parse/schema/read/write errors throw actionable errors.
- Validate arrays, unique nonblank string IDs, names, skill arrays, and optional
  string summaries. Valid `[]` remains empty.
- App initializes once through a state initializer that captures load errors for
  a blocking alert. No write-on-render effects.
- Mutations build the next array, save it, then update state and announce success.
  Exceptions keep prior profiles and form input unchanged.
- Form owns its draft/errors; App owns profiles, filters, editing selection,
  save/load feedback. No redundant derived-results state.
- Native labeled inputs, comma-separated skills, invalid-field focus, semantic
  list/cards, live result count, edit/cancel focus restoration.

## Complexity Tracking

No constitution violations or added infrastructure.
