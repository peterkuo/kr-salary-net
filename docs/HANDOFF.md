# kr-salary-net 接手紀錄

## 施工前查核與適用條件

- **查核日期**：2026-12-26（初始建立 `v001 · Beta`）
- **查核依據**：已讀取 `webApp/AGENTS.md`、`webapp-kit/AGENTS.md`、`languages.md`、`publishing.md`、`design.md`、`legal.md`、`docs/TASTE.md`。
- **地區分類**：(A) 類硬法規地區限定 App，ISO 3166-1 alpha-2 代碼 `KR`（`data-region="KR"`）。
- **語系適用與豁免**：依授權 Beta 期僅內建目標國母語 `ko` 與 `en`（其餘語系自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系並註記 `(KR)`。轉正前若移除 Beta 標記，需再補 Persona QA 與確認是否擴充 18 語系。
- **裝置定位**：一般全裝置工具（行動裝置單手直向首屏＋桌機雙欄並排）；不依賴實體鍵盤專屬熱鍵或麥克風／鏡頭硬體；無 Siri 捷徑；多份安裝說明留存於標準架構說明或後續評估（主要偏好存於本機 `localStorage`）。

## 預覽編號與版本狀態

- 本輪預覽與首次發布版本：`v001 · Beta`（`version.js` 為 `const RELEASE = 'v001';`，頁首顯示 `v001 · Beta by TaiOne`）。

## 計算基準與法規來源

- **2026 年 7 月起預設基準（`2026-h2`）**：
  - 국민연금 4.75%（기준소득월액 하한 410,000원 ~ 상한 6,590,000원，1,000원 미만 절사 후 10원 미만 절사）
  - 건강보험 3.595%（근로자 상한 4,591,740원 / 하한 10,080원，10원 미만 절사）
  - 장기요양보험：산정 건강보험료 × 13.14%（10원 미만 절사）
  - 고용보험：과세 급여 × 0.9%（10원 미만 절사）
  - 비과세 식대：기본 월 200,000원（소득세법 제12조，0~1,000,000원 조정 가능）
  - 근로소득세：소득세법 시행령 [별표 2] 간이세액표 산식（근로소득공제·인적공제 1인 150만·연금보험료공제·특별소득공제·기본세율 6~45%·근로소득세액공제 한도·2026.03~ 자녀세액공제 월 1명 20,830원 / 2명 45,830원 / 3명+ 추가 33,330원）및 원천징수 비율(80%/100%/120%)
  - 지방소득세：월 근로소득세 × 10%（10원 미만 절사）
- **備選切換**：於「？」設定內提供 `2026-h1`（연금 상한 637만/하한 40만）與 `2025`（연금 4.5%、건보 3.545%、장기요양 12.95%、구 자녀공제）供對照。
- **免責聲明**：主結果區與「？」說明皆標明「100% 本機試算參考，非正式法律／稅務意見」。

## 歷史版本

- 首版 `v001` 尚未有前版，`history/index.json` 為 `[]`。

## 正式站瀏覽統計

- 使用 `taione` 的 GoatCounter，限定 `https://peterkuo.github.io/kr-salary-net/` 及其 `index.html`，排除 URL 參數與 `#` 薪資參數。

## 共用測試清單與 GitHub 公開目錄

- **公開目錄投遞**：已透過 `publish-app.mjs kr-salary-net --publish --queue` 排入 `webApps` 佇列（`directory_queue` id `#215`，`status: pending`，標記為 **(A) 類硬地區限定 `data-region="KR"`**、`Beta`）。待 `webApps` 專屬窗口 `directory-queue.mjs flush` 統一收錄。
- `tools/directory-names.json` 18 語系已填妥並通過 `validateDirectoryNames`。

## 本機預覽、測試、建置及發布指令

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

從 `C:\projects\webApp\webapp-kit` 執行跨案驗收與投遞：
```sh
node tools/stability-lint.mjs kr-salary-net
node tools/stability-smoke.mjs kr-salary-net
node tools/publish-app.mjs kr-salary-net --publish --queue
```

## GitHub 儲存庫、分支、Pages 來源、正式網址

- **儲存庫**：`peterkuo/kr-salary-net`（Public，主分支 `main`，Pages 來源 `main /`）
- **正式網址**：`https://peterkuo.github.io/kr-salary-net/`
- **Pages 線上驗收（2026-12-26）**：已部署成功（`status: built`、`deployment 8858224982` `state: success`），線上 `version.js` 回應 `HTTP 200`（`const RELEASE = 'v001';`）、首頁 `HTTP 200`。
- **上線核對提交**：`8389c7f9989d8495434cda09a65dee16b97ec891`（交付版首發提交；後續僅文件更新不升版）。

## 已測項目與結果、實機待測項目

- **自動化驗收（2026-12-26，於 `v001 · Beta` 最終碼後執行）**：
  - `node tools/prepare-preview.mjs`：`Preview v001`（`offline.html` 已同步建置）
  - `node --test tools/verify.mjs`：20/20 PASS（涵蓋 2026 H2/H1/2025 費率與上下限計算、20 萬免稅餐費、扶養親屬與子女扣除、單檔離線 `offline.html`、SW 雙快取隔離、GoatCounter 隱私隔離、18 語公開清單名稱、零孤兒控件）
  - `node ../webapp-kit/tools/stability-lint.mjs kr-salary-net`：`PASS (0 errors, 0 warns)`
  - `node ../webapp-kit/tools/stability-smoke.mjs kr-salary-net`：`PASS 5/5 gates`
  - 無頭 Edge E2E 實測：`1280×800` 與 `390×844` 零水平溢位、全可見互動控件通過 `elementFromPoint` Hit-Test 與手機 `≥ 44×44px` 觸控尺寸、預設/自訂/Undo/語言與年度切換、`localStorage` 重載還原、`file://` 開啟 `offline.html` 互動均 PASS（0 `console.error`/`pageerror`/失敗請求）。
- **實機待測**：iOS Safari 主畫面安裝與安全區實機目視、Android Chrome 安裝與虛擬鍵盤捲動實機目視。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
