# Portofolio Ferdi Ricson

Website portofolio interaktif (HTML/CSS/JS murni, tanpa pustaka luar), dwibahasa EN/ID, bisa di-install sebagai PWA dan dibuka offline.

## Deploy ke Vercel (alamat: ferdiricson.vercel.app)

1. Ekstrak ZIP ini. Semua file ada di satu folder (tanpa subfolder).
2. Buka vercel.com, klik **Add New → Project**, lalu unggah folder ini (atau tarik-lepas folder ke dashboard).
3. Framework Preset: **Other**. Build Command dan Output Directory dikosongkan.
4. Setelah jadi, ubah nama proyek menjadi `ferdiricson` di **Settings → General** agar alamatnya `ferdiricson.vercel.app`. Jika nama itu sudah dipakai orang lain, Vercel akan menolak; pilih nama lain, mis. `ferdi-ricson`, lalu perbarui `url` di `content.js` dan `og:url` di `index.html`.

## Mengubah isi

- Semua teks, kontak, dan link ada di `content.js` (bagian `t.en` dan `t.id` untuk dua bahasa).
- Foto profil: taruh file `foto-ferdi.jpg` di folder ini, lalu isi `photo: "foto-ferdi.jpg"` di `content.js`. Tambahkan nama file itu ke daftar `FILES` di `sw.js` bila ingin ikut tersimpan offline.
- Setiap kali merilis perubahan, naikkan nama cache di `sw.js` (mis. `ferdi-portfolio-v2`) supaya pengunjung lama mendapat versi baru.

## Panel admin (bagian Mengajar)

Buka `ferdiricson.vercel.app/#admin`. Buat PIN saat pertama kali, lalu isi data mengajar dalam dua bahasa dan centang **Tampilkan bagian Mengajar**.

Penting: situs ini statis (tanpa server). Perubahan di panel hanya tersimpan di browser tempat kamu mengeditnya. Agar semua pengunjung melihatnya: klik **Unduh content.js**, ganti file `content.js` di proyek dengan hasil unduhan, lalu deploy ulang. PIN hanya mengunci editor di browser itu, bukan pengaman data.

## Preview Instagram Mentawai Project

Bingkai HP memuat `instagram.com/mentawaiproject.id/embed` langsung dari Instagram, jadi isinya selalu yang terbaru dan butuh internet. Tombol "Buka @mentawaiproject.id" selalu tampil di atas bingkai sebagai cadangan. Instagram bisa mengubah atau membatasi tampilan embed kapan saja; itu di luar kendali situs ini.

## Uji lokal

```
python3 -m http.server 8080
```

Buka `http://localhost:8080`. Service worker aktif di localhost dan HTTPS.
