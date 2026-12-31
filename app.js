'use strict';

const el = id => document.getElementById(id);
const LANG_KEY = 'kr-salary-net.language';
const STATE_KEY = 'kr-salary-net.state';
const SCHEMA_VERSION = 1;

const DEFAULTS = Object.freeze({
  schemaVersion: SCHEMA_VERSION,
  mode: 'annual',
  amount: 50000000,
  severanceIncluded: false,
  mealAllowance: 200000,
  dependents: 1,
  children: 0,
  yearKey: '2026-h2',
  withholdingRate: 100
});

const ANNUAL_PRESETS = [30000000, 40000000, 50000000, 60000000, 80000000, 100000000];
const MONTHLY_PRESETS = [2500000, 3500000, 4500000, 5500000, 7000000, 9000000];

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const toastUndo = el('toastUndo');
const errorBanner = el('errorBanner');
const errorText = el('errorText');

let toastTimer = 0;
let undoHandler = null;
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}

function showFatalError(msg) {
  if (!errorBanner) return;
  errorText.textContent = msg || 'Unexpected error occurred.';
  errorBanner.hidden = false;
}
window.addEventListener('error', e => showFatalError(e?.message));
window.addEventListener('unhandledrejection', e => showFatalError(e?.reason?.message || String(e?.reason || 'Error')));
el('errorReload').onclick = () => {
  try { localStorage.removeItem(STATE_KEY); } catch {}
  state = { ...DEFAULTS };
  el('salaryInput').value = state.amount.toLocaleString('en-US');
  el('mealInput').value = state.mealAllowance.toLocaleString('en-US');
  errorBanner.hidden = true;
  render();
};

function hideToast() {
  clearTimeout(toastTimer);
  undoHandler = null;
  toastUndo.hidden = true;
  toast.classList.remove('show');
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

function showToast(message, options = {}) {
  const durationMs = options.durationMs ?? (options.onUndo ? 4500 : 1800);
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.onUndo && options.undoLabel) {
    undoHandler = options.onUndo;
    toastUndo.textContent = options.undoLabel;
    toastUndo.hidden = false;
  } else {
    undoHandler = null;
    toastUndo.hidden = true;
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, durationMs);
}

toastUndo.onclick = () => {
  const fn = undoHandler;
  hideToast();
  if (typeof fn === 'function') fn();
};

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return { ...DEFAULTS };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULTS };
    return { ...DEFAULTS, ...KrSalaryCalc.normalizeInput(parsed), schemaVersion: SCHEMA_VERSION };
  } catch {
    return { ...DEFAULTS };
  }
}

function parseHashState() {
  const hash = location.hash.replace(/^#/, '');
  if (!hash) return null;
  const p = new URLSearchParams(hash);
  if (![...p.keys()].some(k => ['mode', 'amount', 'sev', 'meal', 'dep', 'child', 'year', 'wh'].includes(k))) {
    return null;
  }
  const base = { ...DEFAULTS };
  if (p.has('mode')) base.mode = p.get('mode') === 'monthly' ? 'monthly' : 'annual';
  if (p.has('amount')) base.amount = Number(p.get('amount'));
  if (p.has('sev')) base.severanceIncluded = p.get('sev') === '1';
  if (p.has('meal')) base.mealAllowance = Number(p.get('meal'));
  if (p.has('dep')) base.dependents = Number(p.get('dep'));
  if (p.has('child')) base.children = Number(p.get('child'));
  if (p.has('year')) base.yearKey = p.get('year');
  if (p.has('wh')) base.withholdingRate = Number(p.get('wh'));
  return { ...KrSalaryCalc.normalizeInput(base), schemaVersion: SCHEMA_VERSION };
}

let fromSharedHash = false;
let state = parseHashState() || (() => loadSavedState())();
if (parseHashState()) fromSharedHash = true;

function saveState() {
  if (fromSharedHash) {
    // Once the user edits after opening a shared link, persist locally.
    fromSharedHash = false;
  }
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify({ ...state, schemaVersion: SCHEMA_VERSION }));
  } catch {}
}

