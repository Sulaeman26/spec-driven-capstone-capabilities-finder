<!-- Sync impact: scaffold -> 1.0.0; five initial principles and two quality sections
adopted; no existing principles removed; no follow-up placeholders. -->
# Consulting Capability Finder Constitution

## Core Principles

### I. Fictional Data Only
The application and tests MUST use fictional profiles. No credentials, real employee
data, analytics, external integrations, or AI services belong in this prototype.

### II. Small Local Architecture
The application MUST use React, component state, and a separate browser localStorage
module. No backend, database, state-management framework, or cloud infrastructure.
Keep changes limited to the agreed MVP.

### III. Test First
Meaningful behavior MUST start with a failing Jest/React Testing Library test,
followed by the smallest passing implementation. Tests MUST exercise user behavior
or storage contracts, not component internals.

### IV. Honest Persistence and Accessible Interaction
Only successful storage writes count as saved. Read errors or malformed data MUST
be visible and MUST NOT trigger replacement with samples. All controls MUST have
labels, visible keyboard focus, and accessible validation feedback.

### V. Traceable Incremental Delivery
Requirements MUST link to small tasks and verification evidence. Specifications,
plans, tasks, and directly related documentation MUST reflect delivered behavior.
Ask the owner before significant uncovered product or architectural decisions.

## Project Constraints

This is a single-user, single-browser, fictional-data weekend capstone. Use Jest
and React Testing Library, a reproducible npm lockfile, and pull-request CI.
Do not create a remote, commit, or push without owner approval.

## Development Workflow

Establish context, specify, clarify, plan, generate tasks, implement test-first,
then review consistency and run tests/build. A task is complete only after its
expected result is verified. Record failures honestly and do not claim remote CI
or browser checks that were not run.

## Governance

This constitution takes precedence over project guidance. Amendments require an
explicit rationale, owner approval for scope/architecture changes, and review of
affected artifacts. Use semantic versioning: major for incompatible principles,
minor for new obligations, patch for clarification. Review compliance at planning
and completion. See `docs/` and `.github/copilot-instructions.md` for daily guidance.

**Version**: 1.0.0 | **Ratified**: 2026-12-18 | **Last Amended**: 2026-12-18
