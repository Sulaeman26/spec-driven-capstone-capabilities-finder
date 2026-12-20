# Testing guidelines

Use Jest, jsdom, React Testing Library, jest-dom, and user-event.
Test by accessible roles/labels and observable outcomes rather than internal state.

Start meaningful increments with failing tests. Exercise:

- Required and whitespace-only fields; optional summary.
- Optional industry fields, comma normalization, legacy profiles without industries,
  and profile-card industry/fallback display.
- First-use initialization, valid saved empty arrays, invalid schema/JSON, read failures.
- Add/edit with actual localStorage, remount persistence, and failed saves retaining drafts.
- Name/summary search, skill filtering, AND combination, and no results.
- Keyboard entry, validation focus, edit/cancel focus, and status/error announcements.

Clear browser storage and restore mocks between tests. Use only fictional fixtures.
Run focused suites while developing, then `npm test -- --runInBand` and
`npm run build`. GitHub Actions uses `npm ci` and the same commands on PRs.
Browser smoke checks supplement, not replace, automated tests.
