#!/usr/bin/env node
// Qwen Code adapter for /codex.rescue. Parses the raw request, applies the owner's
// Codex defaults (gpt-6.1-sol, effort medium, write-capable unless --read-only),
// and forwards one `task` call to codex-companion.mjs. Added locally; not upstream.
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { splitRawArgumentString } from "./lib/args.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const raw = process.argv.slice(2).join(" ");
const tokens = splitRawArgumentString(raw);

let model = "gpt-6.1-sol";
let effort = "medium";
let write = true;
let background = false;
let resume = null;
const text = [];

for (let i = 0; i < tokens.length; i++) {
  const t = tokens[i];
  if (t === "--background") background = true;
  else if (t === "--wait") { /* foreground is the default */ }
  else if (t === "--read-only") write = false;
  else if (t === "--write") write = true;
  else if (t === "--resume" || t === "--resume-last") resume = "--resume-last";
  else if (t === "--fresh") resume = "--fresh";
  else if (t === "--model" && tokens[i + 1]) model = tokens[++i];
  else if (t === "--effort" && tokens[i + 1]) effort = tokens[++i];
  else text.push(t);
}
if (model === "spark") model = "gpt-5.3-codex-spark";

const prompt = text.join(" ").trim();
if (!prompt && resume !== "--resume-last") {
  console.log("No task given. Usage: /codex.rescue [--background] [--resume|--fresh] [--read-only] [--model m] [--effort e] <what Codex should do>");
  process.exit(0);
}

const args = [path.join(here, "codex-companion.mjs"), "task", "--model", model, "--effort", effort];
if (write) args.push("--write");
if (background) args.push("--background");
if (resume) args.push(resume);
if (prompt) args.push(prompt);

const r = spawnSync(process.execPath, args, { stdio: "inherit" });
process.exit(r.status ?? 1);
