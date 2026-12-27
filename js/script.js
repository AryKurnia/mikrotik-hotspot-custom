// ==========================================================================
// Ikhwan.Net — MikroTik Hotspot Portal Script (100% Offline-Safe)
// Membaca konfigurasi produksi dari `js/config.js` (`window.HOTSPOT_CONFIG`).
// Salin `js/config.example.js` menjadi `js/config.js` sebelum deploy.
// ==========================================================================

function escapeHtml(str) {
    return String(str === undefined || str === null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Render ValuePill di hero section
function renderHero(cfg) {
    var pillEl = document.getElementById("hero-value-pill-text");
    if (pillEl && cfg.hero && cfg.hero.valuePill) {
        pillEl.textContent = cfg.hero.valuePill;
    }
}

// Render 3 Tiered Glass Cards + 2x2 PriceTile grid
function renderVoucherTiers(cfg) {
    var container = document.getElementById("voucher-tiers");
    if (!container) return;

    var tiers = cfg.paket && cfg.paket.voucherTiers;
    if (!Array.isArray(tiers) || tiers.length === 0) return;

    var html = "";
    tiers.forEach(function (tier) {
        var cardClass = tier.featured ? "tier-card tier-card--featured" : "tier-card";
        var popularBadge = tier.badge
            ? '<span class="badge-popular">' + escapeHtml(tier.badge) + "</span>"
            : "";

        var tilesHtml = "";
        (tier.items || []).forEach(function (item) {
            var tileClass = item.bestValue ? "price-tile price-tile--best" : "price-tile";
            var hematBadge = item.tag
                ? '<span class="badge-hemat">' + escapeHtml(item.tag) + "</span>"
                : "";
            var label = tier.name + " " + item.durasi + " (" + item.harga + ")";

            tilesHtml +=
                '<button type="button" class="' + tileClass + '" data-package="' + escapeHtml(label) + '">' +
                '<span class="price-tile-top">' +
                '<span class="price-duration">' + escapeHtml(item.durasi) + "</span>" +
                hematBadge +
                "</span>" +
                '<span class="price-amount">' + escapeHtml(item.harga) + "</span>" +
                "</button>";
        });

        html +=
            '<article class="' + cardClass + '">' +
            '<div class="tier-header">' +
            '<div class="tier-meta">' +
            '<div class="tier-title-row">' +
            '<h3 class="tier-name">' + escapeHtml(tier.name) + "</h3>" +
            popularBadge +
            "</div>" +
            '<p class="tier-usecase">' + escapeHtml(tier.useCase) + "</p>" +
            "</div>" +
            '<div class="tier-pills">' +
            '<span class="pill-speed">' + escapeHtml(tier.speed) + "</span>" +
            '<span class="pill-quota">' + escapeHtml(tier.quota) + "</span>" +
            "</div>" +
            "</div>" +
            '<div class="price-grid">' + tilesHtml + "</div>" +
            "</article>";
    });

    container.innerHTML = html;
}

// Render Subscription section & cards
function renderSubscriptions(cfg) {
    var subCfg = cfg.paket && cfg.paket.subscription;
    if (!subCfg) return;

    var titleEl = document.getElementById("subscription-title");
    var feeEl = document.getElementById("subscription-fee-pill");
    var container = document.getElementById("subscription-list");

    if (titleEl && subCfg.title) {
        titleEl.textContent = subCfg.title;
    }
    if (feeEl && subCfg.installFeePill) {
        feeEl.textContent = subCfg.installFeePill;
    }
    if (!container) return;

    var html = "";
    (subCfg.items || []).forEach(function (item) {
        var label = "Langganan WIFI " + item.kecepatan + " (" + item.harga + item.period + ")";
        html +=
            '<button type="button" class="sub-card" data-package="' + escapeHtml(label) + '">' +
            '<span class="sub-left">' +
            '<span class="sub-title-row">' +
            '<span class="sub-speed">' + escapeHtml(item.kecepatan) + "</span>" +
            '<span class="pill-quota">' + escapeHtml(item.quota) + "</span>" +
            "</span>" +
            '<span class="sub-details">' + escapeHtml(item.details) + "</span>" +
            "</span>" +
            '<span class="sub-right">' +
            '<span class="sub-price">' + escapeHtml(item.harga) + "</span>" +
            '<span class="sub-period">' + escapeHtml(item.period) + "</span>" +
            "</span>" +
            "</button>";
    });

    container.innerHTML = html;
}

// Render QRIS card, modal sync, transfer cards, and WhatsApp admin cards
function renderPayment(cfg) {
    var payment = cfg.payment || {};
    var qris = payment.qris || null;
    var layoutEl = document.getElementById("payment-layout");
    var qrisContainer = document.getElementById("qris-container");
    var transferList = document.getElementById("transfer-list");
    var adminsList = document.getElementById("admins-list");

    // QRIS card & modal sync
    if (qrisContainer) {
        if (qris && qris.enabled !== false) {
            var thumb = qris.thumbnailImage || qris.fullImage || "img/qris-example.svg";
            var full = qris.fullImage || thumb;
            var dlName = qris.downloadFilename || "qris.png";
            var dlText = qris.downloadCta || "Unduh QRIS";
            var merchant = qris.merchantName || "QRIS";

            qrisContainer.hidden = false;
            if (layoutEl) layoutEl.classList.remove("payment-layout--no-qris");

            qrisContainer.innerHTML =
                '<div class="qris-card">' +
                '<span class="qris-badge">' + escapeHtml(qris.badge || "QRIS") + "</span>" +
                '<p class="qris-subtitle">' + escapeHtml(qris.subtitle || "") + "</p>" +
                '<button type="button" class="qris-frame" id="qris-zoom-btn" aria-label="Perbesar QRIS ' + escapeHtml(merchant) + '">' +
                '<img class="qris-img" src="' + escapeHtml(thumb) + '" alt="QRIS ' + escapeHtml(merchant) + '" width="180" height="180">' +
                '<span class="qris-zoom-hint">Tap untuk perbesar</span>' +
                "</button>" +
                '<div class="qris-merchant">' +
                '<span class="qris-merchant-name">' + escapeHtml(merchant) + "</span>" +
                '<span class="qris-nmid">' + escapeHtml(qris.nmid || "") + "</span>" +
                "</div>" +
                '<a href="' + escapeHtml(full) + '" download="' + escapeHtml(dlName) + '" class="btn-download-qris">' +
                '<img src="img/download.svg" alt="" aria-hidden="true">' +
                "<span>" + escapeHtml(dlText) + "</span>" +
                "</a>" +
                '<p class="qris-instruction">' + escapeHtml(qris.instruction || "") + "</p>" +
                "</div>";

            // Sinkronkan modal zoom QRIS
            var modalTitle = document.getElementById("qris-modal-title");
            var modalImg = document.getElementById("qris-modal-img");
            var modalDl = document.getElementById("qris-modal-download");
            var modalDlText = document.getElementById("qris-modal-download-text");
            if (modalTitle) modalTitle.textContent = "QRIS · " + merchant;
            if (modalImg) {
                modalImg.setAttribute("src", full);
                modalImg.setAttribute("alt", "QRIS " + merchant);
            }
            if (modalDl) {
                modalDl.setAttribute("href", full);
                modalDl.setAttribute("download", dlName);
            }
            if (modalDlText) modalDlText.textContent = dlText;
        } else {
            qrisContainer.innerHTML = "";
            qrisContainer.hidden = true;
            if (layoutEl) layoutEl.classList.add("payment-layout--no-qris");
        }
    }

    // Transfer cards
    if (transferList && Array.isArray(payment.transfers)) {
        var tHtml = "";
        payment.transfers.forEach(function (t) {
            var pillClass = t.pillClass || "channel-pill--dana";
            tHtml +=
                '<div class="transfer-card">' +
                '<div class="transfer-left">' +
                '<span class="channel-pill ' + escapeHtml(pillClass) + '">' + escapeHtml(t.channel) + "</span>" +
                '<div class="transfer-info">' +
                '<span class="transfer-number">' + escapeHtml(t.accountNumber) + "</span>" +
                '<span class="transfer-holder">' + escapeHtml(t.accountHolder) + "</span>" +
                "</div>" +
                "</div>" +
                '<button type="button" class="btn-copy" data-copy="' + escapeHtml(t.accountNumber) + '">Salin</button>' +
                "</div>";
        });
        transferList.innerHTML = tHtml;
    }

    // WhatsApp admin cards
    var admins = cfg.contacts && cfg.contacts.admins;
    if (adminsList && Array.isArray(admins)) {
        var aHtml = "";
        admins.forEach(function (a) {
            aHtml +=
                '<div class="admin-card">' +
                '<div class="admin-left">' +
                '<span class="wa-icon-box" aria-hidden="true">' +
                '<img src="img/whatsapp.svg" alt="">' +
                "</span>" +
                '<div class="admin-info">' +
                '<span class="admin-phone">' + escapeHtml(a.phone) + "</span>" +
                '<span class="admin-label">' + escapeHtml(a.label) + "</span>" +
                "</div>" +
                "</div>" +
                '<div class="admin-actions">' +
                '<button type="button" class="btn-copy" data-copy="' + escapeHtml(a.phone) + '">Salin</button>' +
                '<a href="' + escapeHtml(a.waUrl) + '" data-wa-base="' + escapeHtml(a.waUrl) + '" class="btn-wa" target="_blank" rel="noopener noreferrer">Chat WA</a>' +
                "</div>" +
                "</div>";
        });
        adminsList.innerHTML = aHtml;
    }
}

// Fallback aman jika js/config.js belum dibuat (login MikroTik tetap berjalan)
function renderMissingConfigNotice() {
    var container = document.getElementById("voucher-tiers");
    if (container) {
        container.innerHTML =
            '<div class="config-notice">' +
            "Konfigurasi belum diatur. Salin <code>js/config.example.js</code> menjadi <code>js/config.js</code> lalu sesuaikan data Anda." +
            "</div>";
    }
    var qrisContainer = document.getElementById("qris-container");
    var layoutEl = document.getElementById("payment-layout");
    if (qrisContainer) {
        qrisContainer.hidden = true;
    }
    if (layoutEl) {
        layoutEl.classList.add("payment-layout--no-qris");
    }
}

// Show/hide password toggle + optional 1-code voucher mode (tetap lewat doLogin CHAP)
function initLoginEnhancements(cfg) {
    var toggleBtn = document.getElementById("toggle-password");
    var passwordField = document.getElementById("field-password");
    var passwordInput = document.getElementById("input-password");
    var loginForm = document.forms && document.forms.login;
    var usernameInput = loginForm ? loginForm.elements.username : null;

    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener("click", function () {
            var isHidden = passwordInput.type === "password";
            passwordInput.type = isHidden ? "text" : "password";
            toggleBtn.classList.toggle("is-visible", isHidden);
            toggleBtn.setAttribute("aria-pressed", isHidden ? "true" : "false");
            toggleBtn.setAttribute("aria-label", isHidden ? "Sembunyikan password" : "Tampilkan password");
        });
    }

    if (cfg && cfg.login && cfg.login.mode === "voucher" && usernameInput && passwordInput) {
        if (passwordField) {
            passwordField.hidden = true;
        }
        usernameInput.setAttribute("placeholder", cfg.login.voucherPlaceholder || "Kode Voucher");
        passwordInput.value = usernameInput.value;

        usernameInput.addEventListener("input", function () {
            passwordInput.value = usernameInput.value;
        });

        if (loginForm) {
            loginForm.addEventListener("submit", function () {
                passwordInput.value = usernameInput.value;
            }, true);
        }
    }
}

// Copy helper safe for HTTP captive portals (no HTTPS required)
function copyText(text, btn) {
    function done() {
        var orig = btn.getAttribute("data-orig-label") || btn.textContent;
        btn.setAttribute("data-orig-label", orig);
        btn.textContent = "Tersalin ✓";
        btn.classList.add("is-copied");
        if (btn._copyTimer) {
            clearTimeout(btn._copyTimer);
        }
        btn._copyTimer = setTimeout(function () {
            btn.textContent = orig;
            btn.classList.remove("is-copied");
        }, 1800);
    }

    function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        try {
            if (document.execCommand("copy")) {
                done();
            }
        } catch (e) {
            // Silent fail on restricted webviews
        }
        document.body.removeChild(ta);
    }

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
        fallback();
    }
}