el('version').textContent = RELEASE + ' · Beta';
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function formatKrw(amount, lang) {
  const n = Math.round(amount).toLocaleString('en-US');
  return lang === 'ko' ? n + '원' : '₩' + n;
}

function formatKoreanUnit(amount, lang) {
  if (!amount) return lang === 'ko' ? '0원' : '₩0';
  if (lang === 'ko') {
    const eok = Math.floor(amount / 100000000);
    const man = Math.floor((amount % 100000000) / 10000);
    const rest = amount % 10000;
    const parts = [];
    if (eok) parts.push(eok.toLocaleString('en-US') + '억');
    if (man) parts.push(man.toLocaleString('en-US') + '만');
    if (rest || !parts.length) parts.push(rest.toLocaleString('en-US'));
    return parts.join(' ') + '원';
  }
  if (amount >= 1000000) {
    const m = (amount / 1000000);
    return '₩' + (Number.isInteger(m) ? m : m.toFixed(1)) + 'M';
  }
  return '₩' + amount.toLocaleString('en-US');
}

function formatPreset(val, lang) {
  if (lang === 'ko') {
    if (val >= 100000000) return (val / 100000000) + '억';
    return (val / 10000).toLocaleString('en-US') + '만';
  }
  const m = val / 1000000;
  return '₩' + (Number.isInteger(m) ? m : m.toFixed(1)) + 'M';
}

function render() {
  const lang = currentLang();
  const t = messages[lang];
  const res = KrSalaryCalc.calculateNetSalary(state);
  state = { ...res.input, schemaVersion: SCHEMA_VERSION };

  el('modeAnnual').classList.toggle('is-active', state.mode === 'annual');
  el('modeAnnual').setAttribute('aria-pressed', String(state.mode === 'annual'));
  el('modeMonthly').classList.toggle('is-active', state.mode === 'monthly');
  el('modeMonthly').setAttribute('aria-pressed', String(state.mode === 'monthly'));

  const sevBtn = el('severanceToggle');
  sevBtn.hidden = state.mode !== 'annual';
  sevBtn.setAttribute('aria-pressed', String(state.severanceIncluded));
  sevBtn.textContent = state.severanceIncluded ? t.sevIncluded : t.sevExcluded;

  el('salaryLabel').textContent = state.mode === 'annual' ? t.salaryLabelAnnual : t.salaryLabelMonthly;
  el('salaryHint').textContent = formatKoreanUnit(state.amount, lang);

  if (document.activeElement !== el('salaryInput')) {
    el('salaryInput').value = state.amount.toLocaleString('en-US');
  }
  if (document.activeElement !== el('mealInput')) {
    el('mealInput').value = state.mealAllowance.toLocaleString('en-US');
  }

  const presets = state.mode === 'annual' ? ANNUAL_PRESETS : MONTHLY_PRESETS;
  document.querySelectorAll('.preset-btn').forEach((btn, idx) => {
    const val = presets[idx];
    btn.dataset.amount = String(val);
    btn.textContent = formatPreset(val, lang);
    btn.classList.toggle('is-active', state.amount === val);
  });

  el('meal200').classList.toggle('is-active', state.mealAllowance === 200000);
  el('meal0').classList.toggle('is-active', state.mealAllowance === 0);

  const personSuffix = lang === 'ko' ? '명' : '';
  el('depValue').textContent = state.dependents + personSuffix;
  el('childValue').textContent = state.children + personSuffix;
  el('depMinus').disabled = state.dependents <= 1;
  el('depPlus').disabled = state.dependents >= 11;
  el('childMinus').disabled = state.children <= 0;
  el('childPlus').disabled = state.children >= 10;

  el('taxYear').value = state.yearKey;
  el('withholdingRate').value = String(state.withholdingRate);

  // Outputs
  el('netMonthly').textContent = formatKrw(res.netMonthly, lang);
  el('netAnnual').textContent = formatKrw(res.netAnnual, lang);
  el('grossMonthly').textContent = formatKrw(res.grossMonthly, lang);
  el('totalDeduction').textContent = formatKrw(res.totalDeduction, lang);
  el('deductionRate').textContent = res.deductionRate.toFixed(1) + '%';
  el('taxableMonthly').textContent = formatKrw(res.taxableMonthly, lang);

  // Ratio bar
  if (res.grossMonthly > 0) {
    const netPct = Math.max(0, (res.netMonthly / res.grossMonthly) * 100);
    const insPct = Math.max(0, (res.insuranceTotal / res.grossMonthly) * 100);
    const taxPct = Math.max(0, 100 - netPct - insPct);
    el('barNet').style.width = netPct.toFixed(2) + '%';
    el('barIns').style.width = insPct.toFixed(2) + '%';
    el('barTax').style.width = taxPct.toFixed(2) + '%';
  } else {
    el('barNet').style.width = '100%';
    el('barIns').style.width = '0%';
    el('barTax').style.width = '0%';
  }

  // Breakdown rows
  const cfg = res.rates;
  el('notePension').textContent = (cfg.pensionRate * 100).toFixed(2) + '%' + (res.cappedPension ? ' · ' + t.capApplied : '');
  el('noteHealth').textContent = (cfg.healthRate * 100).toFixed(3) + '%' + (res.cappedHealth ? ' · ' + t.capApplied : '');
  el('noteLtc').textContent = (cfg.ltcRateOfHealth * 100).toFixed(2) + '%';
  el('noteEmp').textContent = (cfg.empRate * 100).toFixed(1) + '%';
  el('noteWh').textContent = state.withholdingRate + '%';

  el('valPension').textContent = formatKrw(res.pension, lang);
  el('valHealth').textContent = formatKrw(res.health, lang);
  el('valLtc').textContent = formatKrw(res.ltc, lang);
  el('valEmp').textContent = formatKrw(res.employment, lang);
  el('valIncomeTax').textContent = formatKrw(res.incomeTax, lang);
  el('valLocalTax').textContent = formatKrw(res.localIncomeTax, lang);
  el('valTotalDeduction').textContent = formatKrw(res.totalDeduction, lang);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appName;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'kr-salary-net', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(LANG_KEY, choice);
    else localStorage.removeItem(LANG_KEY);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();
document.addEventListener('keydown', e => {
  if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
    e.preventDefault();
    if (!dialog.open) dialog.showModal();
  }
});

