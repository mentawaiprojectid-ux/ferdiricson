# Panduan membuat APK (opsional)

Portofolio ini sudah bisa dibuka siapa saja di Chrome dan di-install lewat menu Chrome (**Tambahkan ke layar utama**). APK hanya perlu jika kamu ingin file yang bisa dibagikan atau diunggah ke Play Store.

## Cara termudah: PWABuilder

1. Deploy dulu ke Vercel dan pastikan `https://ferdiricson.vercel.app` terbuka normal.
2. Buka pwabuilder.com, tempel alamat situs, klik **Start**.
3. Pilih **Package for stores → Android**.
4. Package ID yang disarankan: `id.zerotoone.ferdiricson`. Nama aplikasi: `Ferdi Ricson`. Nama pendek: `Ferdi`.
5. Biarkan opsi signing dibuat otomatis, lalu unduh paketnya. **Simpan file keystore dan sandinya baik-baik**; tanpa itu kamu tidak bisa merilis pembaruan.
6. Dalam paket ada file `assetlinks.json`. Tempatkan di proyek pada folder `.well-known/assetlinks.json` lalu deploy ulang, supaya aplikasi tidak menampilkan bilah alamat Chrome. (Folder `.well-known` hanya boleh ditambahkan di luar ZIP datar ini, karena ZIP ini sengaja tanpa subfolder.)

## Ukuran ikon yang dipakai

- `icon-192.png` dan `icon-512.png` (ikon biasa)
- `icon-maskable-512.png` (ikon maskable, isi di area aman 80%)
- `apple-touch-icon.png` (180 px)

## Catatan Play Store

- Wajib ada kebijakan privasi (URL). Situs ini tidak menyimpan data pengunjung; formulir pesan hanya membuka WhatsApp.
- Isi rating konten dan formulir Data Safety sesuai kenyataan.
- Akun pengembang Google Play berbayar sekali daftar.
- Belum diuji di HP asli: instalasi APK dan perilaku Trusted Web Activity perlu kamu cek sendiri setelah paket jadi.
