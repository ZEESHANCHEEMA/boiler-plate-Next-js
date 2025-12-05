# Next.js 16 + TypeScript + Tailwind v4 Boilerplate

A batteries-included starter focused on type safety, accessibility, and fast DX. It ships with Next.js 16 App Router, TypeScript strict mode, Tailwind CSS v4, next-intl i18n, Radix UI primitives, shadcn-style UI components, Biome/Ultracite for formatting + linting, and commit tooling.

### Key Features

- **Next.js 16 (App Router)** with React 19
- **TypeScript (strict)** + path alias `@/*`
- **Tailwind CSS v4** + `tw-animate-css` + theme tokens (light/dark)
- **i18n via next-intl** (locales: `en`, `de`) with server and client APIs
- **UI primitives** from Radix + composed UI components in `src/components/ui`
- **Ultracite (Biome)** for linting/formatting and a11y-minded rules
- **Commit hygiene** with Commitlint and Lefthook-ready setup

---

## Quick Start

1. Install dependencies

```bash
yarn
```

2. Start the dev server

```bash
yarn dev
```

3. Build for production

```bash
yarn build
```

4. Start production server

```bash
yarn start
```

5. Lint (check only) and format (auto-fix)

```bash
yarn lint
yarn format
```

Requirements: Node 18.18+ or 20+ is recommended for Next.js 16.

---

## Scripts

- **dev**: `next dev`
- **build**: `next build`
- **start**: `next start`
- **lint**: `ultracite check`
- **format**: `ultracite fix`

Ultracite uses Biome under the hood for speed, strong rules (incl. a11y), and consistent formatting—no manual config needed beyond the included `biome.jsonc`.

---

## Architecture & Folder Structure

```text
/ (repo root)
├─ biome.jsonc                # Biome/Ultracite rules
├─ commitlint.config.cjs      # Conventional commit rules
├─ components.json            # shadcn-style UI registry
├─ lefthook.yml               # (optional) Git hooks configuration
├─ messages/                  # Static i18n messages (JSON per locale)
│  ├─ en.json
│  └─ de.json
├─ next.config.ts             # Next.js configuration
├─ public/                    # Static assets
├─ src/
│  ├─ app/
│  │  ├─ [locale]/            # Locale segment (next-intl routing)
│  │  │  ├─ layout.tsx        # Root layout, fonts, NextIntl provider
│  │  │  └─ page.tsx          # Example page using server translations
│  │  └─ globals.css          # Tailwind v4 + theme tokens
│  ├─ components/
│  │  └─ ui/                  # Reusable UI components (Radix + Tailwind)
│  ├─ hooks/                  # Custom hooks
│  │  └─ use-mobile.ts        # Example: responsive helpers
│  ├─ i18n/
│  │  ├─ routing.ts           # next-intl routing config (locales)
│  │  ├─ navigation.ts        # next-intl navigation helpers (Link, router)
│  │  └─ types.ts             # Shared i18n typing
│  ├─ lib/
│  │  └─ utils.ts             # Utilities (e.g., cn)
│  └─ proxy.ts                # Optional proxy helpers
├─ tsconfig.json              # TS strict, path aliases
└─ package.json
```

Path aliasing is configured in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

Use imports like `import { routing } from "@/i18n/routing"`.

---

## Styling (Tailwind v4) & Theming

- Tailwind v4 is imported in `src/app/globals.css` via `@import "tailwindcss"`.
- Tokens for light/dark modes are defined with CSS custom properties and exposed via Tailwind theme variables.
- Dark mode is handled via the `.dark` class; consider using `next-themes` if you need a theme switcher.

Example utility usage in components:

```tsx
<div className="bg-background text-foreground border-border" />
```

---

## UI Components

Reusable, accessible UI primitives live in `src/components/ui` (e.g., `button.tsx`, `dialog.tsx`, `table.tsx`, `select.tsx`, etc.). They are composed on top of Radix and Tailwind, following a11y best practices.

- Import from `@/components/ui/...`
- Prefer composition and early returns; keep components small and focused.

---

## Internationalization (next-intl)

This boilerplate uses `next-intl` with a locale segment `app/[locale]`.

- Configure locales in `src/i18n/routing.ts`:

```ts
export const routing = defineRouting({
  locales: ["en", "de"],
  defaultLocale: "en",
  localePrefix: "always",
});
```

- Use server translations in `page.tsx`:

```tsx
import { getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations();
  return <div>{t("welcome")}</div>;
}
```

- Client-side navigation helpers in `src/i18n/navigation.ts`:

```ts
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
```

- Provide messages per locale under `messages/` (e.g., `messages/en.json`, `messages/de.json`). Ensure keys used in pages/components exist in these files.

Routes will look like `/en/...` and `/de/...` because `localePrefix: "always"` is enabled.

---

## Accessibility & Code Quality (Ultracite/Biome)

- Run checks with `yarn lint` and auto-fix with `yarn format`.
- The project emphasizes meaningful roles, keyboard interactivity, and correct ARIA usage.
- Follow the established patterns in `src/components/ui` for focus management, labeling, and keyboard handlers.

Tips:

- Always provide accessible names for interactive elements.
- Pair `onClick` with suitable keyboard handlers.
- Prefer semantic elements over generic divs.

---

## Commit Conventions & Hooks

- Commit messages are validated via Conventional Commits using `commitlint` (`commitlint.config.cjs`).
- `lefthook.yml` is included; you may enable Git hooks locally (e.g., pre-commit to run `ultracite fix`).

Example conventional commit message:

```text
feat(ui): add pagination component
```

---

## Common How-Tos

- Add a new locale:

  1. Update `src/i18n/routing.ts` locales array.
  2. Add `messages/<locale>.json`.
  3. Ensure `html lang` is set via the `[locale]` layout (already wired).

- Use a UI component:

  ```tsx
  import { Button } from "@/components/ui/button";

  export default function Example() {
    return (
      <Button type="button" variant="default" className="mt-4">
        Click me
      </Button>
    );
  }
  ```

- Use the path alias:
  ```ts
  import { routing } from "@/i18n/routing";
  ```

---

## Troubleshooting

- If Tailwind classes don’t apply, make sure you didn’t remove `@import "tailwindcss";` from `globals.css` and you’re running the dev server.
- If translations don’t render, check that the locale segment is present in the URL and that the translation key exists in the correct `messages/<locale>.json`.
- If linting fails, run `yarn format` to auto-fix many issues, then re-run `yarn lint`.

---

## License

MIT
