# Salatiga Bollylovers Community

Website komunitas berbasis React, TypeScript, Vite, dan Tailwind CSS.

## Menjalankan website

1. Ekstrak ZIP proyek.
2. Buka folder proyek di VS Code.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Buka `http://localhost:3000`.

## Membuka panel admin

Panel admin memiliki halaman terpisah dan tidak ditautkan dari navigasi website publik.

1. Jalankan website dengan `npm run dev`.
2. Buka `http://localhost:3000/admin.html`.
3. Pada penggunaan pertama, buat kata sandi admin minimal 8 karakter.
4. Masuk untuk mengelola Tentang Kami, Kegiatan, Galeri, Pendaftaran, dan Kontak.
5. Klik **Simpan Perubahan**, lalu pilih **Lihat Website** untuk memeriksa hasilnya.

## Upload foto dan video dari panel admin

Foto kegiatan dan media galeri dapat diunggah langsung dari perangkat melalui tombol **Upload foto** atau **Upload video**. Tidak perlu menyalin file secara manual ke folder proyek atau mengetik alamat file.

- Foto: format gambar yang didukung browser (misalnya JPG, PNG, dan WEBP), maksimal 15 MB.
- Video: MP4 atau WEBM, maksimal 100 MB.
- Untuk video, foto thumbnail juga dapat diunggah secara terpisah.
- Setelah memilih file, periksa pratinjau lalu klik **Simpan Perubahan** pada bagian Kegiatan atau Galeri.

File upload disimpan di IndexedDB browser, sementara referensinya disimpan bersama data konten di `localStorage`. Website utama membaca media dari penyimpanan browser yang sama.

## Batasan penyimpanan versi ini

Versi ini menyimpan perubahan konten dan akses admin di browser. Artinya, unggahan dan perubahan hanya tersedia pada browser/perangkat yang dipakai saat mengedit, dan tidak otomatis tersinkron ke perangkat pengunjung lain. Untuk penggunaan lokal, buka website dan admin dari alamat serta browser yang sama. Gerbang kata sandi pada halaman admin juga merupakan proteksi sisi browser untuk pemakaian lokal/prototipe, bukan autentikasi server yang aman untuk layanan publik.

Agar admin dapat mengubah konten website online untuk semua pengunjung secara aman, proyek perlu dihubungkan ke backend/database, penyimpanan unggahan media, dan autentikasi server.
