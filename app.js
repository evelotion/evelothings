/**
 * @evelothings — Centralized Site Config, Service Tabs & Interactive Brief Builder
 * Update kontak nyata di objek CONFIG di bawah sebelum deploy live!
 */
const CONFIG = {
  // Kosongkan whatsappNumber ("") agar order langsung mengarah ke DM Instagram @evelothings
  whatsappNumber: "",
  instagramDmUrl: "https://ig.me/m/evelothings",
  saweriaUrl: "https://saweria.co/evelothings",
  instagramUrl: "https://www.instagram.com/evelothings/",
  youtubeUrl: "https://www.youtube.com/@Evelothings12/shorts",
};

(function initEvelothingsBio() {
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  // Wire external URLs from CONFIG
  document.getElementById("saweriaCtaLink").href = CONFIG.saweriaUrl;
  document.getElementById("linkInstagram").href = CONFIG.instagramUrl;
  document.getElementById("linkYoutube").href = CONFIG.youtubeUrl;

  // Copy page URL button
  document.getElementById("copyBioUrlBtn").addEventListener("click", async () => {
    const url = window.location.href.startsWith("http")
      ? window.location.href
      : "https://evelotion.github.io/evelothings/";
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link bio berhasil disalin!");
    } catch {
      showToast(url);
    }
  });

  // Service Tabs (Motion UI vs Lyric MV)
  const tabs = document.querySelectorAll(".service-tab");
  const panelMotion = document.getElementById("panelMotion");
  const panelMv = document.getElementById("panelMv");
  const rateNote = document.getElementById("rateNote");

  function switchServiceTab(tabName) {
    tabs.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    panelMotion.classList.toggle("is-active", tabName === "motion");
    panelMv.classList.toggle("is-active", tabName === "mv");
    rateNote.textContent =
      tabName === "motion" ? "Reels · TikTok · Shorts" : "Khusus Lagu Original";
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => switchServiceTab(btn.dataset.tab));
  });

  // Hero door buttons jump to rate-card & activate matching tab
  document.querySelectorAll("[data-jump-tab]").forEach((link) => {
    link.addEventListener("click", () => {
      switchServiceTab(link.dataset.jumpTab);
    });
  });

  // Poster Lightbox
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  document.querySelectorAll(".poster-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      lightboxImg.src = btn.dataset.src;
      lightboxImg.alt = btn.dataset.caption;
      lightboxCaption.textContent = btn.dataset.caption;
      lightboxModal.classList.add("is-open");
    });
  });

  function closeLightbox() {
    lightboxModal.classList.remove("is-open");
  }
  document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Service-Aware Quick Brief Order Modal
  const orderModal = document.getElementById("orderModal");
  const selectedPkgLabel = document.getElementById("selectedPkgLabel");
  const submitBriefBtn = document.getElementById("submitBriefBtn");
  const briefForm = document.getElementById("briefForm");
  const motionFields = document.getElementById("motionFields");
  const mvFields = document.getElementById("mvFields");
  let currentService = "motion";
  let currentPackage = "02 · Retainer Bulanan 8 Video Motion (Rp 1,2 JT/bln)";

  if (CONFIG.whatsappNumber) {
    submitBriefBtn.textContent = "Kirim Brief via WhatsApp";
  } else {
    submitBriefBtn.textContent = "Salin Brief & Buka DM Instagram";
  }

  function configureModalService(service) {
    currentService = service === "mv" ? "mv" : "motion";
    const isMotion = currentService === "motion";
    motionFields.style.display = isMotion ? "block" : "none";
    mvFields.style.display = isMotion ? "none" : "block";

    document.getElementById("clientName").required = isMotion;
    document.getElementById("clientNiche").required = isMotion;
    document.getElementById("bandName").required = !isMotion;
    document.getElementById("songTitle").required = !isMotion;
  }

  function buildBriefMessage() {
    if (currentService === "motion") {
      const client = document.getElementById("clientName").value.trim() || "[Nama / Brand / IG]";
      const mode = document.getElementById("motionMode").value;
      const niche = document.getElementById("clientNiche").value.trim() || "[Topik / Niche]";
      return [
        "Halo @evelothings! Saya tertarik pesan Jasa Video Talking-Head Motion / Explainer:",
        `• Paket: ${currentPackage}`,
        `• Nama / Akun: ${client}`,
        `• Mode Video: ${mode}`,
        `• Niche / Topik: ${niche}`,
        "Boleh info slot pengerjaan & contoh preview-nya?",
      ].join("\n");
    }

    const band = document.getElementById("bandName").value.trim() || "[Nama Band/Musisi]";
    const song = document.getElementById("songTitle").value.trim() || "[Judul Lagu]";
    const theme = document.getElementById("visualTheme").value;
    return [
      "Halo @evelothings! Saya mau pesan Jasa Official Lyric Video / Visualizer 2D:",
      `• Paket: ${currentPackage}`,
      `• Musisi/Band: ${band}`,
      `• Judul Lagu: ${song}`,
      `• Arah Visual: ${theme}`,
      "Boleh info slot pengerjaan & langkah kirim file audionya?",
    ].join("\n");
  }

  document.querySelectorAll(".pkg-card__cta").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPackage = btn.dataset.pkg;
      configureModalService(btn.dataset.service || "motion");
      selectedPkgLabel.textContent = currentPackage;
      orderModal.classList.add("is-open");
      if (currentService === "motion") {
        document.getElementById("clientName").focus();
      } else {
        document.getElementById("bandName").focus();
      }
    });
  });

  function closeOrderModal() {
    orderModal.classList.remove("is-open");
  }
  document.getElementById("closeOrderModal").addEventListener("click", closeOrderModal);
  orderModal.addEventListener("click", (e) => {
    if (e.target === orderModal) closeOrderModal();
  });

  briefForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = buildBriefMessage();
    if (CONFIG.whatsappNumber) {
      const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showToast("Membuka WhatsApp dengan brief siap kirim...");
    } else {
      try {
        await navigator.clipboard.writeText(msg);
      } catch {
        // ignore clipboard restrictions
      }
      showToast("Brief disalin! Membuka chat DM @evelothings...");
      window.open(CONFIG.instagramDmUrl || CONFIG.instagramUrl, "_blank", "noopener,noreferrer");
    }
    closeOrderModal();
  });

  document.getElementById("copyBriefBtn").addEventListener("click", async () => {
    const msg = buildBriefMessage();
    try {
      await navigator.clipboard.writeText(msg);
      showToast("Teks brief berhasil disalin! Tinggal paste ke DM IG.");
    } catch {
      showToast("Brief siap! Silakan klik tombol utama.");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeOrderModal();
      closeLightbox();
    }
  });

  // Init default tab state
  switchServiceTab("motion");
})();
