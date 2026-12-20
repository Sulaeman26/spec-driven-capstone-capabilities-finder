# Coding guidelines

- Use plain JavaScript/JSX, function components, and React state.
- Keep storage access and saved-data validation in `src/services/profileStorage.js`.
- Pass data and callbacks through props; avoid generic frameworks and abstractions.
- Trim form values; skills are comma-separated, trimmed, and deduplicated ignoring case.
- Persist before updating displayed profiles; surface storage errors explicitly.
- Treat browser data as untrusted; validate shape and render text without raw HTML.
- Use fictional fixtures only. No credentials, external APIs, or real profiles.
- Make small, requirement-linked changes with focused tests first.
- Ask before substantial new product or architectural decisions.
