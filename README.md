# AppVerse — App Store-style Liquid Glass

## Isi paket
- `index.html` — kerangka aplikasi
- `style.css` — tema Liquid Glass, responsif, animasi
- `app.js` — navigasi, katalog, pencarian, detail, simpan, profil, dan alur persiapan pemasangan
- `apps.json` — katalog aplikasi dan metadata
- `CNAME` + workflow statistik GitHub — dipertahankan dari proyek awal

## Menjalankan
Unggah seluruh file dalam folder ini ke direktori GitHub Pages yang sama. Buka URL GitHub Pages proyek.

## Catatan tombol GET / Pasang
Untuk aplikasi dengan tautan unduhan, tombol GET menampilkan animasi persiapan 20 detik. Setelah selesai, tombol berubah menjadi **Pasang** dan membuka halaman unduhan resmi pengembang. Website katalog tidak dapat memasang APK secara diam-diam atau mengklaim instalasi berhasil; pemasangan sebenarnya tetap dilakukan oleh Android setelah pengguna mengunduh dan menyetujui dialog sistem.

## Fitur
- Discover dengan pilihan editorial, popular, Top Charts (diurutkan dari rating katalog), dan Recently Added
- Kategori, pencarian, rekomendasi pencarian, Saved, halaman detail, screenshot, highlight, What’s New
- Tema terang/gelap, profil lokal, berbagi tautan aplikasi
- Progress ring 20 detik sebelum tombol Pasang muncul

Rating dan urutan katalog adalah metadata yang disediakan `apps.json`, bukan statistik live dari Apple atau Google. Periksa halaman resmi aplikasi untuk versi, izin, dan kompatibilitas terbaru.
