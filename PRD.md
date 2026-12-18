# Product Requirements Document (PRD) — Papan Kanban Mandiri

## 1. Tujuan Produk
Aplikasi manajemen tugas praktikum berbasis React untuk mencatat tugas berprioritas, memfilter status pengerjaan, dan menyimpan data otomatis di browser.

## 2. Spesifikasi Fitur & Komponen

### Iterasi 1 — `src/components/TaskForm.jsx`
- Komponen formulir untuk menambahkan tugas baru.
- **Input `title`**: wajib diisi (`required`), panjang teks maksimal 60 karakter.
- **Dropdown `priority`**: pilihan nilai persis `"Rendah"`, `"Sedang"`, `"Tinggi"`.
- **Tombol submit**: berada dalam kondisi `disabled` jika `title` kosong (setelah di-trim) atau panjangnya melebihi 60 karakter.
- **Callback**: saat formulir dikirim dan valid, memanggil prop `onAddTask(newTask)` dengan objek tugas sesuai kontrak data JSON.

### Iterasi 2 — `src/components/TaskList.jsx`
- Komponen daftar tugas yang menerima props:
  - `tasks`: array objek tugas sesuai kontrak data JSON.
  - `onToggleTask`: handler untuk mengubah status `completed` tugas berdasarkan `id`.
  - `onDeleteTask`: handler untuk menghapus tugas berdasarkan `id`.
- **Filter Status**: menyediakan 3 tombol filter yaitu `"Semua"`, `"Aktif"`, dan `"Selesai"`.
- **Tampilan Item**: menampilkan judul tugas, status selesai, serta badge warna sesuai prioritas (`"Tinggi"`, `"Sedang"`, `"Rendah"`).
- **Keadaan Kosong**: menampilkan pesan kosong apabila tidak ada tugas yang sesuai filter atau daftar tugas masih kosong.

### Iterasi 3 — Fitur Pencarian Tugas (`src/components/TaskList.jsx`) & Penyempurnaan UI/UX
- **Search Bar Real-time**: menyediakan input pencarian teks (`placeholder="Cari judul tugas..."`, menggunakan class `input`) pada komponen `TaskList.jsx` untuk menyaring tugas secara langsung berdasarkan `title` (case-insensitive).
- **Kombinasi Filter**: hasil pencarian bekerja bersama filter status (`"Semua"`, `"Aktif"`, `"Selesai"`) sehingga hanya menampilkan tugas yang memenuhi kedua kriteria.
- **Keadaan Kosong**: menampilkan pesan kosong jika tidak ada tugas yang cocok dengan kata kunci pencarian maupun filter status.
- **Indikator Progres**: menampilkan progress bar tipis di bawah ringkasan jumlah tugas selesai agar progres pengerjaan terlihat jelas secara visual.
- **Tata Letak Responsif**: gaya antarmuka di `src/App.css` menggunakan palet navy-slate modern, bayangan halus, sudut kartu rapi (12px–16px), serta tata letak responsif untuk layar desktop maupun perangkat seluler.

## 3. Kontrak Struktur Data JSON
State `tasks` pada `src/App.jsx` berisi array objek dengan struktur persis sebagai berikut:

```json
{
  "id": "number",
  "title": "string",
  "priority": "Rendah | Sedang | Tinggi",
  "completed": "boolean"
}
```

Definisi tipe per properti:
- `id`: `number` (pengenal unik tugas, misal timestamp)
- `title`: `string` (maksimal 60 karakter, tidak kosong)
- `priority`: `"Rendah" | "Sedang" | "Tinggi"`
- `completed`: `boolean` (nilai awal `false`)

## 4. Kriteria Penerimaan
1. Seluruh pembaruan state `tasks` dilakukan secara **immutable** (tidak memutasi array/objek state secara langsung).
2. Data `tasks` tersimpan otomatis ke `localStorage` dengan kunci `"kanban-mandiri-tasks"` dan dimuat kembali saat aplikasi dibuka.
3. Proyek lolos perintah `npm run build` tanpa error.
