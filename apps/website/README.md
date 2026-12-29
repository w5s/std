# Website

The documentation site uses [Astro Starlight](https://starlight.astro.build/) and
[starlight-typedoc](https://starlight-typedoc.vercel.app/).

From the repository root, build the site and its workspace dependencies:

```sh
pnpm exec turbo run build --filter=@w5s/website
```

Run `pnpm --filter @w5s/website dev` to start the development server after
building the documented packages. The static site is generated in `dist/` and
deployed to GitHub Pages under `/std/`.

Run `pnpm exec turbo run test --filter=@w5s/website` to build and test the site.

The API reference is generated from non-private packages in `packages/`. The
website's workspace dependencies ensure their builds run first; update them
when the set of public packages changes. TypeDoc package configuration remains
in each package's `typedoc.json`. API pages are grouped by module, so URLs from
the previous Docusaurus site may differ.

The site preserves legacy symbol anchors and redirects the old per-symbol
pages. The API sidebar links to each package overview and its generated symbol
anchors. TypeDoc source links use the repository's `main` branch, including in
Git worktrees. Cross-package TypeDoc link mappings are configured in
`astro.config.mjs`.
