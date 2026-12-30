/* ==========================================================================
   MSAA Constructions — Modular Site Configuration & Interactions
   Update SITE_CONFIG, PORTFOLIO_ITEMS, or BRANCH_LOCATIONS below to easily
   customize phone numbers, add new projects, or add future branch offices.
   ========================================================================== */

const SITE_CONFIG = {
  companyName: "MSAA Constructions",
  whatsappUsername: "@er.amitkumar12",
  // Optional later: paste a WhatsApp Business short link (e.g., https://wa.me/message/XXXX)
  // to open WhatsApp directly without exposing your phone number.
  whatsappDirectUrl: "",
  linkedInUrl: "https://linkedin.com",
  portfolio3DUrl: "https://msaaprojects1211.github.io/amit-portfolio/"
};

let latestInquiryText = "";

/* Portfolio Gallery Items — Add new objects to expand the gallery */
const PORTFOLIO_ITEMS = [
  {
    id: "real-residential-commercial-g2",
    title: "Residential-cum-Commercial Building (G+2)",
    category: "Completed Buildings",
    location: "Jharkhand",
    area: "Specs on request",
    image: "assets/project-real-3.jpg",
    serviceTag: "Residential & Commercial Building Construction",
    description:
      "Multi-story residential and ground-floor retail complex featuring curved balconies with stainless steel railings, shuttered commercial frontage, boundary wall, and decorative gatework."
  },
  {
    id: "real-g2-classical-residence",
    title: "G+2 Classical Residence & Balcony Frame",
    category: "Completed Buildings",
    location: "Jharkhand",
    area: "Specs on request",
    image: "assets/project-real-1.jpg",
    imagePosition: "center 30%",
    serviceTag: "Residential & Commercial Building Construction",
    description:
      "Three-story RCC residential building showcasing curved projecting balconies, ornate classical pediments, sloped veranda roof canopy, and rooftop pergola framing."
  },
  {
    id: "real-tiled-multistory-home",
    title: "Multi-Story Home with Designer Tile Facade",
    category: "Completed Buildings",
    location: "Jharkhand",
    area: "Specs on request",
    image: "assets/project-real-2.jpg",
    imagePosition: "center 28%",
    serviceTag: "Residential & Commercial Building Construction",
    description:
      "Completed multi-story family home featuring vertical patterned exterior cladding tiles, stainless steel balcony railings, sloped terracotta-accented roof trims, and exterior wall painting."
  },
  {
    id: "real-independent-compound-residence",
    title: "Independent Residence & Compound Wall",
    category: "Completed Buildings",
    location: "Jharkhand",
    area: "Specs on request",
    image: "assets/project-real-6.jpg",
    serviceTag: "Residential & Commercial Building Construction",
    description:
      "Spacious independent home featuring curved boundary wall architecture, tiled rooftop trims, spacious upper terrace balcony, decorative steel entrance gate, and covered garage access."
  },
  {
    id: "real-temple-day-view",
    title: "Traditional Temple (Mandir) — Day View",
    category: "Completed Buildings",
    location: "Jharkhand",
    area: "Specs on request",
    image: "assets/project-real-4.jpg",
    imagePosition: "center 20%",
    serviceTag: "Residential & Commercial Building Construction",
    description:
      "Two-level traditional temple structure featuring ornate red-and-gold parapet frieze work, carved shikhara domes, elevated steel-railed congregation veranda, and dual side staircases."
  },
  {
    id: "real-temple-evening-view",
    title: "Traditional Temple (Mandir) — Evening Lighting",
    category: "Completed Buildings",
    location: "Jharkhand",
    area: "Specs on request",
    image: "assets/project-real-5.jpg",
    imagePosition: "center 24%",
    serviceTag: "Complete Electrical Work",
    description:
      "Evening view of the completed temple complex showcasing decorative architectural illumination, elevated sanctum halls, dual staircases, and stainless steel safety railings."
  },
  {
    id: "render-navy-villa-collage",
    title: "Contemporary Navy Villa 3D Elevation (Multi-Angle)",
    category: "2D/3D Plans",
    location: "3D Visualization",
    area: "Specs on request",
    image: "assets/render-navy-villa-collage.jpg",
    imagePosition: "center",
    serviceTag: "Interior & Exterior 3D Design",
    description:
      "Multi-angle 3D architectural visualization of a contemporary G+2 villa featuring deep navy facade paneling, CNC laser-cut jali screen, warm backlit vertical louvers, frameless glass terrace railings, covered car porch, and sloped tiled roof."
  },
  {
    id: "render-arch-duplex-dusk",
    title: "Curved Arch Duplex 3D Elevation — Dusk View",
    category: "2D/3D Plans",
    location: "3D Visualization",
    area: "Specs on request",
    image: "assets/render-arch-duplex-dusk.jpg",
    imagePosition: "center 40%",
    serviceTag: "Interior & Exterior 3D Design",
    description:
      "Custom dusk 3D architectural exterior render featuring a full-height arched glass stairwell, rounded cantilevered balconies, recessed warm soffit LED lighting, and landscaped planter entry."
  },
  {
    id: "render-arch-duplex-day",
    title: "Curved Arch Duplex 3D Elevation — Daylight View",
    category: "2D/3D Plans",
    location: "3D Visualization",
    area: "Specs on request",
    image: "assets/render-arch-duplex-day.jpg",
    imagePosition: "center 40%",
    serviceTag: "Interior & Exterior 3D Design",
    description:
      "Golden-hour daylight exterior visualization highlighting smooth curved stucco geometry, dual stepped entry ramps, dark frame trims, rooftop planters, and warm interior glazing."
  },
  {
    id: "render-reception-lounge",
    title: "Commercial Reception & Media Lounge 3D Design",
    category: "Interiors",
    location: "3D Interior Design",
    area: "Specs on request",
    image: "assets/render-reception-lounge.jpg",
    serviceTag: "Interior & Exterior 3D Design",
    description:
      "Multi-angle 3D interior visualization featuring vertical walnut slat paneling, sculpted reception counter, dual wall-mounted display units, ceiling timber louvers, track spotlights, and modern ring chandelier."
  },
  {
    id: "render-expo-booth",
    title: "Exhibition Kiosk & Brand Stall 3D Visualization",
    category: "Interiors",
    location: "3D Commercial Design",
    area: "Specs on request",
    image: "assets/render-expo-booth.jpg",
    serviceTag: "Exhibition Stall / Booth 3D Designing",
    description:
      "Multi-view 3D commercial stall and activation booth design featuring bold high-contrast graphics, custom sampling counter, tabletop display standees, and modern bar seating layout."
  },
  {
    id: "3d-duplex-elevation",
    title: "Modern Duplex Exterior 3D Visualization",
    category: "2D/3D Plans",
    location: "Ranchi, Jharkhand",
    area: "2,650 sq. ft.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=82",
    serviceTag: "Interior & Exterior 3D Design",
    description:
      "Photorealistic daytime architectural 3D render highlighting dramatic cantilevered slabs, recessed warm LED cove strips, covered car porch, and balanced stone-timber textures."
  },
  {
    id: "2d-floor-plan-layout",
    title: "Vastu-Aligned 2D Floor Plan & Blueprint",
    category: "2D/3D Plans",
    location: "Dumka, Jharkhand",
    area: "1,850 sq. ft.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=82",
    serviceTag: "Construction & Architectural Consultancy",
    description:
      "Precision CAD architectural layout optimizing natural ventilation, structural column alignment, furniture clearance, and efficient circulation tailored to a 35x53 ft urban plot."
  },
  {
    id: "luxury-living-ceiling",
    title: "Living Room & Designer False Ceiling",
    category: "Interiors",
    location: "Deoghar, Jharkhand",
    area: "1,200 sq. ft.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82",
    serviceTag: "Modern False Ceiling Design",
    description:
      "Modern multi-layer gypsum false ceiling with warm cove LED lighting, marble flooring, custom walnut paneling, and coordinated interior wall emulsion finishes."
  },
  {
    id: "modular-kitchen-dining",
    title: "Navy & Oak Modular Kitchen Suite",
    category: "Interiors",
    location: "Madhupur, Jharkhand",
    area: "680 sq. ft.",
    image: "https://images.unsplash.com/photo-1565183928294-7063f23ce0f8?auto=format&fit=crop&w=1000&q=82",
    serviceTag: "Interior & Exterior 3D Design",
    description:
      "Ergonomic open kitchen and dining design blending matte deep navy cabinetry, warm oak overhead units, quartz countertops, concealed plumbing, and warm task lighting."
  }
];

