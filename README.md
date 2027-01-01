# Rangka Event Rental: website, panel admin, dan portal karyawan

Website persewaan alat pesta dan peralatan event dengan **Next.js 16** (TypeScript) dan **Supabase** (database, login, penyimpanan foto).

| Alamat | Untuk siapa | Isi |
|---|---|---|
| `/` dan halaman publik | Pelanggan | Beranda, katalog + detail peralatan, portofolio, blog, tentang, karir, kemitraan, kontak, permintaan sewa (quotation) |
| `/admin` | Admin | Dasbor, permintaan sewa + cek stok per tanggal, cetak quotation, kalender, tugas karyawan, peralatan + foto, konten (blog, portofolio, lowongan), pesan masuk, akun karyawan |
| `/karyawan` | Karyawan lapangan/gudang | Tugas hari ini dan berikutnya, surat jalan dengan checklist barang, foto bukti, laporan kerusakan |
| `/masuk` | Admin dan karyawan | Satu halaman login; setelah masuk diarahkan sesuai peran |

Membuka `/admin` atau `/karyawan` tanpa login otomatis diarahkan ke `/masuk`. Karyawan yang mencoba membuka `/admin` diarahkan kembali ke `/karyawan`. Hak akses juga dijaga di database (Row Level Security), jadi data tetap aman walaupun seseorang memanggil API secara langsung.

---

## 1. Coba di komputer (tanpa database)

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Tanpa Supabase, website publik memakai data contoh dari `data/seed.json` dan formulir mengarahkan pengiriman lewat WhatsApp. `/admin` dan `/karyawan` baru aktif setelah langkah 2.

## 2. Hubungkan Supabase

1. Buat proyek baru di https://supabase.com (pilih region Singapore supaya cepat dari Indonesia).
2. Buka **SQL Editor > New query**, tempel isi `supabase/schema.sql`, lalu **Run**. File ini membuat tabel, aturan akses, fungsi, dan bucket foto. Aman dijalankan ulang.
3. Jalankan juga `supabase/seed.sql` untuk mengisi 36 peralatan, 10 portofolio, 7 artikel, dan 6 lowongan contoh.
4. Buka **Authentication > Sign In / Providers**, matikan **Allow new users to sign up**. Akun hanya dibuat oleh admin.
5. Salin `.env.example` menjadi `.env.local`, lalu isi dari **Project Settings > API Keys**:
   - `NEXT_PUBLIC_SUPABASE_URL`: Project URL
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: publishable key (atau anon key)
   - `SUPABASE_SECRET_KEY`: secret key (atau service_role key). Hanya dipakai di server untuk membuat akun karyawan. **Jangan** diberi awalan `NEXT_PUBLIC_` dan jangan dibagikan.
6. Jalankan ulang `npm run dev`.

### Admin pertama

1. Supabase: **Authentication > Users > Add user > Create new user**, isi email dan kata sandi, centang *Auto Confirm User*.
2. SQL Editor, ganti emailnya lalu jalankan:
   ```sql
   update public.profiles set role = 'admin', full_name = 'Nama Anda' where email = 'email-anda@contoh.com';
   ```
3. Masuk lewat http://localhost:3000/admin. Akun karyawan berikutnya dibuat dari menu **Akun karyawan**.

## 3. Online (deploy)

Cara paling mudah: unggah folder ini ke GitHub, lalu import di https://vercel.com. Isi keempat variabel dari `.env.local` di **Settings > Environment Variables**, ubah `NEXT_PUBLIC_SITE_URL` ke domain Anda, lalu deploy. Domain sendiri (misalnya `namausaha.co.id`) dipasang di **Settings > Domains**. Panel admin otomatis tersedia di `namausaha.co.id/admin`.

Bisa juga di VPS: `npm run build` lalu `npm start` (port 3000) di belakang Nginx.

---

## Alur permintaan sewa

