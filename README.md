# StudyTrack Planner

Aplikasi web sederhana untuk mencatat tugas sekolah, memantau progres belajar lewat grafik, dan menandai tugas yang paling penting. Dibuat khusus untuk membantu pelajar SMA/SMK agar tidak lupa deadline tugas.

## Fitur Utama
- **Dashboard:** Melihat ringkasan jumlah tugas (Total, Selesai, Prioritas) dan grafik donat progres belajar.
- **Explore & Cari Tugas:** Melihat semua daftar tugas, mencari judul tugas, dan memfilter berdasarkan status.
- **Fitur Unik (Tandai Prioritas):** Tombol bintang untuk menandai tugas penting/mendesak agar dikerjakan lebih dulu.
- **Detail Tugas:** Klik tugas untuk melihat informasi lengkapnya.
- **Kelola Tugas (CRUD):** Tambah, edit, dan hapus tugas dengan validasi agar input tidak kosong.
- **Simpan Otomatis:** Data tugas tersimpan di browser (`localStorage`), jadi tidak hilang saat halaman di-refresh.
- **Inspirasi Tugas (API):** Menampilkan contoh tugas dari internet (`JSONPlaceholder`) lengkap dengan status loading dan pesan error jika offline.

## Teknologi yang Dipakai
- React + Vite
- Tailwind CSS
- React Router DOM
- Chart.js (`react-chartjs-2`)
- Lucide React (Ikon)

## Cara Menjalankan di Komputer
1. Download atau clone repository ini.
2. Buka terminal di dalam folder proyek (`study`), lalu instal paketnya:
   ```bash
   npm install
   ```
3. Jalankan aplikasinya:
   ```bash
   npm run dev
   ```
4. Buka link `http://localhost:5173` di browser.

## Link Demo & Presentasi
![Tampilan Utama](docs/screenshot.png)
- **Website Online:** [https://studytrack-1m2w35k0d-fawwazarroyyan65-6151s-projects.vercel.app/](URL-DEPLOY)
- **Slide Presentasi:** [Lihat Slide Presentasi](docs/slide.pdf)
- **Video Demo:** [Link Rekaman Jam.dev](URL-JAM)

## Dokumen Proyek
- [DESIGN.md](DESIGN.md) — Rancangan awal aplikasi
- [AI-LOG.md](AI-LOG.md) — Catatan proses pengerjaan bersama AI

## Checklist Uji Fitur
- [x] Bisa tambah, edit, dan hapus tugas
- [x] Data tetap tersimpan setelah halaman di-refresh
- [x] Pencarian, filter, detail tugas, dan tombol prioritas berjalan lancar
- [x] Grafik dan angka di Dashboard otomatis berubah sesuai data
- [x] Tampilan rapi di layar HP maupun laptop