/* Modular Branches Array — To add a new branch, simply append an object here */
const BRANCH_LOCATIONS = [
  {
    id: "deoghar-hq",
    badge: "Head Office",
    badgeType: "head",
    name: "Deoghar, Jharkhand",
    address: "MSAA Constructions Head Office, Deoghar, Jharkhand, India",
    hours: "Mon – Sat: 9:30 AM – 7:00 PM",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=24.485179,86.694785+(MSAA+Constructions+Head+Office)&t=&z=14&ie=UTF8&iwloc=B&output=embed",
    directionsUrl: "https://maps.app.goo.gl/vvGE4wNtr4T2gTPM8",
    active: true
  },
  {
    id: "ranchi-expansion",
    badge: "Upcoming Branch",
    badgeType: "expansion",
    name: "Ranchi Region (Project Consultations)",
    address: "Serving residential & commercial projects across Ranchi — dedicated branch opening soon.",
    hours: "Available by appointment via Head Office",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Ranchi,+Jharkhand,+India&t=&z=12&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Ranchi,+Jharkhand,+India",
    active: false
  },
  {
    id: "dumka-expansion",
    badge: "Future Branch Slot",
    badgeType: "expansion",
    name: "Dumka & Santhal Pargana",
    address: "Modular service slot ready for new branch address, phone & embedded map pin as we expand.",
    hours: "On-site visits scheduled on request",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Dumka,+Jharkhand,+India&t=&z=12&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Dumka,+Jharkhand,+India",
    active: false
  }
];

