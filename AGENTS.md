# WhosBetter

- Run the relevant checks and keep changes local by default. Commit only when the user explicitly asks for a commit.
- Stage the files for the current version and preserve unrelated local changes.
- When the user explicitly asks for a commit, push the finished commit to the configured GitHub remote and publish verified changes to `dist/` on GitHub Pages. From the main project branch, run `git subtree split --prefix=dist HEAD` and push the resulting commit to `origin` at `refs/heads/codex/pages`.
