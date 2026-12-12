# DESIGN — StudyTrack (Study Planner)

## Masalah dan pengguna
- **Masalah yang ingin saya selesaikan:** Pelajar sering kewalahan melacak daftar tugas sekolah, tenggat waktu, dan menentukan tugas mana yang harus dikerjakan lebih dulu.
- **Pengguna utama:** Pelajar SMA/SMK yang membutuhkan pencatat tugas belajar harian berbasis browser.
- **Aksi utama pengguna:** Mencatat tugas belajar, melihat ringkasan progres melalui grafik, mencari/memfilter tugas, menandai tugas prioritas, serta mengedit dan menghapus tugas.

## Fitur
- **Fitur wajib yang akan saya buat:**
  - Dashboard (`/`) dengan 3 kartu ringkasan (Total Tugas, Tugas Selesai, Tugas Prioritas) dan 1 grafik Chart.js (Perbandingan Tugas Selesai vs Belum Selesai).
  - Halaman Explore (`/explore`) dengan daftar dinamis (`map()`), pencarian judul (`search`), dan filter status/prioritas.
  - Halaman Detail (`/explore/:id`) yang menampilkan rincian lengkap tugas dan pesan error yang jelas jika ID tidak ditemukan.
  - Halaman Pengelolaan (`/manage`) dengan satu form terkontrol (*controlled inputs*) untuk Tambah dan Edit, validasi input kosong, serta Hapus dengan konfirmasi `window.confirm()`.
  - Halaman About (`/about`), navigasi aktif (`NavLink`), dan halaman Not Found (`*`).
  - Custom hook `useLocalStorage` untuk menyimpan semua perubahan CRUD secara permanen di browser.
  - Satu request `fetch()` baca-saja ke API publik tanpa API key untuk panel "Inspirasi / Contoh Tugas", lengkap dengan status *loading*, hasil, dan pesan *error*.
- **Fitur unik pilihan saya:** **Tandai Prioritas** — tombol khusus pada kartu/daftar tugas untuk menandai tugas penting (`prioritas: true/false`) beserta filter khusus untuk menampilkan tugas prioritas saja.
- **Tambahan jika semua fitur wajib sudah lolos uji:** Tombol reset filter/pencarian dan pengurutan berdasarkan deadline terdekat.

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| `/` | Sambutan, 3 kartu statistik (Total, Selesai, Prioritas), dan 1 grafik Chart.js | Memantau ringkasan progres belajar secara visual |
| `/explore` | Daftar semua tugas lokal, SearchBar, Filter status/prioritas, dan panel Contoh Tugas dari API | Mencari, memfilter tugas, menandai prioritas, dan mengklik item untuk melihat detail |
| `/explore/:id` | Informasi lengkap satu tugas berdasarkan ID (judul, mapel, deadline, status, prioritas) | Melihat detail tugas atau kembali jika ID tidak ditemukan |
| `/manage` | Satu form (Tambah & Edit) + daftar tugas lokal dengan tombol aksi | Menambah tugas baru, mengedit tugas lama, dan menghapus tugas |
| `/about` | Penjelasan tujuan aplikasi StudyTrack dan profil pembuat | Membaca informasi aplikasi |
| `*` | Pesan "404 - Halaman Tidak Ditemukan" dan tombol kembali ke Dashboard | Navigasi kembali ke halaman utama |

**Alur utama:** Buka `/explore` → lihat daftar tugas → buka `/manage` → tambah tugas baru (validasi jalan) → cek di `/explore` dan klik untuk buka `/explore/:id` → tandai prioritas → kembali ke `/` untuk melihat angka statistik & grafik berubah → refresh halaman untuk memastikan data bertahan.

## Sketsa tampilan
- **Desktop:** Navbar horizontal di bagian atas dengan indikator menu aktif (`NavLink`). Dashboard menampilkan 3 kartu statistik sejajar horizontal (`grid-cols-3`) di atas grafik Chart.js. Halaman `/manage` membagi layar menjadi form di sisi kiri dan daftar tugas di sisi kanan.
- **Mobile:** Navbar responsif. Semua kartu statistik, form, dan daftar tugas tersusun vertikal satu kolom (`grid-cols-1`) agar mudah diakses di layar ponsel.
- **Gaya:** Mengadaptasi **Atlassian Design System** ([https://atlassian.design/foundations](https://atlassian.design/foundations)) dengan latar belakang netral `bg-slate-50`, kartu putih `bg-white border border-slate-200 rounded-lg shadow-sm`, tombol utama biru `bg-blue-600 hover:bg-blue-700 text-white`, tombol sekunder `bg-slate-100 text-slate-700`, dan badge status berbentuk pil (`rounded-full`).
- **Kondisi UI:**
  - *Daftar kosong:* Menampilkan pesan *"Belum ada tugas yang sesuai"* saat pencarian/filter tidak menemukan hasil.
  - *Input invalid:* Menampilkan teks peringatan merah di bawah input jika judul atau mata pelajaran dikosongkan.
  - *API loading/error:* Menampilkan teks *"Memuat contoh tugas..."* saat fetch berjalan, dan pesan merah *"Gagal memuat data dari API. Tugas lokal tetap dapat dikelola."* jika jaringan gagal.

## Model data
- **Nama entitas utama:** Tugas (`task`)
- **Field dan tipe data:**
  - `id`: `number` (unik, menggunakan `Date.now()`)
  - `judul`: `string` (wajib diisi)
  - `mapel`: `string` (wajib diisi, misal: Matematika, Bahasa Inggris, Pemrograman)
  - `deadline`: `string` (format tanggal `YYYY-MM-DD`)
  - `selesai`: `boolean` (`true` = Selesai, `false` = Belum Selesai)
  - `prioritas`: `boolean` (`true` = Prioritas Tinggi, `false` = Normal)
- **Contoh satu item:**
  ```json
  {
    "id": 1710000000001,
    "judul": "Menyelesaikan Project Akhir React",
    "mapel": "Pemrograman Web",
    "deadline": "2026-12-15",
    "selesai": false,
    "prioritas": true
  }