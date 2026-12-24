# Smart Password Generator

Website sederhana, modern, dan **100% client-side** untuk membuat *temporary password* yang aman dengan kustomisasi **Prefix (awalan)**, **Separator (pemisah opsional)**, dan **Suffix (akhiran)** — contoh:

```text
DBxxxHGVKkH272736jrheh3773xxxRO
```

## Fitur Utama

- **Custom Prefix, Separator & Suffix**: Bebas menentukan awalan/akhiran beserta separator opsional (`Kosong`, `-`, `_`, atau custom seperti `xxx`). Separator hanya disisipkan di sisi yang prefix/suffix-nya terisi.
- **Perhitungan Panjang Jujur**: Panjang yang diatur hanya untuk **bagian random di tengah** (`Total = Prefix + Separator + Random + Separator + Suffix`).
- **Estimasi Entropi Realistis**: Skor kekuatan dan entropi (bits) dihitung **hanya dari bagian random**, lengkap dengan peringatan otomatis jika panjang random terlalu pendek atau prefix/suffix terlalu panjang.
- **Kontrol Karakter Fleksibel**:
  - Huruf besar (`A–Z`), huruf kecil (`a–z`), angka (`0–9`).
  - **Simbol opsional** (default nonaktif agar aman untuk connection string DB), bisa diedit daftar simbol custom saat diaktifkan.
  - **Hindari karakter ambigu** (`O`, `0`, `l`, `1`, `I`).
  - Jaminan minimal 1 karakter dari tiap jenis karakter aktif (jika panjang mencukupi).
- **Bulk Generate & Export**: Generate `1–10` password sekaligus, salin per item, salin semua sebagai **Plain Text**, salin **CSV**, atau unduh file `.csv`.
- **Tema Dark/Light**: Default dark mode dengan toggle light mode (tidak disimpan di browser).

## Jaminan Keamanan & Zero-Storage

- Menggunakan **Web Crypto API** (`crypto.getRandomValues()`) dengan *rejection sampling* (tanpa modulo bias) dan pengacakan *Fisher-Yates*.
- **Benar-benar 0 penyimpanan data**: tanpa `localStorage`, `sessionStorage`, cookie, `IndexedDB`, backend, maupun analitik. Saat halaman di-refresh, semua input dan tema langsung kembali ke default.

## Menjalankan Secara Lokal

Pastikan [Bun](https://bun.sh) sudah terpasang:

```bash
# Install dependensi
bun install

# Jalankan dev server
bun run dev

# Jalankan unit test
bun test

# Type check
bun run typecheck

# Build produksi (static)
bun run build
```
