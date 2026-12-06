/**
 * AKSES INFINITE BIMBEL — MAIN INTERACTIVITY & WHATSAPP BOOKING ENGINE
 */
(function () {
  const cfg = window.AIB_CONFIG || {};

  function buildWaUrl(message) {
    const num = (cfg.whatsappNumber || "6281234567890").replace(/\D/g, "");
    const text = encodeURIComponent(message);
    return `https://wa.me/${num}?text=${text}`;
  }

  function openWhatsApp(message) {
    const url = buildWaUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  // SVG Icons
  const CHECK_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  const WA_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.43zm-8.46 18.36h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.92 9.92 0 0 1-1.52-5.28c0-5.47 4.46-9.93 9.94-9.93 2.65 0 5.15 1.03 7.02 2.91a9.86 9.86 0 0 1 2.91 7.02c0 5.47-4.46 9.93-9.93 9.93zm5.45-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg>`;

  // 1. Mobile Navigation Drawer
  function initMobileNav() {
    const toggleBtn = document.getElementById("mobileMenuToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    drawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        drawer.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // 2. Inject & Control Booking WhatsApp Modal
  function initBookingModal() {
    if (document.getElementById("bookingModal")) return;

    const modalHtml = `
      <div class="modal-backdrop" id="bookingModal" role="dialog" aria-modal="true" aria-labelledby="bookingModalTitle">
        <div class="modal-box">
          <button type="button" class="modal-close" id="closeBookingModal" aria-label="Tutup form booking">&times;</button>
          <span class="eyebrow eyebrow-light" style="margin-bottom:10px;">Booking Cepat via WhatsApp</span>
          <h2 id="bookingModalTitle" style="font-size:1.55rem; margin-bottom:6px;">Jadwalkan Konsultasi & Belajar</h2>
          <p style="font-size:0.92rem; color:var(--text-dark-muted); margin-bottom:20px;">
            Isi data singkat di bawah ini, pesan Anda akan langsung tersusun rapi untuk dikirim ke WhatsApp admin kami di Depok.
          </p>
          <form id="modalBookingForm" class="form-grid">
            <div class="form-group">
              <label for="mbNama">Nama Siswa / Orang Tua *</label>
              <input type="text" id="mbNama" class="form-control" placeholder="Contoh: Ibu Rina / Daffa" required />
            </div>
            <div class="form-group">
              <label for="mbJenjang">Jenjang Pendidikan *</label>
              <select id="mbJenjang" class="form-control" required>
                <option value="SD (Kelas 1-6)">SD (Kelas 1–6)</option>
                <option value="SMP (Kelas 7-9)">SMP (Kelas 7–9)</option>
                <option value="SMA (Kelas 10-12)" selected>SMA (Kelas 10–12)</option>
                <option value="Gap Year / Alumni">Gap Year / Alumni</option>
              </select>
            </div>
            <div class="form-group full">
              <label for="mbProgram">Program / Paket yang Diminati *</label>
              <input type="text" id="mbProgram" class="form-control" value="Konsultasi Program & Free Trial" required />
            </div>
            <div class="form-group">
              <label for="mbMode">Pilihan Lokasi Belajar</label>
              <select id="mbMode" class="form-control">
                <option value="Private Guru ke Rumah (Depok)">Private Guru ke Rumah (Depok)</option>
                <option value="Private di Center Margonda Depok">Private di Center Margonda Depok</option>
                <option value="Study Camp Depok">Study Camp Depok</option>
                <option value="Online / Hybrid">Online / Hybrid</option>
              </select>
            </div>
            <div class="form-group">
              <label for="mbJadwal">Hari / Jam Preferensi</label>
              <input type="text" id="mbJadwal" class="form-control" placeholder="Misal: Selasa & Kamis sore" />
            </div>
            <div class="form-group full">
              <label for="mbCatatan">Catatan / Mapel Target (Opsional)</label>
              <textarea id="mbCatatan" class="form-control" rows="2" placeholder="Contoh: Fokus Matematika & UTBK SNBT, domisili Beji Depok"></textarea>
            </div>
            <div class="form-group full" style="display:flex; flex-direction:column; gap:10px; margin-top:4px;">
              <button type="submit" class="btn btn-wa btn-lg" style="width:100%;">
                ${WA_SVG} Kirim Booking ke WhatsApp Sekarang
              </button>
              <a href="#" id="mbDirectWaLink" class="btn btn-outline-dark btn-sm" style="width:100%;">
                Atau Chat Langsung Tanpa Isi Form
              </a>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHtml);

    const backdrop = document.getElementById("bookingModal");
    const closeBtn = document.getElementById("closeBookingModal");
    const form = document.getElementById("modalBookingForm");
    const directLink = document.getElementById("mbDirectWaLink");

    function closeModal() {
      backdrop.classList.remove("open");
      document.body.style.overflow = "";
    }

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
    });

    directLink.addEventListener("click", (e) => {
      e.preventDefault();
      openWhatsApp(
        `Halo Admin Akses Infinite Bimbel Depok! Saya ingin konsultasi mengenai program bimbingan belajar Private / Study Camp.`
      );
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = document.getElementById("mbNama").value.trim();
      const jenjang = document.getElementById("mbJenjang").value;
      const program = document.getElementById("mbProgram").value.trim();
      const mode = document.getElementById("mbMode").value;
      const jadwal = document.getElementById("mbJadwal").value.trim() || "Menyesuaikan saran admin";
      const catatan = document.getElementById("mbCatatan").value.trim() || "-";

      const msg = [
        `Halo Admin *Akses Infinite Bimbel Depok* 👋`,
        `Saya ingin melakukan booking / konsultasi belajar:`,
        ``,
        `• *Nama:* ${nama}`,
        `• *Jenjang:* ${jenjang}`,
        `• *Program:* ${program}`,
        `• *Lokasi Belajar:* ${mode}`,
        `• *Preferensi Jadwal:* ${jadwal}`,
        `• *Catatan:* ${catatan}`,
        ``,
        `Mohon info ketersediaan tutor & jadwalnya ya. Terima kasih!`
      ].join("\n");

      openWhatsApp(msg);
      closeModal();
    });

    // Global delegation for [data-book]
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-book]");
      if (!btn) return;
      e.preventDefault();

      const program = btn.getAttribute("data-book") || "Konsultasi Program & Free Trial";
      const jenjang = btn.getAttribute("data-level") || "";
      const mode = btn.getAttribute("data-mode") || "";

      document.getElementById("mbProgram").value = program;
      if (jenjang) document.getElementById("mbJenjang").value = jenjang;
      if (mode) document.getElementById("mbMode").value = mode;

      backdrop.classList.add("open");
      document.body.style.overflow = "hidden";
      setTimeout(() => document.getElementById("mbNama").focus(), 120);
    });
  }

  // 3. Direct WhatsApp links & Config text bindings
  function initConfigBindings() {
    document.querySelectorAll("[data-wa-direct]").forEach((el) => {
      const customMsg = el.getAttribute("data-wa-direct") ||
        "Halo Admin Akses Infinite Bimbel Depok, saya ingin tanya informasi program bimbel Private / Study Camp.";
      el.setAttribute("href", buildWaUrl(customMsg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("[data-config-text]").forEach((el) => {
      const key = el.getAttribute("data-config-text");
      if (key === "waDisplay") el.textContent = cfg.whatsappDisplay || "0812-3456-7890";
      if (key === "email") el.textContent = cfg.email || "";
      if (key === "instagram") el.textContent = cfg.instagram || "";
      if (key === "street" && cfg.address) el.textContent = cfg.address.street;
      if (key === "city" && cfg.address) el.textContent = cfg.address.city;
      if (key === "landmark" && cfg.address) el.textContent = cfg.address.landmark;
    });

    document.querySelectorAll("[data-maps-link]").forEach((el) => {
      if (cfg.address && cfg.address.mapsUrl) {
        el.setAttribute("href", cfg.address.mapsUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    });
  }

  // 4. Render Products & Pricing (on produk-harga.html and featured preview on index.html)
  function renderProductCard(item) {
    const levelMap = {
      sd: "SD (Kelas 1-6)",
      smp: "SMP (Kelas 7-9)",
      sma: "SMA (Kelas 10-12)",
      "gap-year": "Gap Year / Alumni",
      "study-camp": "SMA (Kelas 10-12)"
    };
    const defaultMode = item.category === "study-camp"
      ? "Study Camp Depok"
      : "Private Guru ke Rumah (Depok)";

    return `
      <article class="pricing-card ${item.popular ? "featured" : ""}" data-category="${item.category}">
        ${item.popular ? `<div class="featured-ribbon">Paling Diminati</div>` : ""}
        <div>
          <span class="level-badge">${item.badge}</span>
          <h3>${item.title}</h3>
          <p class="pricing-subtitle">${item.subtitle}</p>
          <div class="price-box">
            <span class="price-amount">${item.price}</span>
            <span class="price-unit">${item.unit}</span>
            <span class="price-note">${item.monthlyNote}</span>
          </div>
          <ul class="feature-list">
            ${item.features.map(f => `
              <li>
                <span class="check-icon">${CHECK_SVG}</span>
                <span>${f}</span>
              </li>
            `).join("")}
          </ul>
        </div>
        <button type="button"
          class="btn ${item.popular ? "btn-gold" : "btn-dark"}"
          style="width:100%;"
          data-book="${item.title} (${item.price} ${item.unit})"
          data-level="${levelMap[item.category] || "SMA (Kelas 10-12)"}"
          data-mode="${defaultMode}">
          ${WA_SVG} Pesan Program Ini
        </button>
      </article>
    `;
  }

  function initProductsSection() {
    const grid = document.getElementById("productsGrid");
    if (grid && Array.isArray(cfg.products)) {
      grid.innerHTML = cfg.products.map(renderProductCard).join("");

      const filterBtns = document.querySelectorAll("[data-filter]");
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          filterBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const filter = btn.getAttribute("data-filter");
          grid.querySelectorAll(".pricing-card").forEach((card) => {
            const cat = card.getAttribute("data-category");
            card.style.display = (filter === "all" || cat === filter) ? "flex" : "none";
          });
        });
      });
    }

    const homePreview = document.getElementById("homeProductsPreview");
    if (homePreview && Array.isArray(cfg.products)) {
      const picks = [cfg.products[0], cfg.products[2], cfg.products[4]].filter(Boolean);
      homePreview.innerHTML = picks.map(renderProductCard).join("");
    }
  }

  // 5. Render Promos (on paket-promo.html)
  function initPromosSection() {
    const grid = document.getElementById("promosGrid");
    if (!grid || !Array.isArray(cfg.promos)) return;

    grid.innerHTML = cfg.promos.map((p) => `
      <article class="pricing-card ${p.highlight ? "featured" : ""}">
        ${p.highlight ? `<div class="featured-ribbon">Promo Spesial</div>` : ""}
        <div>
          <span class="level-badge">${p.tag}</span>
          <h3>${p.title}</h3>
          <p class="pricing-subtitle" style="margin-top:10px;">${p.desc}</p>
        </div>
        <div>
          <p style="font-size:0.84rem; font-weight:600; margin-bottom:18px; color:${p.highlight ? "var(--gold-soft)" : "#8A6500"};">
            ⏳ ${p.validUntil}
          </p>
          <button type="button"
            class="btn ${p.highlight ? "btn-gold" : "btn-dark"}"
            style="width:100%;"
            data-book="Promo: ${p.title}">
            ${WA_SVG} ${p.ctaText}
          </button>
        </div>
      </article>
    `).join("");
  }

  // 6. FAQ Accordion
  function initFaqAccordion() {
    document.querySelectorAll(".faq-item .faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("open");
        // Close others in same list
        item.parentElement.querySelectorAll(".faq-item.open").forEach((other) => {
          if (other !== item) {
            other.classList.remove("open");
            other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          }
        });
        item.classList.toggle("open", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  }

  // 7. Inline Booking / Contact Forms (cara-pesan-faq.html & kontak.html)
  function initInlineForms() {
    const inlineBookingForm = document.getElementById("inlineBookingForm");
    if (inlineBookingForm) {
      inlineBookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nama = document.getElementById("ibNama").value.trim();
        const waSiswa = document.getElementById("ibWa").value.trim();
        const jenjang = document.getElementById("ibJenjang").value;
        const layanan = document.getElementById("ibLayanan").value;
        const area = document.getElementById("ibArea").value.trim() || "Depok";
        const jadwal = document.getElementById("ibJadwal").value.trim() || "Fleksibel";
        const catatan = document.getElementById("ibCatatan").value.trim() || "-";

        const msg = [
          `Halo Admin *Akses Infinite Bimbel Depok* 👋`,
          `Saya mau daftar / booking melalui website:`,
          ``,
          `• *Nama Siswa / Ortu:* ${nama}`,
          `• *No. WhatsApp:* ${waSiswa}`,
          `• *Jenjang:* ${jenjang}`,
          `• *Layanan Dipilih:* ${layanan}`,
          `• *Domisili Depok:* ${area}`,
          `• *Rencana Mulai & Jadwal:* ${jadwal}`,
          `• *Target / Mapel:* ${catatan}`,
          ``,
          `Mohon konfirmasi jadwal & langkah selanjutnya ya. Terima kasih!`
        ].join("\n");

        openWhatsApp(msg);
      });
    }

    const contactForm = document.getElementById("contactWaForm");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nama = document.getElementById("ctNama").value.trim();
        const topik = document.getElementById("ctTopik").value;
        const pesan = document.getElementById("ctPesan").value.trim();

        const msg = [
          `Halo Admin *Akses Infinite Bimbel Depok* 👋`,
          `Nama saya *${nama}* (${topik}).`,
          ``,
          `${pesan}`
        ].join("\n");

        openWhatsApp(msg);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    initBookingModal();
    initConfigBindings();
    initProductsSection();
    initPromosSection();
    initFaqAccordion();
    initInlineForms();
  });
})();
