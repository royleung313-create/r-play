# R! Play — 完整前後端 + 全自動爬蟲部署包 (Step 2)

## 資料夾結構
- `index.html`, `css/`, `js/`, `assets/`, `icons/`, `manifest.json`, `sw.js`：前端網頁與 PWA（已支援 Facebook 按鈕、自動隱藏失效社交連結、連按 3 下 R! Logo 暗門監察）
- `data/activities.json`：活動主資料庫（每日自動更新）
- `data/status.json`：暗門監察面板狀態檔（顯示爬蟲燈號、AI 後備鏈、已清除失效連結數）
- `data/evergreen_venues.json`：香港常駐親子場地基本盤（博物館、共融公園、農莊、BBQ），每日自動體檢網址
- `scripts/crawler.py`：全自動多源爬蟲 + 3 層 AI 清洗鏈（Gemini → Groq → Cloudflare AI）+ 失效連結自動過濾 + 香港地政總署 ALS 免費轉座標
- `.github/workflows/daily-crawl.yml`：每日香港時間 `05:17` 自動執行排程（亦支援手動一鍵觸發）

## GitHub Secrets 設定（至少設定 1 個即可運行）
在 GitHub Repo → **Settings → Secrets and variables → Actions → New repository secret**：
- `GEMINI_API_KEY`（主力首選：Google AI Studio 免費 Key）
- `GROQ_API_KEY`（選填，第一後備：Groq 免費 Key）
- `CF_ACCOUNT_ID` 及 `CF_API_TOKEN`（選填，第二後備：Cloudflare Workers AI）
