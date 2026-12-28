# Ikhwan.Net — Custom MikroTik Hotspot Portal

Template halaman login hotspot MikroTik RouterOS modern, responsif, ringan di HP *low-end*, dan **100% offline-safe** (tanpa CDN/font eksternal).

## Preview Desain

![Hero Mockup — Ikhwan.Net Hotspot Portal](./img/screenshot/01-hero-mockup.webp)

| Above-the-Fold & Error State | Alur Lengkap MikroTik Portal |
| :---: | :---: |
| ![Above-the-Fold & Error State](./img/screenshot/02-login-and-error.webp) | ![End-to-End Hotspot User Journey](./img/screenshot/03-user-journey.webp) |

## Fitur Utama
- **Kompatibel MikroTik RouterOS**: seluruh macro `$(...)`, form `sendin`, hashing CHAP (`md5.js`), dan halaman `alogin`/`status`/`logout`/`error`/`radvert` tetap utuh.
- **100% Offline-Safe**: tidak ada request eksternal; ikon, logo, QRIS, dan script dimuat lokal.
- **Ringan di HP Low-End**: animasi mesh background *GPU-only* (`transform: translate3d`), *staggered fade-in* tanpa glitch, dan dukungan `prefers-reduced-motion`.
- **3 Tema Bawaan**: Mesh Gradient (default), Lite (`body.lite`), dan Dark (`body.dark`).
- **Konfigurasi Terpisah (`js/config.js`)**: aman untuk dipublikasikan ke GitHub. Mendukung mode login **`userpass`** maupun **`voucher`** (1 kode voucher).
- **UX Ramah Mobile**: `autocapitalize="off"` pada username, tombol tampil/sembunyikan password, banner paket terpilih + *pre-fill* pesan WA, tampilan matriks QRIS bersih + header QRIS/GPN, modal zoom high-contrast & unduh poster resmi, serta tombol **Salin** HTTP-safe.
- **Terjemahan Error Lokal**: [js/errorMap.js](./js/errorMap.js) menerjemahkan pesan error bawaan MikroTik (`errors.txt`) ke Bahasa Indonesia.

## Struktur Folder
```text
.
├── *.html, api.json, errors.txt, md5.js, favicon.ico, xml/  # File RouterOS
├── css/style.css                                            # Token, tema & animasi
├── js/
│   ├── config.example.js   # Template konfigurasi (masuk GitHub)
│   ├── config.js           # Konfigurasi produksi lokal (.gitignore)
│   ├── errorMap.js         # Terjemahan pesan error MikroTik
│   └── script.js           # Render dinamis, QRIS modal, copy HTTP-safe
├── img/                    # Emblem, ikon, logo QRIS/GPN, qris-example.svg & QRIS lokal
└── pack.sh / pack.bat      # Builder folder dist/ siap upload ke MikroTik (lintas OS)
```

## Cara Setup (Setelah Clone Repo)

Data sensitif (nomor rekening, WhatsApp admin, harga asli, dan file QRIS asli) **tidak** di-commit ke repository ini.

1. **Salin template konfigurasi**:
   - **Linux / macOS / Git Bash**:
     ```bash
     cp js/config.example.js js/config.js
     ```
   - **Windows (CMD / PowerShell)**:
     ```bat
     copy js\config.example.js js\config.js
     ```
2. **Edit `js/config.js`** sesuai kebutuhan:
   - `login.mode` — `"userpass"` (username & password terpisah) atau `"voucher"` (1 kode voucher; password otomatis mengikuti username).
   - `hero.valuePill` — teks ringkas di bawah logo.
   - `paket.voucherTiers` & `paket.subscription` — daftar paket voucher dan langganan bulanan.
   - `payment.transfers` — kanal transfer, nomor rekening, dan nama pemilik.
   - `contacts.admins` — nomor dan tautan `https://wa.me/...` admin.
   - `payment.qris` — path matriks QR bersih (`displayMatrixImage`), poster unduhan (`fullImage`), logo (`qrisLogoImage`, `gpnLogoImage`), nama merchant, NMID, dan copy modal (`enabled: false` untuk menonaktifkan sementara).
3. **Tambahkan gambar QRIS asli Anda** ke folder `img/` (mis. `img/qris-matrix.png` untuk tampilan di layar dan `img/qris-ary-dev.png` / `img/qris-private.png` untuk poster unduhan), lalu sesuaikan path di `js/config.js`.
   - `js/config.js`, `dist/`, `img/qris-matrix.png`, `img/qris-ary-dev*`, dan `img/qris-private*` otomatis diabaikan oleh `.gitignore`.

## Mengganti Tema

Ubah tag `<body>` di file HTML (`login.html`, `status.html`, `logout.html`, `alogin.html`, `error.html`, `radvert.html`):
- `<body>` — Tema **Mesh Gradient** (default)
- `<body class="lite">` — Tema **Lite** (terang, kontras tinggi untuk outdoor)
- `<body class="dark">` — Tema **Dark** (abu gelap dengan tombol merah)

## Upload ke Router MikroTik

Gunakan script packaging untuk membentuk folder `dist/` yang bersih (tanpa `.git/`, `README.md`, `js/config.example.js`, `img/screenshot/`, atau `img/qris-example.svg`):

- **Linux / macOS / Git Bash** (kompatibel dengan `sh`, `bash`, maupun `zsh`):
  ```bash
  ./pack.sh
  ```
- **Windows (CMD / PowerShell / klik ganda)**:
  ```bat
  pack.bat
  ```
  *(di PowerShell gunakan `.\pack.bat`)*

Lalu upload **seluruh isi folder `dist/`** ke direktori `hotspot/` pada router MikroTik (via Winbox Files atau FTP).

> File sistem MikroTik yang **JANGAN dihapus**: `md5.js`, `api.json`, `redirect.html`, `rlogin.html`, `errors.txt`, dan seluruh folder `xml/`.
