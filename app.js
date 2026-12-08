/* =========================================================
   Portfolio Homepage Interactive Logic
   Navigation Scroll Spy, Pointer Glow, Scroll Reveal & Metrics,
   Multi-Photo Case Study Modal, Skill Highlights, & Contact Copy
   ========================================================= */

(() => {
  'use strict';

  const DATA = window.PORTFOLIO_DATA || {};
  const PROJECTS = DATA.PROJECTS || {};
  const SKILL_NOTES = DATA.SKILL_NOTES || {};

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getGallery(project) {
    if (Array.isArray(project.gallery) && project.gallery.length > 0) {
      return project.gallery;
    }
    return [{ src: project.image, caption: `${project.brand} ${project.tag}實景` }];
  }

  // 1. Header scroll state & active nav link tracking
  function initNavigation() {
    const nav = document.getElementById('site-nav');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = ['projects', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      if (nav) {
        nav.classList.toggle('is-scrolled', window.scrollY > 36);
      }
      const scrollPos = window.scrollY + 180;
      let activeId = '';
      for (const section of sections) {
        if (scrollPos >= section.offsetTop) {
          activeId = section.id;
        }
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        link.classList.toggle('is-active', href === `#${activeId}`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile drawer menu toggle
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

  // 2. Pointer-tracking radial glow on Bento cards
  function initPointerGlow() {
    if (prefersReducedMotion) return;
    document.querySelectorAll('.bento-glow-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  // 3. Scroll reveal & metric count-up animation
  function initRevealAndMetrics() {
    const revealEls = document.querySelectorAll('.reveal-up');
    const metricEls = document.querySelectorAll('[data-count-target]');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const metricObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.countTarget, 10);
          const suffix = el.dataset.countSuffix || '';
          const duration = 900;
          const start = performance.now();

          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            el.textContent = `${current}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = `${target}${suffix}`;
            }
          };

          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    metricEls.forEach((el) => metricObserver.observe(el));
  }

  // 4. Case Study Detail Modal with Multi-Photo Gallery
  const modalState = {
    projectId: null,
    photoIndex: 0,
    lastFocusedEl: null,
  };

  function renderModalPhoto() {
    const project = PROJECTS[modalState.projectId];
    if (!project) return;
    const gallery = getGallery(project);
    const total = gallery.length;
    const idx = ((modalState.photoIndex % total) + total) % total;
    modalState.photoIndex = idx;
    const current = gallery[idx];

    const imgEl = document.getElementById('modal-image');
    const counterEl = document.getElementById('modal-photo-counter');
    const captionEl = document.getElementById('modal-photo-caption');
    const prevBtn = document.getElementById('modal-prev-photo');
    const nextBtn = document.getElementById('modal-next-photo');
    const thumbsEl = document.getElementById('modal-thumbnails');

    if (imgEl) {
      imgEl.src = current.src;
      imgEl.alt = `${project.brand} — ${current.caption}`;
    }
    if (counterEl) counterEl.textContent = `${idx + 1} / ${total}`;
    if (captionEl) captionEl.textContent = current.caption;

    const hideNav = total <= 1;
    if (prevBtn) prevBtn.classList.toggle('hidden', hideNav);
    if (nextBtn) nextBtn.classList.toggle('hidden', hideNav);

    if (thumbsEl) {
      thumbsEl.innerHTML = gallery
        .map(
          (photo, i) => `
          <button
            type="button"
            data-modal-thumb="${i}"
            aria-label="檢視第 ${i + 1} 張照片"
            aria-pressed="${i === idx}"
            class="gallery-thumb ${i === idx ? 'is-active' : 'opacity-65 hover:opacity-100'} w-12 h-8 rounded-sm overflow-hidden border border-pure-white/15 bg-obsidian-bg transition-all duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
          >
            <img src="${photo.src}" alt="" class="w-full h-full object-cover object-center">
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

  function openProjectModal(projectId) {
    const project = PROJECTS[projectId];
    const modal = document.getElementById('project-modal');
    if (!project || !modal) return;

    modalState.projectId = projectId;
    modalState.photoIndex = 0;
    modalState.lastFocusedEl = document.activeElement;

    const tagEl = document.getElementById('modal-tag');
    const yearEl = document.getElementById('modal-year');
    const titleEl = document.getElementById('modal-title');
    if (tagEl) tagEl.textContent = project.tag;
    if (yearEl) yearEl.textContent = `${project.year} · ${project.event}`;
    if (titleEl) titleEl.textContent = project.brand;

    const archiveCta = document.getElementById('modal-archive-cta');
    if (archiveCta) {
      archiveCta.href = project.yearGroup
        ? `projects.html?year=${encodeURIComponent(project.yearGroup)}`
        : 'projects.html';
    }

    renderModalPhoto();

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (modalState.lastFocusedEl && typeof modalState.lastFocusedEl.focus === 'function') {
      modalState.lastFocusedEl.focus();
    }
  }

  function bindProjectModalTriggers(root = document) {
    root.querySelectorAll('[data-project-trigger]').forEach((el) => {
      if (el.dataset.bound === 'true') return;
      el.dataset.bound = 'true';
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openProjectModal(el.dataset.projectTrigger);
      });
    });
  }

  function initProjectModal() {
    bindProjectModalTriggers(document);

    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const prevBtn = document.getElementById('modal-prev-photo');
    const nextBtn = document.getElementById('modal-next-photo');
    const contactCta = document.getElementById('modal-contact-cta');

    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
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
    if (contactCta) {
      contactCta.addEventListener('click', () => {
        closeProjectModal();
      });
    }
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!modal || !modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeProjectModal();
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

  // 5. Interactive Skill Chips in About Section
  function initSkillChips() {
    const chips = Array.from(document.querySelectorAll('[data-skill-chip]'));
    const detailBox = document.getElementById('skill-detail-box');
    const detailText = document.getElementById('skill-detail-text');
    if (!chips.length || !detailBox || !detailText) return;

    let activeKey = null;

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.skillChip;
        if (activeKey === key) {
          activeKey = null;
          chip.classList.remove('is-selected');
          chip.setAttribute('aria-pressed', 'false');
          detailBox.classList.add('hidden');
          return;
        }
        activeKey = key;
        chips.forEach((c) => {
          const isMatch = c === chip;
          c.classList.toggle('is-selected', isMatch);
          c.setAttribute('aria-pressed', String(isMatch));
        });
        detailText.textContent = SKILL_NOTES[key] || '';
        detailBox.classList.remove('hidden');
      });
    });
  }

  // 6. One-click copy buttons with Obsidian Toast feedback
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
    initPointerGlow();
    initRevealAndMetrics();
    initProjectModal();
    initSkillChips();
    initCopyButtons();
  });
})();
