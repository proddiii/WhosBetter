# WhosBetter

- When a user-requested version is ready, run the relevant checks, commit the version and push the project branch to the configured GitHub remote.
- Stage the files for the current version and preserve unrelated local changes.
- Publish verified changes to `dist/` on GitHub Pages. From the main project branch, run `git subtree split --prefix=dist HEAD` and push the resulting commit to `origin` at `refs/heads/codex/pages`.
