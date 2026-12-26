# Korea Net Salary (kr-salary-net)

> **Region Scope:** South Korea (`KR`) — Hard-regulated local payroll calculator (`data-region="KR"`).

A standalone, zero-upload offline calculator that breaks down South Korean **National Pension (국민연금)**, **National Health Insurance (건강보험)**, **Long-Term Care Insurance (장기요양보험)**, **Employment Insurance (고용보험)**, **Income Tax & Local Income Tax (근로소득세·지방소득세)**, and the **200,000 KRW monthly tax-free meal allowance (비과세 식대)**.

- **Live App:** https://peterkuo.github.io/kr-salary-net/
- **Public Directory:** https://peterkuo.github.io/webApps/

## Features

- **100% Client-Side & Offline:** Zero server uploads, zero runtime CDN dependencies, works offline via Service Worker or standalone `offline.html` (`Ctrl+S` / `⌘S`).
- **2026 Statutory Rates (with 2026 H1 & 2025 presets):** Defaults to 2026 H2 South Korean payroll constants (National Pension 4.75% with 410k–6.59M KRW base bounds, Health Insurance 3.595% with statutory bounds, Long-Term Care 13.14% of NHI, Employment Insurance 0.9%, NTS Schedule 2 withholding formula, and 2026.03+ child tax credit).
- **80/20 Ergonomic UI:** Instant calculation across Annual (with optional severance-included ÷13 mode) and Monthly gross salary, quick presets, 200k KRW tax-free meal toggle, dependents & children steppers, copyable/shareable summary with URL hash parameters, and Reset Undo.
- **Languages:** Korean (`ko`) and English (`en`), with automatic fallback to `en` for other browser languages.

> **Disclaimer:** Local reference estimate only — not official tax or legal advice. Actual payroll deductions may vary depending on company allowances, rounding conventions, bonuses, and year-end tax settlement.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/kr-salary-net/`. It excludes URL parameters, hash parameters, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for updates on open or reload. Installed Home Screen apps keep an isolated copy and update manually via **? → Check for updates and install**. Use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a fixed standalone single-file copy.

For iPhone and iPad, open in Safari → Share → Add to Home Screen. For Android, open in Chrome → ⋮ → Install or Add to Home screen.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
