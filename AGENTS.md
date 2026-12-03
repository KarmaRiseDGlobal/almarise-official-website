# Agent guidance

- **Product truth and scope.** Read [PRODUCT.md](PRODUCT.md) and [CONTEXT.md](CONTEXT.md) before changing brand positioning, B2C/B2B copy, product-line names, or site architecture.
- **Voice and localization.** Read [ALMA.md](ALMA.md), [SHIRISH.md](SHIRISH.md), and [LANGUAGE.md](LANGUAGE.md) before writing, editing, or translating public copy, product descriptions, or UI text in English (`en-GB`) or Peninsular Spanish (`es-ES`).
- **Bilingual routes and socials.** Keep English pages under `/` and Spanish pages under `/es` in parity, including `<html lang>`, localized metadata, and `hreflang` alternates. Official social links are strictly limited to the verified URLs in [src/data/socials.ts](src/data/socials.ts).
- **Visual design independence.** Colors, typography, and visual style are undecided; do not copy KarmaRise D Global's design system. Use `.agents/skills/impeccable/` when establishing or auditing UI, and follow [PRODUCT.md](PRODUCT.md) accessibility and no-caption rules.
- **Verification.** Run `pnpm lint`, `npx tsc --noEmit`, and `pnpm build` after code or configuration changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