// Update WhatsApp links & selected package banner
function updateWhatsAppLinks(packageLabel) {
    var waLinks = document.querySelectorAll(".btn-wa[data-wa-base]");
    var msg = "Halo Admin, saya mau pesan " + packageLabel + ". Berikut bukti pembayarannya:";
    var encoded = encodeURIComponent(msg);

    for (var i = 0; i < waLinks.length; i++) {
        var base = waLinks[i].getAttribute("data-wa-base");
        if (base) {
            waLinks[i].setAttribute("href", base + "?text=" + encoded);
        }
    }

    var banner = document.getElementById("selected-package-banner");
    if (banner) {
        banner.innerHTML =
            '<span class="selected-package-text">Paket dipilih: <strong>' + escapeHtml(packageLabel) + "</strong></span>" +
            '<button type="button" class="selected-package-clear" data-clear-package aria-label="Hapus pilihan paket">&times;</button>';
        banner.hidden = false;
    }
}

function clearSelectedPackage() {
    var allPkg = document.querySelectorAll("[data-package].is-selected");
    for (var i = 0; i < allPkg.length; i++) {
        allPkg[i].classList.remove("is-selected");
    }

    var waLinks = document.querySelectorAll(".btn-wa[data-wa-base]");
    for (var j = 0; j < waLinks.length; j++) {
        var base = waLinks[j].getAttribute("data-wa-base");
        if (base) {
            waLinks[j].setAttribute("href", base);
        }
    }

    var banner = document.getElementById("selected-package-banner");
    if (banner) {
        banner.hidden = true;
        banner.innerHTML = "";
    }
}

