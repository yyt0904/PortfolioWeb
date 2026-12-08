# PortfolioWeb — 科技展覽專案管理作品集（2024 - 2026）

以 **Obsidian Spatial Tech** 設計系統打造的純靜態互動式作品集網站，設計稿透過 **Google Stitch MCP**（`projects/957122748474521994`）同步並重構為零建置、模組化的響應式前端架構。

---

## 專案目錄結構

```text
PortfolioWeb/
├── index.html                        # 網站主頁（7 大區塊 + 多圖專案彈窗 + 複製 Toast）
├── projects.html                     # 各年份展會分類與 46 張真實實景照片總覽頁（2024–2026）
├── tailwind.config.js                # Obsidian Spatial Tech Design Tokens 設定
├── styles.css                        # 建築網格、滑鼠追蹤光暈、篩選與彈窗動效
├── projects-data.js                  # 首頁精選 6 大品牌與技能方法論資料
├── portfolio-archive-data.js         # 由作品集/自動同步產生之 21 場展會與 46 張實景資料
├── app.js                            # 首頁 6 大互動邏輯模組
├── projects.js                       # 專案總覽頁年份分頁、產業篩選與無裁切相簿模組
├── images/                           # 首頁主視覺與 images/portfolio/ 46 張展場實景圖
├── 作品集/                           # 原始依「展會 年份」分類之照片來源資料夾（供同步腳本讀取）
├── .nojekyll                         # 停用 GitHub Pages 預設 Jekyll 建置
├── robots.txt                        # 禁止圖片與 AI 爬蟲索引（搭配頁面 noindex 標記）
├── .gitignore                        # 忽略系統雜檔與敏感設定
├── AGENTS.md                         # Antigravity 專案常駐開發與變更紀錄規則
├── README.md                         # 專案入口導覽文件（本檔）
├── docs/
│   ├── PROJECT_ARCHITECTURE.md       # 完整系統架構與歷史 Sessions 開發紀錄
│   └── CHANGELOG_AND_SPECS.md        # 重大改動、架構異動與規格變更日誌
└── .agents/
    └── skills/                       # 專案專屬 Antigravity Skills 與可重用工具
        ├── local-preview-server/     # 本機預覽伺服器（避開 macOS sendfile 限制）
        ├── stitch-sync/              # Stitch MCP 同步與 Base64 資產抽離工具
        ├── portfolio-content-manager/# 作品案例與設計規格維護流程
        ├── portfolio-photo-sync/     # 作品集/ 照片批次轉 ASCII 路徑與資料生成工具
        └── github-pages-deploy/      # GitHub Pages 靜態上線與驗收流程
```

---

## 快速本機預覽

本專案不需安裝 Node.js 或任何建置套件，直接執行內建的 Ruby 靜態伺服器即可預覽（自動避開 macOS 沙盒 `sendfile` 限制）：

```bash
ruby .agents/skills/local-preview-server/scripts/serve.rb
```

啟動後於瀏覽器開啟：`http://localhost:8080/`（預設埠號 `8080`，亦可傳入自訂埠號，例如 `ruby .agents/skills/local-preview-server/scripts/serve.rb 3000`）。

---

## 核心文件索引

| 文件 | 說明 |
| :--- | :--- |
| [AGENTS.md](./AGENTS.md) | 專案常駐規則：重大改動／規格更動必記原則、新工具強制轉 Skill 規範 |
| [docs/PROJECT_ARCHITECTURE.md](./docs/PROJECT_ARCHITECTURE.md) | 完整系統架構圖、設計系統 Tokens、模組拆解與歷史 Sessions 彙整 |
| [docs/CHANGELOG_AND_SPECS.md](./docs/CHANGELOG_AND_SPECS.md) | 重大改動、架構異動、規格變更與 Skills 演進紀錄 |

---

## 專案 Skills 一覽

| Skill 名稱 | 路徑 | 用途 | 內含工具腳本 |
| :--- | :--- | :--- | :--- |
| `local-preview-server` | [.agents/skills/local-preview-server/SKILL.md](./.agents/skills/local-preview-server/SKILL.md) | 啟動本機靜態伺服器並驗證頁面渲染 | `scripts/serve.rb` |
| `stitch-sync` | [.agents/skills/stitch-sync/SKILL.md](./.agents/skills/stitch-sync/SKILL.md) | 透過 Stitch MCP 同步設計系統並抽離 Base64 圖片 | `scripts/extract_stitch_assets.rb` |
| `portfolio-content-manager` | [.agents/skills/portfolio-content-manager/SKILL.md](./.agents/skills/portfolio-content-manager/SKILL.md) | 新增或修改展覽案例、品牌、數據與簡介內容 | `references/data_schema.md` |
| `portfolio-photo-sync` | [.agents/skills/portfolio-photo-sync/SKILL.md](./.agents/skills/portfolio-photo-sync/SKILL.md) | 同步 `作品集/` 真實照片至 `images/portfolio/` 並產生 `portfolio-archive-data.js` | `scripts/sync_portfolio_photos.rb` |
| `github-pages-deploy` | [.agents/skills/github-pages-deploy/SKILL.md](./.agents/skills/github-pages-deploy/SKILL.md) | 檢查靜態相容性並部署至 GitHub Pages | — |
