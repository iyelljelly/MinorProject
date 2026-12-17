# 67 SNEAKERS · MISSI

**Management & Intelligent Sneaker Store Interface** for 67 Sneakers, a streetwear sneaker boutique in Solo, Indonesia.

Stack: Next.js 15 (App Router) · TypeScript · Tailwind CSS · Prisma ORM · SQLite.

## Build status

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Foundation, Prisma schema (27 entities), seed data | ✅ this branch |
| 2 | Design system & shared UI, auth, role layouts, role switcher | ⏳ |
| 3 | Customer app (UC-01 – UC-08) | ⏳ |
| 4 | Staff Store app (UC-09 – UC-11) | ⏳ |
| 5 | Admin app (UC-12 – UC-17) | ⏳ |
| 6 | Owner app & end-to-end verification (UC-18 – UC-20) | ⏳ |

## Getting started

Requires Node.js 20.9 or newer.

```bash
cp .env.example .env
npm install                 # also runs `prisma generate`
npx prisma migrate dev --name init
npx prisma db seed          # re-run any time to reset demo data
npm run dev                 # http://localhost:3000
```

The Phase 1 home page shows the row count of every table, so you can confirm the seed worked.
To browse the data, run `npm run db:studio`.

### Demo accounts

All passwords are `missi123`.

| Role | Email |
| --- | --- |
| Customer | `customer@missi.demo` (Raka Pratama) |
| Admin | `admin@missi.demo` |
| Staff Store | `staff@missi.demo` |
| Owner | `owner@missi.demo` |

Extra accounts: `fajar.staff@missi.demo` (Staff Store) and `rina.admin@missi.demo` (Admin, deactivated), plus 33 more customers.

## Project layout

```
prisma/
  schema.prisma           27 models + enums (spec Section 3)
  seed.ts                 demo data, all dates relative to "now"
src/
  app/                    Next.js App Router pages
  lib/
    prisma.ts             PrismaClient singleton
    enum-labels.ts        enum identifier → Indonesian display label
    vendor/mock-catalog.ts  mock vendor POS catalog (shared by seed and VendorApiService)
scripts/
  generate-placeholders.ts  regenerates the SVG artwork in public/
public/
  products/               sneaker and vote-candidate images
  uploads/seed/           demo transfer proofs, QC photos, claim photos, etc.
```

## Schema notes

- **27 entities**, matching the spec attribute by attribute. None of the removed tables exist (`DropVoting`, `InsightTren`, `Laporan`, `Pembayaran`, `ProgramLoyalitas`, `Notifikasi`).
- **Enums with spaces.** Prisma enum names can't contain spaces or symbols, so values use PascalCase names and `@map` stores the exact spec text in the database, e.g. `StaffStore` → `"Staff Store"` and `LoyalitasPoin` → `"Loyalitas & Poin"`. Use `label()` from `src/lib/enum-labels.ts` to show them in the UI. SQLite enums need Prisma 6.2 or newer, and the project uses `^6.16`.
- **Date-only fields.** SQLite has no `DATE` type, so `estimasiTiba`, `tanggalTransfer` and `periodeAnalisis` are `DateTime` values set to 00:00.
- **`fotoQC`** stores a JSON array of image paths. The app requires at least 2.
- **Relations follow the lecturer revisions.** `Ulasan` links only to `DetailPesanan` (0..1, unique FK). `KlaimRetur` links to `Pesanan`. `Pengiriman` is 1..* per `Pesanan`. `Refund` has unique `idKlaim` and `idKomplain`, so each claim or complaint has at most one refund. Every staff FK references `AkunTim`.
- **One vote per customer per candidate** is enforced by `@@unique([idKandidat, idCustomer])`.

## Seed data

The seed is deterministic (fixed random seed) and dates are relative to when you run it, so time-limited demos keep working:

- **Catalog:** 12 sneaker models (Nike, Adidas, New Balance, Converse, Vans, Onitsuka Tiger, ASICS, Puma, Compass) with 84 EU size rows. Two are Pre-Order.
- **Orders:** 89 orders covering all 11 `statusPesanan` values, so every role has items in its queue:
  - payment waiting, payment to verify (one exact, one overpaid), payment short
  - QC queue with 2 items, one QC failure flagged for Admin
  - ready to ship using a free-socks voucher, ready for store pickup, in transit
  - two paid Pre-Orders, one expired, one cancelled with a refund
- **Demo customer:** has an order received 5 hours ago, so it is still inside the 24-hour return window and has no review yet. Also has 2 items in the cart, an unpaid `PAYDAY67` order waiting for a transfer proof, 2 unused vouchers, and no vote yet in the active round.
- **After-sales:** return claims in 5 states (waiting check, waiting for returned item, waiting refund because the replacement size is out of stock, rejected, completed exchange), 5 complaints in 5 states, 4 refunds.
- **Campaigns:** all 4 types: Promo Diskon (running, scheduled, ended), Loyalitas & Poin with Rookie, Regular and Sneakerhead tiers and a reward catalog, Hadiah & Voucher, and Referral.
- **Derived values are computed, not typed in:** point balances (from the `TransaksiPoin` ledger), tiers, referral bonuses, reserved stock, promo usage and vote counts.
- **AI inputs:** 49 reviews with size-fit data. These produce all three size-advice results: Dunk/530 *true to size*, Mexico 66 *size up*, 550 *size down*. Also 51 votes with chosen sizes, 90 days of sales history, and 2 past restock plans. New restock plans are generated live by MISSI Trend Radar in Phase 6.
