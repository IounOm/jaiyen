# web-kit templates

Copy these into a new web project (admin back office, public site, landing page, e-commerce).
The `jaiyen:web-kit` skill explains when and why; this table says where each file goes.

| File | Copy to | Adapt |
| --- | --- | --- |
| `.mcp.json` | repo root | First `bun add -d --exact shadcn@<version>` (the MCP runs that locked local copy, not `npx`, so transitive deps stay in the lockfile). `--cwd` = the folder holding `components.json` (single app: `.`). Take the newest version when you copy, write it exactly in the file, upgrade it later by PR; keep the telemetry flags. |
| `tokens.css` | the app's global stylesheet (e.g. `src/styles/globals.css`) | Replace the neutral values with the brand; keep the role names. |
| `eslint-a11y.mjs` | merge into `eslint.config.mjs` | Next.js already ships `jsx-a11y` via `eslint-config-next`; then only add the stricter rules. |
| `eslint-gates.mjs` | merge into `eslint.config.mjs` | Lint rules for the `jaiyen:i18n-guard`, `jaiyen:design-system` and `jaiyen:money` gates. Set the Tailwind entry CSS (v4) or config (v3) and the money helper path. In an existing repo start rules at `warn`, fix the backlog, then `error`. |
| `lefthook.yml` | repo root | `bun add -d lefthook`. Runs Prettier on staged files and `bun run verify` before every push. Move any existing `core.hooksPath` hooks (prod-branch push guard) into it first. |
| `a11y.test.tsx` | next to a component (`*.test.tsx`) | Needs `vitest`, `jsdom`, `@testing-library/react`, `vitest-axe`. |
| `docs/patterns/ui-review.md` | `docs/patterns/ui-review.md` | Fill the project paths. Write it in the team's language. |

Security (from a review of this kit): `.mcp.json` and `.claude/` changes always get a human diff
read before merge (Claude Code remembers MCP approval by server name, so a swapped command runs
without a new prompt). Where the GitHub plan allows, require a review + CODEOWNERS on
`/.mcp.json`, `/.claude/`, `/.github/`. A CI paths filter that skips docs must use
`predicate-quantifier: every` and may skip only inert text (`docs/**`, `**/*.md`,
`.claude/skills/**`), never `.mcp.json` or `.claude/settings*.json`.

Rules the kit assumes: one design-token layer (`jaiyen:design-system` skill), one i18n layer
(`jaiyen:i18n-guard`), money through one helper (`jaiyen:money`), Prettier gate (`jaiyen:verify-changes`).
