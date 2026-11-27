# Topremit Take-Home — International Money Transfer

## Overview

A mobile-first web app for sending money abroad. The flow is **Calculator → Recipient → Review → Success**, with a **History** page reachable from the header at any time.

Highlights:

- Two-way amount conversion that never loops and never calls the rate API while typing.
- Searchable country and bank pickers, accessible forms with inline Yup errors.
- Confirmation dialog with focus management and a mock transaction mutation.
- Persisted transfer draft and transaction history, with route guards.
- Promo code picker that changes the payable total.

## Getting started

Prerequisites: Node.js 20+ and pnpm 10.

```bash
pnpm install
cp .env.example .env.local   # optional: all env vars have working defaults
pnpm dev
```

Open <http://localhost:3000>. The root route redirects to `/calculator`.

Scripts:

| Script              | What it does                           |
| ------------------- | -------------------------------------- |
| `pnpm dev`          | Dev server (webpack, see Decisions)    |
| `pnpm build`        | Production build (webpack)             |
| `pnpm start`        | Serve a production build               |
| `pnpm lint`         | ESLint flat config                     |
| `pnpm lint:fix`     | ESLint with autofix                    |
| `pnpm format`       | Prettier write                         |
| `pnpm format:check` | Prettier check                         |
| `pnpm typecheck`    | Route type generation + `tsc --noEmit` |

## Stack & why

| Library                            | Role here                                                                                           |
| ---------------------------------- | --------------------------------------------------------------------------------------------------- |
| Next.js 16 (App Router) + React 19 | Pages, route handlers, layouts, server redirect                                                     |
| TypeScript strict                  | Catch shape errors early; `noUncheckedIndexedAccess` is on                                          |
| Chakra UI v3                       | Design system and accessible primitives (Field, Combobox, Dialog, Drawer, Rating, SegmentedControl) |
| React Hook Form + Yup + resolver   | Form state and validation for calculator and recipient                                              |
| TanStack Query v5                  | All remote data; caching, debounced fee lookup, mutations, `keepPreviousData`                       |
| Zustand v5 + persist               | Cross-page transfer draft and local transaction "database"                                          |
| ESLint flat + Prettier             | Required lint/format gates                                                                          |

Chakra snippets live in `src/components/ui/`. They were generated with `npx @chakra-ui/cli@3.38.0 snippet add --tsx --outdir src/components/ui ...`; the CLI is intentionally not a project dependency because it is only needed when adding more snippets.

## Project structure

```
src/
  app/
    (transfer)/           calculator, recipient, review, success + shared layout
    history/              transaction list and detail drawer
    api/                  mock route handlers (banks, fees, vouchers, transactions)
  api-hooks/              one folder per domain: model + query (+ mutation for transactions)
  common/                 constants, helpers, schemas, routes, utils
  components/
    ui/                   Chakra snippets
    layout/               header, step indicator, page container
    common/               loading/error/empty states, shared bank select, summary row
  hooks/                  useDebouncedValue, useStepGuard
  server/mock/            static mock data and payload validation
  stores/                 persisted Zustand stores
```

Pages only compose components and hooks. Presentation components never fetch on their own.

## Decisions

**Country data.** The brief named REST Countries v3.1, but that endpoint is deprecated and now returns `countries.version_deprecated`; v5 requires an API key. I verified and chose `countriesnow.space` (`/api/v0.1/countries/currency`) instead, with flags from `flagcdn.com`. Both allow browser CORS. Country flags are loaded lazily via `next/image`. The base URLs live in `.env.example` and have safe defaults, so the app works without creating `.env.local`.

**Currency filtering.** Countries are limited to currencies present in the rate response from `open.er-api.com` (base IDR). That provider returns one currency per country, so there is no "first currency" ambiguity; countries sharing a currency (for example EUR) each appear separately. IDR as a destination is excluded, and duplicate ISO-2 rows in the upstream data are deduplicated to avoid React key warnings.

**Rates and conversion.** One `['rates', 'IDR']` query is cached for 5 minutes; `useExchangeRate(currency)` reads from that cache. A pure `convertAmount()` does the math on the client, so typing never triggers a request. Amounts sent are rounded to whole rupiah; the recipient amount uses 2 decimals. While an input is focused it shows raw digits so formatting never moves the caret; on blur it formats with `id-ID`.

**No loop, no request per keystroke.** Conversion happens in the `onChange` handler of the field being edited, writing only the opposite field with `setValue`. There is no pair of effects writing to each other. A single effect reacts to a changed rate and recalculates the field that was last edited (`lastEdited` ref). Fee lookup is debounced by 400 ms with `keepPreviousData`; Continue stays disabled until the debounced amount matches the current amount.

**Amount limits and fees.** Send amount is limited to Rp 100,000–100,000,000. Mock fees: bank/regular Rp 6,500, bank/instant Rp 15,000, e-wallet/regular Rp 4,000, e-wallet/instant Rp 9,000. Vouchers are percentage or fixed amounts with caps and minimum spend; discount is capped at the payable amount.

**Transaction storage.** The server mock is stateless: `POST /api/transactions` validates the payload, waits 600–1200 ms, and returns a new `processing` transaction with a UUID. On success `useCreateTransaction` adds it to the persisted `history.store` and invalidates `['transactions']`. `useTransactions`/`useTransaction` read that store with simulated latency. This keeps a serverless deployment honest without inventing a database.

**History UI.** A drawer is used for details (bottom sheet on mobile, side panel on desktop), so the list stays in place and keyboard focus returns to the item. Status uses both an icon and a text label, not colour alone.

**Refresh and route guards.** Zustand stores use `skipHydration`; a `StoreHydration` client component rehydrates them after mount and sets `_hasHydrated`. Guards wait for that flag before redirecting, so there is no hydration mismatch and no premature redirect. Refreshing `/success` or `/history` works because the draft, last transaction id, and history are persisted. A deep link to a step whose prerequisites are missing is redirected to the earliest incomplete step.

**Build tooling.** Chakra v3 documents Emotion/Turbopack hydration issues on Next 16, so `dev` and `build` use `--webpack`. ESLint is pinned to 9 and TypeScript to 5.9: `eslint-plugin-jsx-a11y` and `typescript-eslint` do not yet support ESLint 10 / TypeScript 7.

**Scope.** The UI is in English. The i18n bonus (EN/ID dictionary and header switcher) was deliberately skipped; fonts, dates, and currency use `id-ID` formatting. No unit test framework was added; the pure helpers and full flow were exercised with browser automation instead (see next section).

## Checks performed

- `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm build` all pass.
- Playwright walkthrough at 360 px and desktop: full transfer, back navigation, reload, guards, drawer, rating, voucher, dialog keyboard interaction.
- Network inspected while typing: a single debounced `/api/fees` request, no rate request per keystroke.
- Browser console: no errors or warnings, including no duplicate-key or hydration warnings.

## What I'd improve with more time

- Unit tests for `convertAmount`, `calculateTotal`, voucher discount, and amount-input parsing.
- Playwright E2E tests committed as a suite (including forced API failures and double-submit checks).
- A real backend with durable transactions and a rate lock/expiry countdown.
- Error boundaries per page and retry strategies for flaky public APIs.
- EN/ID dictionaries with a persisted locale switcher.
- Bundle inspection and lazy-loading more of the Chakra snippet surface.

## Live demo

Not deployed.