/* ==========================================================================
   DOM Initialization
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initIntroSplash();
  initDynamicYear();
  initHeaderAndMobileNav();
  initLogoTouchAnimation();
  initPortfolio();
  initBranches();
  initServiceQuickSelect();
  initQuoteForm();
  initWhatsAppModal();
  initScrollReveal();
});

/* Full-screen intro splash reusing the exact logo trace animation on open */
function initIntroSplash() {
  const splash = document.getElementById("introSplash");
  const introBrand = document.getElementById("introBrand");
  const skipBtn = document.getElementById("introSkipBtn");

  if (!splash) return;

  let dismissed = false;
  const dismissSplash = () => {
    if (dismissed) return;
    dismissed = true;
    splash.classList.add("is-leaving");
    document.body.classList.remove("intro-active");
    if (introBrand) introBrand.classList.remove("is-animating");
    setTimeout(() => {
      splash.remove();
    }, 700);
  };

  // Force clean restart from 0% on paint so the full 2.2s trace sequence is always visible
  if (introBrand) {
    introBrand.classList.remove("is-animating");
    requestAnimationFrame(() => {
      void introBrand.offsetWidth;
      introBrand.classList.add("is-animating");
    });
  }

  // 2.2s reference trace animation + 0.9s crisp full-logo pause before revealing site
  const autoTimer = setTimeout(dismissSplash, 3100);

  if (skipBtn) {
    skipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      clearTimeout(autoTimer);
      dismissSplash();
    });
  }

  splash.addEventListener("click", () => {
    clearTimeout(autoTimer);
    dismissSplash();
  });
}

/* Reference-inspired logo trace animation triggered ONLY on hover/touch/click */
function initLogoTouchAnimation() {
  const brands = document.querySelectorAll(".brand");
  const DURATION_MS = 2250;

  brands.forEach((brand) => {
    let timerId = null;

    const triggerAnimation = () => {
      if (brand.classList.contains("is-animating")) return;
      brand.classList.add("is-animating");
      clearTimeout(timerId);
      timerId = setTimeout(() => {
        brand.classList.remove("is-animating");
      }, DURATION_MS);
    };

    brand.addEventListener("mouseenter", triggerAnimation);
    brand.addEventListener("pointerdown", triggerAnimation);
    brand.addEventListener("focus", triggerAnimation);
  });
}

function initDynamicYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* Header scroll elevation, active nav highlight, and mobile drawer */
function initHeaderAndMobileNav() {
  const header = document.getElementById("siteHeader");
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const closeMobileMenu = () => {
    mobileNav.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
  };

  menuBtn.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuBtn.classList.toggle("open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileNav.setAttribute("aria-hidden", String(!isOpen));
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Active nav highlight on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a[href^='#']:not(.nav-cta)");

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((sec) => spyObserver.observe(sec));
}

/* ==========================================================================
   Portfolio Filterable Gallery & Lightbox
   ========================================================================== */
function initPortfolio() {
  const grid = document.getElementById("portfolioGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const lightbox = document.getElementById("projectLightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxQuoteBtn = document.getElementById("lightboxQuoteBtn");

  let activeLightboxService = "";

  const renderProjects = (category) => {
    const filtered =
      category === "All"
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === category);

    grid.innerHTML = filtered
      .map(
        (item) => `
      <article class="project-card" tabindex="0" role="button" aria-label="View details for ${item.title}" data-id="${item.id}">
        <div class="project-media">
          <img src="${item.image}" alt="${item.title} - ${item.location}" loading="lazy" style="object-position: ${item.imagePosition || "center"}" />
          <span class="project-badge">${item.category}</span>
          <span class="project-zoom-hint" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 3 21 3 21 9"></polyline>
              <polyline points="9 21 3 21 3 15"></polyline>
              <line x1="21" y1="3" x2="14" y2="10"></line>
              <line x1="3" y1="21" x2="10" y2="14"></line>
            </svg>
          </span>
        </div>
        <div class="project-body">
          <h3>${item.title}</h3>
          <div class="project-meta">
            <span class="project-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              ${item.location}
            </span>
            <span class="project-area">${item.area}</span>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const openHandler = () => {
        const project = PORTFOLIO_ITEMS.find((p) => p.id === card.dataset.id);
        if (project) openLightbox(project);
      };
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });
  };

  const openLightbox = (project) => {
    document.getElementById("lightboxImg").src = project.image;
    document.getElementById("lightboxImg").alt = project.title;
    document.getElementById("lightboxCategory").textContent = project.category;
    document.getElementById("lightboxTitle").textContent = project.title;
    document.getElementById("lightboxLocation").textContent = `Location: ${project.location}`;
    document.getElementById("lightboxArea").textContent = `Area: ${project.area}`;
    document.getElementById("lightboxDesc").textContent = project.description;
    activeLightboxService = project.serviceTag || "";

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxBackdrop.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  lightboxQuoteBtn.addEventListener("click", () => {
    closeLightbox();
    selectServiceAndScroll(activeLightboxService);
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects("All");
}

/* ==========================================================================
   Modular Branches & Interactive Map Switcher
   ========================================================================== */
function initBranches() {
  const branchesGrid = document.getElementById("branchesGrid");
  const mapFrame = document.getElementById("branchMapFrame");
  const activeMapTitle = document.getElementById("activeMapTitle");
  const directionsBtn = document.getElementById("activeMapDirectionsBtn");

  if (!branchesGrid) return;

  branchesGrid.innerHTML = BRANCH_LOCATIONS.map(
    (branch, index) => `
    <article class="branch-card ${branch.badgeType === "head" ? "is-head-office" : "is-upcoming"} ${index === 0 ? "is-active" : ""}" data-branch-id="${branch.id}">
      <div class="branch-card-top">
        <span class="branch-tag ${branch.badgeType}">${branch.badge}</span>
      </div>
      <h3>${branch.name}</h3>
      <p class="branch-address">${branch.address}</p>
      <p class="branch-hours">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
        ${branch.hours}
      </p>
      <div class="branch-actions">
        ${
          branch.badgeType === "head"
            ? `<a href="${branch.directionsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-navy btn-sm">
                Get Directions
              </a>`
            : `<button type="button" class="btn btn-outline-navy btn-sm preview-map-btn" data-branch-id="${branch.id}">
                Preview Area on Map
              </button>`
        }
      </div>
    </article>`
  ).join("");

  branchesGrid.querySelectorAll(".branch-card").forEach((card) => {
    const activateBranch = () => {
      const branch = BRANCH_LOCATIONS.find((b) => b.id === card.dataset.branchId);
      if (!branch) return;
      branchesGrid.querySelectorAll(".branch-card").forEach((c) => c.classList.remove("is-active"));
      card.classList.add("is-active");
      mapFrame.src = branch.mapEmbedUrl;
      activeMapTitle.textContent = `${branch.badge} — ${branch.name}`;
      directionsBtn.href = branch.directionsUrl;
    };

    const previewBtn = card.querySelector(".preview-map-btn");
    if (previewBtn) {
      previewBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        activateBranch();
      });
    }
    card.addEventListener("click", (e) => {
      if (!e.target.closest("a")) activateBranch();
    });
  });
}

/* ==========================================================================
   Service Card → Contact Form Quick Select
   ========================================================================== */
function selectServiceAndScroll(serviceName) {
  const select = document.getElementById("serviceNeeded");
  const contactSection = document.getElementById("contact");

  if (select && serviceName) {
    const matched = Array.from(select.options).find((opt) => opt.value === serviceName);
    if (matched) select.value = serviceName;
  }

  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const nameInput = document.getElementById("clientName");
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 550);
  }
}

function initServiceQuickSelect() {
  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectServiceAndScroll(btn.dataset.selectService);
    });
  });
}

/* ==========================================================================
   Lead Generation Form Validation & WhatsApp Follow-Up
   ========================================================================== */
function initQuoteForm() {
  const form = document.getElementById("quoteForm");
  const successBox = document.getElementById("formSuccess");
  const summaryEl = document.getElementById("formSuccessSummary");
  const waSendBtn = document.getElementById("whatsappSendBtn");
  const resetBtn = document.getElementById("resetFormBtn");

  if (!form) return;

  const setError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (err) err.textContent = message;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const plotSize = document.getElementById("plotSize").value.trim();
    const service = document.getElementById("serviceNeeded").value;

    let valid = true;

    if (name.length < 2) {
      setError("clientName", "nameError", "Please enter your full name.");
      valid = false;
    } else {
      setError("clientName", "nameError", "");
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      setError("clientPhone", "phoneError", "Please enter a valid 10-digit phone number.");
      valid = false;
    } else {
      setError("clientPhone", "phoneError", "");
    }

    if (plotSize.length < 2) {
      setError("plotSize", "plotError", "Please enter your approximate plot size.");
      valid = false;
    } else {
      setError("plotSize", "plotError", "");
    }

    if (!service) {
      setError("serviceNeeded", "serviceError", "Please select a service.");
      valid = false;
    } else {
      setError("serviceNeeded", "serviceError", "");
    }

    if (!valid) return;

    summaryEl.textContent = `We received your inquiry for "${service}" (Plot Size: ${plotSize}) from ${name} (${phone}). Tap below to copy our WhatsApp username (${SITE_CONFIG.whatsappUsername}) and your estimate message.`;

    latestInquiryText = `Hello ${SITE_CONFIG.companyName}!\n\nI would like to request a Free Estimate:\n• Name: ${name}\n• Phone: ${phone}\n• Plot Size: ${plotSize}\n• Service Needed: ${service}`;

    form.hidden = true;
    successBox.hidden = false;
  });

  // Clear field errors on input
  ["clientName", "clientPhone", "plotSize", "serviceNeeded"].forEach((id) => {
    const el = document.getElementById(id);
    const errMap = {
      clientName: "nameError",
      clientPhone: "phoneError",
      plotSize: "plotError",
      serviceNeeded: "serviceError"
    };
    if (el) {
      el.addEventListener("input", () => setError(id, errMap[id], ""));
      el.addEventListener("change", () => setError(id, errMap[id], ""));
    }
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    successBox.hidden = true;
  });
}

/* ==========================================================================
   WhatsApp Username Connect Modal (Mobile & Desktop Safe — Zero Broken Links)
   ========================================================================== */
function copyTextSafe(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
  } catch (e) {
    /* ignore */
  }
  document.body.removeChild(ta);
}

function initWhatsAppModal() {
  const modal = document.getElementById("waConnectModal");
  const backdrop = document.getElementById("waModalBackdrop");
  const closeBtn = document.getElementById("waModalClose");
  const usernameEl = document.getElementById("waUsernameDisplay");
  const copyUserBtn = document.getElementById("copyWaUsernameBtn");
  const copyCloseBtn = document.getElementById("copyAndCloseWaBtn");
  const inquiryWrap = document.getElementById("waInquiryWrap");
  const inquiryPreview = document.getElementById("waInquiryPreview");
  const copyInquiryBtn = document.getElementById("copyWaInquiryBtn");

  if (!modal) return;

  usernameEl.textContent = SITE_CONFIG.whatsappUsername;

  const openModal = (showInquiry) => {
    if (SITE_CONFIG.whatsappDirectUrl) {
      window.open(SITE_CONFIG.whatsappDirectUrl, "_blank", "noopener,noreferrer");
      return;
    }

    if (showInquiry && latestInquiryText) {
      inquiryPreview.textContent = latestInquiryText;
      inquiryWrap.hidden = false;
    } else {
      inquiryWrap.hidden = true;
    }

    copyUserBtn.textContent = "Copy";
    if (copyInquiryBtn) copyInquiryBtn.textContent = "Copy Estimate Message";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-wa-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.useInquiry === "true");
    });
  });

  copyUserBtn.addEventListener("click", () => {
    copyTextSafe(SITE_CONFIG.whatsappUsername).then(() => {
      copyUserBtn.textContent = "Copied!";
      setTimeout(() => {
        copyUserBtn.textContent = "Copy";
      }, 1800);
    });
  });

  if (copyInquiryBtn) {
    copyInquiryBtn.addEventListener("click", () => {
      copyTextSafe(latestInquiryText).then(() => {
        copyInquiryBtn.textContent = "Message Copied!";
        setTimeout(() => {
          copyInquiryBtn.textContent = "Copy Estimate Message";
        }, 1800);
      });
    });
  }

  copyCloseBtn.addEventListener("click", () => {
    copyTextSafe(SITE_CONFIG.whatsappUsername).then(() => {
      copyCloseBtn.textContent = "Copied @er.amitkumar12!";
      setTimeout(() => {
        copyCloseBtn.textContent = "Copy Username & Close";
        closeModal();
      }, 900);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

/* ==========================================================================
   Scroll Reveal Animations
   ========================================================================== */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}
