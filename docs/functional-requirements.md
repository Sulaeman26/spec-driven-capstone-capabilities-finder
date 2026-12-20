# Functional requirements

See the [specification](../specs/001-capability-finder/spec.md) for numbered,
testable acceptance criteria.

| Area | Acceptance |
| --- | --- |
| Profiles | First-use fictional samples; required trimmed name and skills; optional summary and industries |
| Mutations | Add/edit valid profiles; preserve identity on edit; refresh retains saved changes |
| Discovery | Case-insensitive name/summary search; one skill filter; AND combination |
| Empty state | Clearly announce no matching profiles |
| Persistence | Initialize only for an absent key, never for saved `[]` or invalid data |
| Failure | Visible read/write errors; no success or in-memory mutation on failed write |
| Accessibility | Labels, field errors, live feedback, visible focus, keyboard journeys |

No delete, reset, import/export, cross-tab synchronization, or automated ranking
is part of this MVP.
