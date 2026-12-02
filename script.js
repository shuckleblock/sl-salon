/* ==========================================================================
   SL Salon (Round Rock, TX) — Complete Vagaro Service Menu & Interactions
   ========================================================================== */

const VAGARO_URL = 'https://www.vagaro.com/slsalon';

const ICON_PLUS =
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
const ICON_CHECK =
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

const SERVICES_DATA = {
  cuts: [
    {
      id: 'womens-haircut',
      name: "Women's Haircut",
      desc: 'A tailored haircut shaped by Song to suit your hair texture and daily routine. Final pricing varies by length and density.',
      price: 45,
      startingAt: false
    },
    {
      id: 'womens-long-layer',
      name: "Women's Long Layer Cut",
      desc: 'Soft long layers that add natural movement and shape while keeping your overall length.',
      price: 55,
      startingAt: false
    },
    {
      id: 'haircut-shampoo',
      name: 'Haircut & Shampoo',
      desc: "Customized women's haircut paired with a salon shampoo cleanse and finish.",
      price: 60,
      startingAt: true
    },
    {
      id: 'mens-haircut',
      name: "Men's Haircut",
      desc: 'Tailored haircut shaped for your natural texture and growth pattern. Shampoo included.',
      price: 35,
      startingAt: false
    },
    {
      id: 'girls-haircut',
      name: "Girl's Haircut",
      desc: 'Age-appropriate haircut shaped comfortably in a calm, kid-friendly studio.',
      price: 35,
      startingAt: false
    },
    {
      id: 'boys-haircut',
      name: "Boy's Haircut",
      desc: "Customized children's haircut tailored to fit your child's hair type and style.",
      price: 30,
      startingAt: false
    }
  ],
  perms: [
    {
      id: 'digital-perm',
      name: 'Digital Perm',
      desc: 'Thermal wave shaping using Korean and Japanese techniques for soft, lasting curls.',
      price: 200,
      startingAt: true
    },
    {
      id: 'japanese-magic-straight',
      name: 'Japanese Magic Straightening',
      desc: 'Thermal reconditioning that smooths and straightens hair for a sleek, frizz-free finish.',
      price: 200,
      startingAt: false
    },
    {
      id: 'perm',
      name: 'Perm',
      desc: 'Classic wave and curl shaping to add natural body, movement, and volume.',
      price: 120,
      startingAt: true
    },
    {
      id: 'perm-haircut',
      name: 'Perm & Haircut',
      desc: 'Full customized perm service paired with a haircut to frame your new texture.',
      price: 140,
      startingAt: true
    },
    {
      id: 'spiral-perm',
      name: 'Spiral Perm',
      desc: 'Vertical-direction perm crafted for defined, cascading spiral curls with bounce.',
      price: 200,
      startingAt: true
    },
    {
      id: 'roll-straightening',
      name: 'Roll Straightening',
      desc: 'Body perm technique that adds a soft natural bend and volume at the ends.',
      price: 130,
      startingAt: true
    },
    {
      id: 'mens-perm-haircut',
      name: "Men's Perm & Haircut",
      desc: 'Korean-style texture, soft wave, and volume paired with a customized haircut.',
      price: 100,
      startingAt: true
    },
    {
      id: 'bang-perm',
      name: 'Bang Perm',
      desc: 'Gentle fringe shaping for an airy sweep that holds its curve day to day.',
      price: 50,
      startingAt: true
    }
  ],
  treatments: [
    {
      id: 'keratin-japanese-magic',
      name: 'Keratin & Japanese Magic Straightening',
      desc: 'Two-step smoothing treatment: Japanese Magic Straightening followed by a nourishing keratin infusion.',
      price: 350,
      startingAt: true
    },
    {
      id: 'keratin-treatment',
      name: 'Keratin Treatment',
      desc: 'Relaxes and seals the hair cuticle with keratin to reduce frizz and restore shine.',
      price: 200,
      startingAt: true
    }
  ],
  color: [
    {
      id: 'color',
      name: 'All-Over Color',
      desc: 'Permanent or semi-permanent color formulated for rich tone or full grey coverage.',
      price: 120,
      startingAt: true
    },
    {
      id: 'color-haircut',
      name: 'Color & Haircut',
      desc: 'All-over permanent or semi-permanent color paired with a customized haircut.',
      price: 140,
      startingAt: true
    },
    {
      id: 'touch-up',
      name: 'Root Touch Up',
      desc: 'Targeted root color application to blend regrowth and maintain even depth.',
      price: 100,
      startingAt: true
    },
    {
      id: 'touch-up-haircut',
      name: 'Touch Up & Haircut',
      desc: 'Root color refresh paired with a customized salon haircut.',
      price: 100,
      startingAt: true
    },
    {
      id: 'hair-manicure',
      name: 'Hair Manicure',
      desc: 'Translucent Korean gloss treatment that coats hair with gentle tone and shine.',
      price: 100,
      startingAt: true
    },
    {
      id: 'mens-color-haircut',
      name: "Men's Color & Haircut",
      desc: "Natural grey blending or custom tone paired with a tailored men's haircut.",
      price: 80,
      startingAt: true
    },
    {
      id: 'color-partial-highlight',
      name: 'Color & Partial Highlight',
      desc: 'All-over color paired with partial highlights covering roughly half the head.',
      price: 160,
      startingAt: true
    },
    {
      id: 'color-partial-highlight-cut',
      name: 'Color, Partial Highlight & Haircut',
      desc: 'All-over color with partial highlights covering roughly half the head plus a haircut.',
      price: 180,
      startingAt: true
    },
    {
      id: 'color-full-highlight',
      name: 'Color & Full Highlight',
      desc: 'All-over color paired with full dimensional highlights and shadow-root blending.',
      price: 230,
      startingAt: true
    },
    {
      id: 'color-full-highlight-cut',
      name: 'Color, Full Highlight & Haircut',
      desc: 'All-over color with full dimensional highlights finished with a customized haircut.',
      price: 250,
      startingAt: true
    },
    {
      id: 'color-correction',
      name: 'Color Correction',
      desc: 'Custom corrective color formulation to rebalance uneven tones and restore consistency.',
      price: 120,
      startingAt: true
    }
  ],
  highlights: [
    {
      id: 'partial-highlight',
      name: 'Partial Highlight',
      desc: 'Placed foils to add natural brightness around the crown and face.',
      price: 100,
      startingAt: true
    },
    {
      id: 'full-highlight',
      name: 'Full Highlight',
      desc: 'Full dimensional foil work for even contrast and brightening throughout.',
      price: 160,
      startingAt: true
    },
    {
      id: 'highlight-haircut',
      name: 'Highlight & Haircut',
      desc: 'Full dimensional highlights paired with a customized salon haircut.',
      price: 180,
      startingAt: true
    }
  ]
};