// Input event handlers
function parseDigits(str) {
  const digits = String(str ?? '').replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
}

el('modeAnnual').onclick = () => {
  if (state.mode === 'annual') return;
  state.mode = 'annual';
  state.amount = Math.min(2000000000, state.amount * 12);
  saveState();
  render();
};

el('modeMonthly').onclick = () => {
  if (state.mode === 'monthly') return;
  const divisor = state.severanceIncluded ? 13 : 12;
  state.mode = 'monthly';
  state.amount = Math.floor(state.amount / divisor);
  saveState();
  render();
};

el('severanceToggle').onclick = () => {
  state.severanceIncluded = !state.severanceIncluded;
  saveState();
  render();
};

el('salaryInput').addEventListener('input', () => {
  const raw = parseDigits(el('salaryInput').value);
  state.amount = Math.min(2000000000, raw);
  saveState();
  render();
});

el('salaryInput').addEventListener('blur', () => {
  el('salaryInput').value = state.amount.toLocaleString('en-US');
});

document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.onclick = () => {
    state.amount = Number(btn.dataset.amount);
    el('salaryInput').value = state.amount.toLocaleString('en-US');
    saveState();
    render();
  };
});

el('meal200').onclick = () => {
  state.mealAllowance = 200000;
  el('mealInput').value = '200,000';
  saveState();
  render();
};

el('meal0').onclick = () => {
  state.mealAllowance = 0;
  el('mealInput').value = '0';
  saveState();
  render();
};

el('mealInput').addEventListener('input', () => {
  state.mealAllowance = Math.min(1000000, parseDigits(el('mealInput').value));
  saveState();
  render();
});

el('mealInput').addEventListener('blur', () => {
  el('mealInput').value = state.mealAllowance.toLocaleString('en-US');
});

