// Enables red/green diff highlighting for Docusaurus code blocks written as
// ```diff and ```diff-<language> (e.g. ```diff-dockerfile).
//
// Requires the `prismjs` and `prism-react-renderer` packages as direct
// dependencies, and CSS for `.token.deleted` / `.token.inserted`
// (see src/css/custom.css).
//
// Usage in Markdown:
//
//   ```diff-dockerfile
//   - RUN pnpm install
//   + RUN pnpm install --frozen-lockfile
//   ```
//
// Note: lines are colored per line, but syntax tokens INSIDE a diff line are
// not highlighted: prism-react-renderer (Docusaurus's highlighter) renders
// tokens itself and skips Prism's `wrap` hook, which is where the
// diff-highlight plugin re-highlights line contents.

import {Prism} from 'prism-react-renderer';

// Prism plugins/components attach to the Prism instance on the global scope.
// prism-react-renderer uses its own instance, so mount it first.
globalThis.Prism = Prism;

// The diff grammar (defines the deleted/inserted line tokens) and the
// diff-highlight plugin from prismjs.
require('prismjs/components/prism-diff.js');
require('prismjs/plugins/diff-highlight/prism-diff-highlight.js');

// Docusaurus's modified Prism.highlight throws before the plugin's hooks can
// create composite grammars, so register `diff-<lang>` grammars ourselves.
// Keep this list in sync with the languages you use in `diff-<lang>` blocks.
// (Registered unconditionally: the base languages may be loaded later by the
// theme's own prism-include-languages module.)
// The docker language registers itself as `docker` with the `dockerfile`
// alias, so code blocks using ```diff-dockerfile need that key too.
for (const lang of ['docker', 'dockerfile']) {
  Prism.languages[`diff-${lang}`] = Prism.languages.diff;
}