1. Pelanggan menyusun daftar peralatan, tanggal, lokasi, dan kontak di `/permintaan`, lalu menekan **Kirim permintaan penawaran**.
2. Fungsi database `submit_quote_request` menyimpan permintaan. Harga dan minimum order dihitung ulang dari database, bukan dari browser. Pelanggan mendapat nomor referensi `RQ-...`.
3. Admin membuka permintaan di `/admin/permintaan`. Halaman detail menunjukkan **sisa stok** tiap barang: stok total dikurangi pesanan lain berstatus *Quotation dikirim* atau *Dikonfirmasi* pada tanggal yang beririsan.
4. Admin mengisi total quotation dan catatan, mencetak quotation (simpan sebagai PDF dari dialog cetak), lalu mengirimkannya ke pelanggan lewat tombol WhatsApp.
5. Status menjadi **Dikonfirmasi** hanya setelah uang muka diterima. Booking tidak pernah dianggap terkonfirmasi otomatis.
6. Admin membuat tugas kirim, pasang, dan bongkar untuk karyawan. Karyawan mencentang barang di surat jalan, mengunggah foto bukti, dan melaporkan kerusakan dari HP.

## Mengubah isi

| Yang diubah | Di mana |
|---|---|
| Nama usaha, alamat, WhatsApp, email, Instagram, jam buka | `lib/site.ts` |
| Teks bilah pengumuman di atas navbar (atau `null` untuk menyembunyikan) | `lib/site.ts`, bagian `ANNOUNCEMENT` |
| Isi contoh denah dan kartu peralatan di hero | `components/site/Hero.tsx` dan `VenuePlan.tsx` |
| Peralatan, harga, stok, foto | Panel admin > Peralatan |
| Blog, portofolio, lowongan | Panel admin > Konten website |
| Kategori dan ketentuan sewa per kategori | Tabel `categories` di Supabase (Table Editor) |
| Ketentuan sewa umum, kategori blog, jenis event | `data/seed.json` (bagian `generalTerms`, `blogCategories`, `eventTypes`) |
| Logo klien di beranda | `app/(site)/page.tsx` (daftar `CLIENTS`) |
| Warna, font, dan tampilan website | `app/site.css` (variabel di baris awal); panel admin di `app/internal.css` |
| Peta di halaman Kontak | `app/(site)/kontak/page.tsx` (ganti SVG dengan `<iframe>` sematan Google Maps) |

Foto yang diunggah admin disimpan di bucket `media` (publik) dan otomatis diperkecil ke 1600 px. Selama sebuah produk, artikel, atau proyek belum punya foto, website memakai ilustrasi bawaan. Foto bukti karyawan disimpan di bucket `bukti` (privat), hanya bisa dilihat admin dan karyawan yang ditugaskan.

## Struktur folder

```
app/(site)/        halaman publik
app/admin/         panel admin  (actions.ts berisi semua aksi simpan/hapus)
app/karyawan/      portal karyawan
app/masuk/         halaman login
components/        komponen tampilan (site = publik, internal = admin/karyawan)
lib/               data, format, login, ilustrasi SVG, klien Supabase
proxy.ts           pengecekan sesi sebelum /admin dan /karyawan (pengganti middleware di Next.js 16)
supabase/          schema.sql (struktur + keamanan) dan seed.sql (data contoh)
data/seed.json     data contoh; `npm run seed:sql` membuat ulang supabase/seed.sql
```

## Catatan keamanan

- Matikan pendaftaran publik di Supabase (langkah 2.4). Akun baru dari luar tetap hanya berperan *karyawan* tanpa tugas, tapi lebih aman ditutup.
- `SUPABASE_SECRET_KEY` hanya ada di server. Jangan pernah dimasukkan ke kode browser atau repositori publik.
- Untuk mencegah spam di formulir publik, pertimbangkan menambahkan Cloudflare Turnstile atau hCaptcha sebelum website ramai.
- Semua nama, alamat, nomor, harga, portofolio, dan logo klien di proyek ini masih contoh.
