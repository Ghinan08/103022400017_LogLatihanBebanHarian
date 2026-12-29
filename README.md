# Log Latihan Beban Harian

Aplikasi web untuk mencatat latihan beban harian: nama gerakan, target otot,
dan jumlah set, dengan statistik total set. Frontend React + Vite, backend
NestJS REST API, data disimpan di PostgreSQL melalui Prisma ORM.

## Cara menjalankan
1. Buat database PostgreSQL `log_latihan`
2. `cd backend && cp .env.example .env` (isi password)
3. `npm install && npx prisma migrate dev && npx prisma generate`
4. `npm run start:dev`
5. `cd frontend && npm install && npm run dev`

## Endpoint
GET/POST /latihan · GET/PATCH/DELETE /latihan/:id · GET /latihan?target= · GET /latihan/statistik

## Testing & Optimisasi Performa (Tugas 12) — terbaru

### Kontrak fungsi (`frontend/src/utils/latihan.js`)
| Fungsi | Seharusnya | Tidak boleh |
|---|---|---|
| `validasiLatihan` | Menerima nama & target terisi dan set bilangan bulat ≥ 1, lalu merapikan data | Meloloskan teks kosong/spasi, set 0, negatif, desimal, bukan angka |
| `hitungStatistik` | Mengembalikan jumlah gerakan dan total set | Menggabungkan string, menghasilkan `NaN`, error saat daftar kosong |
| `filterLatihan` | Mencari di nama/target tanpa peka huruf besar/kecil | Mengubah array asli, menyembunyikan data saat kata kunci kosong |

### Menjalankan unit test (Vitest)
```bash
cd frontend
npm install
npm test
npm run test:coverage
```
Hasil: 14 test lulus, coverage `src/utils` 100%.

Rekomendasi teratas sebelum optimisasi:
1. Total Blocking Time tinggi (main thread sibuk merender 2.000 kartu sekaligus).
2. Render-blocking request (file CSS), estimasi hemat 150 ms di mobile.
3. Unused JavaScript, estimasi hemat 37 KiB.

### Optimisasi yang diterapkan
1. **Load more (20 data per halaman).** Browser hanya membuat 20 kartu di awal, bukan 2.000. Elemen DOM turun dari 8.022 ke 105 sehingga pekerjaan main thread jauh berkurang dan TBT turun.
2. **Debounce pencarian (300 ms).** Filter baru dijalankan setelah pengguna berhenti mengetik, bukan pada setiap huruf.
3. **`React.memo` dan `useMemo`.** Kartu yang datanya tidak berubah tidak dirender ulang; filter dan statistik hanya dihitung ulang jika datanya berubah.

Debounce dan memo bekerja saat interaksi, sehingga tidak terlihat pada skor Lighthouse yang hanya mengukur pemuatan halaman.

Perbaikan tambahan untuk Accessibility dan SEO: elemen `<main>`, kontras teks statistik, meta description, `lang="id"`, judul halaman, dan `robots.txt`.

Belum ditangani: render-blocking CSS dan unused JavaScript (sebagian besar berasal dari pustaka React), karena FCP dan LCP sudah berada di rentang baik.
