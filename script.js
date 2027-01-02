/* ==========================================================================
   SL Salon (Round Rock, TX) — Complete Vagaro Service Menu & Interactions
   ========================================================================== */

const BOOKING_URL = 'book.html';

/* Square Appointments config (category widgets are statically mounted in book.html) */
const SQUARE_CONFIG = {
  // Reference list of the 6 static Square Appointments embeds mounted in book.html.
  // Keep all 6 <script> tags statically in book.html so Square renders inline iframes reliably.
  widgetScriptUrl: 'https://square.site/appointments/buyer/widget/afz09nqvbrr6gu/LFPT19E920Q14.js',
  categoryWidgets: {
    all: 'https://square.site/appointments/buyer/widget/afz09nqvbrr6gu/LFPT19E920Q14.js',
    cuts: 'https://app.squareup.com/appointments/buyer/widget/03wl86neec2a54/LFPT19E920Q14.js',
    perms: 'https://app.squareup.com/appointments/buyer/widget/bhhn6n9ahf9una/LFPT19E920Q14.js',
    treatments: 'https://app.squareup.com/appointments/buyer/widget/bel3jpvnzp9rjz/LFPT19E920Q14.js',
    color: 'https://app.squareup.com/appointments/buyer/widget/a7mxqbc0pumzpy/LFPT19E920Q14.js',
    highlights: 'https://app.squareup.com/appointments/buyer/widget/7lafuegx16bvmr/LFPT19E920Q14.js'
  },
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
  const mountEl = document.getElementById('square-booking-mount');
  const filterBar = document.getElementById('book-filter-bar');
  const loadingEl = document.getElementById('square-widget-loading');
  const bannerEl = document.getElementById('selected-service-banner');
  const bannerName = document.getElementById('selected-service-name');
  const bannerPrice = document.getElementById('selected-service-price');
  const bannerSep = document.getElementById('selected-service-sep');
  const bannerDuration = document.getElementById('selected-service-duration');
  const bannerGuide = document.getElementById('selected-service-guide');
  const bannerChange = document.getElementById('selected-service-change');
  const bannerClear = document.getElementById('selected-service-clear');

  if (!widgetContainer) return;

  const panels = Array.from(widgetContainer.querySelectorAll('.square-widget-panel'));
  const tabs = filterBar ? Array.from(filterBar.querySelectorAll('.book-filter-tab')) : [];
  const availableCategories = new Set(panels.map((p) => p.getAttribute('data-category')));
  const loadedCategories = new Set();
  let currentCategory = 'all';
  let loadingFallbackDone = false;

  function syncLoadingVisibility() {
    if (!loadingEl) return;
    loadingEl.hidden = loadingFallbackDone || loadedCategories.has(currentCategory);
  }

  function markCategoryLoaded(cat) {
    if (!cat) return;
    loadedCategories.add(cat);
    syncLoadingVisibility();
  }

  function watchPanelIframe(panel) {
    const cat = panel.getAttribute('data-category');
    if (!cat) return;

    function bindIframe(iframe) {
      if (!iframe || iframe.dataset.slLoadBound) return;
      iframe.dataset.slLoadBound = '1';
      iframe.addEventListener('load', () => markCategoryLoaded(cat), { once: true });
      // Square iframes sometimes finish loading before DOMContentLoaded
      if (iframe.offsetHeight > 120) {
        markCategoryLoaded(cat);
      }
    }

    const existing = panel.querySelector('iframe');
    if (existing) bindIframe(existing);

    if ('MutationObserver' in window) {
      const obs = new MutationObserver(() => {
        const iframe = panel.querySelector('iframe');
        if (iframe) {
          bindIframe(iframe);
          obs.disconnect();
        }
      });
      obs.observe(panel, { childList: true, subtree: true });
    }
  }

  panels.forEach(watchPanelIframe);

  // Safety timeout so loading text never lingers if an embed is slow or blocked
  window.setTimeout(() => {
    loadingFallbackDone = true;
    syncLoadingVisibility();
  }, 4500);

  function scrollActiveTabIntoView(tab) {
    if (!filterBar || !tab || filterBar.scrollWidth <= filterBar.clientWidth) return;
    const barRect = filterBar.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const targetLeft =
      filterBar.scrollLeft + (tabRect.left - barRect.left) - (barRect.width - tabRect.width) / 2;
    filterBar.scrollLeft = Math.max(0, targetLeft);
  }

  function selectCategory(category, { updateHash = false, focusTab = false } = {}) {
    const validCat = availableCategories.has(category) ? category : 'all';
    currentCategory = validCat;

    let activeTab = null;
    tabs.forEach((tab) => {
      const isActive = tab.getAttribute('data-category') === validCat;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
      if (isActive) activeTab = tab;
    });

    panels.forEach((panel) => {
      const isInactive = panel.getAttribute('data-category') !== validCat;
      panel.classList.toggle('is-inactive', isInactive);
      panel.setAttribute('aria-hidden', String(isInactive));
      if (isInactive) {
        panel.setAttribute('inert', '');
        panel.inert = true;
      } else {
        panel.removeAttribute('inert');
        panel.inert = false;
      }
    });

    if (activeTab) {
      scrollActiveTabIntoView(activeTab);
      if (focusTab) activeTab.focus();
    }

    syncLoadingVisibility();

    if (updateHash && window.history && window.history.replaceState) {
      const nextUrl =
        validCat === 'all' ? window.location.pathname : `${window.location.pathname}#${validCat}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }

  function activateTabCategory(cat, opts = {}) {
    const targetCat = availableCategories.has(cat) ? cat : 'all';
    if (bannerEl && targetCat !== currentCategory) {
      bannerEl.hidden = true;
    }
    selectCategory(targetCat, opts);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-category') || 'all';
      activateTabCategory(cat, { updateHash: cat !== currentCategory });
    });
  });

  if (filterBar && tabs.length) {
    filterBar.addEventListener('keydown', (e) => {
      const currentIdx = tabs.indexOf(document.activeElement);
      if (currentIdx === -1) return;

      let nextIdx = -1;
      if (e.key === 'ArrowRight') {
        nextIdx = (currentIdx + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft') {
        nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = tabs.length - 1;
      }

      if (nextIdx !== -1) {
        e.preventDefault();
        const nextCat = tabs[nextIdx].getAttribute('data-category') || 'all';
        activateTabCategory(nextCat, { updateHash: true, focusTab: true });
      }
    });
  }

  // Handle ?service=<id>, ?category=<cat>, and #<cat> deep links from services.html / portfolio.html
  const params = new URLSearchParams(window.location.search);
  const serviceId = (params.get('service') || '').trim().toLowerCase();
  const queryCategory = (params.get('category') || '').trim().toLowerCase();
  const hashCategory = window.location.hash.replace('#', '').trim().toLowerCase();
  const selectedService = findServiceById(serviceId);

  if (selectedService && bannerEl && bannerName && bannerPrice) {
    const durationText = formatDuration(selectedService.durationMin);
    const categoryLabel = CATEGORY_LABELS[selectedService.category] || 'selected services';

    bannerName.textContent = selectedService.name;
    bannerPrice.textContent = selectedService.startingAt
      ? `$${selectedService.price}+ starting rate`
      : `$${selectedService.price} standard rate`;

    if (bannerDuration && bannerSep) {
      if (durationText) {
        bannerDuration.textContent = `Est. ${durationText}`;
        bannerDuration.hidden = false;
        bannerSep.hidden = false;
      } else {
        bannerDuration.textContent = '';
        bannerDuration.hidden = true;
        bannerSep.hidden = true;
      }
    }

    if (bannerGuide) {
      bannerGuide.textContent = '';
      bannerGuide.append(`Filtered to ${categoryLabel} below \u2014 tap `);
      const strongEl = document.createElement('strong');
      strongEl.textContent = selectedService.name;
      bannerGuide.append(strongEl);
      bannerGuide.append(' in the scheduler to pick your time.');
    }

    if (bannerChange) {
      bannerChange.href = `services.html#${selectedService.category}`;
    }

    bannerEl.hidden = false;
  }

  if (bannerClear && bannerEl) {
    bannerClear.addEventListener('click', () => {
      bannerEl.hidden = true;
      selectCategory('all', { updateHash: true });
    });
  }

  const validQueryCat = availableCategories.has(queryCategory) ? queryCategory : '';
  const validHashCat = availableCategories.has(hashCategory) ? hashCategory : '';
  const initialCategory = selectedService?.category || validQueryCat || validHashCat || 'all';
  selectCategory(initialCategory, { updateHash: false });

  window.addEventListener('hashchange', () => {
    const nextHash = window.location.hash.replace('#', '').trim().toLowerCase();
    const targetCat = availableCategories.has(nextHash) ? nextHash : 'all';
    if (targetCat !== currentCategory) {
      if (bannerEl) bannerEl.hidden = true;
      selectCategory(targetCat, { updateHash: false });
    }
  });

  if (mountEl && (selectedService || validQueryCat || (validHashCat && validHashCat !== 'all'))) {
    if (window.innerWidth <= 920) {
      const prefersReduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.requestAnimationFrame(() => {
        const headerHeight = document.getElementById('site-header')?.offsetHeight || 72;
        const mountTop = mountEl.getBoundingClientRect().top + window.scrollY;
        const targetY = Math.max(0, mountTop - headerHeight - 12);
        if (targetY > window.scrollY + 80) {
          window.scrollTo({
            top: targetY,
            behavior: prefersReduced ? 'auto' : 'smooth'
          });
        }
      });
    }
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
