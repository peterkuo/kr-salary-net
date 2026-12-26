'use strict';

// Pure South Korea 4-Major Insurance & Simplified Income Tax calculation engine.
// Default rates reflect 2026 H2 statutory reform (National Pension 4.75%, Health 3.595%,
// Long-Term Care 13.14% of Health, Employment 0.9%, NTS Simplified Withholding formula).
(() => {
  const TAX_YEARS = {
    '2026-h2': {
      id: '2026-h2',
      pensionRate: 0.0475,
      pensionMin: 410000,
      pensionMax: 6590000,
      healthRate: 0.03595,
      healthFeeMin: 10080,
      healthFeeMax: 4591740,
      ltcRateOfHealth: 0.1314,
      empRate: 0.009,
      childCredits: [0, 20830, 45830],
      childExtra: 33330
    },
    '2026-h1': {
      id: '2026-h1',
      pensionRate: 0.0475,
      pensionMin: 400000,
      pensionMax: 6370000,
      healthRate: 0.03595,
      healthFeeMin: 10080,
      healthFeeMax: 4591740,
      ltcRateOfHealth: 0.1314,
      empRate: 0.009,
      childCredits: [0, 20830, 45830],
      childExtra: 33330
    },
    '2025': {
      id: '2025',
      pensionRate: 0.045,
      pensionMin: 400000,
      pensionMax: 6370000,
      healthRate: 0.03545,
      healthFeeMin: 9890,
      healthFeeMax: 4504170,
      ltcRateOfHealth: 0.1295,
      empRate: 0.009,
      childCredits: [0, 12500, 29160],
      childExtra: 25000
    }
  };

  const floor10 = n => Math.floor(n / 10) * 10;
  const floor1000 = n => Math.floor(n / 1000) * 1000;

  function calcEarnedIncomeDeduction(annualTaxable) {
    if (annualTaxable <= 5000000) return annualTaxable * 0.7;
    if (annualTaxable <= 15000000) return 3500000 + (annualTaxable - 5000000) * 0.4;
    if (annualTaxable <= 45000000) return 7500000 + (annualTaxable - 15000000) * 0.15;
    if (annualTaxable <= 100000000) return 12000000 + (annualTaxable - 45000000) * 0.05;
    return Math.min(20000000, 14750000 + (annualTaxable - 100000000) * 0.02);
  }

  function calcSpecialDeduction(annualTaxable, dependents) {
    const tCap = Math.min(annualTaxable, 120000000);
    if (dependents === 1) {
      if (annualTaxable <= 30000000) return 3100000 + annualTaxable * 0.04;
      if (annualTaxable <= 45000000) return 3100000 + annualTaxable * 0.04 - (annualTaxable - 30000000) * 0.05;
      if (annualTaxable <= 70000000) return 3100000 + annualTaxable * 0.015;
      return 3100000 + tCap * 0.005;
    }
    if (dependents === 2) {
      if (annualTaxable <= 30000000) return 3600000 + annualTaxable * 0.04;
      if (annualTaxable <= 45000000) return 3600000 + annualTaxable * 0.04 - (annualTaxable - 30000000) * 0.05;
      if (annualTaxable <= 70000000) return 3600000 + annualTaxable * 0.02;
      return 3600000 + tCap * 0.01;
    }
    if (annualTaxable <= 30000000) return 5000000 + annualTaxable * 0.07;
    if (annualTaxable <= 45000000) return 5000000 + annualTaxable * 0.07 - (annualTaxable - 30000000) * 0.05;
    if (annualTaxable <= 70000000) return 5000000 + annualTaxable * 0.05;
    return 5000000 + tCap * 0.03;
  }

  function calcProgressiveTax(taxBase) {
    if (taxBase <= 0) return 0;
    if (taxBase <= 14000000) return taxBase * 0.06;
    if (taxBase <= 50000000) return taxBase * 0.15 - 1260000;
    if (taxBase <= 88000000) return taxBase * 0.24 - 5760000;
    if (taxBase <= 150000000) return taxBase * 0.35 - 15440000;
    if (taxBase <= 300000000) return taxBase * 0.38 - 19940000;
    if (taxBase <= 500000000) return taxBase * 0.40 - 25940000;
    if (taxBase <= 1000000000) return taxBase * 0.42 - 35940000;
    return taxBase * 0.45 - 65940000;
  }

  function calcTaxCredit(calculatedTax, annualTaxable) {
    if (calculatedTax <= 0) return 0;
    const raw = calculatedTax <= 1300000
      ? calculatedTax * 0.55
      : 715000 + (calculatedTax - 1300000) * 0.30;

    let limit;
    if (annualTaxable <= 33000000) {
      limit = 740000;
    } else if (annualTaxable <= 70000000) {
      limit = Math.max(660000, 740000 - (annualTaxable - 33000000) * 0.008);
    } else if (annualTaxable <= 120000000) {
      limit = Math.max(500000, 660000 - (annualTaxable - 70000000) * 0.5);
    } else {
      limit = Math.max(200000, 500000 - (annualTaxable - 120000000) * 0.5);
    }
    return Math.min(raw, limit);
  }

  function calcChildCreditMonthly(children, cfg) {
    if (children <= 0) return 0;
    if (children <= 2) return cfg.childCredits[children];
    return cfg.childCredits[2] + (children - 2) * cfg.childExtra;
  }

  function normalizeInput(raw = {}) {
    const mode = raw.mode === 'monthly' ? 'monthly' : 'annual';
    const numAmount = Number(raw.amount);
    const amount = Number.isFinite(numAmount) ? Math.max(0, Math.min(2000000000, Math.floor(numAmount))) : 50000000;
    const severanceIncluded = mode === 'annual' && Boolean(raw.severanceIncluded);
    const numMeal = Number(raw.mealAllowance);
    const mealAllowance = Number.isFinite(numMeal) ? Math.max(0, Math.min(1000000, Math.floor(numMeal))) : 200000;
    const numDep = Number(raw.dependents);
    const dependents = Number.isFinite(numDep) ? Math.max(1, Math.min(11, Math.floor(numDep))) : 1;
    const numChild = Number(raw.children);
    const maxChild = Math.max(0, dependents - 1);
    const children = Number.isFinite(numChild) ? Math.max(0, Math.min(maxChild, Math.floor(numChild))) : 0;
    const wh = Number(raw.withholdingRate);
    const withholdingRate = wh === 80 || wh === 120 ? wh : 100;
    const yearKey = Object.hasOwn(TAX_YEARS, raw.yearKey) ? raw.yearKey : '2026-h2';
    return { mode, amount, severanceIncluded, mealAllowance, dependents, children, withholdingRate, yearKey };
  }

  function calculateNetSalary(rawInput = {}) {
    const input = normalizeInput(rawInput);
    const cfg = TAX_YEARS[input.yearKey];

    const divisor = input.mode === 'annual' ? (input.severanceIncluded ? 13 : 12) : 1;
    const grossMonthly = Math.floor(input.amount / divisor);
    const taxFreeMonthly = Math.min(grossMonthly, input.mealAllowance);
    const taxableMonthly = Math.max(0, grossMonthly - taxFreeMonthly);

    let pension = 0;
    let health = 0;
    let ltc = 0;
    let employment = 0;
    let incomeTax = 0;
    let localIncomeTax = 0;

    if (taxableMonthly > 0) {
      const pensionBase = Math.min(cfg.pensionMax, Math.max(cfg.pensionMin, floor1000(taxableMonthly)));
      pension = floor10(pensionBase * cfg.pensionRate);

      const healthRaw = floor10(taxableMonthly * cfg.healthRate);
      health = Math.min(cfg.healthFeeMax, Math.max(cfg.healthFeeMin, healthRaw));
      ltc = floor10(health * cfg.ltcRateOfHealth);
      employment = floor10(taxableMonthly * cfg.empRate);

      const annualTaxable = taxableMonthly * 12;
      const earnedDeduction = calcEarnedIncomeDeduction(annualTaxable);
      const earnedIncome = Math.max(0, annualTaxable - earnedDeduction);
      const personalDeduction = input.dependents * 1500000;
      const pensionDeduction = pension * 12;
      const specialDeduction = calcSpecialDeduction(annualTaxable, input.dependents);

      const taxBase = Math.max(0, earnedIncome - personalDeduction - pensionDeduction - specialDeduction);
      const calculatedTax = calcProgressiveTax(taxBase);
      const taxCredit = calcTaxCredit(calculatedTax, annualTaxable);
      const determinedTax = Math.max(0, calculatedTax - taxCredit);

      const baseMonthlyTax = floor10(determinedTax / 12);
      const childCredit = calcChildCreditMonthly(input.children, cfg);
      const afterChild = Math.max(0, baseMonthlyTax - childCredit);
      incomeTax = floor10(afterChild * (input.withholdingRate / 100));
      localIncomeTax = floor10(incomeTax * 0.1);
    }

    const insuranceTotal = pension + health + ltc + employment;
    const taxTotal = incomeTax + localIncomeTax;
    const totalDeduction = insuranceTotal + taxTotal;
    const netMonthly = Math.max(0, grossMonthly - totalDeduction);
    const netAnnual = netMonthly * 12;
    const grossAnnual = input.mode === 'annual' ? input.amount : grossMonthly * 12;
    const deductionRate = grossMonthly > 0 ? (totalDeduction / grossMonthly) * 100 : 0;

    return {
      input,
      rates: cfg,
      grossMonthly,
      grossAnnual,
      taxFreeMonthly,
      taxableMonthly,
      pension,
      health,
      ltc,
      employment,
      insuranceTotal,
      incomeTax,
      localIncomeTax,
      taxTotal,
      totalDeduction,
      netMonthly,
      netAnnual,
      deductionRate,
      cappedPension: taxableMonthly > cfg.pensionMax,
      cappedHealth: taxableMonthly > 0 && floor10(taxableMonthly * cfg.healthRate) >= cfg.healthFeeMax
    };
  }

  const api = { TAX_YEARS, normalizeInput, calculateNetSalary };
  if (typeof module !== 'undefined') module.exports = api;
  else globalThis.KrSalaryCalc = api;
})();
