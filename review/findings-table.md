# Tabel Temuan Review — review/user.js
| No | File:Baris | Kategori | Deskripsi | Severity |
|----|-----------|----------|-----------|----------|
| 1 | review/user.js:3 | E-Keamanan | PASSWORD="admin123" hardcoded credential | Critical |
| 2 | review/user.js:2 | A-Naming | Fungsi `p` dan parameter `a`, `b`, `x` tidak deskriptif | Major |
| 3 | review/user.js:4 | A-Naming | Variabel global `d` tidak deskriptif + deklarasi var | Major |
| 4 | review/user.js:5 | D-Struktur | Perulangan manual padahal tersedia operator aritmatika (DRY/efficiency) | Minor |
| 5 | review/user.js:2 | C-Komentar | Tidak ada JSDoc pada fungsi publik p() dan getData() | Minor |
| 6 | review/user.js:2 | B-Formatting | Satu baris padat, tanpa spasi operator, gaya tidak konsisten | Minor |
| 7 | review/user.js:2 | E-Praktik | console.log(x) debug tertinggal di dalam fungsi produksi | Major |
| 8 | review/user.js:5 | D-Struktur | Fungsi hitungTotal tidak menangani input negatif/bukan angka | Major |
| 9 | review/user.js:3 | D-Struktur | `var` untuk state global — seharusnya const + modul | Nitpick |
| 10 | review/user.js:1 | C-Komentar | Komentar judul file tidak menjelaskan "mengapa" | Nitpick |
