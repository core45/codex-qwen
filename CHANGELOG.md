# Changelog

## 1.0.0 - 2026-12-14

First release. Based on openai/codex-plugin-cc v1.0.6 (commit db52e28).

- Command files renamed to `codex.<name>.md`, so Qwen Code names every command `/codex.<name>`.
- `/codex:` references in help text, prompts and script output changed to `/codex.`.
- `/codex.rescue` runs `scripts/qwen-rescue.mjs` through shell injection instead of Claude Code's Agent tool.
- `/codex.rescue` defaults: `--model gpt-6.1-sol`, `--effort medium`, write mode. New `--read-only` flag.
- `codex-rescue` agent: `model: sonnet` removed; model and effort defaults set.
