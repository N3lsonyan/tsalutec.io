    (() => {
  const BUILD_TAG = String(Date.now());
  const DATA_URL = `data/products.json?v=${BUILD_TAG}`;
  const FALLBACK_IMG = "assets/images/products/placeholder.svg";

  const DEFAULT_DATA = {
    store: {
      brand: "TSALUTEC ELECTRONIC CENTRE",
      announcement: "Luthuli Ave & Tom Mboya St, Nairobi • Mon–Sat 9 AM – 6 PM • Direct Gear Inquiries",
      location: "Junction of Luthuli Ave & Tom Mboya St (Opp. National Archives), Nairobi",
      phoneDisplay: "+254 700 000 000",
      whatsappNumber: "254728078969",
      hoursDisplay: "Mon–Sat, 9:00 AM – 6:00 PM"
    },
    categories: [
      {
        name: "Cameras",
        title: "DSLR & Mirrorless Bodies",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "Lenses",
        title: "Prime & Zoom Lenses",
        image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "Accessories",
        title: "Storage & Creator Bags",
        image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=900&q=80"
      }
    ],
    products: [
      {
        id: 1,
        sku: "CW-CAM-101",
        name: "Canon EOS R Body",
        category: "Cameras",
        price_kes: 135000,
        badge: "In Stock",
        featured: true,
        short_desc: "Full-frame mirrorless body with fast Dual Pixel AF for photo and video.",
        specs: [
          "30.3MP Full-Frame CMOS Sensor",
          "DIGIC 8 Image Processor",
          "4K UHD Video Recording",
          "Vari-Angle Touchscreen LCD"
        ],
        image: "assets/images/products/canon-eos-body.webp"
      }
    ],
    services: [
      {
        id: "Photography",
        title: "Professional Photography Services",
        description:
          "Photography offers a wide variety of Photography Services including: wedding photography, club parties and concerts among many others. We have experienced photographers who not only have the latest camera gear and lighting equipment at our disposal, we also have years of experience.",
        highlights: ["Weddings, club parties & concerts", "Pro camera & lighting setups"],
        whatsapp_text: "Hi Tsalutec Electronic Centre, I'd like to inquire about Professional Photography Services.",
        images: ["assets/images/products/canon-eos-body.webp"]
      },
      {
        id: "Deejay",
        title: "Deejay Services",
        description:
          "Top notch Deejay services, music fit for all demographics and occasions mixed expertly in real time thus giving you a taste of quality entertainment which is the number of priority.",
        highlights: ["Live real-time mixing", "All demographics & occasions"],
        whatsapp_text: "Hi Tsalutec Electronic Centre, I'd like to inquire about Deejay Services.",
        images: ["assets/images/products/sony-a7.jpeg"]
      },
      {
        id: "Transportation",
        title: "Transportation",
        description:
          "Our mission is to provide best in class transportation services to our customer's safely and efficiently by utilizing quality personnel and resources.",
        highlights: ["Safe & efficient dispatch", "Quality personnel & resources"],
        whatsapp_text: "Hi Tsalutec Electronic Centre, I'd like to inquire about Transportation services.",
        images: ["assets/images/products/Canon 28-70mm.jpg"]
      }
    ]
  };

  let state = {
    store: { ...DEFAULT_DATA.store },
    categories: [...DEFAULT_DATA.categories],
    products: [...DEFAULT_DATA.products],
    services: [...DEFAULT_DATA.services],
    activeCategory: "All",
    searchQuery: "",
    sortBy: "featured"
  };

  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const formatKes = (val) => {
    const num = Number(val);
    return `KES ${(Number.isFinite(num) ? Math.round(num) : 0).toLocaleString("en-KE")}`;
  };

  const normalizeImagePath = (src) => {
    const clean = String(src || "").trim();
    if (!clean) return FALLBACK_IMG;
    if (/^(https?:\/\/|data:image\/)/i.test(clean)) return clean;
    const stripped = clean.replace(/^\/+/, "");
    return stripped.includes("?") ? stripped : `${stripped}?v=${BUILD_TAG}`;
  };

  const buildWhatsAppUrl = (product) => {
    const phone = String(state.store.whatsappNumber || "254701855177").replace(/\D+/g, "");
    const text = product
      ? `Hi ${state.store.brand}, I'm interested in *${product.name}* (${product.sku} — ${formatKes(product.price_kes)}). Is it currently in stock?`
      : `Hi ${state.store.brand}, I'd like to inquire about camera gear availability.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  const buildInquiryPageUrl = (product) =>
    `contact.html?item=${encodeURIComponent(`${product.name} (${product.sku} - ${formatKes(product.price_kes)})`)}`;

  const hydrateStoreMeta = () => {
    const s = state.store;
    document.querySelectorAll("[data-brand]").forEach((el) => (el.textContent = s.brand));
    document.querySelectorAll("[data-announcement]").forEach((el) => (el.textContent = s.announcement));
    document.querySelectorAll("[data-location]").forEach((el) => (el.textContent = s.location));
    document.querySelectorAll("[data-phone]").forEach((el) => (el.textContent = s.phoneDisplay));
    document.querySelectorAll("[data-hours]").forEach((el) => (el.textContent = s.hoursDisplay));
  };

  const renderProductCard = (p) => {
    const imgSrc = escapeHtml(normalizeImagePath(p.image));
    return `
      <article class="card-item">
        <a href="product.html?id=${encodeURIComponent(p.id)}" class="card-media">
          ${p.badge ? `<span class="card-tag">${escapeHtml(p.badge)}</span>` : ""}
          <img src="${imgSrc}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
        </a>
        <div class="card-top">
          <a href="product.html?id=${encodeURIComponent(p.id)}">${escapeHtml(p.name)}</a>
          <span class="card-price">${formatKes(p.price_kes)}</span>
        </div>
        <p class="card-desc">${escapeHtml(p.short_desc)}</p>
        <div class="btn-row">
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn-outline" style="flex:1;padding:10px 14px;">View Specs</a>
          <a href="${buildWhatsAppUrl(p)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="flex:1;padding:10px 14px;">WhatsApp</a>
        </div>
      </article>
    `;
  };

  const renderHome = () => {
    const catGrid = document.getElementById("category-tiles");
    if (catGrid) {
      catGrid.innerHTML = state.categories
        .map(
          (c) => `
          <a href="shop.html?category=${encodeURIComponent(c.name)}" class="cat-tile">
            <img src="${escapeHtml(normalizeImagePath(c.image))}" alt="${escapeHtml(c.title)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
            <div class="cat-tile-label">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:.08em;opacity:.8;">${escapeHtml(c.name)}</div>
              <div>${escapeHtml(c.title)}</div>
            </div>
          </a>`
        )
        .join("");
    }

    const featuredGrid = document.getElementById("home-featured");
    if (featuredGrid) {
      const featured = state.products.filter((p) => Boolean(p.featured)).slice(0, 6);
      const list = featured.length > 0 ? featured : state.products.slice(0, 6);
      featuredGrid.innerHTML = list.map(renderProductCard).join("");
    }
  };

  const renderShop = () => {
    const catalogEl = document.getElementById("shop-catalog");
    if (!catalogEl) return;

    const filterBar = document.getElementById("category-pills");
    if (filterBar) {
      const configuredCats = state.categories.map((c) => c.name).filter(Boolean);
      const productCats = state.products.map((p) => p.category).filter(Boolean);
      const catNames = ["All", ...new Set([...configuredCats, ...productCats])];

      filterBar.innerHTML = catNames
        .map(
          (cat) => `
          <button type="button" class="filter-pill ${cat.toLowerCase() === state.activeCategory.toLowerCase() ? "active" : ""}" data-cat="${escapeHtml(cat)}">
            ${escapeHtml(cat)}
          </button>`
        )
        .join("");

      filterBar.onclick = (e) => {
        const btn = e.target.closest("[data-cat]");
        if (!btn) return;
        state.activeCategory = btn.getAttribute("data-cat") || "All";
        filterBar.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderShop();
      };
    }

    let items = [...state.products];

    if (state.activeCategory !== "All") {
      items = items.filter((p) => String(p.category).toLowerCase() === state.activeCategory.toLowerCase());
    }

    if (state.searchQuery.trim() !== "") {
      const q = state.searchQuery.trim().toLowerCase();
      items = items.filter(
        (p) =>
          String(p.name).toLowerCase().includes(q) ||
          String(p.short_desc).toLowerCase().includes(q) ||
          String(p.sku).toLowerCase().includes(q) ||
          String(p.category).toLowerCase().includes(q)
      );
    }

    if (state.sortBy === "price-asc") {
      items.sort((a, b) => Number(a.price_kes) - Number(b.price_kes));
    } else if (state.sortBy === "price-desc") {
      items.sort((a, b) => Number(b.price_kes) - Number(a.price_kes));
    }

    if (items.length === 0) {
      catalogEl.innerHTML = `<p style="color:var(--text-muted);grid-column:1/-1;">No matching gear found. Try clearing your search or switching categories.</p>`;
      return;
    }

    catalogEl.innerHTML = items.map(renderProductCard).join("");
  };

  const renderProductDetail = () => {
    const container = document.getElementById("product-detail");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const rawId = params.get("id");
    const product =
      (rawId !== null ? state.products.find((p) => String(p.id) === String(rawId)) : null) ||
      state.products[0];

    if (!product) {
      container.innerHTML = `<p style="color:var(--text-muted);">Product not found. <a href="shop.html" style="text-decoration:underline;">Return to catalog</a>.</p>`;
      return;
    }

    document.title = `${product.name} — ${state.store.brand}`;
    const specs = Array.isArray(product.specs)
      ? product.specs
      : String(product.specs || "")
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean);

    const detailImg = escapeHtml(normalizeImagePath(product.image));

    container.innerHTML = `
      <div class="two-col" style="align-items:start;">
        <div class="card-media" style="aspect-ratio:4/4;margin-bottom:0;">
          ${product.badge ? `<span class="card-tag">${escapeHtml(product.badge)}</span>` : ""}
          <img src="${detailImg}" alt="${escapeHtml(product.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
        </div>
        <div>
          <p class="eyebrow">${escapeHtml(product.category)} &bull; SKU: ${escapeHtml(product.sku)}</p>
          <h1 class="section-heading" style="margin-bottom:10px;">${escapeHtml(product.name)}</h1>
          <div style="font-size:24px;font-weight:800;margin-bottom:14px;">${formatKes(product.price_kes)}</div>
          <p style="color:var(--text-muted);margin-bottom:16px;">${escapeHtml(product.short_desc)}</p>

          <h3 style="font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:var(--text-muted);">Key Specifications</h3>
          <ul class="spec-list">
            ${specs.map((s) => `<li>&bull; ${escapeHtml(s)}</li>`).join("")}
          </ul>

          <div class="btn-row">
            <a href="${buildWhatsAppUrl(product)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="flex:1;">Inquire on WhatsApp</a>
            <a href="${buildInquiryPageUrl(product)}" class="btn btn-primary" style="flex:1;">Send Store Inquiry</a>
          </div>
          <p style="font-size:12px;color:var(--text-muted);margin-top:14px;">
            Pickup at Luthuli Ave &amp; Tom Mboya St, Nairobi or same-day metro / upcountry parcel dispatch.
          </p>
        </div>
      </div>
    `;
  };

  const renderServices = () => {
    const listEl = document.getElementById("services-list");
    if (!listEl) return;

    const phone = String(state.store.whatsappNumber || "254701855177").replace(/\D+/g, "");
    const ctaEl = document.getElementById("services-whatsapp-cta");
    if (ctaEl) {
      ctaEl.href = `https://wa.me/${phone}?text=${encodeURIComponent(
        `Hi ${state.store.brand}, I'd like to book or inquire about your services.`
      )}`;
    }

    const offsets = state.services.map(() => 0);

    const draw = () => {
      listEl.innerHTML = state.services
        .map((svc, idx) => {
          const imgs = Array.isArray(svc.images) && svc.images.length > 0 ? svc.images : [FALLBACK_IMG];
          const count = imgs.length;
          const start = ((offsets[idx] % count) + count) % count;
          const visibleCount = Math.min(4, count);
          const stripImgs = Array.from({ length: visibleCount }, (_, i) => imgs[(start + i) % count]);

          const waMsg =
            svc.whatsapp_text || `Hi ${state.store.brand}, I'd like to inquire about ${svc.title}.`;
          const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(waMsg)}`;
          const inquiryUrl = `contact.html?item=${encodeURIComponent(svc.title)}`;
          const highlights = Array.isArray(svc.highlights) ? svc.highlights : [];

          return `
            <article style="border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:44px;">
              <div style="text-align:center;max-width:760px;margin:0 auto 20px;">
                <h2 style="font-size:26px;text-transform:capitalize;margin:0 0 10px;">${escapeHtml(svc.title)}</h2>
                <p style="color:var(--text-muted);margin:0 auto 14px;line-height:1.6;">${escapeHtml(svc.description)}</p>
                ${
                  highlights.length > 0
                    ? `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:16px;">
                        ${highlights
                          .map(
                            (h) =>
                              `<span style="font-size:12px;padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);color:var(--text-muted);">${escapeHtml(h)}</span>`
                          )
                          .join("")}
                      </div>`
                    : ""
                }
              </div>

              <div style="position:relative;display:grid;grid-template-columns:repeat(${visibleCount},minmax(0,1fr));gap:8px;background:#0b0b0b;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);">
                ${stripImgs
                  .map(
                    (src) => `
                    <div style="aspect-ratio:4/3;overflow:hidden;border-radius:6px;background:#161616;">
                      <img src="${escapeHtml(normalizeImagePath(src))}" alt="${escapeHtml(svc.title)}" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
                    </div>`
                  )
                  .join("")}
                ${
                  count > 1
                    ? `<button type="button" data-prev="${idx}" aria-label="Previous photos" style="position:absolute;left:14px;top:50%;transform:translateY(-50%);width:34px;height:34px;border-radius:999px;border:1px solid rgba(255,255,255,0.25);background:rgba(18,18,18,0.85);color:#fff;cursor:pointer;">&lsaquo;</button>
                       <button type="button" data-next="${idx}" aria-label="Next photos" style="position:absolute;right:14px;top:50%;transform:translateY(-50%);width:34px;height:34px;border-radius:999px;border:1px solid rgba(255,255,255,0.25);background:rgba(18,18,18,0.85);color:#fff;cursor:pointer;">&rsaquo;</button>`
                    : ""
                }
              </div>

              <div class="btn-row" style="justify-content:center;margin-top:18px;">
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="padding:10px 18px;">Inquire on WhatsApp</a>
                <a href="${inquiryUrl}" class="btn btn-outline" style="padding:10px 18px;">Book / Quote</a>
              </div>
            </article>
          `;
        })
        .join("");

      listEl.querySelectorAll("[data-prev]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-prev"));
          offsets[i] -= 1;
          draw();
        });
      });

      listEl.querySelectorAll("[data-next]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-next"));
          offsets[i] += 1;
          draw();
        });
      });
    };

    draw();
  };

  const initContactPage = () => {
    const form = document.getElementById("inquiry-form");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const item = params.get("item");
    const msgInput = document.getElementById("c-msg");
    if (item && msgInput && !msgInput.value.trim()) {
      msgInput.value = `Hi ${state.store.brand}, I'd like to confirm stock availability and best price for: ${item}.`;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("c-name")?.value.trim() || "";
      const phone = document.getElementById("c-phone")?.value.trim() || "";
      const message = msgInput?.value.trim() || "";

      const waText = `Hi ${state.store.brand},\nName: ${name}\nPhone: ${phone}\nInquiry: ${message}`;
      const waLink = `https://wa.me/${String(state.store.whatsappNumber || "254701855177").replace(/\D+/g, "")}?text=${encodeURIComponent(waText)}`;

      const ack = document.getElementById("contact-ack");
      if (ack) {
        ack.style.display = "block";
        ack.innerHTML = `Inquiry ready! <a href="${waLink}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Click here to send directly via WhatsApp &rarr;</a>`;
      }
      window.open(waLink, "_blank", "noopener,noreferrer");
    });
  };

  document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("category")) {
      state.activeCategory = params.get("category");
    }

    try {
      const res = await fetch(DATA_URL, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.store) state.store = { ...state.store, ...data.store };
      if (Array.isArray(data.categories) && data.categories.length > 0) state.categories = data.categories;
      if (Array.isArray(data.products) && data.products.length > 0) state.products = data.products;
      if (Array.isArray(data.services) && data.services.length > 0) state.services = data.services;
    } catch (err) {
      console.warn("Using fallback catalog data (serve via http://localhost to load data/products.json directly):", err);
    }

    hydrateStoreMeta();
    renderHome();
    renderShop();
    renderProductDetail();
    renderServices();
    initContactPage();

    const searchInput = document.getElementById("shop-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderShop();
      });
    }

    const sortSelect = document.getElementById("shop-sort");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        renderShop();
      });
    }
  });
})();
