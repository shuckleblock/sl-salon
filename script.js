/* ==========================================================================
   SL Salon (Round Rock, TX) — Complete Vagaro Service Menu & Interactions
   ========================================================================== */

const BOOKING_URL = 'book.html';

/* Cloudflare Worker backed by Square Bookings API */
const SQUARE_CONFIG = {
  apiBaseUrl: 'https://sl-salon-booking.healthpath-navigator.workers.dev',
  timezone: 'America/Chicago',
  // Optional Square eGift Card URL (unhides #book-gift-row on book.html when set):
  giftCardUrl: ''
};

const CATEGORY_LABELS = {
  all: 'All services',
  cuts: 'Cuts & styling',
  perms: 'Perms & straightening',
  treatments: 'Keratin & treatments',
  color: 'Color',
  highlights: 'Highlights'
};

function formatDuration(minutes) {
  const total = Number(minutes);
  if (!Number.isFinite(total) || total <= 0) return '';
  const hrs = Math.floor(total / 60);
  const mins = total % 60;
  if (hrs === 0) return `${mins} min`;
  const hrLabel = hrs === 1 ? '1 hr' : `${hrs} hrs`;
  return mins === 0 ? hrLabel : `${hrLabel} ${mins} min`;
}

const SERVICES_DATA = {
  cuts: [
    {
      id: 'womens-haircut',
      name: "Women's Haircut",
      desc: 'A tailored haircut shaped by Song to suit your hair texture and daily routine. Extra length or density confirmed in person.',
      price: 45,
      startingAt: false,
      durationMin: 45
    },
    {
      id: 'womens-long-layer',
      name: "Women's Long Layer Cut",
      desc: 'Soft long layers that add natural movement and shape while keeping your overall length.',
      price: 55,
      startingAt: false,
      durationMin: 60
    },
    {
      id: 'haircut-shampoo',
      name: 'Haircut & Shampoo',
      desc: "Customized women's haircut paired with a salon shampoo cleanse and finish.",
      price: 60,
      startingAt: true,
      durationMin: 60
    },
    {
      id: 'mens-haircut',
      name: "Men's Haircut",
      desc: 'Tailored haircut shaped for your natural texture and growth pattern. Shampoo included.',
      price: 35,
      startingAt: false,
      durationMin: 30
    },
    {
      id: 'girls-haircut',
      name: "Girl's Haircut",
      desc: 'Age-appropriate haircut shaped comfortably in a calm, kid-friendly studio.',
      price: 35,
      startingAt: false,
      durationMin: 30
    },
    {
      id: 'boys-haircut',
      name: "Boy's Haircut",
      desc: "Customized children's haircut tailored to fit your child's hair type and style.",
      price: 30,
      startingAt: false,
      durationMin: 30
    },
    {
      id: 'shampoo-blowout',
      name: 'Shampoo & Blowout',
      desc: 'Refreshing salon shampoo cleanse followed by a smooth, voluminous round-brush blowout finish.',
      price: 45,
      startingAt: false,
      durationMin: 45
    }
  ],
  perms: [
    {
      id: 'digital-perm',
      name: 'Digital Perm',
      desc: 'Thermal wave shaping using Korean and Japanese techniques for soft, lasting curls.',
      price: 200,
      startingAt: true,
      durationMin: 180,
      badge: 'Signature'
    },
    {
      id: 'japanese-magic-straight',
      name: 'Japanese Magic Straightening',
      desc: 'Thermal reconditioning that smooths and straightens hair for a sleek, frizz-free finish.',
      price: 200,
      startingAt: false,
      durationMin: 210,
      badge: 'Signature'
    },
    {
      id: 'perm',
      name: 'Perm',
      desc: 'Classic wave and curl shaping to add natural body, movement, and volume.',
      price: 120,
      startingAt: true,
      durationMin: 120
    },
    {
      id: 'perm-haircut',
      name: 'Perm & Haircut',
      desc: 'Full customized perm service paired with a haircut to frame your new texture.',
      price: 140,
      startingAt: true,
      durationMin: 150
    },
    {
      id: 'spiral-perm',
      name: 'Spiral Perm',
      desc: 'Vertical-direction perm crafted for defined, cascading spiral curls with bounce.',
      price: 200,
      startingAt: true,
      durationMin: 180
    },
    {
      id: 'roll-straightening',
      name: 'Roll Straightening',
      desc: 'Body perm technique that adds a soft natural bend and volume at the ends.',
      price: 130,
      startingAt: true,
      durationMin: 150
    },
    {
      id: 'mens-perm-haircut',
      name: "Men's Perm & Haircut",
      desc: 'Korean-style texture, soft wave, and volume paired with a customized haircut.',
      price: 100,
      startingAt: true,
      durationMin: 90
    },
    {
      id: 'bang-perm',
      name: 'Bang Perm',
      desc: 'Gentle fringe shaping for an airy sweep that holds its curve day to day.',
      price: 50,
      startingAt: true,
      durationMin: 45
    },
    {
      id: 'korean-down-perm',
      name: 'Korean Down Perm',
      desc: 'Targeted side-smoothing Korean perm that tames sticking-out sides and back hair for a clean, sleek silhouette.',
      price: 50,
      startingAt: false,
      durationMin: 45,
      badge: 'Signature'
    }
  ],
  treatments: [
    {
      id: 'keratin-japanese-magic',
      name: 'Keratin & Japanese Magic Straightening',
      desc: 'Two-step smoothing treatment: Japanese Magic Straightening followed by a nourishing keratin infusion.',
      price: 350,
      startingAt: true,
      durationMin: 240,
      badge: 'Signature'
    },
    {
      id: 'keratin-treatment',
      name: 'Keratin Treatment',
      desc: 'Relaxes and seals the hair cuticle with keratin to reduce frizz and restore shine.',
      price: 200,
      startingAt: true,
      durationMin: 150
    }
  ],
  color: [
    {
      id: 'color',
      name: 'All-Over Color',
      desc: 'Permanent or semi-permanent color formulated for rich tone or full grey coverage.',
      price: 120,
      startingAt: true,
      durationMin: 120
    },
    {
      id: 'color-haircut',
      name: 'Color & Haircut',
      desc: 'All-over permanent or semi-permanent color paired with a customized haircut.',
      price: 140,
      startingAt: true,
      durationMin: 150
    },
    {
      id: 'touch-up',
      name: 'Root Touch Up',
      desc: 'Targeted root color application to blend regrowth and maintain even depth.',
      price: 100,
      startingAt: true,
      durationMin: 90
    },
    {
      id: 'touch-up-haircut',
      name: 'Touch Up & Haircut',
      desc: 'Root color refresh paired with a customized salon haircut.',
      price: 100,
      startingAt: true,
      durationMin: 120
    },
    {
      id: 'hair-manicure',
      name: 'Hair Manicure',
      desc: 'Translucent Korean gloss treatment that coats hair with gentle tone and shine.',
      price: 100,
      startingAt: true,
      durationMin: 90
    },
    {
      id: 'mens-color-haircut',
      name: "Men's Color & Haircut",
      desc: "Natural grey blending or custom tone paired with a tailored men's haircut.",
      price: 80,
      startingAt: true,
      durationMin: 75
    },
    {
      id: 'color-partial-highlight',
      name: 'Color & Partial Highlight',
      desc: 'All-over color paired with partial highlights covering roughly half the head.',
      price: 160,
      startingAt: true,
      durationMin: 150
    },
    {
      id: 'color-partial-highlight-cut',
      name: 'Color, Partial Highlight & Haircut',
      desc: 'All-over color with partial highlights covering roughly half the head plus a haircut.',
      price: 180,
      startingAt: true,
      durationMin: 180
    },
    {
      id: 'color-full-highlight',
      name: 'Color & Full Highlight',
      desc: 'All-over color paired with full dimensional highlights and shadow-root blending.',
      price: 230,
      startingAt: true,
      durationMin: 180
    },
    {
      id: 'color-full-highlight-cut',
      name: 'Color, Full Highlight & Haircut',
      desc: 'All-over color with full dimensional highlights finished with a customized haircut.',
      price: 250,
      startingAt: true,
      durationMin: 210
    },
    {
      id: 'color-correction',
      name: 'Color Correction',
      desc: 'Custom corrective color formulation to rebalance uneven tones and restore consistency.',
      price: 120,
      startingAt: true,
      durationMin: 180
    }
  ],
  highlights: [
    {
      id: 'partial-highlight',
      name: 'Partial Highlight',
      desc: 'Placed foils to add natural brightness around the crown and face.',
      price: 100,
      startingAt: true,
      durationMin: 120
    },
    {
      id: 'full-highlight',
      name: 'Full Highlight',
      desc: 'Full dimensional foil work for even contrast and brightening throughout.',
      price: 160,
      startingAt: true,
      durationMin: 150
    },
    {
      id: 'highlight-haircut',
      name: 'Highlight & Haircut',
      desc: 'Full dimensional highlights paired with a customized salon haircut.',
      price: 180,
      startingAt: true,
      durationMin: 180
    }
  ]
};

