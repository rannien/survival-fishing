# Survival Fishing 🎣

Egyoldalas útitervező a háromnapos dzsungel-horgásztúrához: napi bontású program,
pipálható pakolólista (a haladást a böngésző megjegyzi) és túlélő tippek.

Next.js 16 (App Router) + Tailwind CSS 4, lintelés [oxlint](https://oxc.rs/docs/guide/usage/linter),
formázás [oxfmt](https://oxc.rs/docs/guide/usage/formatter) segítségével.

## Fejlesztés

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Ellenőrzések

```bash
pnpm lint          # oxlint
pnpm format        # oxfmt (írja a fájlokat)
pnpm format:check  # oxfmt --check (CI-ben ez fut)
pnpm build         # produkciós build + típusellenőrzés
```

A CI (`.github/workflows/ci.yml`) minden pushra és pull requestre lefuttatja
az oxlint és oxfmt ellenőrzést.

## Szerkezet

- `app/` — layout és a főoldal
- `components/packing-checklist.tsx` — interaktív pakolólista (localStorage)
- `lib/trip-data.ts` — útiterv, pakolólista és tippek adatai
