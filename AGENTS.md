# kr-salary-net 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes kr-salary-net`，核對收件匣和適用範圍。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（**必先完整讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」，絕不擅改真人原話與憲法**）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。
- App 交付內容修改後先核對 origin/main，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置單檔，再跑 `node --test tools/verify.mjs`、共用庫 `stability-lint.mjs kr-salary-net` 與 `stability-smoke.mjs kr-salary-net`。

## 本專案特有需求與地區分類

- **地區類別與代碼**：屬 `webapp-kit/languages.md` 定義之 **(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼為 `KR`（公開清單 `webApps` 投遞標記 `data-region="KR"`）。
- **介面語系豁免條款**：依 `webapp-kit/languages.md`「(A) 類硬地區限定 App 免硬翻 18 語系 UI 豁免條款」（Beta 期授權），產品內文 UI 僅提供韓國母語（`ko`）與英文（`en`），其餘語系自動安全回退至 `en`（`ko`/`ko-*` 對應 `ko`）。公開清單 `tools/directory-names.json` 仍維持完整 18 語系簡短名稱並註明適用地區 `KR`。
- **計算常數與免責聲明**：預設採用 2026 年 7 月起施行之韓國 4 大社會保險費率（國民연금 4.75%、건강보험 3.595%、장기요양 13.14%、고용보험 0.9%）與所得稅法 시행령 [별표 2] 근로소득 간이세액표 산식及 월 200,000 KRW 비과세 식대；並於主結果區與「？」說明頁清楚標示「僅供本機試算參考，非正式法律／稅務意見」及年度法規來源。
- **分享歸類（R053）**：屬「帶參數設定與試算結果型工具」，將「結果 복사 / Copy Summary」與「공유 / Share」放置於主結果區，輸出含完整可讀明細與參數 Hash 網址。
- **版本狀態**：目前標記為 `v001 · Beta`（未經 Persona QA 轉正前維持 `Beta` 標記）。
