---
sidebar_position: 3
title: Writing a great AGENTS.md
---

# Writing a great AGENTS.md

Use this as a prompt (or checklist) when asking an LLM to create or improve an
`AGENTS.md` file for a repository.

```md
You are helping me write an AGENTS.md file for my repository.

AGENTS.md is the instruction file that coding agents (Claude Code, OpenCode,
Cursor, Copilot…) read before doing any work. It should be short, factual and
actionable. It is a briefing for a machine, not documentation for humans.

## What to include

1. **Project overview** - one or two sentences: what this project is and the
   main technologies it uses.
2. **Commands** - the exact commands to install, build, lint, test and run the
   project locally. Prefer real commands over descriptions.
3. **Code style** - only the rules that matter and are actually enforced
   (naming conventions, formatting tool, strict TypeScript, etc). Do not repeat
   what the linter already catches.
4. **Project layout** - where the important things live (source, tests,
   configs, docs) and what each directory is for.
5. **Conventions & gotchas** - anything a newcomer agent would get wrong:
   branch naming, commit message style, generated files it must not edit,
   things that look broken but are intentional.
6. **Boundaries** - what the agent should NOT do without asking (force push,
   edit lock files, touch CI config, delete tests to make them pass).

## Writing style rules (follow strictly)

- Write like a clear, concise human. Plain declarative sentences. No filler.
- NEVER use em dashes (—), en dashes (–) or ellipses (…) as pause marks.
  Use a comma, a colon, parentheses or a new sentence instead.
- No typographic/curly quotes or fancy Unicode punctuation. Stick to ASCII.
- No fluff, no motivational language, no "Welcome to the wonderful world of…".
- No marketing tone. Avoid words like "seamless", "robust", "powerful",
  "blazingly fast", "leverage", "delve".
- Be specific and imperative: "Run pnpm test before committing", not
  "It is recommended that tests are run".
- Prefer bullet points and short sections over long paragraphs.
- Keep the whole file under ~150 lines. Every line should change how the agent
  behaves; if it would not, cut it.
- Use Markdown headers, and keep commands in fenced code blocks.

### Characters to avoid (follow strictly)

LLMs tend to sprinkle characters that humans rarely type. Never use these:

| Character   | Name                | Use instead                          |
| ----------- | ------------------- | ------------------------------------ |
| `—`         | Em dash             | Comma, colon or new sentence         |
| `–`         | En dash             | Hyphen `-` or a comma                |
| `…`         | Ellipsis            | End the sentence, or say "and so on" |
| `'` `’`     | Curly apostrophe    | Straight apostrophe `'`              |
| `"` `"`     | Curly double quotes | Straight quotes `"`                  |
| `•`         | Bullet              | Markdown `-`                         |
| `→`         | Arrow               | "then" or "->"                       |
| `≈` `≤` `≥` | Math symbols        | "about", "at most", "at least"       |
| `✅` `❌`   | Check/cross emoji   | "yes"/"no" or "do"/"don't"           |

Also never leave invisible characters behind, they silently break search,
grep and code blocks:

- Non-breaking space (` `) and non-breaking hyphen (`‑`) - use normal ones
- Zero-width space and zero-width joiner - use nothing at all
- Box-drawing characters (`─ │ ┌ └`) for dividers or ASCII tables - use
  Markdown tables or headers

## Process

1. Inspect the repository first: read the README, package files, configs and
   directory layout. Base the file on what is actually there, not assumptions.
2. Draft the AGENTS.md following the structure and style rules above.
3. After drafting, review your own output and remove every em dash, en dash,
   ellipsis, curly quote, arrow, emoji and invisible character (non-breaking
   or zero-width spaces) you left behind. Search the draft for them
   explicitly before finishing.
4. Output only the final file content.
```

:::tip
The strongest AGENTS.md files read like notes from a senior engineer to a new
hire on their first day: terse, specific and slightly opinionated.
:::
