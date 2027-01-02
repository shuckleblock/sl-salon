/* ==========================================================================
   SL Salon (Round Rock, TX) — Complete Vagaro Service Menu & Interactions
   ========================================================================== */

const BOOKING_URL = 'book.html';

/* Square Appointments config */
const SQUARE_CONFIG = {
  // Default "All services" widget URL
  widgetScriptUrl: 'https://square.site/appointments/buyer/widget/afz09nqvbrr6gu/LFPT19E920Q14.js',
  // Category-filtered Advanced Widgets from Square Dashboard → Appointments → Online Booking → Advanced widget
  // Paste each category's script src URL here to automatically enable the filter tabs on book.html:
  categoryWidgets: {
    all: 'https://square.site/appointments/buyer/widget/afz09nqvbrr6gu/LFPT19E920Q14.js',
    cuts: 'https://app.squareup.com/appointments/buyer/widget/03wl86neec2a54/LFPT19E920Q14.js',
    perms: 'https://app.squareup.com/appointments/buyer/widget/bhhn6n9ahf9una/LFPT19E920Q14.js',
    treatments: 'https://app.squareup.com/appointments/buyer/widget/bel3jpvnzp9rjz/LFPT19E920Q14.js',
    color: 'https://app.squareup.com/appointments/buyer/widget/a7mxqbc0pumzpy/LFPT19E920Q14.js',
    highlights: 'https://app.squareup.com/appointments/buyer/widget/7lafuegx16bvmr/LFPT19E920Q14.js'
  },
  // Optional single-service Advanced Widgets (keyed by service id from SERVICES_DATA)
  // Adding a service here skips Step 1 of Square checkout and jumps straight to date & time:
  serviceWidgets: {},
  // Optional Square eGift Card URL (unhides the gift card link on book.html when set):
  giftCardUrl: ''
};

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
          href="${BOOKING_URL}?service=${encodeURIComponent(item.id)}#${category}"
          aria-label="Book ${item.name} (${priceLabel}) online"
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

