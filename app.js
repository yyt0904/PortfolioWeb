/* =========================================================
   Portfolio Interactive Logic
   Project Case Studies, Expandable Catalog, Skill Highlights,
   Scroll Reveal, Pointer Glow, & One-Click Contact Copy
   ========================================================= */

(() => {
  'use strict';

  const PROJECTS = {
    foxconn: {
      id: 'foxconn',
      brand: 'FOXCONN',
      tag: '大型科技展場執行',
      category: 'flagship',
      year: '2025',
      event: 'COMPUTEX TAIPEI',
      scale: '540 m² 雙層主結構展位',
      budgetStatus: '預算內精準結案 · 零重大超支',
      image: 'images/project_foxconn.jpg',
      summary:
        '統籌鴻海科技集團指標性國際科技展場執行，涵蓋雙層鋼構審驗、巨型曲面 LED 牆整合、AI 伺服器與電動車互動展區動線配置。協調客戶行銷團隊、空間設計公司與現場工務工程師，確保 4 天極限進場工期內如期完工驗收。',
      highlights: [
        '同步管理 6 組跨國與在地協力廠商（木作、燈光、AV 視聽、結構技師）',
        '建立分時進場與風險備援表，排除高壓配電與吊點承重衝突',
        '支援高層 Keynote 導覽與媒體日動線，全程零設備中斷',
      ],
      metrics: [
        { label: '展位面積', value: '540 m²' },
        { label: '進場工期', value: '96 hrs' },
        { label: '準時交付率', value: '100%' },
      ],
    },
    asus: {
      id: 'asus',
      brand: 'ASUS',
      tag: 'AI 運算主題展區',
      category: 'ai',
      year: '2025',
      event: 'COMPUTEX / 國際科技大展',
      scale: '360 m² 沉浸式 AI 體驗館',
      budgetStatus: '成本優化 8% · 客戶次年續約',
      image: 'images/project_asus.jpg',
      summary:
        '負責 ASUS AI 運算與消費性旗艦產品主題展區全案專案管理，將概念空間設計轉化為精準施工圖說。整合高亮度微間距 LED、互動體驗機台電力與溫控散熱需求，兼顧視覺質感與高人流耐用性。',
      highlights: [
        '主導三方圖面檢討會議（客戶、設計師、工務），事前消除 20+ 處介面誤差',
        '控管跨部門展品進退場與資安規範，確保未公開新品展示安全無虞',
        '模組化重用展具結構，協助品牌降低後續巡迴展覽製作成本',
      ],
      metrics: [
        { label: '互動展台', value: '28 座' },
        { label: '協力工班', value: '14 組' },
        { label: '預算達成', value: '0 超支' },
      ],
    },
    gigabyte: {
      id: 'gigabyte',
      brand: 'GIGABYTE',
      tag: '伺服器與企業展位',
      category: 'enterprise',
      year: '2024 - 2025',
      event: 'COMPUTEX / MWC 企業解決方案展',
      scale: '420 m² 企業伺服器與液冷展區',
      budgetStatus: '連續兩年回訪合作',
      image: 'images/project_gigabyte.jpg',
      summary:
        '執行技嘉科技企業級伺服器、資料中心與液冷解決方案大型展位，針對重型機櫃承重、獨立配電負載、VIP 商務會議室隔音工程進行精密排程與現場監造，呈現高專業度的 B2B 品牌形象。',
      highlights: [
        '規劃 12 座實機伺服器機櫃地板強化與隱藏式走線系統',
        '統籌 VIP 客戶專屬洽談區動線與即時視聽設備支援',
        '建立標準化點交檢核清單，大幅縮短撤場復原作業時間',
      ],
      metrics: [
        { label: '機櫃整合', value: '12+ 櫃' },
        { label: 'VIP 會議室', value: '6 間' },
        { label: '客戶滿意度', value: '續約合作' },
      ],
    },
    pegatron: {
      id: 'pegatron',
      brand: 'PEGATRON',
      tag: '智慧製造與雲端展區',
      category: 'enterprise',
      year: '2025',
      event: '國際電腦展 / 企業專館',
      scale: '300 m² 模組化品牌展館',
      budgetStatus: '預算精準掌控 · 如期驗收',
      image: 'images/hero_exhibition_hall.jpg',
      summary:
        '整合 PEGATRON 5G 專網、智慧製造與車用電子多事業群參展需求，擔任核心單一窗口，於緊湊時程內完成多部門展示腳本收斂、光影結構打樣與現場技術支援排程。',
      highlights: [
        '橫向整合 4 大事業單位展品規格與電力配置需求',
        '控管結構烤漆與壓克力燈箱打樣品質，精準還原品牌識別色',
        '展期間駐點即時應變，維持每日開館前全區 100% 設備就緒',
      ],
      metrics: [
        { label: '跨事業群', value: '4 BU' },
        { label: '展位規模', value: '300 m²' },
        { label: '異常排除', value: '< 15m' },
      ],
    },
    wiwynn: {
      id: 'wiwynn',
      brand: 'wiwynn',
      tag: '資料中心液冷架構展',
      category: 'ai',
      year: '2024',
      event: '全球雲端與資料中心高峰展',
      scale: '240 m² 高密度機櫃實境展位',
      budgetStatus: '零工安事故 · 預算內交付',
      image: 'images/project_gigabyte.jpg',
      summary:
        '負責緯穎科技新一代 AI 資料中心與浸沒式液冷展示專案執行，精準規劃重機具吊掛進場時序、承重結構驗證與科技感燈帶視覺層次，協助品牌於國際買家面前展現工程實力。',
      highlights: [
        '編制重型液冷展示機組搬運與定位施工安全計畫',
        '優化燈光色溫與展板視角，提升技術導覽清晰度',
        '同步管理海內外採購料件報關與現場組裝時程',
      ],
      metrics: [
        { label: '重型展品', value: '8 組' },
        { label: '工安紀錄', value: '0 事故' },
        { label: '驗收一次過', value: '100%' },
      ],
    },
    msi: {
      id: 'msi',
      brand: 'msi',
      tag: '電競與 AI PC 展區',
      category: 'flagship',
      year: '2024 - 2025',
      event: '國際電競與科技消費展',
      scale: '450 m² 互動電競主舞台',
      budgetStatus: '連續年度回訪 · 零重大超支',
      image: 'images/project_asus.jpg',
      summary:
        '統籌 MSI 大型電競與 AI PC 旗艦展區執行，涵蓋高張力懸吊桁架、互動對戰主舞台聲光控台與百台實機體驗區弱電佈線，於高密度觀展人流中保持場域流暢與系統穩定。',
      highlights: [
        '規劃 80+ 台體驗機台隱藏式網路與高負載獨立迴路',
        '統籌舞台活動彩排、燈光程式對點與現場人流動線管制',
        '精準控管追加項目與替代工法，嚴守年度專案預算上限',
      ],
      metrics: [
        { label: '實機體驗', value: '80+ 台' },
        { label: '展位規模', value: '450 m²' },
        { label: '次年合作', value: '續約' },
      ],
    },
  };

  const EXTRA_PROJECT_IDS = ['pegatron', 'wiwynn', 'msi'];

  const SKILL_NOTES = {
    '多專案管理':
      '同步推進多場跨國展會檔期，以甘特圖關鍵路徑控管設計定案、結構送審、進場施工與點交節點。',
    '三方溝通整合':
      '擔任客戶端、空間設計師與現場工務團隊之間的轉譯核心，確保創意美感、結構安全與施工可行性一致對齊。',
    '零重大超支':
      '建立透明報價比價與變更單控管機制，事前辨識高風險工項與替代材質，維持全案穩定落於預算內。',
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  // 4. Expandable "所有項目 →" showcase
  function initAllProjectsToggle() {
    const toggleBtn = document.getElementById('toggle-all-projects');
    const extraContainer = document.getElementById('extra-projects-container');
    if (!toggleBtn || !extraContainer) return;

    // Render extra cards lazily once
    const extraHtml = EXTRA_PROJECT_IDS.map((id) => {
      const p = PROJECTS[id];
      return `
        <button
          type="button"
          data-project-trigger="${p.id}"
          data-component-id="card-interactive"
          data-component-type="card"
          data-component-variant="interactive"
          class="group relative block w-full text-left overflow-hidden rounded-lg bg-slate-surface border border-pure-white/10 hover:border-electric-cyan/60 transition-colors duration-state-change ease-state-change min-h-[340px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan cursor-pointer"
        >
          <img
            src="${p.image}"
            alt="${p.brand} ${p.tag}實景"
            class="absolute inset-0 w-full h-full object-cover object-center opacity-80 group-hover:scale-105 transition-transform duration-surface-enter ease-surface-enter"
            loading="lazy"
          >
          <div class="absolute inset-0 bg-gradient-to-t from-obsidian-bg via-obsidian-bg/65 to-obsidian-bg/20"></div>
          <div class="relative h-full min-h-[340px] flex flex-col justify-between p-gutter-xl">
            <div class="flex items-center justify-between">
              <span class="font-mono text-mono-tag text-cool-silver bg-obsidian-bg/70 px-gutter-sm py-gutter-xs rounded-sm border border-pure-white/10 backdrop-blur-md">${p.year}</span>
              <span class="material-symbols-outlined text-title-lg text-pure-white/60 group-hover:text-electric-cyan group-hover:translate-x-0.5 transition-all duration-state-change">arrow_outward</span>
            </div>
            <div class="flex flex-col gap-gutter-sm">
              <span data-design-text-token="mono-tag" class="inline-block w-fit px-gutter-sm py-gutter-xs rounded-sm bg-obsidian-bg/80 border border-electric-cyan/40 font-mono text-mono-tag text-electric-cyan backdrop-blur-md">${p.tag}</span>
              <h3 data-design-text-token="headline-md" class="font-headline text-headline-md text-pure-white">${p.brand}</h3>
            </div>
          </div>
        </button>
      `;
    }).join('');

    extraContainer.innerHTML = extraHtml;

    let expanded = false;
    const labelEl = toggleBtn.querySelector('span');

    toggleBtn.addEventListener('click', () => {
      expanded = !expanded;
      extraContainer.classList.toggle('hidden', !expanded);
      toggleBtn.setAttribute('aria-expanded', String(expanded));
      if (labelEl) {
        labelEl.textContent = expanded ? '收合精選 ↑' : '所有項目 →';
      }
      if (expanded) {
        bindProjectModalTriggers(extraContainer);
      }
    });
  }

  // 5. Case Study Detail Modal
  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const project = PROJECTS[projectId];
    const modal = document.getElementById('project-modal');
    if (!project || !modal) return;

    lastFocusedEl = document.activeElement;

    document.getElementById('modal-image').src = project.image;
    document.getElementById('modal-image').alt = `${project.brand} ${project.tag}`;
    document.getElementById('modal-tag').textContent = project.tag;
    document.getElementById('modal-year').textContent = `${project.year} · ${project.event}`;
    document.getElementById('modal-title').textContent = project.brand;
    document.getElementById('modal-scale').textContent = project.scale;
    document.getElementById('modal-budget').textContent = project.budgetStatus;
    document.getElementById('modal-summary').textContent = project.summary;

    const metricsEl = document.getElementById('modal-metrics');
    metricsEl.innerHTML = project.metrics
      .map(
        (m) => `
        <div class="rounded-md bg-obsidian-bg/70 border border-pure-white/10 p-gutter-md flex flex-col gap-1">
          <span class="font-mono text-title-lg text-electric-cyan tabular-nums">${m.value}</span>
          <span class="font-label text-label-sm text-cool-silver">${m.label}</span>
        </div>
      `
      )
      .join('');

    const highlightsEl = document.getElementById('modal-highlights');
    highlightsEl.innerHTML = project.highlights
      .map(
        (item) => `
        <li class="flex items-start gap-gutter-sm font-body text-body-md text-cool-silver">
          <span class="w-1.5 h-1.5 rounded-full bg-electric-cyan mt-2.5 shrink-0 shadow-[0_0_8px_rgba(0,210,255,0.85)]"></span>
          <span>${item}</span>
        </li>
      `
      )
      .join('');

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
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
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
    const contactCta = document.getElementById('modal-contact-cta');

    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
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
      if (e.key === 'Escape') closeProjectModal();
    });
  }

  // 6. Interactive Skill Chips in About Section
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

  // 7. One-click copy buttons with Obsidian Toast feedback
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
    initAllProjectsToggle();
    initProjectModal();
    initSkillChips();
    initCopyButtons();
  });
})();
