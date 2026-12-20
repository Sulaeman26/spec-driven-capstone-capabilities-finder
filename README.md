# Consulting Capability Finder

A weekend-sized, fictional consultant directory built with React, browser
localStorage, GitHub Copilot, and GitHub Spec Kit. No backend, account, model,
API key, or external runtime integration.

## Run locally

Use Node **20.19+ (20.x)** or **22.12+** and npm.

```sh
cd consulting-capability-finder
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Stop with Ctrl+C.
To check the production build: `npm run build`, then `npm run preview`.

```sh
npm test -- --runInBand
npm run test:watch
```

## Demo (about five minutes)

1. Browse three fictional sample profiles on first use.
2. Search `workshops`; clear search, then select React.
3. Keep React selected and search `customer`; both criteria must match.
4. Search something nonexistent to see the no-results message, then clear controls.
5. Submit the profile form empty: labeled validation errors appear.
6. Add `Taylor Example` with `React, Facilitation`; summary and industries are optional.
7. Edit Taylor, add a fictional summary and industries such as `Healthcare, Technology`,
   and save. Refresh: all changes remain.
8. Edit then cancel: saved data stays unchanged.

Use Tab, Shift+Tab, Enter, and native select keys for the same journeys. Edit
focuses the name; invalid submission focuses the first invalid field. Save/cancel
returns focus to the edit control, or to the form if filters hide that profile.

## Browser storage limitations

**Fictional data only. Do not enter real employee or sensitive information.**
localStorage is browser-, browser-profile-, and origin-specific (host/port matter).
It is not shared, encrypted application storage, a backup, or a database. The user
can clear it; private browsing, permissions, quotas, or browser settings may make
it unavailable. Use this only for the fictional-data prototype, not real staffing.
Use one tab; concurrent edits across tabs are not synchronized.

Samples initialize only when the app's key
`consulting-capability-finder.profiles.v1` is absent, never over valid saved data,
including an empty array. Failed writes show an error and retain the draft and
previous saved list. Malformed/unreadable data blocks editing and is never
automatically replaced. Resolve browser storage permissions/capacity or inspect
your own data in browser developer tools, then reload. There is intentionally no
destructive reset button or silent repair.

## Spec-driven, AI-assisted process

Project context: [overview](docs/project-overview.md),
[requirements](docs/functional-requirements.md),
[coding](docs/coding-guidelines.md), [testing](docs/testing-guidelines.md),
[UI](docs/ui-guidelines.md), and [Copilot instructions](.github/copilot-instructions.md).

Delivery artifacts: [constitution](.specify/memory/constitution.md),
[specification and clarification review](specs/001-capability-finder/spec.md),
[plan](specs/001-capability-finder/plan.md),
[tasks and actual red/green evidence](specs/001-capability-finder/tasks.md),
and [quickstart validation](specs/001-capability-finder/quickstart.md).

Official [Spec Kit installation instructions](https://github.github.io/spec-kit/installation.html)
were consulted. CLI **1.5.1** was installed from official PyPI in an isolated
environment outside the project. Its real initializer generated `.specify/` and
the Copilot skills in `.github/skills/`; these were not hand-imitated.
No existing lab source was present to copy.

To install the CLI yourself in your preferred isolated environment:

```sh
python3 -m venv .venv-speckit
.venv-speckit/bin/pip install specify-cli==1.5.1
.venv-speckit/bin/specify version
```

The original initialization command, run once from the parent directory, was:

```sh
specify init consulting-capability-finder --integration copilot --script sh --non-interactive --ignore-agent-tools
```

Do not rerun initialization just to run the app. Open **this project folder** in
VS Code to discover the generated Copilot skills. Current installed skill names:
`/speckit-constitution`, `/speckit-specify`, `/speckit-clarify`, `/speckit-plan`,
`/speckit-tasks`, `/speckit-analyze`, `/speckit-implement`, `/speckit-converge`.
These are agent workflows, not terminal commands.

During this build, the Copilot SDK session read/followed those installed workflows
directly and executed the template resolver, clarification preflight, planning
setup, task setup, and implementation prerequisite scripts. No claim is made that
chat slash commands were invoked. Spec Kit core uses `.specify/feature.json`;
Git is optional without its Git extension, so the initial implementation was
completed before Git initialization. The project is now published at
[spec-driven-capstone-capabilities-finder](https://github.com/Sulaeman26/spec-driven-capstone-capabilities-finder),
with an empty `main` baseline and the implementation on
`feature/001-capability-finder` for pull-request review.

Tests were written first for storage, discovery, add, then edit; each increment's
failure and passing result is recorded in tasks. The application does not use AI.

## Verified result

- **30 passing tests across 2 suites**; production build passes.
- Reproducible `npm ci` followed by the same test/build commands.
- Browser checks confirmed search/filter, validation and keyboard focus,
  add/edit surviving actual reload, and a 390px layout without horizontal overflow.
- Review caught and fixed an edit-form key collision, with a failing regression
  test before the fix. All 13 delivery tasks are complete.

## CI and scope

[GitHub Actions](.github/workflows/ci.yml) runs `npm ci`, the Jest suite, and the
production build on pull requests, with manual dispatch available once the
workflow exists on the default branch. Pushing the feature branch alone does not
trigger this workflow; open a pull request targeting `main` to run it.

Out of scope: authentication, backend/database, shared profiles, real employees,
AI search, ranking, availability, imports/exports, deployment, and integrations.

Dependency note: production-only `npm audit --omit=dev` reported no vulnerabilities.
The installed Jest tooling tree reported 18 moderate development-only advisories
through glob/minimatch. A compatible `npm audit fix` was attempted and did not
clear them; no forced major upgrades or unverified overrides were applied.
