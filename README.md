# Tujuway (nama sementara)

Prototipe wayfinding expo 3D untuk IMBEX 2026, JCC Senayan. Uji coba tahap 1 memuat **Main Lobby**, mulai dari **Entrance Gate**: 37 booth M-xx beserta brand-nya.

Sumber data booth: Floorplan IMBEX 2026 (data 9 November 2026) dan Brand Listing di *IMBEX 2026 Visitor Guide* (update 17 November 2026). Skala denah masih perkiraan (1 px pada crop 300 dpi ≈ 5,5 cm) dan perlu dicek di lokasi.

**Coba langsung:** https://farrelberwyn.github.io/Tujuway/ (HTTPS, jadi GPS HP bisa dipakai). Setiap push ke `main` otomatis di-build dan di-deploy oleh GitHub Actions (`.github/workflows/pages.yml`).

## Isi folder

| File | Fungsi |
| --- | --- |
| `src/tujuway-entrance-gate.html` | Sumber halaman (Three.js r128 dari cdnjs, tanpa build tool) |
| `build.mjs` | Membungkus sumber menjadi `dist/index.html` yang siap di-hosting |
| `serve.mjs` | Server statis lokal untuk pratinjau (`http://localhost:5173`) |
| `dist/index.html` | Hasil build, ini yang di-upload ke hosting |

## Menjalankan

```powershell
node build.mjs
node serve.mjs
```

## Role

| Role | Masuk | Bisa |
| --- | --- | --- |
| Visitor | Langsung | Jelajah Main Lobby dari Entrance Gate |
| Organizer | Pemilik/editor artifact (versi hosting: siapa pun, mode demo) | Dashboard: Layout, Pengarahan, Role |
| Media, KOL | Kode akses dari Organizer | Seperti Visitor + badge role; titik mulai Hall B menyusul |
| Driver | Kode akses dari Organizer | Dashboard driver & shuttle menyusul |

**Dashboard Organizer**: seret booth (snap 0,5 m), putar 90°/±15°, H/V, reset. Shortcut: `R` putar 90°, `Q`/`E` ±15°, `H` horizontal/vertikal, panah geser 0,5 m (Shift 0,1 m), `Esc` lepas pilihan. Booth yang bertabrakan atau keluar area ditandai merah dan tidak bisa dipublikasikan. **Publikasikan** mengirim layout ke semua Visitor. Booth bergeser halus tanpa mengganggu aktivitas Visitor.

**Sinkron**:
- Di artifact Claude: database artifact. Semua pembuka bisa membaca, hanya pemilik/editor yang menulis, dan kode akses asli hanya bisa dibaca pemilik/editor.
- Di versi hosting (`dist/index.html`): `localStorage` + `BroadcastChannel`, jadi sinkron hanya antar-tab di browser yang sama.
- Untuk event, ganti fungsi `syncWrite`, `startLocalSync`, dan `initSync` ke server realtime (misal Supabase/Firebase) dengan login Organizer.

## Fitur yang bisa dites

- **Highlight multi-booth**: jarak dihitung ke tepi terdekat tiap booth. Semua booth dalam radius (default 4 m, bisa diatur 1,5–10 m) menyala bersamaan dengan animasi idle. Kartu di bawah layar diurutkan dari yang terdekat.
- **Area gelap**: lantai dan booth yang belum dilewati tetap gelap, lalu terbuka saat dilewati.
- **Peta Keseluruhan** (tombol Peta): denah 2D, hanya posisi, tanpa highlight booth.
- **Misi**: 6 misi, termasuk "Dekati 2 booth sekaligus", "Kumpulkan 3 stempel", dan "Kunjungi semua booth Main Lobby".
- **Label booth**: nama brand sebagai teks utama, kode booth (M-A01, dst.) sebagai sub.
- **Cari booth** (search bar di kiri Notif; di HP lewat tombol Cari): mencari brand atau kode booth, tahan salah ketik (contoh: "mumimom" → Mooimom, "jole" → Joie, "bni" → Bank Negara Indonesia). Klik hasil → kamera pindah ke booth yang diberi oval pink → tekan **Oke** → kamera kembali ke karakter dan panah pink menuntun sampai booth.
- **Notifikasi stage** (tombol Notif di samping Atur): 70 acara Plenary Stage, Stage Hall A, dan Stage Hall B, 27–29 Nov 2026. Pengingat muncul 10 menit sebelum dan saat acara mulai. Di luar tanggal event, jam memakai waktu demo yang bisa digeser dan dipercepat ×30.
- **Hall selesai**: setelah 37/37 booth Main Lobby dikunjungi, panah kuning muncul di lantai mengikuti jalur ke pintu **Assembly Hall** (sisi timur). Untuk tes cepat, buka Atur lalu tekan *Tes: semua booth sudah dikunjungi*. Peta Assembly Hall belum dibuat.
- **Mode simulasi**: joystick, tombol panah/WASD, tap lantai, pinch/scroll untuk zoom.
- **Mode GPS**: pakai lokasi HP, dengan kalibrasi 2 titik.

## Tes GPS di JCC

GPS di HP hanya jalan di alamat **HTTPS** (atau `localhost` di komputer yang sama). Upload `dist/index.html` ke hosting statis HTTPS, misalnya Vercel, Netlify, atau GitHub Pages.

1. Buka halaman di HP, pilih **Pakai GPS**, lalu izinkan akses lokasi.
2. Berdiri di tengah **Entrance Gate**, tunggu angka akurasi stabil, lalu tekan **Set titik 1** di menu Atur.
3. Jalan lurus ±9 m sampai sisi depan booth **M-A12 / M-A16** (tepat di tengah keduanya), lalu tekan **Set titik 2**.
4. Jalan di sekitar lobby dan catat apakah booth yang menyala sesuai dengan booth di kiri-kanan kamu. Atur radius bila perlu.

Kalibrasi tersimpan di browser HP. Tekan **Reset** untuk mengulang.
