/* =========================================================
   Portfolio Curated Flagship Projects Data Store (2024 - 2026)
   Shared by index.html & projects.html (real photos from 作品集/)
   ========================================================= */

(() => {
  'use strict';

  const PROJECT_FILTER_CATEGORIES = [
    { id: 'all', label: '全部' },
    { id: 'ai-server', label: 'AI 與伺服器' },
    { id: 'flagship', label: '品牌旗艦館' },
    { id: 'international', label: '國際展會' },
  ];

  const PROJECTS = {
    foxconn: {
      id: 'foxconn',
      brand: 'FOXCONN',
      subtitle: '大型科技展場主館執行',
      tag: '品牌旗艦館',
      category: 'flagship',
      categories: ['flagship', 'international'],
      year: '2025 - 2026',
      yearGroup: '2025',
      featured: true,
      event: 'COMPUTEX 2025 / GTC 2025 / OCP',
      location: '台北南港展覽館 / 美國聖荷西',
      scale: '540 m² 雙層主結構展位',
      budgetStatus: '預算內精準結案 · 零重大超支',
      oneLiner: '雙層鋼構主館與 NVIDIA GB300 旗艦展場 96 小時精準落地',
      coreTags: ['預算零超支', '雙層結構整合', '跨國團隊協調'],
      image: 'images/portfolio/2025-gtc-foxconn.jpg',
      gallery: [
        {
          src: 'images/portfolio/2025-gtc-foxconn.jpg',
          caption: 'FOXCONN｜GTC 2025 美國聖荷西國際 AI 大展展位實景',
        },
        {
          src: 'images/portfolio/2025-computex-foxconn.jpg',
          caption: 'FOXCONN｜COMPUTEX 2025 NVIDIA GB300 NVL72 主館實景',
        },
        {
          src: 'images/portfolio/2025-ocp-ingrasys.jpg',
          caption: 'Ingrasys（鴻佰科技）｜OCP 2025 開放運算高峰會實景',
        },
        {
          src: 'images/portfolio/2026-ocp-ingrasys.jpg',
          caption: 'Ingrasys（鴻佰科技）｜OCP 2026 資料中心液冷展位實景',
        },
      ],
      summary:
        '統籌鴻海科技集團指標性國際科技展場執行，涵蓋雙層鋼構審驗、巨型 LED 牆整合、AI 伺服器與智慧製造互動展區動線配置。協調客戶行銷團隊、空間設計公司與現場工務工程師，於極限進場工期內完成高品質驗收。',
      highlights: [
        '同步整合客戶端、空間設計師與 6 組跨國／在地協力工班（木作、燈光、AV、結構技師）',
        '建立分時進場甘特圖與風險備援機制，事前排除高壓配電與吊點承重介面衝突',
        '全程掌控預算與變更單控管，支援高層 Keynote 導覽與媒體日零設備中斷',
      ],
      scheduleAndCost:
        '於 96 小時極限進場期內達成 100% 準時交付，透過事前工項分流與透明比價控管，全案維持零重大超支並順利通過雙層結構安全驗收。',
      metrics: [
        { label: '展位面積', value: '540 m²' },
        { label: '進場工期', value: '96 hrs' },
        { label: '準時交付率', value: '100%' },
      ],
    },
    asus: {
      id: 'asus',
      brand: 'ASUS',
      subtitle: 'AI 運算主題展區全案落地',
      tag: 'AI 與伺服器',
      category: 'ai-server',
      categories: ['ai-server', 'international'],
      year: '2025 - 2026',
      yearGroup: '2026',
      featured: true,
      event: 'COMPUTEX 2026 / GTC 2025 / SC25',
      location: '台北南港展覽館 / 美國',
      scale: '360 m² 沉浸式 AI 體驗館',
      budgetStatus: '成本優化 8% · 客戶次年續約',
      oneLiner: '橫跨 COMPUTEX、GTC 與 SC25 的次世代 AI 運算體驗館',
      coreTags: ['成本優化 8%', '跨部門整合', '客戶次年續約'],
      image: 'images/portfolio/2025-gtc-asus.jpg',
      gallery: [
        {
          src: 'images/portfolio/2025-gtc-asus.jpg',
          caption: 'ASUS｜GTC 2025 AI 伺服器與運算解決方案展位實景',
        },
        {
          src: 'images/portfolio/2026-computex-asus.jpg',
          caption: 'ASUS｜COMPUTEX 2026 NVIDIA HGX B300 運算主題展區實景',
        },
        {
          src: 'images/portfolio/2025-supercomputing-asus.jpg',
          caption: 'ASUS｜Supercomputing 2025 美國超級運算大展實景',
        },
      ],
      summary:
        '負責 ASUS AI 運算與旗艦伺服器主題展區全案專案管理，橫跨 COMPUTEX、GTC 與 Supercomputing 國際大展，將概念空間設計轉化為精準施工圖說，整合高負載電力、溫控散熱與互動體驗需求。',
      highlights: [
        '主導客戶端、空間設計師與工務三方圖面檢討，事前消除 20+ 處施工介面誤差',
        '控管跨部門展品進退場與資安規範，確保未公開伺服器新品展示安全無虞',
        '導入模組化可復用展具結構，直接協助品牌降低後續海外巡迴展覽製作成本',
      ],
      scheduleAndCost:
        '透過模組化展具複用與精準料件採購規劃，達成整體製作成本優化 8%、預算零超支，並贏得客戶跨年度多場國際展會續約。',
      metrics: [
        { label: '互動展台', value: '28 座' },
        { label: '協力工班', value: '14 組' },
        { label: '成本優化', value: '8%' },
      ],
    },
    gigabyte: {
      id: 'gigabyte',
      brand: 'GIGABYTE',
      subtitle: '企業伺服器與液冷解決方案展位',
      tag: 'AI 與伺服器',
      category: 'ai-server',
      categories: ['ai-server', 'international'],
      year: '2025 - 2026',
      yearGroup: '2026',
      featured: true,
      event: 'GTC 2025 / GTC 2026 / SC25',
      location: '美國聖荷西 / 國際大展',
      scale: '420 m² 企業伺服器與液冷展區',
      budgetStatus: '連續年度回訪合作',
      oneLiner: '高密度 AI 伺服器與 GIGAPOD 液冷資料中心跨國展位',
      coreTags: ['重型機櫃施工', '預算零超支', '連續年度回訪'],
      image: 'images/portfolio/2026-gtc-gigabyte.jpg',
      gallery: [
        {
          src: 'images/portfolio/2026-gtc-gigabyte.jpg',
          caption: 'GIGABYTE｜GTC 2026 企業級資料中心展位實景',
        },
        {
          src: 'images/portfolio/2025-gtc-gigabyte.jpg',
          caption: 'GIGABYTE｜GTC 2025 NVIDIA GB300 NVL72 GIGAPOD 實景',
        },
        {
          src: 'images/portfolio/2025-supercomputing-gigabyte.jpg',
          caption: 'GIGABYTE｜Supercomputing 2025 高效能伺服器展位實景',
        },
      ],
      summary:
        '執行技嘉科技企業級伺服器、資料中心與液冷解決方案大型展位，針對重型機櫃承重、獨立配電負載、VIP 商務會議室隔音工程進行精密排程與現場監造，呈現高專業度的 B2B 品牌形象。',
      highlights: [
        '協同工程團隊規劃 12+ 座實機伺服器機櫃地板強化與隱藏式強弱電走線系統',
        '統籌 VIP 客戶專屬洽談區動線與即時視聽支援，兼顧商務隱私與品牌展示張力',
        '建立標準化點交與撤場檢核清單，大幅壓縮進撤場工時與加班人力成本',
      ],
      scheduleAndCost:
        '精準控管跨國展會海空運展品進場時程與高承重結構施工節點，全案零延誤一次驗收通過，促成 2025 至 2026 連續年度回訪合作。',
      metrics: [
        { label: '機櫃整合', value: '12+ 櫃' },
        { label: 'VIP 會議室', value: '6 間' },
        { label: '合作關係', value: '連續續約' },
      ],
    },
    pegatron: {
      id: 'pegatron',
      brand: 'PEGATRON',
      subtitle: '智慧製造與雲端跨事業群專館',
      tag: '品牌旗艦館',
      category: 'flagship',
      categories: ['flagship'],
      year: '2025',
      yearGroup: '2025',
      featured: false,
      event: 'COMPUTEX 2025',
      location: '台北南港展覽館',
      scale: '300 m² 模組化品牌展館',
      budgetStatus: '預算精準掌控 · 如期驗收',
      oneLiner: '橫向整合四大事業群 5G 專網與智慧製造之模組化專館',
      coreTags: ['跨部門整合', '單一窗口統籌', '零設備中斷'],
      image: 'images/portfolio/2025-computex-pegatron.jpg',
      gallery: [
        {
          src: 'images/portfolio/2025-computex-pegatron.jpg',
          caption: 'PEGATRON｜COMPUTEX 2025 智慧製造與雲端品牌展館實景',
        },
      ],
      summary:
        '整合 PEGATRON 5G 專網、智慧製造與車用電子多事業群參展需求，擔任核心單一窗口，於緊湊時程內完成多部門展示腳本收斂、光影結構打樣與現場技術支援排程。',
      highlights: [
        '橫向對齊 4 大事業單位展品規格、電力負載與展示腳本，大幅降低重工溝通成本',
        '嚴格把關結構烤漆與燈箱打樣品質，確保設計師視覺與工務施工色準一致',
        '展期間駐點即時應變，維持每日開館前全區 100% 設備就緒與 15 分鐘內排除異常',
      ],
      scheduleAndCost:
        '將多事業群零散需求收斂為單一施工排程表，於原訂預算與進場天數內如期點交，無追加重大變更費用。',
      metrics: [
        { label: '跨事業群', value: '4 BU' },
        { label: '展位規模', value: '300 m²' },
        { label: '異常排除', value: '< 15m' },
      ],
    },
    wiwynn: {
      id: 'wiwynn',
      brand: 'Wiwynn',
      subtitle: '資料中心液冷架構實境展',
      tag: 'AI 與伺服器',
      category: 'ai-server',
      categories: ['ai-server', 'flagship'],
      year: '2026',
      yearGroup: '2026',
      featured: false,
      event: 'COMPUTEX 2026',
      location: '台北南港展覽館',
      scale: '240 m² 高密度機櫃實境展位',
      budgetStatus: '零工安事故 · 預算內交付',
      oneLiner: '次世代 AI 資料中心與浸沒式液冷架構高規格實境展館',
      coreTags: ['零工安事故', '預算內交付', '一次驗收通過'],
      image: 'images/portfolio/2026-computex-wiwynn.jpg',
      gallery: [
        {
          src: 'images/portfolio/2026-computex-wiwynn.jpg',
          caption: 'Wiwynn｜COMPUTEX 2026 資料中心與液冷展位實景',
        },
      ],
      summary:
        '負責緯穎科技新一代 AI 資料中心與液冷展示專案執行，精準規劃重機具吊掛進場時序、承重結構驗證與科技感燈帶視覺層次，協助品牌於國際買家面前展現工程實力。',
      highlights: [
        '編制重型液冷展示機組搬運與定位安全計畫，對齊場館工安與吊掛時段',
        '協調設計師與燈光工班優化色溫與展板視角，強化技術導覽辨識度',
        '同步控管海內外採購料件報關與現場組裝節點，確保關鍵展品準時定位',
      ],
      scheduleAndCost:
        '以關鍵路徑追蹤 8 組重型展品進場定位，全案維持 0 工安事故、預算內精準結案並達成一次驗收通過。',
      metrics: [
        { label: '重型展品', value: '8 組' },
        { label: '工安紀錄', value: '0 事故' },
        { label: '驗收通過', value: '100%' },
      ],
    },
    msi: {
      id: 'msi',
      brand: 'MSI',
      subtitle: '美國聖荷西 GTC 國際展位執行',
      tag: '國際展會',
      category: 'international',
      categories: ['international'],
      year: '2025',
      yearGroup: '2025',
      featured: false,
      event: 'NVIDIA GTC 2025',
      location: '美國聖荷西',
      scale: '國際科技大展品牌展區',
      budgetStatus: '預算零超支 · 跨國準點交付',
      oneLiner: '美國聖荷西 NVIDIA GTC 跨國展位監造與實機體驗落地',
      coreTags: ['海外跨國執行', '預算零超支', '100% 準時交付'],
      image: 'images/portfolio/2025-gtc-msi.jpg',
      gallery: [
        {
          src: 'images/portfolio/2025-gtc-msi.jpg',
          caption: 'MSI｜NVIDIA GTC 2025 美國聖荷西展場實景',
        },
      ],
      summary:
        '統籌 MSI 美國聖荷西 NVIDIA GTC 國際科技展區執行，涵蓋當地特裝工班跨時區協調、實機體驗區電力與弱電佈線以及現場人流動線配置，於高密度觀展人流中保持系統穩定。',
      highlights: [
        '克服跨時區限制，事前對齊台灣總部、設計團隊與美國在地工務施工規範',
        '規劃實機體驗區隱藏式網路與高負載獨立迴路，確保展期高強度運作穩定',
        '精準控管海外追加項目與替代工法，嚴守專案預算上限並如期交付開展',
      ],
      scheduleAndCost:
        '建立海外施工圖面雙重預審機制，有效避免美國當地高昂現場修改費與逾時工資，達成 100% 準時開展與預算零超支。',
      metrics: [
        { label: '展區品質', value: '一次驗收' },
        { label: '進場準點', value: '100%' },
        { label: '預算控管', value: '0 超支' },
      ],
    },
  };

  const PROJECT_ORDER = ['foxconn', 'asus', 'gigabyte', 'pegatron', 'wiwynn', 'msi'];

  const SKILL_NOTES = {
    '多專案管理':
      '同步推進多場跨國展會檔期，以甘特圖關鍵路徑控管設計定案、結構送審、進場施工與點交節點，精準掌控時程與預算。',
    '利害關係人管理':
      '深入對齊品牌客戶、高層決策者與海內外協力廠商的目標與期待，將產品與行銷需求轉化為可執行的展場策略，維持 57% 核心客戶次年回訪率。',
    '跨部門協作':
      '整合客戶行銷團隊、空間設計師與現場工務三方溝通，事前排除施工介面誤差與進場風險，確保每場展會如期高品質落地。',
  };

  window.PORTFOLIO_DATA = {
    PROJECT_FILTER_CATEGORIES,
    PROJECTS,
    PROJECT_ORDER,
    SKILL_NOTES,
  };
})();
