# UI and Storage Contracts: Profile Industries

## Storage

`loadProfiles()` continues to return validated profiles from the existing versioned
key. Profiles with no `industries` field remain valid. If `industries` is present,
it must be an array containing only nonblank strings.

`saveProfiles(profiles)` continues to validate the complete profile array and write
the complete array only after validation succeeds. Industry normalization belongs
to the form and/or shared normalization boundary, but invalid storage writes must
still be rejected.

The existing key and read/write failure behavior do not change:

- No load-time write or sample reseeding for saved legacy profiles.
- Malformed JSON or invalid profile/industry shape remains blocking.
- Failed writes do not update displayed profiles or report success.
- Existing active filters and profile identity remain unchanged.

## Add/Edit Form

Add a labeled `Industries (optional)` field to the existing profile form:

- The field accepts comma-separated text.
- It is optional and has no required-field error.
- It trims values, excludes blanks, and deduplicates ignoring case.
- Edit mode prefills from `industries`; a missing field or empty array prefills blank.
- Cancel discards the draft without a write.

## Profile Cards

Each card displays industries for the profile, for example through a clearly labeled
list or inline labels.

- Normalized saved industries are shown as plain text.
- Profiles without industries show a clear fallback such as
  `No industries provided.`
- Industries do not alter search, skill filtering, card ordering, or profile identity.

## Existing Contract

Name and skills remain required. Summary remains optional. Existing labels, validation,
status and error announcements, keyboard focus restoration, and save/cancel behavior
remain unchanged.
