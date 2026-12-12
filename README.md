# Rakha-portovolio-v2
# Portofolio Nabil Rakha: Panduan Edit & Troubleshooting

Website portofolio single-page (HTML + CSS + JavaScript murni, tanpa build). Siap di-deploy ke GitHub Pages.

---

## 1. Struktur File

```
index.html        ← isi halaman (teks, section, modal)
css/style.css     ← tampilan (warna, ukuran, animasi)
js/main.js        ← logika (data karya, suara, maskot, guestbook)
assets/           ← semua gambar (lihat assets/README.md)
README.md         ← file ini
```

**Cara mencari bagian yang mau diedit:** buka file di editor (disarankan VS Code), tekan `Ctrl+F` (Mac: `Cmd+F`), lalu ketik teks yang terlihat di web, misalnya `ABOUT ME` atau `[Nama SMA/MA/SMK]`.

---

## 2. Menjalankan di Komputer

1. Taruh semua file dengan struktur di atas dalam satu folder.
2. Klik dua kali `index.html`. Situs langsung terbuka di browser.
3. Lebih nyaman: di VS Code pasang ekstensi **Live Server**, klik kanan `index.html` → *Open with Live Server*. Setiap simpan file, halaman otomatis refresh.

Font (Syne, Plus Jakarta Sans, Allura) dimuat dari Google Fonts, jadi butuh internet. Tanpa internet, situs tetap jalan dengan font cadangan.

---

## 3. Deploy ke GitHub Pages

1. Buat repository baru di GitHub (publik).
2. Unggah `index.html`, folder `css`, `js`, dan `assets`. File `index.html` harus berada di **root** repo, bukan di dalam subfolder.
3. Buka **Settings → Pages**. Pilih *Deploy from a branch*, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Alamatnya: `https://username.github.io/nama-repo/`.

Mengedit setelah online: buka file di GitHub, klik ikon **pensil**, ubah, lalu **Commit changes**. Situs diperbarui sekitar 1 menit kemudian.

---

## 4. Mengganti Konten

### 4.1 Foto & gambar
Ganti file di `assets/` dengan file asli **bernama sama**, atau ubah path-nya. Ukuran saran ada di `assets/README.md`.

| Yang diganti | File |
|---|---|
| Foto hero (HOME) | `assets/profile-hero.svg` |
| Foto ABOUT lapisan 1 (casual/formal) | `assets/profile-layer-1.svg` |
| Foto ABOUT lapisan 2 (creative, yang "mengintip") | `assets/profile-layer-2.svg` |
| Poster 1–6 | `assets/posters/poster-1.svg` … `poster-6.svg` |
| Sertifikat | `assets/certificates/cert-1.svg` … |
| Penghargaan | `assets/awards/award-1.svg` … |
| Galeri | `assets/gallery/photo-1.svg` … `photo-5.svg` |

Kalau memakai `.jpg`/`.png`/`.webp`, **ekstensi di path juga harus diubah** (di `index.html` dan di `DATA` dalam `js/main.js`). Kompres gambar di bawah 300 KB supaya situs ringan.
Kedua foto profil lapisan 1 dan 2 harus berukuran dan berasio sama (disarankan 420×520).

### 4.2 Nama, bio, dan judul (`index.html`)
Cari lalu ubah teksnya langsung: `NABIL RAKHA` (kelas `about-name`), paragraf di dalam `ABOUT ME`, dan `<title>` serta `<meta name="description">` di bagian atas.

### 4.3 Riwayat Pendidikan & Pengalaman (`index.html`)
Cari `EDUCATION` / `EXPERIENCE`. Tiap riwayat adalah satu blok `<li>`:

```html
<li><span class="num">01</span><div><h4>Nama Institusi</h4><p>Jurusan · 2023 – Sekarang</p></div></li>
```

Untuk menambah, salin satu blok `<li>…</li>`, tempel di bawahnya, dan ubah nomornya (`04`, `05`, …).

### 4.4 Projects, Certificates, Awards (`js/main.js`)
Buka `js/main.js`, cari `const DATA`. Satu karya = satu blok:

```js
{ title: 'Poster Seminar Hukum', year: '2025', category: 'Poster',
  software: ['CorelDRAW', 'Photoshop'],
  img: 'assets/posters/poster-1.svg',
  desc: 'Konsep desain...' },
```

