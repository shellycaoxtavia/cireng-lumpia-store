(function () {
  "use strict";

  const WA_NUMBER = "6281234567890";
  const PROMO_CODE = "WEBFRESH10";
  const FREE_SHIPPING_MIN = 75000;

  const MENU_ITEMS = [
    {
      id: "cireng-pastel-ayam",
      name: "Cireng Pastel Ayam Suwir Pedas",
      stream: "ritel",
      streamLabel: "Ritel Segar",
      segments: ["cireng", "cfd"],
      price: 22000,
      unit: "1 Porsi (Isi 5 Pcs)",
      stockBadge: "Fresh Batch • Sisa 18 Porsi",
      stockTone: "stock",
      qcTag: "QC Higienis",
      availNote: "Tersedia setiap hari & booth CFD Minggu pagi",
      img: "assets/images/cireng-pastel.jpg",
      desc: "Cireng kenyal-renyah dibentuk seperti pastel bertepi rapi dengan isian ayam suwir pedas padat dan bumbu meresap."
    },
    {
      id: "lumpia-gohyong",
      name: "Lumpia Gohyong",
      stream: "ritel",
      streamLabel: "Ritel Segar",
      segments: ["lumpia"],
      price: 24000,
      unit: "1 Porsi (Isi 3 Roll)",
      stockBadge: "Signature Rempah",
      stockTone: "hot",
      qcTag: "QC Higienis",
      availNote: "Batch fresh pukul 06.30 & 14.30 WIB • Plus saus cuko pedas",
      img: "assets/images/lumpia-gohyong.jpg",
      desc: "Perpaduan kulit lumpia krispi dan isian daging berbumbu ngohiong aromatik yang gurih padat di setiap irisan."
    },
    {
      id: "lumpia-kari",
      name: "Lumpia Kari",
      stream: "ritel",
      streamLabel: "Ritel Segar",
      segments: ["lumpia"],
      price: 23000,
      unit: "1 Porsi (Isi 3 Roll)",
      stockBadge: "Fresh Batch Ready",
      stockTone: "stock",
      qcTag: "QC Higienis",
      availNote: "Bumbu kari kaya rempah • Cocok disantap hangat",
      img: "assets/images/lumpia-gohyong.jpg",
      desc: "Isian ayam dan kentang masak kari kental beraroma kapulaga dan kunyit, dibalut kulit lumpia renyah tahan lama."
    },
    {
      id: "lumpia-blones",
      name: "Lumpia Blones",
      stream: "ritel",
      streamLabel: "Ritel Segar",
      segments: ["lumpia", "cfd"],
      price: 24000,
      unit: "1 Porsi (Isi 3 Roll)",
      stockBadge: "Favorit Gen Z",
      stockTone: "hot",
      qcTag: "QC Higienis",
      availNote: "Tersedia harian & edisi Car Free Day (CFD)",
      img: "assets/images/lumpia-platter.jpg",
      desc: "Isian gurih pedas berbumbu khas blones dengan tekstur juicy di dalam dan sensasi garing di luar."
    },
    {
      id: "lumpia-keju",
      name: "Lumpia Keju",
      stream: "ritel",
      streamLabel: "Ritel Segar",
      segments: ["lumpia"],
      price: 25000,
      unit: "1 Porsi (Isi 3 Roll)",
      stockBadge: "Keju Lumer",
      stockTone: "stock",
      qcTag: "QC Higienis",
      availNote: "Digoreng dadakan saat order masuk agar keju tetap lumer",
      img: "assets/images/lumpia-platter.jpg",
      desc: "Lumpia renyah isi lelehan keju cheddar-mozzarella dan suwiran ayam gurih, favorit pencinta snack creamy."
    },
    {
      id: "lumpia-rebung",
      name: "Lumpia Rebung",
      stream: "ritel",
      streamLabel: "Ritel Segar",
      segments: ["lumpia"],
      price: 22000,
      unit: "1 Porsi (Isi 3 Roll)",
      stockBadge: "Klasik Premium",
      stockTone: "stock",
      qcTag: "QC Higienis",
      availNote: "Rebung muda pilihan olahan bersih tanpa bau menyengat",
      img: "assets/images/lumpia-platter.jpg",
      desc: "Varian klasik dengan rebung muda manis-gurih, telur orak-arik, dan bawang putih harum plus acar cabai."
    },
    {
      id: "lumpia-best-seller",
      name: "Lumpia Best Seller (Mix 6 Varian)",
      stream: "ritel",
      streamLabel: "Ritel Segar",
      segments: ["lumpia", "sharing", "cfd"],
      price: 45000,
      unit: "1 Box (Isi 6 Roll Lengkap)",
      stockBadge: "Best Seller",
      stockTone: "hot",
      qcTag: "QC Higienis",
      availNote: "Semua 6 varian dalam 1 box • Hemat Rp4.000",
      img: "assets/images/lumpia-platter.jpg",
      desc: "Paket cicip semua varian andalan: Gohyong, Kari, Blones, Keju, Rebung, plus ekstra 1 roll Best Seller pilihan."
    },
    {
      id: "sharing-pack-hibrida",
      name: "Sharing Pack Hibrida (Nongkrong & Keluarga)",
      stream: "b2b",
      streamLabel: "Sharing & B2B",
      segments: ["sharing", "cireng", "lumpia"],
      price: 68000,
      unit: "1 Box (12 Pcs Campur)",
      stockBadge: "Hemat Sharing",
      stockTone: "stock",
      qcTag: "Food-Grade Box",
      availNote: "6 Cireng Pastel + 6 Lumpia Mix • Mendekati syarat Gratis Ongkir",
      img: "assets/images/paket-b2b.jpg",
      desc: "Porsi pas untuk 3–5 orang nongkrong, kerja kelompok kampus, atau camilan sore keluarga di rumah."
    },
    {
      id: "b2b-office-box",
      name: "Bulk Order Snack Box Kantor (30 Pcs)",
      stream: "b2b",
      streamLabel: "Sharing & B2B",
      segments: ["sharing"],
      price: 135000,
      unit: "1 Paket B2B (30 Pcs)",
      stockBadge: "B2B Ready • Diskon 10%",
      stockTone: "hot",
      qcTag: "Invoice Tersedia",
      availNote: "Gratis ongkir area lokal • Siap 2 jam atau jadwal H-1",
      img: "assets/images/paket-b2b.jpg",
      desc: "Paket praktis untuk rapat kantor, arisan, dan gathering. Berisi 15 Cireng Pastel Ayam Suwir & 15 Lumpia aneka rasa."
    },
    {
      id: "frozen-cireng-pastel",
      name: "Frozen Pack Cireng Pastel Ayam Suwir",
      stream: "frozen",
      streamLabel: "Frozen Food",
      segments: ["cireng"],
      price: 38000,
      unit: "1 Pack Vakum (Isi 10 Pcs)",
      stockBadge: "Vacuum • Luar Kota",
      stockTone: "frozen",
      qcTag: "Segel Kedap Udara",
      availNote: "Tahan 3 bulan di freezer • Siap goreng 5 menit",
      img: "assets/images/frozen-pack.jpg",
      desc: "Cireng pastel setengah matang dalam kemasan vakum higienis + saus sambal kemasan, aman dikirim ke luar kota."
    },
    {
      id: "frozen-lumpia-mix",
      name: "Frozen Pack Lumpia 6 Varian",
      stream: "frozen",
      streamLabel: "Frozen Food",
      segments: ["lumpia", "sharing"],
      price: 46000,
      unit: "1 Pack Vakum (Isi 12 Roll)",
      stockBadge: "Cold Chain Ready",
      stockTone: "frozen",
      qcTag: "Segel Kedap Udara",
      availNote: "Cocok stok kulkas & kirim Paxel ke luar kota",
      img: "assets/images/frozen-pack.jpg",
      desc: "Isi lengkap Gohyong, Kari, Blones, Keju, Rebung, dan Best Seller dalam kondisi beku siap goreng renyah kapan saja."
    },
    {
      id: "frozen-family-bundle",
      name: "Frozen Bundle Stok Keluarga & Reseller",
      stream: "frozen",
      streamLabel: "Frozen Food",
      segments: ["sharing", "cireng", "lumpia"],
      price: 82000,
      unit: "2 Pack Vakum (Total 25 Pcs)",
      stockBadge: "Gratis Ongkir Lokal",
      stockTone: "frozen",
      qcTag: "Thermal Pack",
      availNote: "Sudah termasuk ice gel untuk pengiriman luar kota",
      img: "assets/images/frozen-pack.jpg",
      desc: "Bundel hemat isi 15 Cireng Pastel Ayam Suwir + 10 Lumpia mix beku. Praktis untuk stok camilan rumah tangga."
    }
  ];

  const B2B_VARIANTS = [
    { key: "cireng", label: "Cireng Pastel Ayam Suwir Pedas", note: "Signature hibrida pedas gurih" },
    { key: "gohyong", label: "Lumpia Gohyong", note: "Isian daging bumbu 5 rempah" },
    { key: "kari", label: "Lumpia Kari", note: "Aroma kari rempah kental" },
    { key: "blones", label: "Lumpia Blones", note: "Gurih pedas favorit anak muda" },
    { key: "keju", label: "Lumpia Keju", note: "Cheddar-mozzarella lumer" },
    { key: "rebung", label: "Lumpia Rebung", note: "Klasik rebung manis-gurih" },
    { key: "bestseller", label: "Lumpia Best Seller", note: "Kombinasi favorit dapur" }
  ];

  const DEFAULT_REVIEWS = [
    {
      id: "rev-1",
      name: "Nadia Putri",
      variant: "Cireng Pastel Ayam Suwir Pedas",
      rating: 5,
      category: "ritel",
      date: "2 hari lalu",
      comment: "Bentuk pastelnya rapi banget jadi isian ayam suwirnya nggak bocor pas digigit. Pedasnya nendang dan masih kriuk pas nyampe via ojol."
    },
    {
      id: "rev-2",
      name: "Dimas Pratama (HR Ops)",
      variant: "Paket Bulk Order / B2B",
      rating: 5,
      category: "b2b",
      date: "4 hari lalu",
      comment: "Pesan 50 pcs custom mix buat townhall kantor. Packing box-nya bersih, saus dipisah rapi, dan invoice B2B langsung dikirim admin."
    },
    {
      id: "rev-3",
      name: "Alya & Sinta",
      variant: "Lumpia Gohyong",
      rating: 5,
      category: "ritel",
      date: "5 hari lalu",
      comment: "Lumpia Gohyong sama Blones-nya juara! Pesan lewat web pakai kode WEBFRESH10 langsung kepotong 10% dan nggak perlu antre di booth."
    },
    {
      id: "rev-4",
      name: "Ibu Rina Hartono",
      variant: "Frozen Pack Luar Kota",
      rating: 5,
      category: "frozen",
      date: "1 minggu lalu",
      comment: "Kirim ke Bandung pakai Paxel masih beku aman karena ada thermal pack. Digoreng sendiri di rumah tetap renyah dan isiannya padat."
    },
    {
      id: "rev-5",
      name: "Kevin Wijaya",
      variant: "Lumpia Keju",
      rating: 4,
      category: "ritel",
      date: "1 minggu lalu",
      comment: "Lumpia kejunya lumer banget, cocok buat nemenin nugas. Order pas Minggu pagi di CFD juga pelayanannya cepat."
    },
    {
      id: "rev-6",
      name: "Tari Kusuma",
      variant: "Paket Bulk Order / B2B",
      rating: 5,
      category: "b2b",
      date: "2 minggu lalu",
      comment: "Arisan keluarga kemarin pesan paket 25 pcs campur Cireng Pastel + Lumpia Rebung & Kari. Semua tamu tanya beli di mana."
    }
  ];

  // State
  let activeStream = "all";
  let activeSegment = "all";
  let searchQuery = "";
  let activeReviewFilter = "all";
  let appliedPromo = false;

  let b2bTier = {
    size: 25,
    price: 115000,
    name: "Sharing Box Kantor (25 Pcs)"
  };
  let b2bCounts = {
    cireng: 9,
    gohyong: 3,
    kari: 3,
    blones: 3,
    keju: 3,
    rebung: 2,
    bestseller: 2
  };

  let cart = loadStorage("cpl_cart_v1", []);
  let reviews = loadStorage("cpl_reviews_v1", DEFAULT_REVIEWS);

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function formatRp(num) {
    return "Rp" + Number(num || 0).toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 2800);
  }

  // Catalog rendering
  function getFilteredItems() {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeStream !== "all" && item.stream !== activeStream) return false;
      if (activeSegment !== "all" && !item.segments.includes(activeSegment)) return false;
      if (q) {
        const hay = `${item.name} ${item.desc} ${item.availNote} ${item.streamLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getCartQty(id) {
    const found = cart.find((c) => c.id === id);
    return found ? found.qty : 0;
  }

  function renderCatalog() {
    const grid = $("#catalog-grid");
    const empty = $("#catalog-empty");
    if (!grid) return;

    const items = getFilteredItems();
    if (!items.length) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = items
      .map((item) => {
        const qty = getCartQty(item.id);
        const toneClass =
          item.stockTone === "hot"
            ? "tag-chip--hot"
            : item.stockTone === "frozen"
            ? "tag-chip--frozen"
            : "tag-chip--stock";

        const actionHtml =
          qty > 0
            ? `<div class="qty-stepper" aria-label="Atur jumlah ${escapeHtml(item.name)}">
                <button type="button" data-cart-dec="${item.id}" aria-label="Kurangi">-</button>
                <span>${qty}</span>
                <button type="button" data-cart-inc="${item.id}" aria-label="Tambah">+</button>
              </div>`
            : `<button type="button" class="btn btn--primary btn--sm" data-add-item="${item.id}">+ Keranjang</button>`;

        return `
          <article class="product-card">
            <div class="product-card__media">
              <img
                src="${item.img}"
                alt="${escapeHtml(item.name)}"
                class="product-card__img"
                loading="lazy"
                width="480"
                height="360"
                onerror="window.handleImgError(this, '${escapeHtml(item.name)}')"
              />
              <div class="product-card__badges">
                <span class="tag-chip ${toneClass}">${escapeHtml(item.stockBadge)}</span>
                <span class="tag-chip">${escapeHtml(item.streamLabel)}</span>
              </div>
            </div>
            <div class="product-card__body">
              <div class="product-card__meta">
                <span>${escapeHtml(item.unit)}</span>
                <span class="qc-mini">✓ ${escapeHtml(item.qcTag)}</span>
              </div>
              <h3 class="product-card__title">${escapeHtml(item.name)}</h3>
              <p class="product-card__desc">${escapeHtml(item.desc)}</p>
              <div class="product-card__avail">🕒 ${escapeHtml(item.availNote)}</div>
              <div class="product-card__footer">
                <div class="price-block">
                  <strong>${formatRp(item.price)}</strong>
                  <small>${item.stream === "frozen" ? "Siap kirim luar kota" : "Fresh setiap hari"}</small>
                </div>
                ${actionHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Cart actions
  function addMenuItemToCart(id) {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;

    const existing = cart.find((c) => c.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        unit: item.unit,
        price: item.price,
        stream: item.stream,
        qty: 1,
        note: ""
      });
    }
    syncCartUI();
    showToast(`${item.name} ditambahkan ke keranjang`);
  }

  function updateCartQty(id, delta) {
    const idx = cart.findIndex((c) => c.id === id);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    syncCartUI();
  }

  function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = appliedPromo ? Math.round(subtotal * 0.1) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);

    const deliveryEl = $("#delivery-method");
    const method = deliveryEl ? deliveryEl.value : "instant";

    let shipping = 0;
    if (cart.length > 0) {
      if (method === "instant") {
        shipping = subtotal >= FREE_SHIPPING_MIN ? 0 : 12000;
      } else if (method === "frozen") {
        shipping = 22000;
      } else {
        shipping = 0;
      }
    }

    return {
      subtotal,
      discount,
      shipping,
      total: afterDiscount + shipping,
      method
    };
  }

  function renderCartDrawer() {
    const itemsEl = $("#cart-items-container");
    const emptyEl = $("#cart-empty-state");
    const formEl = $("#checkout-form");
    const confirmEl = $("#order-confirmation");

    if (!itemsEl) return;

    const totalCount = cart.reduce((s, item) => s + item.qty, 0);
    const totals = calculateTotals();

    $("#cart-count-badge").textContent = String(totalCount);
    $("#mobile-bar-count").textContent = `${totalCount} item di keranjang`;
    $("#mobile-bar-total").textContent = formatRp(totals.subtotal);

    if (cart.length === 0) {
      itemsEl.innerHTML = "";
      if (confirmEl.classList.contains("hidden")) {
        emptyEl.classList.remove("hidden");
      }
      formEl.classList.add("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    confirmEl.classList.add("hidden");
    formEl.classList.remove("hidden");

    itemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item__info">
          <strong>${escapeHtml(item.name)}</strong>
          <small>${escapeHtml(item.unit)} &bull; ${formatRp(item.price)}</small>
          ${item.note ? `<small>Komposisi/Catatan: ${escapeHtml(item.note)}</small>` : ""}
        </div>
        <div class="cart-item__controls">
          <span class="cart-item__price">${formatRp(item.price * item.qty)}</span>
          <div class="qty-stepper">
            <button type="button" data-cart-dec="${escapeHtml(item.id)}" aria-label="Kurangi">-</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${escapeHtml(item.id)}" aria-label="Tambah">+</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    $("#summary-subtotal").textContent = formatRp(totals.subtotal);
    const discountRow = $("#summary-discount-row");
    if (appliedPromo && totals.discount > 0) {
      discountRow.classList.remove("hidden");
      $("#summary-discount").textContent = `-${formatRp(totals.discount)}`;
    } else {
      discountRow.classList.add("hidden");
    }

    let shippingText = formatRp(totals.shipping);
    if (totals.method === "instant" && totals.shipping === 0) {
      shippingText = "Gratis (≥ Rp75rb)";
    } else if (totals.method === "pickup") {
      shippingText = "Rp0 (Ambil di Lokasi)";
    }
    $("#summary-shipping").textContent = shippingText;
    $("#summary-total").textContent = formatRp(totals.total);
  }

  function syncCartUI() {
    saveStorage("cpl_cart_v1", cart);
    renderCatalog();
    renderCartDrawer();
  }

  function openCartDrawer() {
    $("#cart-backdrop").classList.remove("hidden");
    $("#cart-drawer").classList.add("is-open");
    $("#cart-drawer").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    $("#cart-backdrop").classList.add("hidden");
    $("#cart-drawer").classList.remove("is-open");
    $("#cart-drawer").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // B2B Custom Builder
  function getB2bAllocated() {
    return Object.values(b2bCounts).reduce((sum, n) => sum + n, 0);
  }

  function applyAutoMix(targetSize) {
    if (targetSize === 25) {
      b2bCounts = { cireng: 9, gohyong: 3, kari: 3, blones: 3, keju: 3, rebung: 2, bestseller: 2 };
    } else if (targetSize === 50) {
      b2bCounts = { cireng: 18, gohyong: 6, kari: 5, blones: 6, keju: 6, rebung: 4, bestseller: 5 };
    } else {
      b2bCounts = { cireng: 35, gohyong: 12, kari: 10, blones: 12, keju: 12, rebung: 9, bestseller: 10 };
    }
  }

  function renderB2bBuilder() {
    const list = $("#b2b-mix-list");
    if (!list) return;

    const allocated = getB2bAllocated();
    const target = b2bTier.size;
    const pct = Math.min(100, Math.round((allocated / target) * 100));

    $("#b2b-allocated").textContent = String(allocated);
    $("#b2b-target").textContent = String(target);
    $("#b2b-total-price").textContent = formatRp(b2bTier.price);

    const fill = $("#b2b-progress-fill");
    fill.style.width = `${pct}%`;
    fill.classList.toggle("is-incomplete", allocated !== target);

    list.innerHTML = B2B_VARIANTS.map(
      (v) => `
      <div class="b2b-mix-row">
        <div>
          <strong>${escapeHtml(v.label)}</strong>
          <small>${escapeHtml(v.note)}</small>
        </div>
        <div class="qty-stepper">
          <button type="button" data-b2b-dec="${v.key}" aria-label="Kurangi ${escapeHtml(v.label)}">-</button>
          <span>${b2bCounts[v.key] || 0}</span>
          <button type="button" data-b2b-inc="${v.key}" aria-label="Tambah ${escapeHtml(v.label)}">+</button>
        </div>
      </div>
    `
    ).join("");
  }

  // Reviews rendering
  function renderReviews() {
    const listEl = $("#reviews-list");
    if (!listEl) return;

    const avg = reviews.length
      ? (reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length).toFixed(1)
      : "5.0";

    $("#avg-rating-display").textContent = avg;
    $("#hero-avg-rating").textContent = avg;
    $("#total-reviews-display").textContent = String(reviews.length);
    $("#header-review-count").textContent = String(reviews.length);

    const filtered = reviews.filter((r) => {
      if (activeReviewFilter === "5") return Number(r.rating) === 5;
      if (activeReviewFilter === "b2b") return r.category === "b2b";
      if (activeReviewFilter === "frozen") return r.category === "frozen";
      return true;
    });

    listEl.innerHTML = filtered
      .map((r) => {
        const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
        return `
          <article class="review-card">
            <div class="review-card__top">
              <div class="review-card__author">
                <strong>${escapeHtml(r.name)}</strong>
                <small>${escapeHtml(r.date)}</small>
              </div>
              <div class="review-card__stars" aria-label="${r.rating} dari 5 bintang">${stars}</div>
            </div>
            <p>${escapeHtml(r.comment)}</p>
            <span class="review-variant-tag">${escapeHtml(r.variant)}</span>
          </article>
        `;
      })
      .join("");
  }

  // Event Binding
  function bindEvents() {
    // Copy promo code
    $$("[data-copy-promo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-copy-promo");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        const promoInput = $("#promo-input");
        if (promoInput) promoInput.value = code;
        appliedPromo = true;
        renderCartDrawer();
        showToast(`Kode ${code} disalin & diskon 10% diaktifkan!`);
      });
    });

    // Revenue stream tabs
    $$(".stream-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$(".stream-tab").forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        activeStream = tab.dataset.stream;

        // Auto-select matching delivery hint when switching to frozen
        const delivery = $("#delivery-method");
        if (delivery && activeStream === "frozen") {
          delivery.value = "frozen";
          renderCartDrawer();
        }
        renderCatalog();
      });
    });

    // Segment chips
    $$(".filter-chip[data-segment]").forEach((chip) => {
      chip.addEventListener("click", () => {
        $$(".filter-chip[data-segment]").forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        activeSegment = chip.dataset.segment;
        renderCatalog();
      });
    });

    // Quick filters from Hero & Footer
    $$("[data-quick-filter]").forEach((el) => {
      el.addEventListener("click", () => {
        const seg = el.dataset.quickFilter;
        activeStream = "all";
        activeSegment = seg;
        $$(".stream-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.stream === "all"));
        $$(".filter-chip[data-segment]").forEach((c) => c.classList.toggle("is-active", c.dataset.segment === seg));
        renderCatalog();
        $("#katalog").scrollIntoView({ behavior: "smooth" });
      });
    });

    $$("[data-quick-stream]").forEach((el) => {
      el.addEventListener("click", () => {
        const stream = el.dataset.quickStream;
        activeStream = stream;
        activeSegment = "all";
        $$(".stream-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.stream === stream));
        $$(".filter-chip[data-segment]").forEach((c) => c.classList.toggle("is-active", c.dataset.segment === "all"));
        renderCatalog();
      });
    });

    // Search & Reset
    $("#catalog-search").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });

    $("#reset-filters-btn").addEventListener("click", () => {
      activeStream = "all";
      activeSegment = "all";
      searchQuery = "";
      $("#catalog-search").value = "";
      $$(".stream-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.stream === "all"));
      $$(".filter-chip[data-segment]").forEach((c) => c.classList.toggle("is-active", c.dataset.segment === "all"));
      renderCatalog();
    });

    // Catalog grid & cart item delegation
    document.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-item]");
      if (addBtn) {
        addMenuItemToCart(addBtn.dataset.addItem);
        return;
      }

      const incBtn = e.target.closest("[data-cart-inc]");
      if (incBtn) {
        updateCartQty(incBtn.dataset.cartInc, 1);
        return;
      }

      const decBtn = e.target.closest("[data-cart-dec]");
      if (decBtn) {
        updateCartQty(decBtn.dataset.cartDec, -1);
        return;
      }

      const b2bInc = e.target.closest("[data-b2b-inc]");
      if (b2bInc) {
        const key = b2bInc.dataset.b2bInc;
        if (getB2bAllocated() < b2bTier.size) {
          b2bCounts[key] = (b2bCounts[key] || 0) + 1;
          $("#b2b-validation-msg").classList.add("hidden");
          renderB2bBuilder();
        } else {
          showToast(`Batas paket ${b2bTier.size} pcs sudah penuh. Kurangi varian lain atau naikkan paket.`);
        }
        return;
      }

      const b2bDec = e.target.closest("[data-b2b-dec]");
      if (b2bDec) {
        const key = b2bDec.dataset.b2bDec;
        if ((b2bCounts[key] || 0) > 0) {
          b2bCounts[key] -= 1;
          $("#b2b-validation-msg").classList.add("hidden");
          renderB2bBuilder();
        }
      }
    });

    // B2B tier selection & auto-mix & add
    $$(".tier-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".tier-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        b2bTier = {
          size: Number(btn.dataset.b2bSize),
          price: Number(btn.dataset.b2bPrice),
          name: btn.dataset.b2bName
        };
        applyAutoMix(b2bTier.size);
        $("#b2b-validation-msg").classList.add("hidden");
        renderB2bBuilder();
      });
    });

    $("#b2b-auto-mix-btn").addEventListener("click", () => {
      applyAutoMix(b2bTier.size);
      $("#b2b-validation-msg").classList.add("hidden");
      renderB2bBuilder();
      showToast("Komposisi Best Seller diisi otomatis!");
    });

    $("#add-b2b-btn").addEventListener("click", () => {
      const allocated = getB2bAllocated();
      const msgEl = $("#b2b-validation-msg");
      if (allocated !== b2bTier.size) {
        msgEl.textContent = `Silakan lengkapi komposisi hingga tepat ${b2bTier.size} pcs (kurang ${b2bTier.size - allocated} pcs).`;
        msgEl.classList.remove("hidden");
        return;
      }
      msgEl.classList.add("hidden");

      const mixSummary = B2B_VARIANTS.filter((v) => b2bCounts[v.key] > 0)
        .map((v) => `${v.label.replace("Lumpia ", "")} (${b2bCounts[v.key]})`)
        .join(", ");
      const customNote = $("#b2b-custom-note").value.trim();
      const fullNote = customNote ? `${mixSummary} | Catatan: ${customNote}` : mixSummary;

      cart.push({
        id: `b2b-custom-${Date.now()}`,
        name: b2bTier.name,
        unit: `Custom Mix (${b2bTier.size} Pcs)`,
        price: b2bTier.price,
        stream: "b2b",
        qty: 1,
        note: fullNote
      });

      syncCartUI();
      openCartDrawer();
      showToast(`${b2bTier.name} ditambahkan ke keranjang!`);
    });

    // Cart Drawer open/close
    $("#open-cart-btn").addEventListener("click", openCartDrawer);
    $("#mobile-open-cart-btn").addEventListener("click", openCartDrawer);
    $("#close-cart-btn").addEventListener("click", closeCartDrawer);
    $("#cart-backdrop").addEventListener("click", closeCartDrawer);
    $("#cart-browse-btn").addEventListener("click", () => {
      closeCartDrawer();
      $("#katalog").scrollIntoView({ behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCartDrawer();
    });

    // Promo apply & Delivery change
    $("#apply-promo-btn").addEventListener("click", () => {
      const val = $("#promo-input").value.trim().toUpperCase();
      const status = $("#promo-status-msg");
      status.classList.remove("hidden", "is-error");

      if (val === PROMO_CODE) {
        appliedPromo = true;
        status.textContent = "✓ Kode WEBFRESH10 aktif! Diskon 10% diterapkan.";
      } else {
        appliedPromo = false;
        status.classList.add("is-error");
        status.textContent = "Kode tidak valid. Gunakan WEBFRESH10 untuk diskon 10%.";
      }
      renderCartDrawer();
    });

    $("#delivery-method").addEventListener("change", renderCartDrawer);

    // Checkout submit
    $("#checkout-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (cart.length === 0) return;

      const custName = $("#cust-name").value.trim();
      const custWa = $("#cust-wa").value.trim();
      const custAddress = $("#cust-address").value.trim();
      const payment = $("#payment-method").value;
      const deliverySelect = $("#delivery-method");
      const deliveryLabel = deliverySelect.options[deliverySelect.selectedIndex].text;
      const totals = calculateTotals();
      const orderId = `#CPL-${String(Math.floor(1000 + Math.random() * 9000))}`;

      const itemLines = cart
        .map(
          (i, idx) =>
            `${idx + 1}. ${i.name} x${i.qty} (${formatRp(i.price * i.qty)})${i.note ? `\n   Mix/Catatan: ${i.note}` : ""}`
        )
        .join("\n");

      const summaryText =
        `Pesanan: ${orderId}\n` +
        `Nama: ${custName} (${custWa})\n` +
        `Pengiriman: ${deliveryLabel}\n` +
        `Pembayaran: ${payment}\n` +
        `Alamat/Catatan: ${custAddress}\n\n` +
        `Detail Item:\n${itemLines}\n\n` +
        `Subtotal: ${formatRp(totals.subtotal)}\n` +
        (appliedPromo ? `Diskon Web (10%): -${formatRp(totals.discount)}\n` : "") +
        `Ongkir: ${formatRp(totals.shipping)}\n` +
        `TOTAL: ${formatRp(totals.total)}`;

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
        `Halo Cireng Pastel & Lumpia, saya ingin konfirmasi pesanan web:\n\n${summaryText}`
      )}`;

      $("#confirm-cust-name").textContent = custName;
      $("#confirm-order-id").textContent = orderId;
      $("#confirm-details").textContent = summaryText;
      $("#confirm-wa-link").href = waUrl;

      $("#checkout-form").classList.add("hidden");
      $("#cart-items-container").innerHTML = "";
      $("#order-confirmation").classList.remove("hidden");

      cart = [];
      appliedPromo = false;
      saveStorage("cpl_cart_v1", cart);
      renderCatalog();
      $("#cart-count-badge").textContent = "0";
      $("#mobile-bar-count").textContent = "0 item di keranjang";
      $("#mobile-bar-total").textContent = "Rp0";
      showToast("Ringkasan pesanan berhasil dibuat!");
    });

    $("#new-order-btn").addEventListener("click", () => {
      $("#order-confirmation").classList.add("hidden");
      renderCartDrawer();
      closeCartDrawer();
    });

    // Review filters & star picker & submit
    $$(".filter-chip[data-review-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".filter-chip[data-review-filter]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeReviewFilter = btn.dataset.reviewFilter;
        renderReviews();
      });
    });

    $$("#star-picker .star-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = Number(btn.dataset.star);
        $("#review-rating").value = String(val);
        $$("#star-picker .star-btn").forEach((s) => {
          s.classList.toggle("is-active", Number(s.dataset.star) <= val);
        });
      });
    });

    $("#review-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#review-name").value.trim();
      const variant = $("#review-variant").value;
      const rating = Number($("#review-rating").value) || 5;
      const comment = $("#review-comment").value.trim();
      if (!name || !comment) return;

      let category = "ritel";
      if (variant.includes("B2B")) category = "b2b";
      if (variant.includes("Frozen")) category = "frozen";

      reviews.unshift({
        id: `rev-${Date.now()}`,
        name,
        variant,
        rating,
        category,
        date: "Baru saja",
        comment
      });

      saveStorage("cpl_reviews_v1", reviews);
      renderReviews();
      e.target.reset();
      $("#review-rating").value = "5";
      $$("#star-picker .star-btn").forEach((s) => s.classList.add("is-active"));

      const fb = $("#review-feedback");
      fb.textContent = "Terima kasih! Ulasanmu berhasil ditambahkan.";
      fb.classList.remove("hidden");
      setTimeout(() => fb.classList.add("hidden"), 4000);
    });

    // Re-engagement / Newsletter form
    $("#reengagement-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const contact = $("#reengage-contact").value.trim();
      const interest = $("#reengage-interest").value;
      if (!contact) return;

      const subs = loadStorage("cpl_subscribers_v1", []);
      subs.push({ contact, interest, createdAt: new Date().toISOString() });
      saveStorage("cpl_subscribers_v1", subs);

      e.target.reset();
      const fb = $("#reengage-feedback");
      fb.textContent = `Terdaftar! Info promo (${interest}) & kode WEBFRESH10 siap dikirim ke ${contact}.`;
      fb.classList.remove("hidden");
      showToast("Berhasil daftar promo VIP & Flash Sale!");
    });
  }

  // Init
  function init() {
    const yearEl = $("#footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderCatalog();
    renderB2bBuilder();
    renderCartDrawer();
    renderReviews();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