// Smooth-scroll helper
function scrollToSection(targetId) {
    var el = document.getElementById(targetId);
    if (el && el.scrollIntoView) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

// 1x highlight cue pada area pembayaran setelah user memilih paket
var paymentHighlightTimer = null;
function highlightPaymentSection() {
    var inner = document.querySelector(".payment-inner");
    if (!inner) return;
    inner.classList.remove("is-highlighted");
    void inner.offsetWidth;
    inner.classList.add("is-highlighted");
    if (paymentHighlightTimer) {
        clearTimeout(paymentHighlightTimer);
    }
    paymentHighlightTimer = setTimeout(function () {
        inner.classList.remove("is-highlighted");
    }, 800);
}

// Event delegation for package selection, copy buttons, clear package, and internal anchors
function bindInteractions() {
    document.addEventListener("click", function (e) {
        var copyBtn = e.target.closest ? e.target.closest("[data-copy]") : null;
        if (copyBtn) {
            copyText(copyBtn.getAttribute("data-copy"), copyBtn);
            return;
        }

        var clearBtn = e.target.closest ? e.target.closest("[data-clear-package]") : null;
        if (clearBtn) {
            clearSelectedPackage();
            return;
        }

        var pkgBtn = e.target.closest ? e.target.closest("[data-package]") : null;
        if (pkgBtn) {
            var allPkg = document.querySelectorAll("[data-package].is-selected");
            for (var i = 0; i < allPkg.length; i++) {
                allPkg[i].classList.remove("is-selected");
            }
            pkgBtn.classList.add("is-selected");
            updateWhatsAppLinks(pkgBtn.getAttribute("data-package"));
            scrollToSection("PEMBAYARAN");
            highlightPaymentSection();
            return;
        }

        var anchor = e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (anchor) {
            var href = anchor.getAttribute("href");
            if (href && href.length > 1) {
                var id = href.slice(1);
                if (document.getElementById(id)) {
                    e.preventDefault();
                    scrollToSection(id);
                }
            }
        }
    });
}

// QRIS Zoom Lightbox Modal (event delegation agar aman dengan render dinamis)
function initQrisModal() {
    var modal = document.getElementById("qris-modal");
    if (!modal) return;

    var closeIcon = modal.querySelector(".qris-modal-close");

    function openModal() {
        modal.hidden = false;
        document.body.classList.add("modal-open");
        if (closeIcon) {
            closeIcon.focus();
        }
    }

    function closeModal() {
        if (modal.hidden) return;
        modal.hidden = true;
        document.body.classList.remove("modal-open");
        var trigger = document.getElementById("qris-zoom-btn");
        if (trigger) {
            trigger.focus();
        }
    }

    document.addEventListener("click", function (e) {
        var zoomBtn = e.target.closest ? e.target.closest("#qris-zoom-btn") : null;
        if (zoomBtn) {
            openModal();
            return;
        }

        var closer = e.target.closest ? e.target.closest("[data-qris-close]") : null;
        if (closer && !modal.hidden) {
            closeModal();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.hidden) {
            closeModal();
        }
    });
}

// Initialize
var hotspotConfig = window.HOTSPOT_CONFIG;
if (hotspotConfig) {
    renderHero(hotspotConfig);
    renderVoucherTiers(hotspotConfig);
    renderSubscriptions(hotspotConfig);
    renderPayment(hotspotConfig);
} else {
    renderMissingConfigNotice();
}
initLoginEnhancements(hotspotConfig);
bindInteractions();
initQrisModal();
