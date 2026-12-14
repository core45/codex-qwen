# Codex for Qwen Code

Version 1.0.0

Unofficial community port that packages OpenAI's official Codex plugin for Claude Code ([openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc) v1.0.6, Apache-2.0) so it works inside the Qwen Code CLI. Every command is named `/codex.<name>`.

Not affiliated with OpenAI or Alibaba/Qwen.

## What it does

Run Codex code reviews and delegate tasks to Codex from inside Qwen Code.

## Requirements

- Qwen Code 0.29 or newer (tested on 0.29.10)
- Node.js 18.18+
- Codex CLI installed and logged in:

  ```sh
  npm install -g @openai/codex
  codex login
  ```

  A ChatGPT account or an OpenAI API key. Tested with codex-cli 0.177.3.

## Install

```sh
qwen extensions install core45/codex-qwen:codex
```

Then, inside Qwen Code:

```
/codex.setup
```

Update:

```sh
qwen extensions update codex
```

Remove:

```sh
qwen extensions uninstall codex
```

## Commands

| Claude Code name | Qwen Code name | What it does |
| --- | --- | --- |
| `/codex:setup` | `/codex.setup` | Check that the Codex CLI is installed and logged in. Flags: `--enable-review-gate`, `--disable-review-gate` |
| `/codex:rescue` | `/codex.rescue` | Hand a task to Codex. Flags: `--background`, `--wait`, `--resume`, `--fresh`, `--read-only`, `--model <model\|spark>`, `--effort <none\|minimal\|low\|medium\|high\|xhigh>` |
| `/codex:status` | `/codex.status` | Running and recent Codex jobs |
| `/codex:result` | `/codex.result` | Output of a finished job |
| `/codex:cancel` | `/codex.cancel` | Cancel a running job |
| `/codex:review` | `/codex.review` | Codex review of uncommitted changes or a branch |
| `/codex:adversarial-review` | `/codex.adversarial-review` | Challenge review of design choices |
| `/codex:transfer` | `/codex.transfer` | Hand a Claude Code session to Codex. Claude Code only; not expected to work in Qwen Code |

## Defaults for /codex.rescue

Model `gpt-6.1-sol`, effort `medium`, and Codex may edit files (write mode). Pass `--read-only` to stop edits, or `--model` / `--effort` to override.

## Safety

In write mode Codex edits files in your working directory without asking. Qwen asks you to approve the shell command that starts Codex.

## Differences from upstream

- Command files renamed to `codex.<name>.md` so Qwen names them `/codex.<name>`. Qwen names commands after the file and only adds a prefix on a clash with a built-in command.
- All `/codex:` references in help text and script output changed to `/codex.`.
- `/codex.rescue` runs a small wrapper (`scripts/qwen-rescue.mjs`) via shell injection instead of Claude Code's Agent tool, because Qwen does not follow the Agent-tool instruction.
- Default model and effort are set, and the rescue agent no longer pins `model: sonnet`.

## Known limits

- Typing `/codex:xxx` in Qwen Code is not a command.
- `review` and `adversarial-review` have not been tested in Qwen yet.
- Hooks (session lifecycle, optional stop review gate) are not verified to run in Qwen.
- The first `rescue` call sometimes stalls on `Reconnecting... 1/5`. Cancel with `/codex.cancel` and retry.

## License and credits

Apache-2.0, same as upstream. See `LICENSE` and `NOTICE`.

Port of OpenAI's `codex-plugin-cc`: <https://github.com/openai/codex-plugin-cc>
