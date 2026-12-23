# Papan Kanban Tugas Mandiri

Aplikasi manajemen tugas praktikum berbasis **React + Vite (JavaScript/JSX)** yang dibangun dengan alur *Spec-Driven Vibe Coding*: kontrak spesifikasi ditulis lebih dulu di `PRD.md` dan `RULES.md`, lalu fitur dikembangkan bertahap melalui *feature branch* dan *Pull Request*.

## Fitur
- Tambah tugas dengan judul (wajib, maksimal 60 karakter) dan prioritas **Rendah / Sedang / Tinggi**.
- Tandai tugas selesai (checklist) dan hapus tugas.
- Filter status **Semua / Aktif / Selesai** beserta ringkasan jumlah tugas selesai.
- Pencarian judul tugas yang bekerja bersama filter status.
- Penyimpanan otomatis di `localStorage` dengan kunci `kanban-mandiri-tasks`.
- Tampilan responsif untuk desktop dan ponsel.

## Menjalankan Proyek
```bash
npm install
npm run dev      # jalankan server pengembangan
npm test         # jalankan pengujian Vitest + React Testing Library
npm run lint     # jalankan oxlint
npm run build    # build produksi ke folder dist/
npm run preview  # pratinjau hasil build
```

## Struktur Proyek
```
papan-kanban-mandiri/
├── PRD.md                    # Product Requirements Document (kontrak fitur & data)
├── RULES.md                  # Pagar pembatas teknis AI & developer
├── index.html
├── public/favicon.svg
├── src/
│   ├── App.jsx               # Komponen induk: state tasks + sinkronisasi localStorage
│   ├── App.css               # Seluruh gaya aplikasi (tanpa library CSS eksternal)
│   ├── main.jsx              # Entry point React
│   ├── index.css             # Dikosongkan agar gaya bawaan Vite tidak mengganggu
│   ├── components/
│   │   ├── TaskForm.jsx      # Formulir tambah tugas berprioritas
│   │   ├── TaskList.jsx      # Daftar kartu tugas, filter, pencarian, badge, hapus
│   │   ├── TaskForm.test.jsx
│   │   └── TaskList.test.jsx
│   └── test/setup.js
└── vite.config.js            # Konfigurasi Vite + Vitest (jsdom)
```

## Kontrak Data
Setiap tugas pada state `tasks` memiliki kunci persis:
```json
{
  "id": 1734230000000,
  "title": "Menyusun dokumen PRD proyek",
  "priority": "Tinggi",
  "completed": false
}
```

## Alur Kerja
- `main` selalu berisi versi teruji dan siap rilis.
- Setiap fitur dikerjakan pada *feature branch* dan diusulkan melalui *Pull Request*.
- Vercel membangun **Preview Deployment** untuk setiap Pull Request dan **Production Deployment** dari `main`.

## Tautan
- Repository: https://github.com/egiabdul/papan-kanban-mandiri
- Production: _diisi setelah deployment Vercel_
