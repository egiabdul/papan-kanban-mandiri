# Product Requirements Document (PRD) — Papan Kanban Tugas Mandiri

## 1. Tujuan Produk
Membangun aplikasi manajemen tugas praktikum berbasis React untuk mencatat tugas berprioritas, memfilter status pengerjaan, dan menyimpan data secara otomatis di browser.

## 2. Pembagian Modul Fitur (Iteratif)
### Iterasi 1: `src/components/TaskForm.jsx` (Fondasi Awal)
- Input teks judul tugas (`title`), wajib diisi, maksimal 60 karakter.
- Dropdown prioritas (`priority`): `"Rendah"`, `"Sedang"`, atau `"Tinggi"`.
- Tombol submit nonaktif (`disabled`) jika judul kosong atau lebih dari 60 karakter.
- Saat dikirim, memanggil prop `onAddTask(newTask)` lalu mengosongkan input.

### Iterasi 2: `src/components/TaskList.jsx` (Fitur Lanjutan via Pull Request)
- Menerima props: `tasks`, `onToggleTask`, dan `onDeleteTask`.
- Menyediakan 3 tombol filter lokal: `"Semua"`, `"Aktif"`, dan `"Selesai"`.
- Menampilkan badge warna prioritas (`Tinggi` merah, `Sedang` kuning, `Rendah` hijau).
- Menampilkan pesan informatif jika daftar tugas pada filter tersebut kosong.

### Iterasi 3: Pencarian Tugas / Search Bar (`src/components/TaskList.jsx`, Evaluasi Mandiri via Pull Request)
- Menambahkan state lokal `searchQuery` (string) pada `TaskList.jsx` untuk menyimpan kata kunci pencarian judul tugas.
- Menampilkan input pencarian di atas baris filter dengan class `input input-cari`, `type="search"`, placeholder `"Cari judul tugas..."`, dan `aria-label="Cari tugas"`.
- Pencarian mencocokkan sebagian judul tugas (`title`) tanpa membedakan huruf besar/kecil dan mengabaikan spasi di awal/akhir kata kunci.
- Pencarian bekerja **bersama** filter status: tugas yang tampil wajib memenuhi status terpilih (`Semua`/`Aktif`/`Selesai`) **dan** judulnya mengandung kata kunci pencarian.
- Ringkasan jumlah selesai tetap dihitung dari seluruh `tasks` (`{completedCount} dari {tasks.length} selesai`), bukan hanya hasil pencarian.
- Jika pencarian aktif tetapi tidak ada tugas yang cocok, tampilkan pesan `Tidak ada tugas yang cocok dengan pencarian "<kata kunci>".`; jika kata kunci kosong, tetap tampilkan `Tidak ada tugas pada kategori ini.`
- Saat kata kunci tidak kosong, tersedia tombol `"Bersihkan"` (class `tombol tombol-filter`) untuk mengosongkan pencarian dan menampilkan kembali seluruh tugas sesuai filter status aktif.

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `tasks` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734230000000,
  "title": "Menyusun dokumen PRD proyek",
  "priority": "Tinggi",
  "completed": false
}
```

## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Pembaruan state array wajib immutable (`[...tasks, newTask]`, `.map()`, `.filter()`).
2. Data `tasks` tersimpan otomatis di `localStorage` dengan kunci `"kanban-mandiri-tasks"`.
3. Proyek lolos `npm run build` tanpa error maupun warning.
4. Pencarian judul tugas bersifat *case-insensitive* dan mengabaikan spasi awal/akhir.
5. Pencarian dan filter status dapat digunakan bersamaan tanpa saling menimpa; mengubah filter tidak menghapus kata kunci, dan mengubah kata kunci tidak mereset filter.
6. Pesan kosong yang informatif tampil ketika hasil gabungan filter + pencarian tidak ada.
7. Seluruh fitur pencarian tercakup pengujian otomatis (`npm test`) dan tidak mengubah kontrak struktur data pada bagian 3.

## 5. Riwayat Perubahan
- Iterasi 1 & 2: fondasi `TaskForm`, `TaskList` (filter status), integrasi `App`, dan penyimpanan `localStorage`.
- Iterasi 3: penambahan spesifikasi Search Bar melalui branch `fitur/pencariantugas` dan Pull Request.
