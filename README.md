# jaiyen

*jaiyen* — from the Thai *jai yen*, "a cool heart": don't rush, check before you ship.

Delivery reflexes for AI coding agents — the checks and habits that should fire on their own:
run the project's gates before every commit, keep user-facing text translatable, route colors
through design tokens, round money one way, plan big work before building it, and review it
adversarially before it ships.

> **Generated repository.** Everything here is published from a private source by a script.
> Pull requests that edit files cannot be merged — open an issue instead.

## Install (Claude Code)

```bash
claude plugin install jaiyen --marketplace IounOm/jaiyen
```

Older Claude Code without `--marketplace`: `claude plugin marketplace add IounOm/jaiyen`, then
`claude plugin install jaiyen@iounom`.

Then turn on auto-update once: `/plugin` → **Marketplaces** → `iounom` → enable auto-update.
Without it, update by hand: `claude plugin update jaiyen@iounom`.

Skills and agents are namespaced: type `/jaiyen:verify-changes`, or let the agent pick skills
from their descriptions. Session rules load automatically at session start.

## What's inside

| Kind | Items |
| --- | --- |
| Skills | `core-web-vitals` · `design-system` · `file-placement` · `frontend-design` · `grill-with-docs` · `handoff` · `i18n-guard` · `marketing-analytics` · `marketing-copywriting` · `marketing-cro` · `marketing-schema` · `marketing-seo-audit` · `media-lifecycle` · `mobile-native` · `money` · `project-structure` · `react-best-practices` · `review-animations` · `ui-ux-pro-max` · `verify-changes` · `web-accessibility` · `web-best-practices` · `web-kit` · `web-performance` · `web-quality-audit` · `web-seo` |
| Agents | `code-reviewer` · `db-postgres` · `qa-engineer` · `release-gatekeeper` · `security-auditor` · `spec-challenger` |
| Hooks | git commit/push gate reminder · destructive-SQL guard for the Supabase MCP · session rules |
| Standards | git-worktree-parallel-sessions · money-rounding-standard · readme-and-diagram-standard |

Hooks are Python 3.9+ (standard library only) launched through `hooks/run.sh`, so they run on
macOS, Linux and Windows (Git Bash).

## Other AI tools (Codex · Antigravity · GitHub Copilot · Cursor)

Skills use the open Agent Skills format, so other tools can load them too:

```bash
git clone https://github.com/IounOm/jaiyen ~/jaiyen
python3 ~/jaiyen/install.py --tool codex      # or antigravity | copilot | cursor | all
python3 ~/jaiyen/install.py --update          # later: pull + refresh every tool installed
```

The installer links the skills into each tool's skills folder, converts the agents to the
tool's subagent format, and writes the session rules into a managed block of the tool's global
instructions file (Cursor: prints them to paste into Settings → Rules). Your own skills, agents
and instructions are never overwritten. Hooks are Claude Code only for now.

## License

MIT — see [LICENSE](LICENSE). Bundled third-party skills keep their own license and copyright (the `LICENSE` file in
each skill folder). Each starts with an "Overrides" section — the only text added on top of the
pinned upstream:

| Skill | Upstream | License |
| --- | --- | --- |
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/08bf7cb659675b8a5a7957904bc36315f0f798fe/.claude/skills/ui-ux-pro-max) @ `08bf7cb` | MIT |
| `frontend-design` | [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official/tree/44490cccaf6d9f82fdeec9416fbf7c9bd72575dc/plugins/frontend-design/skills/frontend-design) @ `44490cc` | Apache-2.0 |
| `react-best-practices` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/1a2c79d4e6c4a2283dc2c614b6538cbe1ed5ca62/skills/react-best-practices) @ `1a2c79d` | MIT |
| `web-seo` | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/seo) @ `afa8da9` | MIT |
| `web-performance` | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/performance) @ `afa8da9` | MIT |
| `web-accessibility` | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/accessibility) @ `afa8da9` | MIT |
| `web-best-practices` | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/best-practices) @ `afa8da9` | MIT |
| `core-web-vitals` | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/core-web-vitals) @ `afa8da9` | MIT |
| `web-quality-audit` | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/web-quality-audit) @ `afa8da9` | MIT |
| `marketing-seo-audit` | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills/seo-audit) @ `52e78c7` | MIT |
| `marketing-schema` | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills/tree/5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1/skills/schema) @ `5b2b400` | MIT |
| `marketing-copywriting` | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills/copywriting) @ `52e78c7` | MIT |
| `marketing-cro` | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills/cro) @ `52e78c7` | MIT |
| `marketing-analytics` | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills/analytics) @ `52e78c7` | MIT |
| `review-animations` | [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/review-animations) @ `82d613b` | MIT |
| `mobile-native` | [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/mobile-native) @ `82d613b` | MIT |
