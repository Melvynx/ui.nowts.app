# NOW.TS registry

- Add components under `registry/nowts/<type>/<name>/` and list their dependencies in `registry.json`. After every registry edit, run `pnpm registry:build`. Never edit generated `public/r/` files by hand.
- Test installation with `npx shadcn@latest add <url>`. Use `pnpm knip` for unused code. There is no formal test runner.
- Follow shadcn/ui naming and structure. Default to server components, using client components for interactivity. Use named exports except for Next.js pages. Keep comments purposeful.

### Documentation System

- MDX-based docs in `/app/_docs/`
- Live component examples
- Copy-paste ready code snippets
- "Open in v0" integration for components
