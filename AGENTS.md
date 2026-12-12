# AGENTS.md

## Markdown style

- **Do not hard-wrap lines.** Every paragraph must be written as a single line, no matter how long it is. Do not break prose at ~80 characters.
- Blank lines separate paragraphs; do not use single newlines inside a paragraph.
- Code blocks, tables, list items, front matter and admonitions keep their normal structure.
- Run `pnpm format:md` before committing to reformat all Markdown files (Prettier with `proseWrap: "never"`).
- Never remove the `<!-- prettier-ignore -->` comments above `:::tip/:::note/:::warning/:::caution` admonition blocks — Prettier does not understand Docusaurus admonitions and would collapse them into one line, breaking rendering.