let activeCategory = 'all';

function renderServices(category = 'all', searchQuery = '') {
  const container = document.getElementById('service-list');
  if (!container) return 0;

  const query = String(searchQuery || '').trim().toLowerCase();
  const groups = Array.from(container.querySelectorAll('.service-group[data-category]'));
  const existingRows = Array.from(container.querySelectorAll('.service-row[data-category]'));

  if (existingRows.length > 0) {
    let totalVisible = 0;

    existingRows.forEach((row) => {
      const rowCat = row.getAttribute('data-category') || '';
      const matchesCategory = category === 'all' || rowCat === category;
      let matchesQuery = true;

      if (query) {
        const nameText = row.querySelector('.service-name')?.textContent || '';
        const descText = row.querySelector('.service-desc')?.textContent || '';
        const badgeText = row.querySelector('.service-badge')?.textContent || '';
        const catLabel = CATEGORY_LABELS[rowCat] || rowCat;
        const haystack = `${nameText} ${descText} ${badgeText} ${catLabel}`.toLowerCase();
        matchesQuery = haystack.includes(query);
      }

      const visible = matchesCategory && matchesQuery;
      row.classList.toggle('is-hidden', !visible);
      if (visible) totalVisible += 1;
    });

    groups.forEach((group) => {
      const visibleInGroup = group.querySelectorAll('.service-row:not(.is-hidden)').length;
      group.classList.toggle('is-hidden', visibleInGroup === 0);
      const countEl = group.querySelector('.service-group-count');
      if (countEl) {
        countEl.textContent = `${visibleInGroup} ${visibleInGroup === 1 ? 'service' : 'services'}`;
      }
    });

    const emptyState = document.getElementById('services-empty-state');
    if (emptyState) {
      emptyState.hidden = totalVisible > 0;
    }

    return totalVisible;
  }

  const categoriesToRender =
    category === 'all' ? Object.keys(SERVICES_DATA) : SERVICES_DATA[category] ? [category] : [];
  let totalVisible = 0;

  container.innerHTML = categoriesToRender
    .map((cat) => {
      const items = (SERVICES_DATA[cat] || []).filter((item) => {
        if (!query) return true;
        const haystack = `${item.name} ${item.desc} ${item.badge || ''} ${CATEGORY_LABELS[cat] || ''}`.toLowerCase();
        return haystack.includes(query);
      });
      if (!items.length) return '';
      totalVisible += items.length;
      const rowsHtml = items
        .map((item) => {
          const priceLabel = item.startingAt ? `$${item.price}+` : `$${item.price}`;
          const priceNote = item.startingAt ? 'Starting rate' : 'Standard rate';
          const durationText = formatDuration(item.durationMin);
          const metaLine = durationText ? `Est. ${durationText} &middot; ${priceNote}` : priceNote;
          const badgeHtml = item.badge ? `<span class="service-badge">${item.badge}</span>` : '';
          return `
            <a
              class="service-row"
              data-category="${cat}"
              data-service-id="${item.id}"
              href="${BOOKING_URL}?service=${encodeURIComponent(item.id)}#${cat}"
              aria-label="Book ${item.name} (${priceLabel}${durationText ? `, Est. ${durationText}` : ''}) online"
            >
              <div class="service-copy">
                <div class="service-heading"><h3 class="service-name">${item.name}</h3>${badgeHtml}</div>
                <p class="service-desc">${item.desc}</p>
              </div>
              <div class="service-details">
                <div class="service-pricing">
                  <span class="service-price">${priceLabel}</span>
                  <span class="service-duration">${metaLine}</span>
                </div>
                <span class="service-book-cta" aria-hidden="true">Book<svg class="icon service-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
              </div>
            </a>
          `;
        })
        .join('');
      return `
        <section class="service-group" data-category="${cat}">
          <div class="service-group-header">
            <h2 class="service-group-title">${CATEGORY_LABELS[cat] || cat}</h2>
            <span class="service-group-count tabular">${items.length} ${items.length === 1 ? 'service' : 'services'}</span>
          </div>
          <div class="service-group-rows">${rowsHtml}</div>
        </section>
      `;
    })
    .join('');

  return totalVisible;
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
  const filterBar = document.getElementById('service-filter-bar');
  const summaryEl = document.getElementById('service-category-summary');
  const searchInput = document.getElementById('service-search-input');
  const searchClear = document.getElementById('service-search-clear');
  const emptyReset = document.getElementById('services-empty-reset');
  const headerBookCta = document.getElementById('services-header-book-cta');
  const totalServices = Object.values(SERVICES_DATA).reduce((sum, list) => sum + list.length, 0);

  if (!filterBar) return;

  const pills = Array.from(filterBar.querySelectorAll('.service-filter-pill[data-category]'));
  const validCategories = new Set(['all', ...Object.keys(SERVICES_DATA)]);
  let activeSearch = '';

  function applyFilters({ updateHash = false, scrollActivePill = false } = {}) {
    const visibleCount = renderServices(activeCategory, activeSearch);

    pills.forEach((pill) => {
      const isSelected = pill.getAttribute('data-category') === activeCategory;
      pill.classList.toggle('active', isSelected);
      pill.setAttribute('aria-pressed', String(isSelected));
      if (isSelected && scrollActivePill && typeof pill.scrollIntoView === 'function') {
        const prefersReduced =
          window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        pill.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }
    });

    if (summaryEl) {
      const trimmed = activeSearch.trim();
      if (trimmed) {
        const scope =
          activeCategory === 'all' ? '' : ` in ${CATEGORY_LABELS[activeCategory] || activeCategory}`;
        summaryEl.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'service' : 'services'}${scope} for "${trimmed}"`;
      } else if (activeCategory === 'all') {
        summaryEl.textContent = `Showing ${visibleCount} of ${totalServices} services`;
      } else {
        summaryEl.textContent = `Showing ${visibleCount} of ${totalServices} services \u00b7 ${CATEGORY_LABELS[activeCategory] || activeCategory}`;
      }
    }

    if (headerBookCta) {
      headerBookCta.href =
        activeCategory === 'all' ? BOOKING_URL : `${BOOKING_URL}#${activeCategory}`;
    }

    if (searchClear) {
      searchClear.hidden = activeSearch.length === 0;
    }

    if (updateHash && window.history && window.history.replaceState) {
      const nextUrl =
        activeCategory === 'all'
          ? window.location.pathname
          : `${window.location.pathname}#${activeCategory}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const nextCategory = pill.getAttribute('data-category') || 'all';
      if (!validCategories.has(nextCategory)) return;
      activeCategory = nextCategory;
      applyFilters({ updateHash: true, scrollActivePill: true });
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      activeSearch = searchInput.value;
      applyFilters({ updateHash: false });
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchInput.value) {
        e.preventDefault();
        searchInput.value = '';
        activeSearch = '';
        applyFilters({ updateHash: false });
      }
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      activeSearch = '';
      applyFilters({ updateHash: false });
    });
  }

  if (emptyReset) {
    emptyReset.addEventListener('click', () => {
      activeCategory = 'all';
      activeSearch = '';
      if (searchInput) searchInput.value = '';
      applyFilters({ updateHash: true, scrollActivePill: true });
    });
  }

  function syncFromHash() {
    const hash = window.location.hash.replace('#', '').trim().toLowerCase();
    if (hash && validCategories.has(hash)) {
      activeCategory = hash;
      applyFilters({ updateHash: false, scrollActivePill: true });
    } else {
      activeCategory = 'all';
      applyFilters({ updateHash: false });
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
      document.body.classList.add('lightbox-open');
      lbClose?.focus();
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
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

  let touchStartX = 0;
  let touchStartY = 0;
  lightbox.addEventListener(
    'touchstart',
    (e) => {
      if (!lightbox.classList.contains('open') || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    'touchend',
    (e) => {
      if (!lightbox.classList.contains('open') || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) {
          showAt(currentIndex + 1);
        } else {
          showAt(currentIndex - 1);
        }
      }
    },
    { passive: true }
  );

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

  function setDrawerOpen(open, { restoreFocus = false } = {}) {
    if (!drawer || !toggle) return;
    drawer.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('nav-open', open);
    if (!open && restoreFocus) {
      toggle.focus();
    }
  }

  toggle?.addEventListener('click', () => {
    const isOpen = !drawer?.classList.contains('open');
    setDrawerOpen(Boolean(isOpen));
  });

  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      setDrawerOpen(false);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('open')) {
      e.preventDefault();
      setDrawerOpen(false, { restoreFocus: true });
    }
  });

  if (window.matchMedia) {
    const desktopMq = window.matchMedia('(min-width: 921px)');
    const handleDesktopChange = (e) => {
      if (e.matches && drawer?.classList.contains('open')) {
        setDrawerOpen(false);
      }
    };
    if (typeof desktopMq.addEventListener === 'function') {
      desktopMq.addEventListener('change', handleDesktopChange);
    } else if (typeof desktopMq.addListener === 'function') {
      desktopMq.addListener(handleDesktopChange);
    }
  }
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

function formatPriceLabel(priceCents, startingAt) {
  if (priceCents === null || priceCents === undefined) return 'Price varies';
  const dollars = Math.round(priceCents / 100);
  return startingAt ? `$${dollars}+` : `$${dollars}`;
}

function normalizeServiceKey(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]/g, '');
}

function buildIcsFile({ title, startIso, durationMinutes, bookingId }) {
  const start = new Date(startIso);
  const end = new Date(start.getTime() + (durationMinutes || 60) * 60000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SL Salon//Booking//EN',
    'BEGIN:VEVENT',
    `UID:${bookingId || Date.now()}@slsalon`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${title} — SL Salon (Song Lee)`,
    'LOCATION:5808 Marostica Lane, Round Rock, TX 78665',
    'DESCRIPTION:Appointment with Master Stylist Song Lee at SL Salon. Questions or changes: (734) 355-6205.',
    'END:VEVENT',
    'END:VCALENDAR'
  ];
  return lines.join('\r\n');
}

function initSquareBooking() {
  const giftRow = document.getElementById('book-gift-row');
  const giftLink = document.getElementById('book-gift-link');

  if (giftRow && giftLink && SQUARE_CONFIG.giftCardUrl) {
    giftLink.href = SQUARE_CONFIG.giftCardUrl;
    giftLink.textContent = 'Purchase an eGift Card';
    giftRow.hidden = false;
  }

  const app = document.getElementById('booking-app');
  if (!app) return;

  const apiBase = SQUARE_CONFIG.apiBaseUrl;
  const tz = SQUARE_CONFIG.timezone || 'America/Chicago';

  const stepItems = Array.from(app.querySelectorAll('.book-step-item'));
  const stepService = document.getElementById('book-step-service');
  const stepDatetime = document.getElementById('book-step-datetime');
  const stepDetails = document.getElementById('book-step-details');
  const stepConfirmed = document.getElementById('book-step-confirmed');

  const bannerEl = document.getElementById('selected-service-banner');
  const bannerName = document.getElementById('selected-service-name');
  const bannerMeta = document.getElementById('selected-service-meta');
  const bannerChange = document.getElementById('selected-service-change');

  const errorEl = document.getElementById('booking-error');
  const filterTabs = Array.from(app.querySelectorAll('.book-filter-tab'));
  const serviceListEl = document.getElementById('book-service-list');
  const dateStripEl = document.getElementById('book-date-strip');
  const timeGridEl = document.getElementById('book-time-grid');
  const prevRangeBtn = document.getElementById('book-prev-range');
  const nextRangeBtn = document.getElementById('book-next-range');

  const slotSummaryEl = document.getElementById('book-selected-slot-summary');
  const backToTimeBtn = document.getElementById('book-back-to-time');
  const bookingForm = document.getElementById('booking-form');
  const submitBtn = document.getElementById('booking-submit-btn');

  const confirmServiceEl = document.getElementById('confirm-service');
  const confirmDatetimeEl = document.getElementById('confirm-datetime');
  const confirmDurationEl = document.getElementById('confirm-duration');
  const confirmIdEl = document.getElementById('confirm-id');
  const confirmCalendarBtn = document.getElementById('confirm-add-calendar');
  const confirmAnotherBtn = document.getElementById('confirm-book-another');

  const localMetaByKey = new Map();
  for (const [cat, items] of Object.entries(SERVICES_DATA)) {
    for (const item of items) {
      localMetaByKey.set(normalizeServiceKey(item.name), {
        id: item.id,
        category: cat,
        startingAt: item.startingAt,
        desc: item.desc
      });
    }
  }

  let catalogServices = [];
  let activeFilter = 'all';
  let selectedService = null;
  let rangeOffsetDays = 0;
  let groupedSlots = new Map();
  let selectedSlot = null;
  let confirmedBooking = null;

  function showError(msg) {
    if (!errorEl) return;
    if (!msg) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    } else {
      errorEl.textContent = msg;
      errorEl.hidden = false;
    }
  }

  function setStep(stepNum) {
    showError('');
    stepService.hidden = stepNum !== 1;
    stepDatetime.hidden = stepNum !== 2;
    stepDetails.hidden = stepNum !== 3;
    stepConfirmed.hidden = stepNum !== 4;

    if (bannerEl) {
      bannerEl.hidden = !(selectedService && (stepNum === 2 || stepNum === 3));
    }

    stepItems.forEach((el) => {
      const n = Number(el.getAttribute('data-step'));
      el.classList.toggle('active', n === stepNum);
      el.classList.toggle('completed', n < stepNum);
    });
  }

  function scrollBookingIntoCenter() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.requestAnimationFrame(() => {
      const headerHeight = document.getElementById('site-header')?.offsetHeight || 72;
      const rect = app.getBoundingClientRect();
      const appTop = rect.top + window.scrollY;
      const availableHeight = window.innerHeight - headerHeight;
      const targetY =
        rect.height < availableHeight
          ? appTop - headerHeight - (availableHeight - rect.height) / 2
          : appTop - headerHeight - 16;

      window.scrollTo({
        top: Math.max(0, Math.round(targetY)),
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
    });
  }

  function formatDateKey(iso) {
    const d = new Date(iso);
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(d);
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    return `${map.year}-${map.month}-${map.day}`;
  }

  const WEEK_DAYS = 7;

  function addCalendarDays(dateKey, deltaDays) {
    const [y, m, d] = dateKey.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
    const yy = dt.getUTCFullYear();
    const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(dt.getUTCDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
  }

  function formatWeekday(iso) {
    return new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short' }).format(new Date(iso));
  }

  function formatMonthShort(iso) {
    return new Intl.DateTimeFormat('en-US', { timeZone: tz, month: 'short' }).format(new Date(iso));
  }

  function formatDayNumber(iso) {
    return new Intl.DateTimeFormat('en-US', { timeZone: tz, day: 'numeric' }).format(new Date(iso));
  }

  function formatFullDateTime(iso) {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short'
    }).format(new Date(iso));
  }

  function formatTimeOnly(iso) {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour: 'numeric',
      minute: '2-digit'
    }).format(new Date(iso));
  }

  function renderServiceChoices() {
    if (!serviceListEl) return;
    const filtered =
      activeFilter === 'all'
        ? catalogServices
        : catalogServices.filter((s) => s.category === activeFilter);

    if (!filtered.length) {
      serviceListEl.innerHTML =
        '<p class="book-empty-text">No online services found in this category.</p>';
      return;
    }

    serviceListEl.innerHTML = filtered
      .map((svc) => {
        const price = formatPriceLabel(svc.priceCents, svc.startingAt);
        const dur = formatDuration(svc.durationMinutes);
        return `
          <button type="button" class="book-service-item" data-variation-id="${svc.variationId}">
            <span class="book-service-item-copy">
              <span class="book-service-item-name">${svc.name}</span>
              <span class="book-service-item-desc">${svc.description || ''}</span>
            </span>
            <span class="book-service-item-meta tabular">
              <span class="book-service-item-price">${price}</span>
              <span class="book-service-item-duration">${dur}</span>
            </span>
          </button>
        `;
      })
      .join('');

    serviceListEl.querySelectorAll('.book-service-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const varId = btn.getAttribute('data-variation-id');
        const svc = catalogServices.find((s) => s.variationId === varId);
        if (svc) selectServiceAndLoadTimes(svc);
      });
    });
  }

  function renderTimeSlotsForDate(dateKey) {
    dateStripEl.querySelectorAll('.book-date-pill').forEach((btn) => {
      const isSelected = btn.getAttribute('data-date-key') === dateKey;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    const slots = groupedSlots.get(dateKey) || [];
    if (!slots.length) {
      timeGridEl.innerHTML =
        '<p class="book-empty-text">No open times on this date. Try another day or click Next week.</p>';
      return;
    }

    timeGridEl.innerHTML = slots
      .map(
        (slot, idx) => `
          <button type="button" class="book-time-slot tabular" data-slot-idx="${idx}">
            ${formatTimeOnly(slot.startAt)}
          </button>
        `
      )
      .join('');

    timeGridEl.querySelectorAll('.book-time-slot').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-slot-idx'));
        selectedSlot = slots[idx];
        if (!selectedSlot) return;
        if (slotSummaryEl) {
          slotSummaryEl.textContent = `${formatFullDateTime(selectedSlot.startAt)} · ${formatDuration(selectedSlot.durationMinutes)}`;
        }
        setStep(3);
      });
    });
  }

  async function loadAvailability() {
    if (!selectedService) return;
    showError('');
    prevRangeBtn.disabled = rangeOffsetDays <= 0;
    dateStripEl.innerHTML = '';
    timeGridEl.innerHTML = '<p class="book-loading-text">Checking Song&rsquo;s live openings&hellip;</p>';

    const todayKey = formatDateKey(new Date().toISOString());
    const startDateKey = addCalendarDays(todayKey, rangeOffsetDays);
    const endExclusiveKey = addCalendarDays(startDateKey, WEEK_DAYS);

    try {
      const res = await fetch(
        `${apiBase}/api/availability?variationId=${encodeURIComponent(selectedService.variationId)}&date=${encodeURIComponent(startDateKey)}&days=${WEEK_DAYS + 1}`
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not load availability.');

      groupedSlots = new Map();
      for (const slot of data.slots || []) {
        const key = formatDateKey(slot.startAt);
        if (key < startDateKey || key >= endExclusiveKey) continue;
        if (!groupedSlots.has(key)) groupedSlots.set(key, []);
        groupedSlots.get(key).push(slot);
      }

      const dateKeys = Array.from(groupedSlots.keys()).sort();
      if (!dateKeys.length) {
        dateStripEl.innerHTML = '';
        timeGridEl.innerHTML =
          '<p class="book-empty-text">No openings this week. Click <strong>Next week &rarr;</strong> to check upcoming weeks, or call/text (734) 355-6205.</p>';
        return;
      }

      const desktopCols = Math.min(Math.max(dateKeys.length, 6), 7);
      const mobileCols = Math.min(Math.max(dateKeys.length, 4), 7);
      dateStripEl.style.setProperty('--week-cols', String(desktopCols));
      dateStripEl.style.setProperty('--week-cols-mobile', String(mobileCols));

      dateStripEl.innerHTML = dateKeys
        .map((key) => {
          const sampleIso = groupedSlots.get(key)[0].startAt;
          return `
            <button type="button" role="option" class="book-date-pill" data-date-key="${key}" aria-selected="false">
              <span class="book-date-weekday">${formatWeekday(sampleIso)}</span>
              <span class="book-date-day tabular"><span class="book-date-month">${formatMonthShort(sampleIso)}</span> <span class="book-date-num">${formatDayNumber(sampleIso)}</span></span>
            </button>
          `;
        })
        .join('');

      dateStripEl.querySelectorAll('.book-date-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          renderTimeSlotsForDate(btn.getAttribute('data-date-key'));
        });
      });

      renderTimeSlotsForDate(dateKeys[0]);
      if (pendingCenterScroll) {
        pendingCenterScroll = false;
        scrollBookingIntoCenter();
      }
    } catch (err) {
      timeGridEl.innerHTML = '';
      showError(
        `${err.message || 'Unable to reach Square availability right now.'} Please try again or call/text (734) 355-6205.`
      );
    }
  }

  let pendingCenterScroll = false;

  function selectServiceAndLoadTimes(svc) {
    selectedService = svc;
    selectedSlot = null;
    rangeOffsetDays = 0;
    pendingCenterScroll = true;

    if (bannerName) bannerName.textContent = svc.name;
    if (bannerMeta) {
      const price = formatPriceLabel(svc.priceCents, svc.startingAt);
      const dur = formatDuration(svc.durationMinutes);
      bannerMeta.textContent = dur ? `${price} · ${dur}` : price;
    }

    setStep(2);
    scrollBookingIntoCenter();
    loadAvailability();
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeFilter = tab.getAttribute('data-category') || 'all';
      filterTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      renderServiceChoices();
    });
  });

  bannerChange?.addEventListener('click', () => {
    setStep(1);
    renderServiceChoices();
  });

  backToTimeBtn?.addEventListener('click', () => {
    setStep(2);
  });

  prevRangeBtn?.addEventListener('click', () => {
    rangeOffsetDays = Math.max(0, rangeOffsetDays - WEEK_DAYS);
    loadAvailability();
  });

  nextRangeBtn?.addEventListener('click', () => {
    rangeOffsetDays += WEEK_DAYS;
    loadAvailability();
  });

  bookingForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!selectedService || !selectedSlot) return;

    const firstName = bookingForm.firstName.value.trim();
    const lastName = bookingForm.lastName.value.trim();
    const email = bookingForm.email.value.trim();
    const phone = bookingForm.phone.value.trim();
    const note = bookingForm.note.value.trim();

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function reportFieldError(fieldEl, message) {
      showError(message);
      if (errorEl) {
        errorEl.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'nearest'
        });
      }
      if (fieldEl && typeof fieldEl.focus === 'function') {
        fieldEl.focus({ preventScroll: true });
      }
    }

    if (!firstName) {
      reportFieldError(bookingForm.firstName, 'Please enter your first and last name.');
      return;
    }
    if (!lastName) {
      reportFieldError(bookingForm.lastName, 'Please enter your first and last name.');
      return;
    }
    if (!email || !email.includes('@')) {
      reportFieldError(bookingForm.email, 'Please enter a valid email address for your confirmation.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      reportFieldError(bookingForm.phone, 'Please enter a 10-digit mobile phone number.');
      return;
    }

    showError('');
    submitBtn.disabled = true;
    const origText = submitBtn.textContent;
    submitBtn.textContent = 'Confirming with Square…';

    try {
      const res = await fetch(`${apiBase}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          variationId: selectedSlot.serviceVariationId || selectedService.variationId,
          variationVersion: selectedSlot.serviceVariationVersion ?? selectedService.variationVersion,
          startAt: selectedSlot.startAt,
          durationMinutes: selectedSlot.durationMinutes || selectedService.durationMinutes,
          teamMemberId: selectedSlot.teamMemberId || selectedService.teamMemberIds?.[0] || '',
          firstName,
          lastName,
          email,
          phone,
          note
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'That time slot could not be booked. Please pick another time.');
      }

      confirmedBooking = {
        id: data.booking.id,
        serviceName: selectedService.name,
        startAt: data.booking.startAt || selectedSlot.startAt,
        durationMinutes: data.booking.durationMinutes || selectedSlot.durationMinutes
      };

      if (confirmServiceEl) confirmServiceEl.textContent = confirmedBooking.serviceName;
      if (confirmDatetimeEl) confirmDatetimeEl.textContent = formatFullDateTime(confirmedBooking.startAt);
      if (confirmDurationEl) confirmDurationEl.textContent = formatDuration(confirmedBooking.durationMinutes);
      if (confirmIdEl) confirmIdEl.textContent = confirmedBooking.id;

      bookingForm.reset();
      setStep(4);
    } catch (err) {
      showError(err.message || 'Unable to complete booking. Please try another time or call (734) 355-6205.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }
  });

  confirmCalendarBtn?.addEventListener('click', () => {
    if (!confirmedBooking) return;
    const ics = buildIcsFile({
      title: confirmedBooking.serviceName,
      startIso: confirmedBooking.startAt,
      durationMinutes: confirmedBooking.durationMinutes,
      bookingId: confirmedBooking.id
    });
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sl-salon-appointment.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  confirmAnotherBtn?.addEventListener('click', () => {
    selectedService = null;
    selectedSlot = null;
    confirmedBooking = null;
    setStep(1);
    renderServiceChoices();
  });

  (async () => {
    try {
      const res = await fetch(`${apiBase}/api/services`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not load Square services.');

      catalogServices = (data.services || []).map((svc) => {
        const local = localMetaByKey.get(normalizeServiceKey(svc.baseName || svc.name));
        return {
          ...svc,
          localId: local?.id || svc.slug,
          category: local?.category || 'cuts',
          startingAt: local ? local.startingAt : svc.pricingType === 'VARIABLE_PRICING',
          description: svc.description || local?.desc || ''
        };
      });

      const params = new URLSearchParams(window.location.search);
      const requestedId = (params.get('service') || '').trim().toLowerCase();
      const hashCategory = window.location.hash.replace('#', '').trim().toLowerCase();

      if (hashCategory && ['cuts', 'perms', 'treatments', 'color', 'highlights'].includes(hashCategory)) {
        activeFilter = hashCategory;
        filterTabs.forEach((t) => {
          const isActive = t.getAttribute('data-category') === activeFilter;
          t.classList.toggle('active', isActive);
          t.setAttribute('aria-selected', String(isActive));
        });
      }

      if (requestedId) {
        const localTarget = findServiceById(requestedId);
        const targetKey = localTarget ? normalizeServiceKey(localTarget.name) : normalizeServiceKey(requestedId);
        const matched = catalogServices.find(
          (s) => s.localId === requestedId || normalizeServiceKey(s.baseName || s.name) === targetKey
        );

        if (matched) {
          selectServiceAndLoadTimes(matched);
          return;
        }
      }

      setStep(1);
      renderServiceChoices();
    } catch (err) {
      serviceListEl.innerHTML = '';
      showError(
        `${err.message || 'Unable to load live booking calendar.'} Please call or text Song at (734) 355-6205 to reserve.`
      );
    }
  })();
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
