# SiAju Ormawa — Prototipe Frontend siap GitHub Pages

## Struktur folder
- `index.html` — halaman awal GitHub Pages (Dashboard Pengurus)
- `dashboard-pengurus.html` — dashboard pengurus
- `pengajuan.html` — formulir pengajuan kegiatan
- `ringkasan.html` — daftar pengajuan lokal
- `status.html` — status pengajuan
- `inbox.html` — tampilan inbox pembina (placeholder)
- `css/style.css` — stylesheet bersama
- `js/app.js` — interaksi formulir dan tampilan tabel

## Upload ke GitHub
1. Ekstrak ZIP ini.
2. Buka folder `siaju-ormawa-github-ready`.
3. Buka repository GitHub yang akan digunakan.
4. Pilih **Add file → Upload files**.
5. Upload seluruh ISI folder ini (bukan file ZIP), termasuk folder `css` dan `js`.
6. Klik **Commit changes**.
7. Di **Settings → Pages**, pilih **Deploy from a branch**, branch `main`, folder `/(root)`, lalu Save.
8. Tunggu deployment selesai. Alamat website biasanya berbentuk `https://USERNAME.github.io/NAMA-REPOSITORY/`.

## Jalankan di laptop
Buka folder ini di VS Code, lalu klik kanan `index.html` atau `dashboard-pengurus.html` dan pilih **Open with Live Server** (jika ekstensi Live Server terpasang).

## Catatan penting prototipe
Ini adalah frontend demo. Data teks disimpan di `localStorage` browser yang sama dan tidak tersinkron antar perangkat/pengguna. File yang dipilih hanya diperiksa format dan ukurannya; belum diunggah ke server. Belum ada login sungguhan, database, sinkronisasi, atau panel admin. Jangan gunakan data pribadi/sensitif untuk demo publik.
