/* =========================================================
   Projects Page Interactive Logic (Compact Yearly Tabs Edition)
   Single-Year Tab View (2026 / 2025 / 2024), Compact 3-Col Cards,
   Uncropped Multi-Photo Lightbox Modal, & Contact Copy Toast
   Data source: portfolio-archive-data.js (window.PORTFOLIO_ARCHIVE)
   ========================================================= */

(() => {
  'use strict';

  const ARCHIVE = window.PORTFOLIO_ARCHIVE || {};
  const YEARS = (ARCHIVE.years || []).filter((y) => y.id !== 'all');
  const CATEGORIES = ARCHIVE.categories || [];
  const EXHIBITIONS = ARCHIVE.exhibitions || [];

  const EXHIBITION_MAP = EXHIBITIONS.reduce((acc, ex) => {
    acc[ex.id] = ex;
    return acc;
  }, {});

  const SHORT_CAT_LABELS = {
    all: '全部',
    'ai-compute': 'AI 運算',
    'semicon-embedded': '半導體',
    'industrial-energy': '製造能源',
    medtech: '醫療生技',
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    year: YEARS[0] ? YEARS[0].id : '2026',
    category: 'all',
  };

  const modalState = {
    exhibitionId: null,
    photoIndex: 0,
    lastFocusedEl: null,
  };

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // 1. Header scroll state & mobile drawer
  function initNavigation() {
    const nav = document.getElementById('site-nav');
    const onScroll = () => {
      if (nav) {
        nav.classList.toggle('is-scrolled', window.scrollY > 36);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('mobile-menu-icon');

    if (menuBtn && mobileMenu) {
      const setOpen = (open) => {
        mobileMenu.classList.toggle('hidden', !open);
        menuBtn.setAttribute('aria-expanded', String(open));
        if (menuIcon) menuIcon.textContent = open ? 'close' : 'menu';
      };

      menuBtn.addEventListener('click', () => {
        const isOpen = !mobileMenu.classList.contains('hidden');
        setOpen(!isOpen);
      });

      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });
    }
  }

  // 2. Pointer-tracking radial glow
  function bindPointerGlow(root = document) {
    if (prefersReducedMotion) return;
    root.querySelectorAll('.bento-glow-card').forEach((card) => {
      if (card.dataset.glowBound === 'true') return;
      card.dataset.glowBound = 'true';
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  // 3. URL Query Sync
  function syncUrlQuery() {
    if (!window.history || !window.history.replaceState) return;
    const params = new URLSearchParams();
    params.set('year', state.year);
    if (state.category !== 'all') params.set('category', state.category);
    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, '', nextUrl);
  }

  // 4. Render Primary Year Tabs (2026 / 2025 / 2024) + Compact Category Pills
  function renderControls() {
    const yearTabsEl = document.getElementById('year-tabs');
    const categoryFiltersEl = document.getElementById('category-filters');

    if (yearTabsEl) {
      yearTabsEl.innerHTML = YEARS.map((y) => {
        const isActive = state.year === y.id;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            data-year-tab="${y.id}"
            class="filter-tab ${isActive ? 'is-active' : ''} inline-flex items-center justify-center px-gutter-lg py-gutter-xs rounded-full bg-slate-surface/85 border border-pure-white/10 text-cool-silver hover:text-pure-white hover:border-electric-cyan/50 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan cursor-pointer"
          >
            <span class="font-display text-title-lg tabular-nums">${escapeHtml(y.label)}</span>
          </button>
        `;
      }).join('');

      yearTabsEl.querySelectorAll('[data-year-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.year = btn.dataset.yearTab;
          state.category = 'all';
          syncUrlQuery();
          renderControls();
          renderGrid();
        });
      });
    }

    if (categoryFiltersEl) {
      const yearScoped = EXHIBITIONS.filter((ex) => ex.year === state.year);
      const presentCategories = CATEGORIES.filter(
        (cat) => cat.id === 'all' || yearScoped.some((ex) => ex.category === cat.id)
      );

      categoryFiltersEl.innerHTML = presentCategories
        .map((cat) => {
          const isActive = state.category === cat.id;
          const label = SHORT_CAT_LABELS[cat.id] || cat.label;
          return `
            <button
              type="button"
              aria-pressed="${isActive}"
              data-category-chip="${cat.id}"
              class="filter-chip ${isActive ? 'is-active' : ''} px-3 py-1 rounded-full bg-obsidian-bg/65 border border-pure-white/10 text-cool-silver hover:text-pure-white hover:border-electric-cyan/45 font-label text-label-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan cursor-pointer"
            >
              ${escapeHtml(label)}
            </button>
          `;
        })
        .join('');

      categoryFiltersEl.querySelectorAll('[data-category-chip]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.category = btn.dataset.categoryChip;
          syncUrlQuery();
          renderControls();
          renderGrid();
        });
      });
    }
  }

  // 5. Render Ultra-Compact 3-Column Bento Grid for Active Year
  function buildExhibitionCardHtml(ex) {
    const photos = ex.photos || [];
    const brands = ex.brands || photos.map((p) => p.brand);
    const visibleBrands = brands.slice(0, 3);
    const extraCount = brands.length - visibleBrands.length;

    const brandPillsHtml =
      visibleBrands
        .map(
          (b) => `
          <span class="inline-flex items-center px-2 py-0.5 rounded-full bg-obsidian-bg/75 border border-pure-white/10 font-mono text-[11px] leading-4 text-cool-silver group-hover:border-electric-cyan/30 transition-colors truncate max-w-[130px]">
            ${escapeHtml(b)}
          </span>
        `
        )
        .join('') +
      (extraCount > 0
        ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full bg-electric-cyan/10 border border-electric-cyan/30 font-mono text-[11px] leading-4 text-electric-cyan tabular-nums">+${extraCount}</span>`
        : '');

    return `
      <button
        type="button"
        data-open-exhibition="${ex.id}"
        aria-label="檢視 ${escapeHtml(ex.title)} 展場實景照片（共 ${photos.length} 張）"
        class="bento-glow-card group text-left rounded-xl overflow-hidden bg-slate-surface/85 border border-pure-white/10 hover:border-electric-cyan/55 transition-colors duration-state-change ease-state-change flex flex-col shadow-[0_8px_24px_rgba(0,0,0,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan cursor-pointer"
      >
        <!-- 3:2 Full-Booth Uncropped Thumbnail (Ambient Backdrop + object-contain) -->
        <div class="relative w-full aspect-[3/2] overflow-hidden bg-obsidian-bg flex items-center justify-center">
          <img
            src="${escapeHtml(ex.cover)}"
            alt=""
            aria-hidden="true"
            loading="lazy"
            class="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-xl opacity-35 brightness-50 pointer-events-none"
          >
          <img
            src="${escapeHtml(ex.cover)}"
            alt="${escapeHtml(ex.title)} 展場完整實景"
            loading="lazy"
            class="relative z-10 w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-surface-enter ease-surface-enter"
          >
          <div class="absolute inset-0 z-20 bg-gradient-to-t from-obsidian-bg/45 via-transparent to-obsidian-bg/20 pointer-events-none"></div>

          <div class="absolute z-30 top-gutter-sm left-gutter-sm right-gutter-sm flex items-center justify-between gap-gutter-sm">
            <span class="px-2 py-0.5 rounded-sm bg-obsidian-bg/80 border border-pure-white/15 backdrop-blur-md font-mono text-[11px] leading-4 text-cool-silver">
              ${escapeHtml(ex.categoryLabel)}
            </span>
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-obsidian-bg/80 border border-electric-cyan/35 backdrop-blur-md font-mono text-[11px] leading-4 text-electric-cyan tabular-nums">
              <span class="material-symbols-outlined text-label-sm" aria-hidden="true">photo_library</span>
              <span>${photos.length} 張</span>
            </span>
          </div>
        </div>

        <!-- Compact Card Body: Title + Location + Compact Brand Pills -->
        <div class="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-sm">
          <div class="flex flex-col gap-0.5">
            <div class="flex items-center justify-between gap-gutter-sm">
              <h2 class="font-headline text-title-lg text-pure-white group-hover:text-electric-cyan transition-colors duration-state-change truncate">
                ${escapeHtml(ex.title)}
              </h2>
              <span class="material-symbols-outlined text-title-lg text-muted-silver group-hover:text-electric-cyan group-hover:translate-x-0.5 transition-all duration-state-change shrink-0" aria-hidden="true">arrow_outward</span>
            </div>
            <p class="font-label text-label-sm text-cool-silver truncate">
              ${escapeHtml(ex.location)}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-1.5 pt-gutter-sm border-t border-pure-white/10">
            ${brandPillsHtml}
          </div>
        </div>
      </button>
    `;
  }

  function renderGrid() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const filtered = EXHIBITIONS.filter((ex) => {
      const matchYear = ex.year === state.year;
      const matchCat = state.category === 'all' || ex.category === state.category;
      return matchYear && matchCat;
    });

    grid.innerHTML = filtered.map(buildExhibitionCardHtml).join('');
    bindPointerGlow(grid);

    grid.querySelectorAll('[data-open-exhibition]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openExhibitionModal(btn.dataset.openExhibition, 0);
      });
    });
  }

  // 6. Uncropped Multi-Photo Lightbox Modal
  function renderModalPhoto() {
    const ex = EXHIBITION_MAP[modalState.exhibitionId];
    if (!ex || !ex.photos.length) return;

    const total = ex.photos.length;
    const idx = ((modalState.photoIndex % total) + total) % total;
    modalState.photoIndex = idx;
    const current = ex.photos[idx];

    const imgEl = document.getElementById('modal-image');
    const counterEl = document.getElementById('modal-photo-counter');
    const brandBadgeEl = document.getElementById('modal-brand-badge');
    const captionEl = document.getElementById('modal-photo-caption');
    const prevBtn = document.getElementById('modal-prev-photo');
    const nextBtn = document.getElementById('modal-next-photo');
    const thumbsWrap = document.getElementById('modal-thumbnails-wrap');
    const thumbsEl = document.getElementById('modal-thumbnails');

    if (imgEl) {
      imgEl.src = current.src;
      imgEl.alt = current.caption;
    }
    if (counterEl) counterEl.textContent = `${idx + 1} / ${total}`;
    if (brandBadgeEl) brandBadgeEl.textContent = current.brand;
    if (captionEl) captionEl.textContent = current.caption;

    const hideNav = total <= 1;
    if (prevBtn) prevBtn.classList.toggle('hidden', hideNav);
    if (nextBtn) nextBtn.classList.toggle('hidden', hideNav);
    if (thumbsWrap) thumbsWrap.classList.toggle('hidden', hideNav);

    if (thumbsEl && !hideNav) {
      thumbsEl.innerHTML = ex.photos
        .map(
          (photo, i) => `
          <button
            type="button"
            data-modal-thumb="${i}"
            aria-label="檢視 ${escapeHtml(photo.brand)} 展場照片"
            aria-pressed="${i === idx}"
            class="gallery-thumb ${i === idx ? 'is-active' : 'opacity-65 hover:opacity-100'} rounded-md overflow-hidden border border-pure-white/15 bg-obsidian-bg transition-all cursor-pointer flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
          >
            <div class="aspect-[16/10] w-full overflow-hidden">
              <img src="${escapeHtml(photo.src)}" alt="" class="w-full h-full object-cover object-center">
            </div>
            <span class="px-2 py-1 font-mono text-[11px] leading-tight ${i === idx ? 'text-electric-cyan' : 'text-cool-silver'} truncate bg-obsidian-bg/95">${escapeHtml(photo.brand)}</span>
          </button>
        `
        )
        .join('');

      thumbsEl.querySelectorAll('[data-modal-thumb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          modalState.photoIndex = parseInt(btn.dataset.modalThumb, 10) || 0;
          renderModalPhoto();
        });
      });
    }
  }

  function openExhibitionModal(exhibitionId, initialPhotoIndex = 0) {
    const ex = EXHIBITION_MAP[exhibitionId];
    const modal = document.getElementById('project-modal');
    if (!ex || !modal) return;

    modalState.exhibitionId = exhibitionId;
    modalState.photoIndex = initialPhotoIndex;
    modalState.lastFocusedEl = document.activeElement;

    document.getElementById('modal-tag').textContent = ex.categoryLabel;
    document.getElementById('modal-year').textContent = `${ex.year} 年度`;
    document.getElementById('modal-title').textContent = ex.title;
    document.getElementById('modal-location').textContent = ex.location;
    document.getElementById('modal-summary').textContent = ex.summary;

    renderModalPhoto();

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeExhibitionModal() {
    const modal = document.getElementById('project-modal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (modalState.lastFocusedEl && typeof modalState.lastFocusedEl.focus === 'function') {
      modalState.lastFocusedEl.focus();
    }
  }

  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const backBtn = document.getElementById('modal-back-btn');
    const contactCta = document.getElementById('modal-contact-cta');
    const prevBtn = document.getElementById('modal-prev-photo');
    const nextBtn = document.getElementById('modal-next-photo');

    if (closeBtn) closeBtn.addEventListener('click', closeExhibitionModal);
    if (backBtn) backBtn.addEventListener('click', closeExhibitionModal);
    if (contactCta) contactCta.addEventListener('click', closeExhibitionModal);
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        modalState.photoIndex -= 1;
        renderModalPhoto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        modalState.photoIndex += 1;
        renderModalPhoto();
      });
    }
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeExhibitionModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!modal || !modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeExhibitionModal();
      if (e.key === 'ArrowLeft') {
        modalState.photoIndex -= 1;
        renderModalPhoto();
      }
      if (e.key === 'ArrowRight') {
        modalState.photoIndex += 1;
        renderModalPhoto();
      }
    });
  }

  // 7. One-click Contact Copy & Toast
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy-value]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        const value = btn.dataset.copyValue;
        const label = btn.dataset.copyLabel || '聯絡資訊';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(value);
          } else {
            const ta = document.createElement('textarea');
            ta.value = value;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          showToast(`已複製${label}：${value}`);
        } catch {
          showToast(`無法自動複製，請手動選取：${value}`);
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    bindPointerGlow(document);
    initProjectModal();
    initCopyButtons();

    const params = new URLSearchParams(window.location.search);
    const yearParam = params.get('year');
    const catParam = params.get('category');

    if (yearParam && YEARS.some((y) => y.id === yearParam)) {
      state.year = yearParam;
    }
    if (catParam && CATEGORIES.some((c) => c.id === catParam)) {
      state.category = catParam;
    }

    renderControls();
    renderGrid();

    const exhibitionParam = params.get('exhibition');
    if (exhibitionParam && EXHIBITION_MAP[exhibitionParam]) {
      openExhibitionModal(exhibitionParam, 0);
    }
  });
})();
