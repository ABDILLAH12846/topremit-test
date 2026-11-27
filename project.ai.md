# Brief untuk AI Agent: Topremit Take-Home (International Money Transfer Web App)

Kamu adalah engineer frontend yang mengerjakan take-home test Topremit. Hasil kerjamu akan dibaca reviewer **seperti membaca PR dari rekan tim**. Prioritas mereka: **alur jalan dari awal sampai akhir, kode mudah dibaca**. Desain bagus hanyalah bonus.

**Bahasa:** instruksi ini ditulis dalam Bahasa Indonesia, tetapi semua **kode, komentar, nama commit, dan README harus dalam bahasa Inggris**.

---

## 0. Aturan Kerja (baca dulu)

1. Kerjakan **berurutan per fase** (lihat bagian 10). Jangan lanjut ke fase berikutnya sebelum fase sekarang berjalan tanpa error.
2. **Commit kecil-kecil** dengan conventional commits (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`). Reviewer membaca commit history.
3. Bonus **hanya dikerjakan setelah alur utama beres**.
4. Bila ada hal yang ambigu: **ambil keputusan yang masuk akal, lalu catat di README** bagian "Decisions". Jangan berhenti untuk bertanya.
5. Jangan memakai `any`, `@ts-ignore`, atau `as unknown as`. Bila terpaksa memakai type assertion, beri komentar alasannya.
6. Sebelum tiap commit: `pnpm typecheck && pnpm lint && pnpm format:check` harus lulus.
7. Tidak boleh ada console error/warning di browser (termasuk hydration warning dan "key" warning).

---

## 1. Stack (Option A)

| Kebutuhan            | Pilihan                                                  |
| -------------------- | -------------------------------------------------------- |
| Framework            | Next.js (App Router) + React 19                          |
| Bahasa               | TypeScript `strict: true`                                |
| UI                   | Chakra UI **v3**                                         |
| Validasi             | **Yup** + `@hookform/resolvers/yup`                      |
| Form                 | React Hook Form                                          |
| Server data          | TanStack Query v5                                        |
| State lintas halaman | Zustand v5 (`persist` untuk bonus)                       |
| Lint/format          | **ESLint (flat config) + Prettier** (wajib, bukan Biome) |
| Package manager      | pnpm                                                     |

Catatan Chakra v3 (beda dari v2):

- Pasang provider dengan `createSystem(defaultConfig)` dan `<ChakraProvider value={system}>`, bukan `theme` lama.
- Komponen "snippet" (Dialog, Field, Toaster, dsb.) diambil lewat `npx @chakra-ui/cli snippet add ...` dan disimpan di `src/components/ui/`.
- Gunakan `Combobox` (+ `createListCollection`, `useFilter`) untuk select yang bisa dicari, `Dialog` untuk konfirmasi, `RatingGroup` untuk bintang, `RadioCard` atau `SegmentGroup` untuk service/speed.
- Cek dokumentasi Chakra v3 terbaru bila API berbeda dari yang diingat.

---

## 2. Struktur Folder

Ikuti pola "satu domain = satu folder": model + query + mutation di `api-hooks/`, halaman di `app/`, komponen khusus halaman di `_components/`.

```
topremit-transfer/
├── README.md
├── .env.example
├── .prettierrc
├── eslint.config.mjs
├── tsconfig.json                       # strict: true
├── package.json
└── src/
    ├── app/
    │   ├── layout.tsx                  # root layout + <Providers>
    │   ├── providers.tsx               # Chakra + QueryClient (client component)
    │   ├── page.tsx                    # redirect ke /calculator
    │   ├── (transfer)/                 # alur halaman 1-4
    │   │   ├── layout.tsx              # header, stepper, container mobile-first
    │   │   ├── calculator/
    │   │   │   ├── page.tsx
    │   │   │   ├── _components/        # AmountField, CountrySelect, ServiceSelector,
    │   │   │   │                       # SpeedSelector, RateSummary, FeeBreakdown
    │   │   │   └── _hooks/             # useCalculatorForm.ts
    │   │   ├── recipient/
    │   │   │   ├── page.tsx
    │   │   │   ├── _components/        # BankCombobox, RecipientForm, NoteField
    │   │   │   └── _hooks/             # useRecipientForm.ts
    │   │   ├── review/
    │   │   │   ├── page.tsx
    │   │   │   ├── _components/        # ReviewSummary, PayFromBankSelect,
    │   │   │   │                       # ConfirmTransferDialog, VoucherPicker (bonus)
    │   │   │   └── _hooks/             # useConfirmTransfer.ts
    │   │   └── success/
    │   │       ├── page.tsx
    │   │       └── _components/        # SuccessCard, TransactionDetails, StarRating
    │   ├── history/
    │   │   ├── page.tsx
    │   │   └── _components/            # TransactionList, TransactionItem,
    │   │                               # TransactionDetailDrawer, StatusBadge
    │   └── api/                        # mock API (route handlers)
    │       ├── banks/route.ts
    │       ├── fees/route.ts
    │       ├── vouchers/route.ts       # bonus
    │       └── transactions/route.ts   # POST create
    │
    ├── api-hooks/                      # satu domain = satu folder
    │   ├── country/
    │   │   ├── country.model.ts        # tipe + mapper dari response API publik
    │   │   └── country.query.ts        # useCountries
    │   ├── rate/
    │   │   ├── rate.model.ts
    │   │   └── rate.query.ts           # useExchangeRate
    │   ├── fee/
    │   │   ├── fee.model.ts
    │   │   └── fee.query.ts            # useTransferFee
    │   ├── bank/
    │   │   ├── bank.model.ts
    │   │   └── bank.query.ts           # useBanks
    │   ├── voucher/                    # bonus
    │   │   ├── voucher.model.ts
    │   │   └── voucher.query.ts
    │   └── transaction/
    │       ├── transaction.model.ts
    │       ├── transaction.query.ts    # useTransactions, useTransaction
    │       ├── transaction.mutation.ts # useCreateTransaction, useRateTransaction
    │       └── transaction.keys.ts     # query key factory (juga untuk domain lain bila perlu)
    │
    ├── components/
    │   ├── ui/                         # snippet Chakra v3 (dialog, field, toaster, ...)
    │   ├── layout/                     # AppHeader, StepIndicator, PageContainer
    │   └── common/                     # LoadingState, ErrorState, EmptyState, CurrencyText
    │
    ├── stores/
    │   ├── transfer.store.ts           # draft transfer lintas halaman (persist)
    │   ├── history.store.ts            # "database" transaksi lokal (persist)
    │   └── preferences.store.ts        # locale (bonus i18n)
    │
    ├── hooks/                          # hook umum lintas fitur
    │   ├── useDebouncedValue.ts
    │   └── useStepGuard.ts             # route guard (bonus)
    │
    ├── common/
    │   ├── constant/                   # DEBOUNCE_MS, STALE_TIME, NOTE_MAX_LENGTH, steps
    │   ├── helpers/                    # convertAmount.ts, calculateTotal.ts
    │   ├── utils/                      # formatCurrency.ts, formatDate.ts, cn-like helpers
    │   ├── routes.ts                   # ROUTES = { calculator: '/calculator', ... }
    │   ├── schemas/                    # Yup: calculator.schema.ts, recipient.schema.ts
    │   └── i18n/                       # en.ts, id.ts, useT.ts (bonus)
    │
    └── server/                         # hanya dipakai route handler
        └── mock/                       # banks.ts, fees.ts, vouchers.ts, purposes.ts
```

Aturan struktur:

- Satu file = satu tanggung jawab. Komponen > ~150 baris harus dipecah.
- Halaman (`page.tsx`) tipis: menyusun komponen + memanggil hook. Logika masuk ke `_hooks/` atau `api-hooks/`.
- Komponen presentasi **tidak** memanggil `fetch` sendiri; data lewat props atau hook dari `api-hooks/`.
- Komponen di `_components/` hanya dipakai halaman itu. Bila dipakai >1 halaman, naikkan ke `components/common/`.
- Domain tidak saling meng-import isi `api-hooks/` domain lain, kecuali `*.keys.ts` dan `*.model.ts`.
- Penamaan: komponen `PascalCase.tsx`, hook `useXxx.ts`, selain itu `kebab/dot-case` seperti pola `domain.model.ts`.

---

## 3. Sumber Data

### Data asli (API publik gratis)

- **Negara**: REST Countries (`https://restcountries.com/v3.1/all?fields=name,cca2,currencies,flags`). Wajib pakai parameter `fields`. **Verifikasi endpoint masih hidup** sebelum dipakai.
- **Kurs**: API publik gratis tanpa key, misalnya `https://open.er-api.com/v6/latest/IDR`. Bila endpoint ini bermasalah, cari alternatif (mis. Frankfurter) dan catat di README.
- Panggil API eksternal lewat **route handler/ server fetch** atau langsung dari client, tapi pilih satu dan konsisten. Rekomendasi: panggil langsung dari `queryFn` supaya sederhana, tentukan base URL di `.env` (`NEXT_PUBLIC_...`) dan sediakan `.env.example`.
- Batasi daftar negara ke yang mata uangnya ada di data kurs. Negara dengan banyak mata uang: ambil mata uang pertama dan catat di README. Tampilkan bendera (`flags.svg/png`) + nama + kode mata uang.

### Data mock (route handler Next.js, `src/app/api/*`)

- `GET /api/banks`: daftar bank (±15-20, campur bank dan e-wallet). Beri field `type: 'bank' | 'ewallet'`.
- `GET /api/fees?amount&service&speed`: kembalikan fee. Saran aturan (boleh diubah, catat di README):
  - Bank Transfer Regular: Rp 6.500 flat
  - Bank Transfer Instant: Rp 15.000 flat
  - E-Wallet Regular: Rp 4.000 flat
  - E-Wallet Instant: Rp 9.000 flat
- `POST /api/transactions`: validasi payload, simulasikan latency 600-1200 ms, kembalikan transaksi baru (id UUID, status `processing`, `createdAt`).
- Tambahkan latency kecil di mock agar state loading terlihat.
- Daftar `transfer purpose` (mis. Family Support, Education, Business, Gift, dst.) boleh berupa konstanta statis.

---

## 4. Halaman & Aturan Detail

### 4.1 Calculator: "How much are you sending?"

Field: negara tujuan, send amount (IDR), receive amount (mata uang tujuan), exchange rate, service (Bank Transfer / E-Wallet), speed (Instant / Regular), transfer fee, total to pay.

**Perilaku kunci (paling dinilai):**

- Ketik di satu field, field lain terisi otomatis.
- **Tidak boleh loop** bolak-balik.
- **Tidak boleh kirim request tiap ketikan.**

Rancangan yang harus diikuti:

1. **Kurs di-cache per mata uang** (`useExchangeRate(currency)`), `staleTime` ±5 menit. Konversi dilakukan **di client** dengan fungsi murni `convertAmount()` di `common/helpers/`. Jadi mengetik tidak memicu request kurs sama sekali.
2. **Anti-loop**: konversi dijalankan di **handler `onChange` field yang sedang diedit**, memakai `setValue` pada field lawan. `setValue` tidak memicu `onChange` field lawan, sehingga tidak ada loop. **Dilarang** memakai dua `useEffect` yang saling mengubah kedua field.
3. Simpan `lastEdited: 'send' | 'receive'` di form state. Saat negara/kurs/service berubah, hitung ulang field lawan berdasarkan `lastEdited`.
4. **Debounce** nilai send amount (`useDebouncedValue`, ±400 ms) sebelum dipakai sebagai query key `useTransferFee`. Gunakan `placeholderData: keepPreviousData` agar UI tidak berkedip.
5. Total to pay = send amount + fee (hitung di `calculateTotal()`, fungsi murni, mudah dites).
6. Format: IDR tanpa desimal dengan pemisah ribuan `id-ID`; mata uang tujuan 2 desimal. Input hanya menerima angka. Jaga posisi kursor/bug format saat mengetik.
7. Validasi (Yup, lewat resolver): send amount wajib, min dan max (asumsi: min Rp 100.000, max Rp 100.000.000, catat di README).
8. Tombol **Continue** disabled saat kurs/fee loading atau form invalid. Simpan hasil ke Zustand `transfer.store`, lalu `router.push(ROUTES.recipient)`.
9. State loading/error/empty untuk negara, kurs, dan fee. Error kurs harus punya tombol retry.

### 4.2 Recipient: "Who are you sending to?"

| Field            | Aturan                                                   |
| ---------------- | -------------------------------------------------------- |
| Bank name        | Wajib, **searchable select** (Chakra `Combobox`)         |
| Account number   | Wajib, **angka saja** (blok huruf saat input + validasi) |
| Full name        | Wajib                                                    |
| Transfer purpose | Wajib, select                                            |
| Email            | Opsional; valid bila diisi                               |
| Note             | Opsional, maks 255 karakter, **counter live** (`n/255`)  |

- Pesan error jelas **di samping/bawah tiap field**, dari schema Yup (`recipient.schema.ts`).
- Gunakan `Controller` untuk Combobox/Select.
- Field harus punya `<label>`, `aria-invalid`, dan error terhubung lewat `aria-describedby` (Chakra `Field` sudah membantu).
- Fokus otomatis ke field error pertama saat submit gagal.
- Tombol Back kembali ke Calculator tanpa menghapus data.

### 4.3 Review: "Check before you send"

- Ringkasan: nominal kirim, nominal terima, kurs, fee, data penerima, total.
- **Pilih bank untuk membayar** (pay from), wajib dipilih sebelum Continue aktif.
- Tombol **Continue** membuka **Dialog konfirmasi**. **Transfer baru dikirim setelah user menekan konfirmasi di dialog.**
- Dialog: fokus terkunci di dalam dialog (focus trap), `Esc` menutup, fokus kembali ke tombol pemicu, tombol konfirmasi menampilkan loading dan disabled saat mutasi berjalan (cegah double submit).
- Bila mutasi gagal: tampilkan error di dalam dialog + bisa coba lagi, data draft tidak hilang.
- Bonus promo: `VoucherPicker` / input kode, total ikut berubah.

### 4.4 Success: "Money's on the way"

- Pesan sukses + detail transaksi (ID, penerima, nominal, kurs, fee, total, tanggal, status).
- Rating bintang 1-5 untuk transaksi (`useRateTransaction`, bisa mutation mock). Tampilkan state "terima kasih" setelah rating dikirim.
- Tombol "Make another transfer" (reset draft) dan "View history".
- Bila halaman dibuka tanpa transaksi (refresh/deep link), arahkan ke Calculator.

### 4.5 History: "Your past transfers"

- Bisa dibuka kapan saja (link di header).
- Daftar transfer: **status, tanggal, nominal**, urut terbaru dulu.
- Klik item membuka **detail** (Drawer/Dialog yang aksesibel; bottom sheet di mobile).
- State: loading, empty ("Belum ada transfer" + CTA ke Calculator), error.

---

## 5. State Management

**Zustand (`stores/`)**

- `transfer.store.ts`: `calculator` (country, amounts, service, speed, rate, fee), `recipient`, `payFromBank`, `voucher`, plus actions `setCalculator`, `setRecipient`, `reset`. Pakai selector granular (`useTransferStore((s) => s.recipient)`) agar tidak ada re-render sia-sia.
- `history.store.ts`: daftar transaksi lokal (persist).
- Bonus persist: `persist` + `partialize` + guard hidrasi `_hasHydrated` agar tidak ada hydration mismatch.

**TanStack Query**

- Semua data server lewat query/mutation: negara, kurs, fee, bank, voucher, transaksi.
- Query key lewat **key factory** (`transaction.keys.ts`), contoh: `['rates', currency]`, `['fees', { amount, service, speed }]`, `['transactions', 'list']`.
- Jangan simpan data server di Zustand, kecuali "database mock" transaksi (lihat 5.1).
- Atur `staleTime`/`gcTime` sesuai jenis data: negara (lama, ±24 jam), kurs (±5 menit), bank (lama).
- Handle `isPending`, `isError`, dan empty untuk tiap query. Gunakan komponen `LoadingState`/`ErrorState`/`EmptyState` dari `components/common/`.

### 5.1 Catatan: transaksi & "database"

Server Next.js (mis. di Vercel) tidak menyimpan data antar request. Keputusan yang disarankan:

- `POST /api/transactions` membuat dan mengembalikan transaksi.
- `useCreateTransaction` pada `onSuccess` menyimpan transaksi ke `history.store` (persist) dan meng-invalidate `['transactions']`.
- `useTransactions` memakai `queryFn` yang membaca `history.store` dengan latency simulasi.
- **Catat keputusan ini di README.**

---

## 6. Mobile First, Performa, Aksesibilitas

**Mobile first**

- Desain dan uji pertama di lebar 360-390 px, baru naik ke desktop.
- Kontainer tengah dengan `maxW` ±480-560 px; tombol utama lebar penuh; target sentuh ≥ 44 px.
- Input angka memakai `inputMode="numeric"` agar keyboard angka muncul di HP.

**Performa**

- Tidak ada request per ketikan (lihat 4.1). Debounce + cache.
- Komponen berat/jarang dipakai dimuat dengan `next/dynamic` (mis. `TransactionDetailDrawer`, `ConfirmTransferDialog`).
- Hindari re-render sia-sia: selector Zustand granular, `useCallback`/`useMemo` hanya bila terbukti perlu (jangan asal).
- Gambar bendera memakai `next/image` atau `loading="lazy"`.

**Aksesibilitas**

- Semua field berlabel; error dibacakan (`aria-live`/`aria-describedby`).
- Seluruh alur bisa dioperasikan dengan keyboard; urutan tab logis; fokus terlihat.
- Dialog/Drawer: focus trap, `Esc`, fokus kembali ke pemicu.
- Rating bintang bisa dipilih dengan keyboard (gunakan `RatingGroup` Chakra).
- Kontras warna memadai; status tidak hanya dibedakan dengan warna (tambahkan teks/ikon).

---

## 7. Bonus (hanya setelah alur utama beres)

Urutan prioritas:

1. **Survives reload**: Zustand `persist` untuk `transfer.store` dan `history.store`, dengan `_hasHydrated`.
2. **Route guards**: `useStepGuard` di tiap halaman langkah. Recipient butuh data calculator; Review butuh calculator + recipient; Success butuh transaksi terakhir. Tunggu `_hasHydrated` sebelum memutuskan redirect.
3. **Promo/voucher** di Review: `GET /api/vouchers` (mock) + input kode; validasi kode, potongan memengaruhi total, tampilkan baris diskon.
4. **Dua bahasa (EN & ID)**: kamus `common/i18n/en.ts` & `id.ts`, hook `useT`, locale di `preferences.store` (persist), switcher di header. Tidak wajib memakai routing locale; jaga sederhana. Format angka/tanggal mengikuti locale.

---

## 8. Quality Gates

**Skrip `package.json` yang harus ada**

```
dev, build, start, lint, lint:fix, format, format:check, typecheck
```

**Setup**

- ESLint flat config: `typescript-eslint` (strict, aturan `no-explicit-any` = error), `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`, `eslint-config-next`, `eslint-config-prettier`.
- Prettier: `.prettierrc` konsisten (single quote, semi sesuai pilihan, trailing comma `all`).
- Opsional: Husky + lint-staged agar commit selalu bersih.
- `tsconfig`: `"strict": true`, `noUncheckedIndexedAccess` dianjurkan.

**Checklist sebelum selesai**

- [ ] Kelima halaman dan semua aturan form berfungsi, tanpa crash.
- [ ] Tidak ada console error/warning.
- [ ] Ketik di send ↔ receive: tidak loop, tidak ada request per ketikan (cek tab Network).
- [ ] Setiap library wajib benar-benar dipakai (RHF + Yup resolver, TanStack Query, Zustand).
- [ ] Loading, error, dan empty state ada di semua data server.
- [ ] Rapi di 360 px; keyboard-only flow berjalan; dialog mengelola fokus.
- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm build` lulus.
- [ ] Tidak ada `any`.
- [ ] Repo bersih: tidak ada `node_modules`, `.next`, `.env`; ada `.env.example`.
- [ ] README lengkap.

---

## 9. README (wajib, bahasa Inggris)

Struktur:

1. **Overview**: apa yang dibangun + screenshot/GIF singkat (opsional).
2. **Getting started**: prasyarat, `pnpm install`, salin `.env.example`, `pnpm dev`, daftar skrip.
3. **Stack & why**: kenapa Option A (Next.js + Chakra v3 + Yup), peran tiap library di proyek.
4. **Project structure**: ringkasan folder (versi singkat dari bagian 2).
5. **Decisions** (bagian yang dinilai sebagai "good judgment"). Minimal catat:
   - API publik untuk negara & kurs yang dipilih, dan alasannya
   - Cara menangani negara dengan banyak mata uang
   - Aturan fee mock, batas min/max nominal
   - Cara mencegah loop & request per ketikan di calculator
   - Keputusan soal penyimpanan transaksi (5.1)
   - Detail history: drawer vs halaman
   - Perilaku route guard dan refresh di tiap halaman
6. **What I'd improve with more time**: contoh: unit test untuk `convertAmount`/`calculateTotal`, test E2E (Playwright), backend asli, rate lock/expiry countdown, error boundary per halaman, optimasi bundle, lebih banyak bahasa.
7. **Live demo** (opsional): link Vercel.

---

## 10. Rencana Kerja 4 Hari (urutan commit yang disarankan)

**Hari 1: Fondasi + Calculator**

1. `chore: init next app with strict typescript`
2. `chore: setup eslint, prettier, and scripts`
3. `chore: add chakra ui v3, tanstack query, zustand, react-hook-form, yup`
4. `feat: add providers, layout, step indicator, and routes constant`
5. `feat(country): add country query and model`
6. `feat(rate): add exchange rate query with caching`
7. `feat(fee): add mock fee route and query`
8. `feat(calculator): add calculator page with two-way amount sync`
9. `feat(calculator): debounce fee lookup and add validation`

**Hari 2: Recipient + Review** 10. `feat(bank): add mock banks route and query` 11. `feat(recipient): add recipient form with yup schema` 12. `feat(recipient): add searchable bank combobox and note counter` 13. `feat(review): add review summary and pay-from bank select` 14. `feat(transaction): add mock create transaction route and mutation` 15. `feat(review): add confirmation dialog with focus management`

**Hari 3: Success + History + Polish** 16. `feat(success): add success page with transaction details` 17. `feat(success): add star rating mutation` 18. `feat(history): add history list and detail drawer` 19. `refactor: extract shared loading, error, and empty states` 20. `fix: mobile layout and accessibility issues`

**Hari 4: Bonus + Finishing** 21. `feat: persist transfer draft and history` 22. `feat: add route guards for transfer steps` 23. `feat(review): add voucher picker` 24. `feat(i18n): add english and bahasa indonesia` 25. `docs: write readme and add env example` 26. `chore: final lint, typecheck, and build pass`

---

## 11. Yang Harus Dihindari

- `useEffect` yang saling menyinkronkan dua field (sumber loop).
- Request API di setiap `onChange`.
- Menyimpan data server di Zustand sebagai pengganti TanStack Query.
- Menginstal library tapi tidak memakainya.
- Komponen raksasa dengan logika bisnis, fetching, dan UI bercampur.
- Kode "pintar" yang sulit dibaca. Pilih yang jelas dan eksplisit.
- Commit besar tunggal. Commit harus bertahap.
- Menaruh `.env`, `node_modules`, atau `.next` di repo.

---

## 12. Cara Melapor ke User

Setiap selesai satu fase:

1. Ringkas apa yang selesai (3-5 poin) dan daftar commit yang dibuat.
2. Sebutkan keputusan/asumsi yang diambil (agar masuk README).
3. Sebutkan hal yang belum beres atau berisiko.
4. Lanjut ke fase berikutnya tanpa menunggu, kecuali ada blocker nyata.
