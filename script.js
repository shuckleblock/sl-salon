/* ==========================================================================
   SL Salon (Round Rock, TX) — Complete Vagaro Service Menu & Interactions
   ========================================================================== */

const VAGARO_URL = 'https://www.vagaro.com/slsalon';
const VAGARO_SERVICES_URL = 'https://www.vagaro.com/slsalon/services';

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
    },
    {
      id: 'shampoo-blowout',
      name: 'Shampoo & Blowout',
      desc: 'Refreshing salon shampoo cleanse followed by a smooth, voluminous round-brush blowout finish.',
      price: 45,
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
    },
    {
      id: 'korean-down-perm',
      name: 'Korean Down Perm',
      desc: 'Targeted side-smoothing Korean perm that tames sticking-out sides and back hair for a clean, sleek silhouette.',
      price: 50,
      startingAt: false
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

let activeCategory = 'cuts';

function renderServices(category) {
  const container = document.getElementById('service-list');
  if (!container) return;

  const existingRows = container.querySelectorAll('.service-row[data-category]');
  if (existingRows.length > 0) {
    existingRows.forEach((row) => {
      const matches = row.getAttribute('data-category') === category;
      row.classList.toggle('is-hidden', !matches);
    });
    return;
  }

  const items = SERVICES_DATA[category] || [];
  container.innerHTML = items
    .map((item) => {
      const priceLabel = item.startingAt ? `$${item.price}+` : `$${item.price}`;
      const priceNote = item.startingAt ? 'Starting rate' : 'Standard rate';
      return `
        <a
          class="service-row"
          data-category="${category}"
          href="${VAGARO_SERVICES_URL}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book ${item.name} (${priceLabel}) on Vagaro"
        >
          <div>
            <h3 class="service-name">${item.name}</h3>
            <p class="service-desc">${item.desc}</p>
          </div>
          <div class="service-details">
            <div>
              <span class="service-price">${priceLabel}</span>
              <span class="service-duration">${priceNote}</span>
            </div>
            <svg class="icon service-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </div>
        </a>
      `;
    })
    .join('');
}

function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  if (!tabs.length) return;

  function activateTab(category, updateHash) {
    let matched = false;
    tabs.forEach((t) => {
      const isMatch = t.getAttribute('data-category') === category;
      if (isMatch) matched = true;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', String(isMatch));
    });
    if (!matched) return;
    activeCategory = category;
    renderServices(activeCategory);
    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${category}`);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activateTab(tab.getAttribute('data-category'), true);
    });
  });

  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  if (initialHash && SERVICES_DATA[initialHash]) {
    activateTab(initialHash, false);
  }
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  if (!lightbox || !lbImg || !lbCaption) return;

  const allItems = Array.from(document.querySelectorAll('[data-lightbox]'));
  let visibleItems = allItems;
  let currentIndex = 0;
  let lastTrigger = null;

  function getVisibleItems() {
    return allItems.filter((el) => !el.classList.contains('hidden'));
  }

  function showAt(index) {
    if (!visibleItems.length) return;
    currentIndex = (index + visibleItems.length) % visibleItems.length;
    const el = visibleItems[currentIndex];
    const img = el.querySelector('img');
    if (!img) return;
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    if (img.naturalWidth && img.naturalHeight) {
      lbImg.width = img.naturalWidth;
      lbImg.height = img.naturalHeight;
    }
    lbCaption.textContent = el.getAttribute('data-caption') || '';
    if (lbCounter) {
      lbCounter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
    }
    const multi = visibleItems.length > 1;
    if (lbPrev) lbPrev.hidden = !multi;
    if (lbNext) lbNext.hidden = !multi;
  }

  allItems.forEach((el) => {
    const trigger = el.querySelector('.portfolio-trigger') || el;
    trigger.addEventListener('click', () => {
      visibleItems = getVisibleItems();
      const idx = visibleItems.indexOf(el);
      if (idx === -1) return;
      lastTrigger = trigger;
      showAt(idx);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      lbClose?.focus();
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', () => showAt(currentIndex - 1));
  lbNext?.addEventListener('click', () => showAt(currentIndex + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showAt(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showAt(currentIndex + 1);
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
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('in-view'));
    return;
  }

  document.documentElement.classList.add('js-ready');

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

  const validFilters = new Set(Array.from(buttons, (b) => b.getAttribute('data-filter')));

  function cardMatches(card, filter) {
    if (filter === 'all') return true;
    const cats = (card.getAttribute('data-category') || '').trim().split(/\s+/);
    return cats.includes(filter);
  }

  buttons.forEach((btn) => {
    const filter = btn.getAttribute('data-filter');
    const countEl = btn.querySelector('.filter-count');
    if (countEl) {
      let count = 0;
      cards.forEach((card) => {
        if (cardMatches(card, filter)) count += 1;
      });
      countEl.textContent = String(count);
    }
  });

  function applyFilter(filter, updateHash) {
    if (!validFilters.has(filter)) return;
    buttons.forEach((b) => {
      const active = b.getAttribute('data-filter') === filter;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    cards.forEach((card) => {
      if (cardMatches(card, filter)) {
        card.classList.remove('hidden');
        card.classList.add('in-view');
      } else {
        card.classList.add('hidden');
      }
    });

    if (updateHash && window.history && window.history.replaceState) {
      const nextUrl = filter === 'all' ? window.location.pathname : `#${filter}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.getAttribute('data-filter'), true);
    });
  });

  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  if (initialHash && validFilters.has(initialHash)) {
    applyFilter(initialHash, false);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndMobile();
  initTabs();
  renderServices(activeCategory);
  initBeforeAfterSlider();
  initGalleryFilters();
  initLightbox();
  initScrollReveal();
});