el('depMinus').onclick = () => {
  if (state.dependents <= 1) return;
  state.dependents -= 1;
  if (state.children > state.dependents - 1) state.children = Math.max(0, state.dependents - 1);
  saveState();
  render();
};

el('depPlus').onclick = () => {
  if (state.dependents >= 11) return;
  state.dependents += 1;
  saveState();
  render();
};

el('childMinus').onclick = () => {
  if (state.children <= 0) return;
  state.children -= 1;
  saveState();
  render();
};

el('childPlus').onclick = () => {
  if (state.children >= 10) return;
  state.children += 1;
  if (state.dependents < state.children + 1) state.dependents = Math.min(11, state.children + 1);
  saveState();
  render();
};

el('taxYear').onchange = () => {
  state.yearKey = el('taxYear').value;
  saveState();
  render();
};

el('withholdingRate').onchange = () => {
  state.withholdingRate = Number(el('withholdingRate').value);
  saveState();
  render();
};

// Shareable URL & R102 readable summary
function buildShareUrl() {
  const base = location.protocol === 'file:'
    ? 'https://peterkuo.github.io/kr-salary-net/'
    : location.origin + location.pathname;
  const params = new URLSearchParams({
    mode: state.mode,
    amount: String(state.amount),
    sev: state.severanceIncluded ? '1' : '0',
    meal: String(state.mealAllowance),
    dep: String(state.dependents),
    child: String(state.children),
    year: state.yearKey,
    wh: String(state.withholdingRate)
  });
  return base + '#' + params.toString();
}

function buildSummaryText() {
  const lang = currentLang();
  const t = messages[lang];
  const res = KrSalaryCalc.calculateNetSalary(state);
  const f = n => formatKrw(n, lang);
  const lines = [
    `[${t.appName}]`,
    `${state.mode === 'annual' ? t.salaryLabelAnnual : t.salaryLabelMonthly}: ${f(state.amount)}`,
    `${t.netMonthlyLabel}: ${f(res.netMonthly)} (${t.netAnnualLabel}: ${f(res.netAnnual)})`,
    `${t.totalDeductionLabel}: ${f(res.totalDeduction)} (${res.deductionRate.toFixed(1)}%)`,
    `- ${t.pensionLabel}: ${f(res.pension)} | ${t.healthLabel}: ${f(res.health)}`,
    `- ${t.ltcLabel}: ${f(res.ltc)} | ${t.empLabel}: ${f(res.employment)}`,
    `- ${t.incomeTaxLabel}: ${f(res.incomeTax)} | ${t.localTaxLabel}: ${f(res.localIncomeTax)}`,
    `${t.mealLabel}: ${f(res.taxFreeMonthly)} | ${t.dependentsLabel}: ${state.dependents}`,
    buildShareUrl()
  ];
  return lines.join('\n');
}

async function copyText(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

el('copyResult').onclick = async () => {
  const t = messages[currentLang()];
  const ok = await copyText(buildSummaryText());
  showToast(ok ? t.copiedToast : t.copyFailedToast);
};

el('shareResult').onclick = async () => {
  const t = messages[currentLang()];
  const summary = buildSummaryText();
  const url = buildShareUrl();
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: t.appName, text: summary, url });
      showToast(t.sharedToast);
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  const ok = await copyText(summary);
  showToast(ok ? t.copiedToast : t.copyFailedToast);
};

// R099 Reset with 4.5s Undo
el('reset').onclick = () => {
  const t = messages[currentLang()];
  const snapshot = { ...state };
  state = { ...DEFAULTS };
  el('salaryInput').value = state.amount.toLocaleString('en-US');
  el('mealInput').value = state.mealAllowance.toLocaleString('en-US');
  saveState();
  render();
  showToast(t.resetToast, {
    durationMs: 4500,
    undoLabel: t.undo,
    onUndo: () => {
      state = snapshot;
      el('salaryInput').value = state.amount.toLocaleString('en-US');
      el('mealInput').value = state.mealAllowance.toLocaleString('en-US');
      saveState();
      render();
      showToast(t.restoredToast);
    }
  });
};

translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