const STORAGE_KEY = 'sl_salon_selected_services';
const selectedIds = new Set();
let activeCategory = 'cuts';

function loadSelectedServices() {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      sessionStorage.getItem(STORAGE_KEY) ||
      '[]';
    const saved = JSON.parse(raw);
    if (Array.isArray(saved)) {
      saved.forEach((id) => {
        if (findServiceById(id)) selectedIds.add(id);
      });
    }
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

function saveSelectedServices() {
  const payload = JSON.stringify([...selectedIds]);
  try {
    localStorage.setItem(STORAGE_KEY, payload);
  } catch {
    // Ignore storage errors
  }
  try {
    sessionStorage.setItem(STORAGE_KEY, payload);
  } catch {
    // Ignore storage errors
  }
}

function findServiceById(id) {
  for (const list of Object.values(SERVICES_DATA)) {
    const found = list.find((s) => s.id === id);
    if (found) return found;
  }
  return null;
}

function renderServices(category) {
  const container = document.getElementById('service-list');
  if (!container) return;

  const items = SERVICES_DATA[category] || [];
  container.innerHTML = items
    .map((item) => {
      const isSelected = selectedIds.has(item.id);
      const priceLabel = item.startingAt ? `$${item.price}+` : `$${item.price}`;
      const priceNote = item.startingAt ? 'Starting rate' : 'Standard rate';
      return `
        <article class="service-row ${isSelected ? 'selected' : ''}">
          <div>
            <h3 class="service-name">${item.name}</h3>
            <p class="service-desc">${item.desc}</p>
          </div>
          <div class="service-meta">
            <div class="service-details">
              <span class="service-price">${priceLabel}</span>
              <span class="service-duration">${priceNote}</span>
            </div>
            <button
              type="button"
              class="service-select-btn ${isSelected ? 'selected' : ''}"
              data-service-id="${item.id}"
              aria-pressed="${isSelected}"
            >
              ${isSelected ? `${ICON_CHECK} Added` : `${ICON_PLUS} Add`}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('.service-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-service-id');
      if (selectedIds.has(id)) {
        selectedIds.delete(id);
      } else {
        selectedIds.add(id);
      }
      saveSelectedServices();
      renderServices(activeCategory);
      updateVisitBar();
    });
  });
}

function updateVisitBar() {
  const bar = document.getElementById('visit-bar');
  const stats = document.getElementById('visit-bar-stats');
  if (!bar || !stats) return;

  if (selectedIds.size === 0) {
    bar.classList.remove('visible');
    bar.setAttribute('aria-hidden', 'true');
    bar.inert = true;
    stats.textContent = '';
    return;
  }

  let totalPrice = 0;
  let hasStarting = false;
  selectedIds.forEach((id) => {
    const svc = findServiceById(id);
    if (svc) {
      totalPrice += svc.price;
      if (svc.startingAt) hasStarting = true;
    }
  });

  const label = selectedIds.size === 1 ? '1 service' : `${selectedIds.size} services`;
  const prefix = hasStarting ? 'Starting at ' : 'Est. ';
  stats.textContent = `${label} · ${prefix}$${totalPrice}`;
  bar.setAttribute('aria-hidden', 'false');
  bar.inert = false;
  bar.classList.add('visible');
}

function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeCategory = tab.getAttribute('data-category');
      renderServices(activeCategory);
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');
  if (!lightbox || !lbImg || !lbCaption) return;

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const img = el.querySelector('img');
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = el.getAttribute('data-caption') || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  lbClose?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
}

function initHeaderAndMobile() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 20) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
    },
    { passive: true }
  );

  toggle?.addEventListener('click', () => {
    const isOpen = drawer?.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });

  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });
}

function initScrollReveal() {
  const nodes = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '0px 0px 80px 0px' }
  );

  nodes.forEach((n) => observer.observe(n));
}

function initBeforeAfterSlider() {
  const range = document.getElementById('ba-range');
  const beforeLayer = document.getElementById('ba-before-layer');
  const divider = document.getElementById('ba-divider');
  const handle = document.getElementById('ba-handle');
  if (!range || !beforeLayer || !divider || !handle) return;

  function update(val) {
    const pct = Math.max(0, Math.min(100, Number(val)));
    beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    divider.style.left = `${pct}%`;
    handle.style.left = `${pct}%`;
  }

  range.addEventListener('input', (e) => update(e.target.value));
  update(range.value);
}

function initGalleryFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      cards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadSelectedServices();
  initHeaderAndMobile();
  initTabs();
  renderServices(activeCategory);
  updateVisitBar();
  initBeforeAfterSlider();
  initGalleryFilters();
  initLightbox();
  initScrollReveal();

  document.getElementById('visit-clear-btn')?.addEventListener('click', () => {
    selectedIds.clear();
    saveSelectedServices();
    renderServices(activeCategory);
    updateVisitBar();
  });
});
