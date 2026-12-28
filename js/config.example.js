// ==========================================================================
// Template Konfigurasi Hotspot Portal (Contoh — Aman di-commit ke GitHub)
// ==========================================================================
// Cara pakai:
// 1. Salin file ini menjadi `js/config.js`
// 2. Ubah seluruh data (paket, harga, rekening, WhatsApp, QRIS) sesuai usaha Anda
// 3. Simpan matriks QR bersih (`img/qris-matrix.png`) & poster QRIS resmi utuh
//    (`img/qris-ary-dev.png` atau `img/qris-private.png`) ke folder `img/`.
//    File `js/config.js`, `dist/`, `img/qris-matrix.png`, `img/qris-ary-dev*`,
//    dan `img/qris-private*` otomatis diabaikan `.gitignore`.
// ==========================================================================

window.HOTSPOT_CONFIG = {
    brand: {
        name: "Ikhwan.Net",
        creditUrl: "https://arykurnia.my.id",
        devPromo: {
            enabled: true, // Ubah ke false jika ingin menyembunyikan promo IT di footer
            title: "Butuh bantuan seputar IT?",
            services: "Pembuatan web & jaringan",
            ctaLabel: "· Hubungi ›",
            ctaUrl: "https://arykurnia.my.id"
        }
    },
    login: {
        // "userpass" = username & password terpisah
        // "voucher"  = mode 1-kode voucher (password otomatis sama dengan username)
        mode: "userpass",
        voucherPlaceholder: "Kode Voucher"
    },
    hero: {
        valuePill: "WiFi Hotspot Voucher · Mulai Rp 7.000"
    },
    paket: {
        voucherTiers: [
            {
                id: "santuy",
                name: "Paket Santuy",
                useCase: "Chat, sosmed & browsing",
                speed: "3 Mbps",
                quota: "Unlimited",
                featured: false,
                items: [
                    { durasi: "24 Jam", harga: "Rp 7.000", bestValue: false },
                    { durasi: "3 Hari", harga: "Rp 12.000", bestValue: false },
                    { durasi: "7 Hari", harga: "Rp 25.000", bestValue: false },
                    { durasi: "30 Hari", harga: "Rp 70.000", bestValue: true, tag: "Hemat" }
                ]
            },
            {
                id: "ngebut",
                name: "Paket Ngebut",
                useCase: "Streaming HD & gaming",
                speed: "6 Mbps",
                quota: "Unlimited",
                featured: true,
                badge: "★ Populer",
                items: [
                    { durasi: "24 Jam", harga: "Rp 10.000", bestValue: false },
                    { durasi: "3 Hari", harga: "Rp 20.000", bestValue: false },
                    { durasi: "7 Hari", harga: "Rp 45.000", bestValue: false },
                    { durasi: "30 Hari", harga: "Rp 120.000", bestValue: true, tag: "Hemat" }
                ]
            },
            {
                id: "kilat",
                name: "Paket Kilat",
                useCase: "Kerja remote & banyak device",
                speed: "10 Mbps",
                quota: "Unlimited",
                featured: false,
                items: [
                    { durasi: "24 Jam", harga: "Rp 15.000", bestValue: false },
                    { durasi: "3 Hari", harga: "Rp 30.000", bestValue: false },
                    { durasi: "7 Hari", harga: "Rp 70.000", bestValue: false },
                    { durasi: "30 Hari", harga: "Rp 160.000", bestValue: true, tag: "Hemat" }
                ]
            }
        ],
        subscription: {
            title: "Instalasi Langganan WIFI",
            installFeePill: "Biaya Instalasi Rp 150.000",
            items: [
                {
                    kecepatan: "4 Mbps",
                    quota: "Unlimited",
                    details: "Maks. 4 Perangkat · 1 Bulan",
                    harga: "Rp 175.000",
                    period: "/ bulan"
                },
                {
                    kecepatan: "5 Mbps",
                    quota: "Unlimited",
                    details: "Maks. 5 Perangkat · 1 Bulan",
                    harga: "Rp 225.000",
                    period: "/ bulan"
                },
                {
                    kecepatan: "6 Mbps",
                    quota: "Unlimited",
                    details: "Maks. 6 Perangkat · 1 Bulan",
                    harga: "Rp 275.000",
                    period: "/ bulan"
                }
            ]
        }
    },
    payment: {
        qris: {
            enabled: true, // Ubah ke false jika QRIS sedang tidak aktif
            badge: "QRIS · E-WALLET & BANK",
            subtitle: "Scan via semua E-Wallet & Mobile Banking",
            displayMatrixImage: "img/qris-example.svg", // Produksi: "img/qris-matrix.png" (matriks 1:1 bersih)
            qrisLogoImage: "img/logo-qris.png",
            gpnLogoImage: "img/logo-gpn.png",
            fullImage: "img/qris-example.svg", // Produksi: "img/qris-ary-dev.png" (poster QRIS resmi untuk unduhan)
            downloadFilename: "qris-example.svg", // Produksi: "QRIS-Ikhwan-Net.png"
            zoomHint: "Ketuk QR untuk perbesar",
            merchantName: "NAMA MERCHANT ANDA",
            nmid: "NMID: ID0000000000000",
            downloadCta: "Unduh QRIS",
            instruction: "Kirim bukti bayar ke WA admin untuk menerima username & password",
            modal: {
                badge: "QRIS · IKHWAN.NET",
                helperNote: "Scan via semua E-Wallet & Mobile Banking, lalu kirim bukti bayar ke WA admin.",
                downloadCta: "Unduh Poster QRIS",
                dismissHint: "Ketuk di luar kartu atau ikon × untuk menutup"
            }
        },
        transfers: [
            {
                channel: "DANA",
                pillClass: "channel-pill--dana",
                accountNumber: "081234567890",
                accountHolder: "a.n. NAMA PEMILIK"
            },
            {
                channel: "BRI",
                pillClass: "channel-pill--bri",
                accountNumber: "123456789012345",
                accountHolder: "a.n. NAMA PEMILIK"
            }
        ]
    },
    contacts: {
        admins: [
            {
                name: "Admin 1",
                label: "Admin 1 · WhatsApp",
                phone: "081234567890",
                waUrl: "https://wa.me/6281234567890"
            },
            {
                name: "Admin 2",
                label: "Admin 2 · WhatsApp",
                phone: "081298765432",
                waUrl: "https://wa.me/6281298765432"
            }
        ]
    }
};
