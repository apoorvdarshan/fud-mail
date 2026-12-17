# Contributing to Fud Mail

Use GitHub issues for bugs, feature requests, and public discussion in English.
Use a pull request from a feature branch for changes. Describe the problem,
solution, and validation; keep unrelated changes separate. Contributions use
this repository's MIT license.

## Development and acceptance

Use Node.js 22 or newer (22.13+ for ESLint 10), npm, and JavaScript ES modules.
Run from `plugins/multi-account-gmail-mcp`:

```sh
npm ci
npm run check
npm run lint
npm test
npm audit --audit-level=moderate
```

Use ESLint's recommended rules with zero warnings. The caught-error rule is
excepted because credential subprocess errors may contain tokens. Never expose
those errors or attach their raw causes to public errors.
Add automated tests for major new behavior and regression tests for fixes.
Manual and reusable CI runs include synthetic MCP smoke tests, unit tests, 3,000 seeded fast-check
property cases (message bodies, recipient parsing and reply-all safety),
ESLint and dependency auditing. None of these tests sends real email.
Broader live-mailbox coverage is not claimed. Reproduce a fast-check failure
using its reported seed and path, and add the minimized case as a regression.

The maintainer reviews proposed changes and may merge their own PR after
reviewing test results. No second maintainer's approval is required.

## Releases

Use unique Semantic Versioning identifiers, record user-facing changes in
CHANGELOG.md, and tag each public release. Until the first tagged release,
source snapshots are identified by their full Git commit SHA. Before releases,
run all checks above and fix confirmed medium/high
exploitable findings. Document compatibility changes and known vulnerability
fixes (including advisory IDs when available). Never publish credentials or
real mailbox content in code, tests, logs, or reports.

### GitHub release command

Update the plugin package, lockfile, Codex manifest and server version, and
put the matching `## X.Y.Z — date` section first in CHANGELOG.md. Commit and
push to main. From a clean checkout with Python 3, Node, npm, Git and unzip:

```sh
python3 release.py vX.Y.Z             # temporary source ZIP and checks only
python3 release.py vX.Y.Z --publish   # authorized releases only; needs gh auth
```

The command tests an isolated snapshot, verifies or creates the tag at the
pushed commit, and verifies a tracked-source ZIP and SHA-256 file in a draft
before publication. No npm package is published. Retry at the same commit to
resume. Conflicting tags or uploads require manual review.
