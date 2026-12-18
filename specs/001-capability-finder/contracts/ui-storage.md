# UI and persistence contracts

## Storage service

- `loadProfiles()`: returns validated profiles; seeds fictional samples only for
  absent storage key. Throws visible-to-user errors for any initialization failure.
- `saveProfiles(profiles)`: validates and writes the complete array; returns only
  after a successful write. Throws on invalid input or denied/full storage.
- `STORAGE_KEY`: namespaced/versioned key defined in the data model.

The UI catches errors at read and mutation boundaries and displays them, not logs
alone. No other module accesses browser storage. No external API exists.

## UI

Name, Skills (comma-separated), Experience summary (optional); submit Save profile
or Save changes. Each card has an Edit button named for its profile.
Search profiles matches name/summary; Filter by skill has All skills plus the
deduplicated known skills. Controls combine using AND without changing saved data.
Cancel editing never writes. Successful save resets the add draft; failed save
does not. Text is rendered as React text, not HTML.
