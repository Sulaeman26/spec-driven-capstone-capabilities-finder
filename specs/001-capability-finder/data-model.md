# Data model

## Profile

| Field | Contract |
| --- | --- |
| Profile.id | Unique nonblank string, stable on edit; new IDs use browser crypto.randomUUID |
| Profile.name | Required nonblank string; trim new/edited input; duplicate names allowed |
| Profile.skills | Required nonempty array of nonblank strings; form trims/deduplicates ignoring case |
| Profile.summary | Optional string; form stores trimmed string, including empty string |

Stored data is a JSON array at `consulting-capability-finder.profiles.v1`.
Reject any invalid entry, duplicate ID, non-array container, invalid JSON, or
inaccessible storage. Do not repair or overwrite it automatically.

## UI state

Profiles become the next array only after a successful write. Drafts are local
to the form; editing preserves ID. Search and selected skill are ephemeral and
derive visible profiles using AND; neither is persisted.
Load failure is blocking. Save failure retains the draft and last saved list.
