# Portofolio Ferdi Ricson (v2)

Situs portofolio dwibahasa (EN/ID) + panel admin. Halaman publik statis; panel admin memakai Vercel Functions dan Upstash Redis (tanpa paket npm).

## Deploy ke ferdiricson.vercel.app

1. Ekstrak ZIP. Unggah **semua isinya** (termasuk folder `api/`) ke repositori GitHub baru lewat browser (Add file > Upload files).
2. Di Vercel: **Add New > Project > Import** repositori itu. Framework: Other. Build/Output dikosongkan. Beri nama proyek `ferdiricson`.
3. Buka tab **Storage** proyek > **Create / Connect > Upstash for Redis** (paket Free). Kolom *Custom Prefix* dibiarkan KOSONG. Ini otomatis menambah variabel `KV_REST_API_URL` dan `KV_REST_API_TOKEN`.
4. **Settings > Environment Variables**, tambahkan: `ADMIN_USER`, `ADMIN_PASS_HASH`, `SESSION_SECRET` (nilainya dikirim lewat chat, bukan di file ini).
5. **Deployments > Redeploy** agar variabel terbaca.
6. Buka panel admin di `https://ferdiricson.vercel.app/kelola-0153a201` (alamat ini tidak ditautkan dari situs dan diberi noindex). Simpan sebagai bookmark.

## Memakai panel admin

- **Tampilan**: ganti foto/nama, hidup-matikan tiap bagian (Tentang, Produk, Ide, Mengajar, kartu Instagram, dll). Data yang disembunyikan tidak hilang.
- **Kontak / Instagram / Produk / Karya / Tautan / Mengajar**: tambah, ubah, urutkan, gandakan, hapus. Kolom gambar punya tombol Unggah (otomatis dikecilkan, maks 600 KB). Tab **Tautan** untuk tautan produk gaya link.id.
- **Teks**: semua tulisan situs, dua bahasa.
- **Cadangan**: unduh/impor JSON, pulihkan versi sebelum simpan terakhir, kembali ke isi bawaan.
- Klik **Simpan**; tampil di situs dalam kurang lebih 15 detik. Jika dua tab saling menimpa, server menolak (409) agar data tidak hilang.

## Kartu profil Instagram

Instagram tidak mengizinkan situs lain menampilkan profilnya langsung tanpa izin resmi (iframe/embed profil sering kosong atau meminta login). Karena itu kartu ini dibuat dari isian di tab **Instagram** (nama, bio, foto profil, angka, sorotan, foto grid).

Untuk data otomatis (pengikut, jumlah postingan, 9 postingan terbaru) ada opsi resmi lewat **Instagram API with Instagram Login**:
1. Akun @mentawaiproject.id harus tipe Professional (Business/Creator).
2. Buat app di developers.facebook.com, tambahkan produk Instagram, hasilkan *long-lived access token*.
3. Isi variabel `IG_ACCESS_TOKEN` di Vercel, Redeploy, lalu centang "Ambil data langsung" di tab Instagram.
Token berlaku 60 hari; perbarui sebelum habis. Fitur ini belum diuji dengan Instagram asli (hanya dengan data tiruan); bila token gagal, kartu otomatis memakai isian manual.

## Ganti sandi

`node buat-sandi.js "sandi-baru-minimal-14-karakter"` mencetak `ADMIN_PASS_HASH` dan `SESSION_SECRET` baru. Perbarui di Vercel lalu Redeploy (sesi lama otomatis keluar).

## Keamanan singkat

Login di server (scrypt), cookie HttpOnly+Secure+SameSite=Strict 8 jam, batas 5 percobaan per 15 menit, cek asal permintaan, validasi semua data tersimpan, CSP tanpa skrip inline, gambar dicek isinya. Batasan: pembatas percobaan memakai Redis sehingga ikut berhenti bila Redis mati.

## Berkas

`index.html, style.css, app.js, common.js, content.js` (isi bawaan) · `kelola-0153a201.html, admin.js, admin.css` (admin) · `api/` (server) · `sw.js, manifest.webmanifest, offline.html` (PWA) · `vercel.json, package.json, buat-sandi.js`.
Setelah rilis, naikkan `CACHE` di `sw.js` (mis. `ferdi-portfolio-v3`) bila mengubah berkas statis.
