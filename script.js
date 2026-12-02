/* ==========================================================================
   SL Salon (Round Rock, TX) — Complete Vagaro Service Menu & Interactions
   ========================================================================== */

const VAGARO_URL = 'https://www.vagaro.com/slsalon';

const SERVICES_DATA = {
  cuts: [
    {
      id: 'womens-haircut',
      name: "Women's Haircut",
      desc: 'A customized haircut designed by Song to fit your individual style and preferences. Final pricing may vary by length and density.',
      price: 45,
      startingAt: false
    },
    {
      id: 'womens-long-layer',
      name: "Women's Long Layer Cut",
      desc: 'Soft long layers that add natural movement and dimension while preserving length for versatile, effortless styling.',
      price: 55,
      startingAt: false
    },
    {
      id: 'haircut-shampoo',
      name: 'Haircut & Shampoo',
      desc: "Customized women's haircut paired with a refreshing salon shampoo cleanse and finish.",
      price: 60,
      startingAt: true
    },
    {
      id: 'mens-haircut',
      name: "Men's Haircut",
      desc: 'A customized haircut tailored to your natural hair texture and style preferences. Shampoo included.',
      price: 35,
      startingAt: false
    },
    {
      id: 'girls-haircut',
      name: "Girl's Haircut",
      desc: "Stylish, age-appropriate cuts tailored to each child's personality in a relaxed, comfortable setting.",
      price: 35,
      startingAt: false
    },
    {
      id: 'boys-haircut',
      name: "Boy's Haircut",
      desc: "A customized children's haircut thoughtfully shaped to fit individual style and preferences.",
      price: 30,
      startingAt: false
    }
  ],
  perms: [
    {
      id: 'digital-perm',
      name: 'Digital Perm',
      desc: 'Precision thermal wave shaping using Korean & Japanese techniques for soft, lasting, effortless curls.',
      price: 200,
      startingAt: true
    },
    {
      id: 'japanese-magic-straight',
      name: 'Japanese Magic Straightening',
      desc: 'Permanently smooths and straightens hair for a sleek, silky, frizz-free finish.',
      price: 200,
      startingAt: false
    },
    {
      id: 'perm',
      name: 'Perm',
      desc: 'Classic wave and curl shaping designed to enhance natural body, movement, and volume.',
      price: 120,
      startingAt: true
    },
    {
      id: 'perm-haircut',
      name: 'Perm & Haircut',
      desc: 'Full customized perm service paired with a precision haircut to frame your new texture.',
      price: 140,
      startingAt: true
    },
    {
      id: 'spiral-perm',
      name: 'Spiral Perm',
      desc: 'Vertical-direction perm crafted for defined, cascading spiral curls with graceful bounce.',
      price: 200,
      startingAt: true
    },
    {
      id: 'roll-straightening',
      name: 'Roll Straightening',
      desc: 'Regular body perm technique creating polished, soft natural bend and effortless volume.',
      price: 130,
      startingAt: true
    },
    {
      id: 'mens-perm-haircut',
      name: "Men's Perm & Haircut",
      desc: 'Adds modern Korean-style texture, natural wave, and volume paired with a customized haircut.',
      price: 100,
      startingAt: true
    },
    {
      id: 'bang-perm',
      name: 'Bang Perm',
      desc: 'Delicate fringe shaping to create an airy, stylish sweep that holds its shape effortlessly.',
      price: 50,
      startingAt: true
    }
  ],
  treatments: [
    {
      id: 'keratin-japanese-magic',
      name: 'Keratin & Japanese Magic Straightening',
      desc: 'Our signature dual-restoration ritual: Japanese Magic Straightening followed by a deeply nourishing Keratin Treatment.',
      price: 350,
      startingAt: true
    },
    {
      id: 'keratin-treatment',
      name: 'Keratin Treatment',
      desc: 'Smooths and relaxes the hair cuticle with restorative keratin for luminous shine and lasting hair health.',
      price: 200,
      startingAt: true
    }
  ],
  color: [
    {
      id: 'color',
      name: 'All-Over Color',
      desc: 'Rich permanent or semi-permanent color formulated for vibrant tone or seamless grey coverage.',
      price: 120,
      startingAt: true
    },
    {
      id: 'color-haircut',
      name: 'Color & Haircut',
      desc: 'All-over permanent or semi-permanent color paired with a customized salon haircut.',
      price: 140,
      startingAt: true
    },
    {
      id: 'touch-up',
      name: 'Root Touch Up',
      desc: 'Targeted root color refresh to seamlessly blend regrowth and maintain polished depth.',
      price: 100,
      startingAt: true
    },
    {
      id: 'touch-up-haircut',
      name: 'Touch Up & Haircut',
      desc: 'Seamless root color application paired with a customized haircut.',
      price: 100,
      startingAt: true
    },
    {
      id: 'hair-manicure',
      name: 'Hair Manicure',
      desc: 'Translucent Korean hair manicure gloss to coat the hair with mirror-like luster and gentle tone.',
      price: 100,
      startingAt: true
    },
    {
      id: 'mens-color-haircut',
      name: "Men's Color & Haircut",
      desc: 'Natural grey blending or custom tone paired with a tailored men’s haircut.',
      price: 80,
      startingAt: true
    },
    {
      id: 'color-partial-highlight',
      name: 'Color & Partial Highlight',
      desc: 'All-over permanent or semi-permanent color with partial highlights covering approximately half the head.',
      price: 160,
      startingAt: true
    },
    {
      id: 'color-partial-highlight-cut',
      name: 'Color, Partial Highlight & Haircut',
      desc: 'All-over color with partial highlights covering approximately half the head plus a customized haircut.',
      price: 180,
      startingAt: true
    },
    {
      id: 'color-full-highlight',
      name: 'Color & Full Highlight',
      desc: 'All-over permanent or semi-permanent color paired with full dimensional highlights and shadow-root artistry.',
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
      desc: 'Bespoke corrective color formulation to rebalance unwanted tones and restore hair harmony.',
      price: 120,
      startingAt: true
    }
  ],
  highlights: [
    {
      id: 'partial-highlight',
      name: 'Partial Highlight',
      desc: 'Thoughtfully placed foils to bring soft, sunlit brightness around the crown and face.',
      price: 100,
      startingAt: true
    },
    {
      id: 'full-highlight',
      name: 'Full Highlight',
      desc: 'Full dimensional foil artistry creating refined contrast and luminous brightening throughout.',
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

const selectedIds = new Set();
let activeCategory = 'cuts';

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
      const priceNote = item.startingAt ? 'Starting at' : 'Standard rate';
      return `
        <article class="service-row">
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
              ${isSelected ? 'Added ✓' : '+ Add'}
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
    { threshold: 0.12 }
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
  initHeaderAndMobile();
  initTabs();
  renderServices(activeCategory);
  initBeforeAfterSlider();
  initGalleryFilters();
  initLightbox();
  initScrollReveal();

  document.getElementById('visit-clear-btn')?.addEventListener('click', () => {
    selectedIds.clear();
    renderServices(activeCategory);
    updateVisitBar();
  });
});