- Projects memakai `software: [...]` (jadi badge). Certificates dan Awards memakai `tags: [...]`.
- **Menambah karya:** salin satu blok, tempel di bawahnya, **jangan lupa koma** di antara blok.
- **Menghapus karya:** hapus satu blok utuh dari `{` sampai `},`.
- Tulisan `6+ Projects` di kartu folder ada di `index.html` (cari `6+ Projects`).

### 4.5 Galeri foto miring (`index.html`)
Cari `class="gallery"`. Ubah `src` gambar dan teks `<figcaption>`. Sudut miring diatur `style="--rot:-6deg"`.

### 4.6 Software Skill (`index.html`)
Cari `SOFTWARE SKILL`. Tiap kartu adalah `<article class="glass card skill">` berisi ikon SVG, nama, dan peran. Ubah teks `<h4>` dan `<p>`.

### 4.7 Tautan sosial media & email
- Tautan: `index.html`, cari `class="social-link`, ubah `href`.
- Email: ubah di tiga tempat, yaitu `index.html` (tautan email dan modal CV) dan `CONFIG.email` di `js/main.js`.

### 4.8 Nomor WhatsApp untuk Direct Message
Di `js/main.js` cari `CONFIG`:

```js
waNumber: '6281234567890',   // format internasional, tanpa + dan tanpa spasi
```

Jika dikosongkan (`''`), pesan hanya disalin ke clipboard lalu link WhatsApp Rakha dibuka.

### 4.9 CV
- File unduhan: taruh PDF CV di `assets/cv-rakha.pdf`.
- Pratinjau di modal: `index.html`, cari `id="cv-print"` dan ubah isinya.

### 4.10 Warna & tampilan (`css/style.css`)
Di bagian atas, blok `:root { ... }`:

| Variabel | Fungsi |
|---|---|
| `--azure`, `--sky` | Aksen biru (kapsul aktif, tepi kaca) |
| `--indigo`, `--violet` | Cahaya ungu di balik kaca |
| `--navy-0`, `--navy-1` | Warna latar |
| `--text-1`, `--text-2` | Warna judul dan paragraf |
| `--glass-bg`, `--glass-blur` | Transparansi dan keburaman kaca |

### 4.11 Komentar awal Guestbook
Di `js/main.js` cari `SEED_COMMENTS`. Komentar contoh ini **hanya muncul jika `localStorage` pengunjung masih kosong**. Setelah diubah, kosongkan data lama (lihat bagian 6, "Komentar tidak berubah").

---

## 5. Aturan Jangan Diubah
Nama `id` dan `class` di bawah dipakai bersama oleh HTML, CSS, dan JS. Kalau diubah di satu file, ubah juga di dua file lainnya, atau fitur akan mati:

`#navbar` `#nav-pill` `#nav-mascot` `#nav-indicator` `.nav-link[data-target]` · `#home` `#about` `#portfolio` `#contact` · `#btn-start` `#btn-option` `#btn-exit` `#modal-option` `#modal-exit` `#toggle-sound` `#toggle-motion` · `#profile-photo-box` `#profile-layer-top` · `.folder-card[data-tab]` · `.tab-btn[data-filter]` `#portfolio-grid` `#modal-detail` `#modal-cv` · `#guestbook-form` `#guest-name` `#guest-avatar` `#guest-message` `#guestbook-list`

---

## 6. Troubleshooting (Kalau Ada Error)

**Langkah pertama untuk semua masalah:**
1. Tekan `Ctrl+Shift+R` (Mac: `Cmd+Shift+R`) untuk refresh tanpa cache.
2. Tekan `F12` → tab **Console**. Pesan merah di situ menunjukkan nama file dan nomor baris yang bermasalah. Salin atau screenshot pesan itu.
3. Tab **Network**: file berwarna merah (404) berarti path salah atau file belum diunggah.

### Halaman tampil polos / tanpa gaya
- Pastikan `style.css` ada di folder `css/` dan `main.js` di folder `js/`, bukan di root.
- Di GitHub, nama file **peka huruf besar/kecil**: `Style.css` ≠ `style.css`.

### Gambar tidak muncul
- Cek path dan ekstensi (`.svg` vs `.jpg`), serta huruf besar/kecil.
- Hindari spasi di nama file. Pakai `-` atau `_`.
- Pastikan folder `assets` ikut terunggah ke GitHub.

