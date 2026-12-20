# Quickstart: Profile Industries Validation

## Prerequisites

- Node 20.19+ (20.x) or 22.12+.
- The existing project dependencies installed.

```sh
npm ci
```

## Focused Automated Validation

Run the storage and application suites:

```sh
npm test -- --runInBand src/services/profileStorage.test.js src/App.test.jsx
```

The focused tests should cover:

- Legacy profiles without `industries` load and remain usable.
- Stored empty, normalized, and malformed industry values follow the storage contract.
- Add mode accepts optional comma-separated industries.
- Industry values are trimmed, blanks omitted, and duplicates removed case-insensitively.
- Edit mode prefills, replaces, or removes industries without changing profile ID or
  unrelated fields.
- Cancel and failed writes preserve saved data and retain draft values.
- Industry changes survive remount and refresh.
- Existing name/summary search and skill filtering remain unchanged.
- Profile cards display industries or the no-industry fallback.

## Full Validation

```sh
npm test -- --runInBand
npm run build
```

## Manual Smoke Test

1. Open the app using `npm run dev`.
2. Edit a profile and verify the Industries field is blank or prefilled correctly.
3. Enter `Healthcare, healthcare, Public Sector, ,` and save.
4. Verify duplicate and blank entries become `Healthcare` and `Public Sector`.
5. Refresh and verify the same industries remain.
6. Cancel an edit after changing industries and verify saved industries are unchanged.
7. Repeat a save through a browser storage failure if possible and verify the draft
   and previous saved list remain.
8. Verify existing search and skill filter behavior is unchanged.
9. Verify legacy saved profiles without an industries field remain visible and can
   be opened in edit mode without an error.

## Verification Evidence

- 2026-12-20: focused storage and application suites passed with 37 tests.
- 2026-12-20: complete Jest suite passed with 37 tests across 2 suites.
- 2026-12-20: `npm run build` completed successfully.
