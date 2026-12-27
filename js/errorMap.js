// Terjemahan pesan error MikroTik RouterOS (lihat errors.txt)
const errorMap = [
    [/invalid username or password/i, "Username atau password salah, coba lagi ya!"],
    [/user already logged in/i, "Akun ini sudah login di perangkat lain."],
    [/you are not logged in/i, "Kamu belum login, silakan login dulu."],
    [/session limit reached/i, "Batas sesi tercapai, hubungi admin."],
    [/no more sessions are allowed for user/i, "Batas sesi tercapai, hubungi admin."],

    // Pesan dengan nama user dinamis
    [/user .+ has reached uptime limit/i, "Waktu internet kamu sudah habis, beli voucher lagi ya!"],
    [/user .+ has reached traffic limit/i, "Kuota kamu sudah habis, beli voucher lagi ya!"],
    [/user .+ has reached rate limit/i, "Kecepatan kamu sedang dibatasi, hubungi admin."],
    [/ip or mac address already used/i, "Perangkat ini sudah terdaftar."],

    // Pesan tambahan dari errors.txt MikroTik
    [/web browser did not send challenge response/i, "Sesi login kedaluwarsa, silakan coba login ulang."],
    [/is not allowed to log in from this mac address/i, "Voucher ini hanya bisa digunakan di perangkat sebelumnya."],
    [/cannot assign ip address/i, "Slot jaringan sedang penuh, coba beberapa saat lagi."],
    [/radius server is not responding/i, "Server autentikasi sedang sibuk, coba lagi sebentar."],
    [/already authorizing/i, "Proses login sedang berlangsung, tunggu sebentar."],
    [/hotspot service is shutting down/i, "Layanan hotspot sedang dimatikan sementara."],
    [/this mac address is not yours/i, "Alamat MAC tidak sesuai dengan perangkat ini."]
];

document.addEventListener("DOMContentLoaded", () => {
    const infoParagraphs = document.querySelectorAll("p.info");

    infoParagraphs.forEach(el => {
        const originalText = el.innerText.trim();

        for (const [pattern, idMsg] of errorMap) {
            if (pattern.test(originalText)) {
                el.innerHTML = el.innerHTML.replace(
                    pattern,
                    `<span class="translated-error">${idMsg}</span>`
                );
                break;
            }
        }
    });
});
