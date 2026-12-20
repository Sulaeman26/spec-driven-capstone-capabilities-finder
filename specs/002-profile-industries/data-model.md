# Data Model: Profile Industries

## Profile

| Field | Contract |
| --- | --- |
| `Profile.id` | Existing stable unique nonblank string. |
| `Profile.name` | Existing required nonblank string. |
| `Profile.skills` | Existing required nonempty array of nonblank strings. |
| `Profile.summary` | Existing optional string. |
| `Profile.industries` | Optional array of nonblank trimmed strings. Missing in legacy data is valid and means no industries. |

## Industry

An industry is a single plain-text value. Form input is split by commas, trimmed,
blank values are excluded, and values are deduplicated case-insensitively while
retaining the first entered spelling.

Examples:

- Input: ` Healthcare, healthcare, Public Sector, , ` becomes
  `["Healthcare", "Public Sector"]`.
- Input: whitespace or commas only becomes `[]`.

## Backward Compatibility

- Profiles saved before this feature do not have `industries`; loading them remains
  valid and does not change stored bytes.
- UI code treats both a missing field and an empty array as no industries.
- When an existing profile is edited and saved, the complete profile may include
  an empty or normalized industry array. This is a normal save of the complete
  profile, not automatic load-time migration.
- Invalid present values, such as strings, arrays containing nonblank/non-string
  values, or whitespace-only entries, are rejected under the existing malformed
  storage policy.
- The existing unique-ID and profile schema rules remain unchanged.

## State

- The add/edit form owns the industry draft text and existing form validation state.
- The saved profile array owns normalized industry arrays.
- Search and skill filter state remain separate and unchanged.
- Successful writes replace the in-memory array only after storage succeeds.
- Failed writes retain the industry draft and the prior saved list.
