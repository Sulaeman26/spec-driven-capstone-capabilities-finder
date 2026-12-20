# Research: Profile Industries

## Decision: Optional industry array

**Decision**: Store `industries` as an optional ordered array of nonblank strings.

**Rationale**: This supports profiles with no industries and matches the clarified
optional requirement. It also keeps display order deterministic.

**Alternatives considered**:

- Required industry field: rejected because clarification makes industries optional.
- Predefined industry catalog: rejected because the specification requires no catalog
  and adding one would expand the UX beyond the feature.

## Decision: Backward-compatible validation

**Decision**: Accept a profile when `industries` is absent. If present, require an
array of nonblank strings. Do not silently rewrite stored JSON during load.

**Rationale**: Existing profiles remain usable immediately, while malformed industry
values follow the project's existing fail-safe data policy.

**Alternatives considered**:

- Inject `industries: []` into every loaded object: could make UI handling convenient,
  but it obscures the difference between stored legacy data and saved new data.
- Rewrite legacy profiles during load: rejected because it violates read-only
  preservation and could turn an unrelated read into a storage write.

## Decision: Comma-separated form input

**Decision**: Reuse the existing skills form pattern: a labeled text input,
comma-separated values, trimmed entries, blank-entry removal, and case-insensitive
deduplication.

**Rationale**: It minimizes new UI concepts and remains consistent with the existing
normalization contract.

**Alternatives considered**:

- Fixed selection controls: not justified without a predefined catalog.
- Separate repeated fields: unnecessary complexity for the weekend prototype.

## Decision: No industry discovery behavior

**Decision**: Industries affect profile data and display only. Existing name and
summary search and skill filtering remain unchanged.

**Rationale**: Industry search/filtering is outside the specification and is not
needed for this feature's add/edit/display goals.

## Decision: Preserve existing storage key

**Decision**: Continue using `consulting-capability-finder.profiles.v1` and the
complete-array save contract.

**Rationale**: Changing the key would separate or reset the existing profile data.
The current shape can evolve while remaining backward compatible.