### Perubahan tidak tampil di GitHub Pages
- Tunggu 1–2 menit, lalu hard refresh (`Ctrl+Shift+R`).
- Cek tab **Actions** di repo. Tanda merah berarti deploy gagal. Klik untuk melihat sebabnya.
- Masih memakai file lama? Tambahkan versi di `index.html`: `css/style.css?v=2` dan `js/main.js?v=2`, naikkan angkanya tiap edit.

### Semua tombol mati / maskot tidak bergerak / grid portofolio kosong
Hampir pasti ada **error sintaks di `js/main.js`**. Lihat Console, lalu cek penyebab paling umum:
- **Koma hilang** di antara blok karya di `DATA`.
- **Tanda kutip bentrok.** Contoh salah: `desc: 'Poster 'Hari Santri''`. Gunakan kutip ganda `"..."` untuk teks yang memuat tanda petik, atau tulis `\'`.
- **Kurung `{ }` `[ ]` tidak seimbang** setelah menyalin atau menghapus blok.
- Jika bingung, kembalikan file ke versi sebelumnya (lihat bagian 7), lalu edit sedikit demi sedikit.

### Suara tidak bunyi
- Suara baru aktif **setelah kamu menyentuh/klik halaman sekali** (aturan browser).
- Buka OPTION dan pastikan Sound Effect **ON**. Cek volume perangkat, dan di iPhone matikan mode senyap.

### Foto profil tidak "mengintip" saat kursor digerakkan
- Pastikan `profile-layer-2` memang berbeda dari layer 1 dan berukuran sama.
- Di HP: **sentuh dan geser** di atas foto.

### Efek kaca (blur) tidak tampak
- Browser sangat lama, atau mode hemat baterai, bisa mematikan `backdrop-filter`. Perbarui browser.
- Pastikan ada sesuatu di belakang kaca (orb dan latar). Di latar polos, efeknya tipis.

### Situs lag / patah-patah di HP
- Nyalakan **Reduced Motion** di OPTION.
- Kompres gambar (di bawah 300 KB).
- Kurangi blur: di `style.css`, bagian `@media (max-width:640px)`, ubah `blur(10px)` menjadi `blur(6px)`.
- Kurangi partikel: di `main.js`, fungsi `initParticles`, kecilkan angka `16 : 32`.

### Posisi indikator menu / maskot melenceng
Biasanya karena font belum selesai dimuat. Refresh sekali, atau ubah ukuran jendela. Posisi dihitung ulang otomatis.

### Tombol "Kirim via WhatsApp" tidak mengisi pesan
Isi `CONFIG.waNumber` (bagian 4.8). Tanpa nomor, link `wa.me/message/...` tidak bisa menerima teks otomatis.

### Komentar Guestbook hilang atau tidak berubah
- **Penting:** `localStorage` tersimpan **di browser masing-masing pengunjung**. Komentar satu orang tidak terlihat oleh pengunjung lain. Untuk komentar publik yang benar-benar dibagikan, perlu database online (Firebase atau Supabase). Titik integrasinya sudah ditandai komentar di `main.js`, bagian *GUESTBOOK*.
- Komentar hilang jika data browser dihapus atau memakai mode incognito.
- Mau mengosongkan komentar di browser sendiri: `F12` → **Console**, lalu jalankan
  `localStorage.removeItem('rakha_guestbook_v1'); location.reload()`
- Mau mereset pengaturan OPTION: `localStorage.removeItem('rakha_settings_v1'); location.reload()`

### Tombol "Unduh CV (PDF)" menghasilkan error 404
Belum ada file `assets/cv-rakha.pdf`. Unggah PDF CV dengan nama tersebut.

### Font tidak sesuai
Jika offline atau Google Fonts terblokir, situs memakai font cadangan sistem. Ini normal dan tidak merusak fungsi.

---

## 7. Tips Edit Aman
- **Cadangkan dulu.** Salin folder proyek sebelum mengedit besar-besaran.
- **Ubah satu hal, tes, lalu lanjut.** Jangan edit banyak sekaligus, supaya mudah melacak error.
- **Pakai GitHub untuk berjaga-jaga.** Setiap commit tersimpan. Kalau ada yang rusak, buka file → **History** → pilih versi lama → salin isinya kembali.
- Tes di lokal (Live Server) sebelum unggah.

---

## 8. Minta Bantuan
Kalau masih macet, kirimkan:
1. Screenshot tampilan yang bermasalah,
2. Pesan merah dari **Console** (F12),
3. Potongan kode yang baru kamu ubah,
4. Perangkat dan browser yang dipakai (misalnya "Chrome di Android").
