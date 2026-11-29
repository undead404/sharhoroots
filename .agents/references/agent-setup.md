# Agent setup and command invocation

Read when invoking a command workflow or maintaining agent configuration and skills.

## Shared OpenCode, Codex, and Antigravity setup

- Use `.agents/skills/` for Sharhoroots skills and the user installation for Nysh skills. See [Nysh setup](../../NYSH.md#навички-агента) for the installation and lookup path.
- Invocation across agents:
  - OpenCode invokes skills as `@skill-name` and command workflows as `/name`.
  - Codex invokes skills as `$skill-name` (with proxy skills in `.agents/skills/` for commands).
  - Antigravity discovers skills in `.agents/skills/` and activates them by name, via `/name`, `@skill-name`, or direct user prompt.
- Preserve explicit-only invocation settings in both OpenCode `metadata` (`opencode/autoinvoke: "false"`) and Codex `agents/openai.yaml` (`policy: allow_implicit_invocation: false`) when maintaining a project skill.
- For explicit invocations of `add-archive-case`, `article-gaps`, `edit-meaning`, `edit-wording`, `ingest-info`, or `start-task`, read and follow the matching `.opencode/commands/<name>.md` body as well as its named skill. These templates are the single source for command workflows across all three agents. Ignore OpenCode command frontmatter in Codex and Antigravity, interpret `$ARGUMENTS` as supplied arguments, and interpret `@skill-name` as loading that repository skill. `add-archive-case` and `start-task` have repository skill entry points for this purpose.
- Each agent uses its own model, tools, sandbox, and approval controls:
  - OpenCode: `opencode.json` controls permissions and model.
  - Codex: `.codex/config.toml` sets sandbox defaults. [Nysh execution rules](../../.codex/rules/nysh.rules) cover the CLI and project wrapper in a trusted project session.
  - Antigravity: native terminal sandbox and tool execution policies control access.
  - Do not push Git changes from any agent.
