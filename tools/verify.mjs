import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed (v004)', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v004');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="ko"[^>]*\bdata-region="KR"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msNetVal"/);
  assert.match(html, /id="msInsVal"/);
  assert.match(html, /id="msDedVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual ko + en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const koKeys = Object.keys(messages.ko).sort();
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(enKeys, koKeys);
  assert.deepStrictEqual(zhKeys, koKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.ko[field], `Missing ko.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.ko[k] && messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('All 34 independent-hand-calculation Oracles match BOTH computeKrSalaryNet AND native descriptor engine (incl. IEEE-754 exact EI 27,000)', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeKrSalaryNet(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
  // Explicit regression guard for the IEEE-754 3,000,000 * 0.009 = 26,990 bug -> exact 27,000
  const eiFix = calc.computeKrSalaryNet({ ...BASE_DEFAULTS, payMode: 'monthly', grossAmountKrw: '3200000', mealAllowanceKrw: '200000' });
  assert.equal(eiFix.ok, true);
  assert.equal(eiFix.employment, 27000);
  assert.equal(eiFix.totalInsurance, 291520);
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/decimal KRW, invalid enums, and out-of-range integers', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, grossAmountKrw: '-1' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, grossAmountKrw: '2000000001' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, grossAmountKrw: '50,400,000' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, grossAmountKrw: '50400000.5' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, mealAllowanceKrw: '-1' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, mealAllowanceKrw: '1000001' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, dependents: '0' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, dependents: '12' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, children: '-1' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, children: '11' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, payMode: 'weekly' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, severanceIncluded: 'yes' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, withholdingRate: '90' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS, ratePeriod: '2025' }, '2026-07-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeKrSalaryNet(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('kr-salary-net', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/kr-salary-net/');
  assert.equal(shell.getCleanShareUrl('kr-salary-net', { protocol: 'https:', origin: 'https://example.test', pathname: '/kr-salary-net/' }), 'https://example.test/kr-salary-net/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, ratePeriod: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeKrSalaryNet(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