function setupCategoryDropdown(dropdownEl, { onSelect, initialValue }) {
  const trigger = dropdownEl.querySelector('.category-dropdown-trigger');
  const menu = dropdownEl.querySelector('.category-dropdown-menu');
  const valueEl = dropdownEl.querySelector('.category-dropdown-value');
  const countEl = dropdownEl.querySelector('.category-dropdown-count');
  const options = Array.from(dropdownEl.querySelectorAll('.category-dropdown-option'));
  if (!trigger || !menu || !options.length) return null;

  let isOpen = false;
  let focusedIndex = Math.max(
    0,
    options.findIndex((o) => o.classList.contains('active'))
  );

  function setFocused(index) {
    const wrapped = (index + options.length) % options.length;
    focusedIndex = wrapped;
    options.forEach((opt, i) => {
      opt.classList.toggle('is-focused', i === wrapped);
    });
    const activeOpt = options[wrapped];
    if (activeOpt && activeOpt.id) {
      menu.setAttribute('aria-activedescendant', activeOpt.id);
    }
  }

  function openMenu() {
    if (isOpen) return;
    isOpen = true;
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    const activeIdx = Math.max(
      0,
      options.findIndex((o) => o.classList.contains('active'))
    );
    setFocused(activeIdx);
    menu.focus({ preventScroll: true });
  }

  function closeMenu(restoreFocus) {
    if (!isOpen) return;
    isOpen = false;
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    options.forEach((opt) => opt.classList.remove('is-focused'));
    menu.removeAttribute('aria-activedescendant');
    if (restoreFocus) {
      trigger.focus({ preventScroll: true });
    }
  }

  function applySelection(value, notify) {
    const target = options.find((opt) => opt.getAttribute('data-value') === value);
    if (!target) return false;

    options.forEach((opt) => {
      const selected = opt === target;
      opt.classList.toggle('active', selected);
      opt.setAttribute('aria-selected', String(selected));
    });

    const labelText = target.querySelector('.category-option-label')?.textContent?.trim() || '';
    const countText = target.querySelector('.category-option-count')?.textContent?.trim() || '';
    if (valueEl) valueEl.textContent = labelText;
    if (countEl) countEl.textContent = countText;

    if (notify && typeof onSelect === 'function') {
      onSelect(value, { label: labelText, count: countText });
    }
    return true;
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isOpen) {
      closeMenu(false);
    } else {
      openMenu();
    }
  });

  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openMenu();
    }
  });

  options.forEach((opt, idx) => {
    opt.addEventListener('mouseenter', () => setFocused(idx));
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = opt.getAttribute('data-value');
      applySelection(val, true);
      closeMenu(true);
    });
  });

  menu.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocused(focusedIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocused(focusedIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setFocused(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setFocused(options.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const opt = options[focusedIndex];
      if (opt) {
        applySelection(opt.getAttribute('data-value'), true);
      }
      closeMenu(true);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu(true);
    } else if (e.key === 'Tab') {
      closeMenu(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (isOpen && !dropdownEl.contains(e.target)) {
      closeMenu(false);
    }
  });

  if (initialValue) {
    applySelection(initialValue, false);
  }

  return {
    setValue: (value) => applySelection(value, false),
    refreshActiveCount: () => {
      const activeOpt = options.find((opt) => opt.classList.contains('active'));
      if (activeOpt && countEl) {
        const nextCount = activeOpt.querySelector('.category-option-count')?.textContent?.trim();
        if (nextCount) countEl.textContent = nextCount;
      }
    }
  };
}

function initTabs() {
  const dropdownEl = document.getElementById('services-dropdown');
  const summaryEl = document.getElementById('service-category-summary');
  const totalServices = Object.values(SERVICES_DATA).reduce((sum, list) => sum + list.length, 0);

  if (!dropdownEl) return;

  function updateSummary(category) {
    if (!summaryEl) return;
    const count = (SERVICES_DATA[category] || []).length;
    summaryEl.textContent = `Showing ${count} of ${totalServices} services`;
  }

  function activateCategory(category, updateHash) {
    if (!SERVICES_DATA[category]) return;
    activeCategory = category;
    renderServices(activeCategory);
    updateSummary(activeCategory);
    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${category}`);
    }
  }

  const dropdown = setupCategoryDropdown(dropdownEl, {
    initialValue: activeCategory,
    onSelect: (category) => activateCategory(category, true)
  });

  function syncFromHash() {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash && SERVICES_DATA[hash]) {
      dropdown?.setValue(hash);
      activateCategory(hash, false);
    }
  }

  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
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
  const dropdownEl = document.getElementById('gallery-dropdown');
  const cards = document.querySelectorAll('.portfolio-card');
  if (!dropdownEl || !cards.length) return;

  const options = Array.from(dropdownEl.querySelectorAll('.category-dropdown-option'));
  const validFilters = new Set(options.map((opt) => opt.getAttribute('data-value')));

  function cardMatches(card, filter) {
    if (filter === 'all') return true;
    const cats = (card.getAttribute('data-category') || '').trim().split(/\s+/);
    return cats.includes(filter);
  }

  options.forEach((opt) => {
    const filter = opt.getAttribute('data-value');
    const countEl = opt.querySelector('.category-option-count');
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

  const dropdown = setupCategoryDropdown(dropdownEl, {
    initialValue: 'all',
    onSelect: (filter) => applyFilter(filter, true)
  });

  dropdown?.refreshActiveCount();

  function syncFromHash() {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash && validFilters.has(hash)) {
      dropdown?.setValue(hash);
      applyFilter(hash, false);
    }
  }

  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
}

function findServiceById(serviceId) {
  if (!serviceId) return null;
  for (const [category, items] of Object.entries(SERVICES_DATA)) {
    const match = items.find((item) => item.id === serviceId);
    if (match) return { ...match, category };
  }
  return null;
}

function initSquareBooking() {
  const giftRow = document.getElementById('book-gift-row');
  const giftLink = document.getElementById('book-gift-link');

  if (giftRow && giftLink && SQUARE_CONFIG.giftCardUrl) {
    giftLink.href = SQUARE_CONFIG.giftCardUrl;
    giftLink.textContent = 'Purchase an eGift Card';
    giftRow.hidden = false;
  }

  const widgetContainer = document.getElementById('square-booking-widget');
  const filterBar = document.getElementById('book-filter-bar');
  const bannerEl = document.getElementById('selected-service-banner');
  const bannerName = document.getElementById('selected-service-name');
  const bannerPrice = document.getElementById('selected-service-price');
  const bannerClear = document.getElementById('selected-service-clear');

  if (!widgetContainer) return;

  const defaultUrl = (SQUARE_CONFIG.categoryWidgets?.all || SQUARE_CONFIG.widgetScriptUrl || '').trim();
  let mountedUrl = defaultUrl;

  function mountWidgetUrl(url) {
    const targetUrl = (url || '').trim() || defaultUrl;
    if (!targetUrl || targetUrl === mountedUrl) return;
    mountedUrl = targetUrl;
    widgetContainer.innerHTML = '';
    const script = document.createElement('script');
    script.src = targetUrl;
    script.async = true;
    widgetContainer.appendChild(script);
  }

  // Check if any category-specific Advanced Widgets have been configured
  const categoryWidgets = SQUARE_CONFIG.categoryWidgets || {};
  const configuredCategories = Object.entries(categoryWidgets).filter(
    ([key, val]) => key !== 'all' && typeof val === 'string' && val.trim().length > 0
  );

  const tabs = filterBar ? Array.from(filterBar.querySelectorAll('.book-filter-tab')) : [];
  if (filterBar && configuredCategories.length > 0) {
    filterBar.hidden = false;
    tabs.forEach((tab) => {
      const cat = tab.getAttribute('data-category');
      if (cat !== 'all' && !(categoryWidgets[cat] || '').trim()) {
        tab.hidden = true;
      }
    });
  }

  function selectCategory(category, { updateHash = false, serviceOverrideUrl = '' } = {}) {
    const validCat = categoryWidgets[category] && categoryWidgets[category].trim() ? category : 'all';
    tabs.forEach((tab) => {
      const isActive = tab.getAttribute('data-category') === validCat;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    const targetUrl = serviceOverrideUrl || (categoryWidgets[validCat] || '').trim() || defaultUrl;
    mountWidgetUrl(targetUrl);

    if (updateHash && window.history && window.history.replaceState) {
      const nextUrl = validCat === 'all' ? window.location.pathname : `${window.location.pathname}#${validCat}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-category') || 'all';
      if (bannerEl) bannerEl.hidden = true;
      selectCategory(cat, { updateHash: true });
    });
  });

  // Handle ?service=<id> and #<category> deep links from services.html / portfolio.html
  const params = new URLSearchParams(window.location.search);
  const serviceId = (params.get('service') || '').trim().toLowerCase();
  const hashCategory = window.location.hash.replace('#', '').trim().toLowerCase();
  const selectedService = findServiceById(serviceId);

  if (selectedService && bannerEl && bannerName && bannerPrice) {
    bannerName.textContent = selectedService.name;
    bannerPrice.textContent = selectedService.startingAt
      ? `$${selectedService.price}+ starting rate`
      : `$${selectedService.price}`;
    bannerEl.hidden = false;
  }

  if (bannerClear && bannerEl) {
    bannerClear.addEventListener('click', () => {
      bannerEl.hidden = true;
      selectCategory('all', { updateHash: true });
    });
  }

  const serviceWidgetUrl =
    selectedService && SQUARE_CONFIG.serviceWidgets
      ? (SQUARE_CONFIG.serviceWidgets[selectedService.id] || '').trim()
      : '';

  const initialCategory = selectedService?.category || hashCategory || 'all';
  if (serviceWidgetUrl || (initialCategory !== 'all' && (categoryWidgets[initialCategory] || '').trim())) {
    selectCategory(initialCategory, { updateHash: false, serviceOverrideUrl: serviceWidgetUrl });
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
  initSquareBooking();
});
