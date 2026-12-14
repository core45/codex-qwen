---
disable-model-invocation: true
description: Delegate investigation, an explicit fix request, or follow-up rescue work to Codex
argument-hint: "[--background|--wait] [--resume|--fresh] [--read-only] [--model <model|spark>] [--effort <none|minimal|low|medium|high|xhigh>] [what Codex should investigate, solve, or continue]"
---

!`node "${CLAUDE_PLUGIN_ROOT}/scripts/qwen-rescue.mjs" "$ARGUMENTS"`

The block above is Codex's output for the user's request. Present it to the user verbatim. Do not summarize it, add commentary, or do the task yourself.
If it says Codex is missing or unauthenticated, tell the user to run `/codex.setup`.
