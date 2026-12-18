# Planning decisions

No unresolved technical questions require separate research agents.

| Decision | Rationale | Alternatives considered |
| --- | --- | --- |
| Plain JS/JSX + Vite | Small React app with no extra language setup; compatible with installed Node 20.20.2 | TypeScript adds configuration not needed for this MVP; legacy CRA unnecessary |
| Jest + Babel + jsdom | Explicit requested test stack; JSX transform independent of Vite | Vitest not used because Jest is required |
| Validated array under versioned key | Small transparent persistence contract; no migrations needed | Database/backend violates scope |
| Persist before publishing state | Failed saves cannot appear successful | Optimistic UI adds rollback complexity |
| Blocking read error + reload guidance | Protects corrupt/unreadable data without destructive recovery | Automatic reset violates acceptance; reset UI expands scope |
| No Git extension | Current Spec Kit core uses feature.json without Git | Git initialization unnecessary; no commit or remote authorized |

Official setup consulted on 2026-12-18:
[Spec Kit installation](https://github.github.io/spec-kit/installation.html).
Installed official PyPI `specify-cli` 1.5.1 using pip in an isolated virtualenv.
Initialized via `specify init consulting-capability-finder --integration copilot
--script sh --non-interactive --ignore-agent-tools`. The flag skips a standalone
agent executable check because development is in the existing Copilot SDK session.
Generated local Copilot skills are read and followed directly; no claim that chat
slash commands were invoked. No existing lab source was available.
