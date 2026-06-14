document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavigation();
  initSearch();
  initMobileMenu();
  initScrollReveal();
  initParallax();
  updateCartBadge();
});

function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 800);
  });
  setTimeout(() => loader.classList.add('hidden'), 3000);
}

function initNavigation() {
  const header = document.querySelector('.nav-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const progress = document.querySelector('.hero-progress');
  if (!slides.length) return;

  let current = 0;
  let interval;
  const duration = 6000;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = index;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
    resetProgress();
  }

  function next() {
    goTo((current + 1) % slides.length);
  }

  function resetProgress() {
    if (!progress) return;
    progress.style.transition = 'none';
    progress.style.width = '0%';
    requestAnimationFrame(() => {
      progress.style.transition = `width ${duration}ms linear`;
      progress.style.width = '100%';
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(interval);
      goTo(i);
      interval = setInterval(next, duration);
    });
  });

  resetProgress();
  interval = setInterval(next, duration);
}

function initSearch() {
  const overlay = document.getElementById('searchOverlay');
  const openBtns = document.querySelectorAll('[data-search-open]');
  const closeBtn = document.getElementById('searchClose');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');

  if (!overlay) return;

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => input?.focus(), 400);
    });
  });

  closeBtn?.addEventListener('click', closeSearch);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSearch();
  });

  function closeSearch() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if (input) input.value = '';
    if (results) results.innerHTML = '';
  }

  input?.addEventListener('input', (e) => {
    const query = e.target.value;
    if (!results) return;

    if (query.length < 2) {
      results.innerHTML = renderTrendingSearch();
      return;
    }

    const matches = searchProducts(query);
    if (matches.length === 0) {
      results.innerHTML = '<p class="text-white/40 font-body text-sm mt-4">No results found</p>';
      return;
    }

    results.innerHTML = matches
      .map(
        (p) => `
      <a href="product.html?id=${p.id}" class="search-result-item">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <div>
          <p class="font-accent text-xs tracking-widest uppercase text-white/50">${p.brand}</p>
          <p class="font-display text-lg">${p.name}</p>
          <p class="text-rose-gold font-body text-sm mt-1">${formatPrice(p.price)}</p>
        </div>
      </a>`
      )
      .join('');
  });

  if (results) results.innerHTML = renderTrendingSearch();
}

function renderTrendingSearch() {
  const trending = getTrendingProducts().slice(0, 4);
  return `
    <p class="font-accent text-xs tracking-widest uppercase text-white/40 mb-4">Trending Now</p>
    ${trending
      .map(
        (p) => `
      <a href="product.html?id=${p.id}" class="search-result-item">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <div>
          <p class="font-accent text-xs tracking-widest uppercase text-white/50">${p.category}</p>
          <p class="font-display text-lg">${p.name}</p>
          <p class="text-rose-gold font-body text-sm mt-1">${formatPrice(p.price)}</p>
        </div>
      </a>`
      )
      .join('')}
    <p class="font-accent text-xs tracking-widest uppercase text-white/40 mt-8 mb-4">Popular Collections</p>
    <div class="flex flex-wrap gap-2">
      ${CATEGORIES.slice(0, 6)
        .map(
          (c) =>
            `<a href="shop.html?category=${encodeURIComponent(c)}" class="filter-pill">${c}</a>`
        )
        .join('')}
    </div>`;
}

function initMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const openBtn = document.getElementById('mobileMenuOpen');
  const closeBtn = document.getElementById('mobileMenuClose');

  openBtn?.addEventListener('click', () => {
    menu?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  closeBtn?.addEventListener('click', () => {
    menu?.classList.remove('open');
    document.body.style.overflow = '';
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function initParallax() {
  const parallaxEls = document.querySelectorAll('.parallax-bg');
  if (!parallaxEls.length) return;

  window.addEventListener('scroll', () => {
    parallaxEls.forEach((el) => {
      const rect = el.parentElement.getBoundingClientRect();
      const speed = 0.3;
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (rect.top - window.innerHeight / 2) * speed;
        el.style.transform = `translateY(${offset}px)`;
      }
    });
  });
}

function renderProductCard(product) {
  const wished = isInWishlist(product.id);
  return `
    <div class="product-card reveal" data-product-id="${product.id}">
      <a href="product.html?id=${product.id}" class="block">
        <div class="product-card-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <img src="${product.hoverImage}" alt="${product.name}" class="img-hover" loading="lazy">
          <button class="wishlist-btn ${wished ? 'active' : ''}" data-wishlist="${product.id}" aria-label="Add to wishlist" onclick="event.preventDefault(); toggleWishlist(${product.id}); this.classList.toggle('active');">
            <svg width="18" height="18" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <div class="product-card-actions">
            <button class="product-card-action" onclick="event.preventDefault(); addToCart(${product.id})">Quick Add</button>
            <a href="product.html?id=${product.id}" class="product-card-action">View Details</a>
          </div>
        </div>
        <div class="pt-4 pb-2">
          <p class="font-accent text-xs tracking-widest uppercase text-white/40 mb-1">${product.brand}</p>
          <h3 class="font-display text-lg mb-2">${product.name}</h3>
          <div class="flex items-center justify-between">
            <p class="text-rose-gold font-body">${formatPrice(product.price)}</p>
            <div class="flex items-center gap-1 text-xs">${renderStars(product.rating)}</div>
          </div>
        </div>
      </a>
    </div>`;
}

function renderProductGrid(products, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = products.map(renderProductCard).join('');
  initScrollReveal();
}
