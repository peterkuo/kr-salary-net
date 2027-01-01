'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "kr-salary-net",
  "revision": "2.0.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "KR",
    "jurisdiction": "Republic of Korea (NPS / NHIS / NTS)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "National Pension Service (NPS), National Health Insurance Service (NHIS) & National Tax Service (NTS)",
    "officialUrl": "https://www.nhis.or.kr/",
    "checkedAt": "2027-01-01",
    "timeZone": "Asia/Seoul",
    "sources": [
      "NHIS (국민건강보험공단) — 2026 National Health Insurance employee rate 3.595% (floor ₩10,080 / cap ₩4,591,740), Long-Term Care 13.14% of NHI, Employment Insurance 0.90%.",
      "NPS (국민연금공단) — 2026 Pension Reform employee rate 4.75% (total 9.5%); standard monthly income base ₩400k–₩6.37M (2026 H1) and ₩410k–₩6.59M (2026 H2).",
      "NTS (국세청) — Income Tax Act §12 tax-free meal allowance (₩200,000/mo) and Enforcement Decree Schedule 2 simplified withholding income tax & 10% local income tax."
    ],
    "exclusions": [
      "Does not compute year-end tax settlement (연말정산) itemized deductions (credit card, medical, housing, pension savings).",
      "Does not model employer-only industrial accident insurance (산재보험) or company-specific non-taxable allowances beyond the entered non-taxable amount."
    ],
    "assumptions": [
      "All KRW amounts are computed in exact BigInt integer KRW (moneyDigits: 0) with statutory floor-to-10-KRW truncation (floor10), eliminating IEEE-754 floating-point drift.",
      "National Pension base is floored to 1,000 KRW and clamped to the selected 2026 H1 or H2 statutory bounds when monthly taxable wage > 0."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "kr-salary-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "kr2026"
    }
  ],
  "format": {
    "currency": "KRW",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "FLOOR"
  },
  "inputs": [
    {
      "id": "payMode",
      "type": "enum",
      "options": [
        "annual",
        "monthly"
      ],
      "default": "annual",
      "privacy": "private",
      "required": true
    },
    {
      "id": "grossAmountKrw",
      "type": "integer",
      "min": "0",
      "max": "2000000000",
      "default": "50400000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "severanceIncluded",
      "type": "enum",
      "options": [
        "false",
        "true"
      ],
      "default": "false",
      "privacy": "private",
      "required": true
    },
    {
      "id": "mealAllowanceKrw",
      "type": "integer",
      "min": "0",
      "max": "1000000",
      "default": "200000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "dependents",
      "type": "integer",
      "min": "1",
      "max": "11",
      "default": "1",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "children",
      "type": "integer",
      "min": "0",
      "max": "10",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "withholdingRate",
      "type": "enum",
      "options": [
        "80",
        "100",
        "120"
      ],
      "default": "100",
      "privacy": "private",
      "required": true
    },
    {
      "id": "ratePeriod",
      "type": "enum",
      "options": [
        "2026-h2",
        "2026-h1"
      ],
      "default": "2026-h2",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "kr2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "ten": "10",
      "twelve": "12",
      "thirteen": "13",
      "hundred": "100",
      "thousand": "1000",
      "tenThousand": "10000",
      "hundredThousand": "100000",
      "million": "1000000",
      "pensionRateNum": "475",
      "healthRateNum": "3595",
      "healthFeeMin": "10080",
      "healthFeeMax": "4591740",
      "ltcRateNum": "1314",
      "empRateNum": "9",
      "personalPerDep": "1500000",
      "earnedDedCap": "20000000",
      "tCapLimit": "120000000",
      "t30m": "30000000",
      "t45m": "45000000",
      "t70m": "70000000",
      "t33m": "33000000",
      "spBase1": "3100000",
      "spBase2": "3600000",
      "spBase3": "5000000",
      "creditLim1": "740000",
      "creditLim2": "660000",
      "creditLim3": "500000",
      "creditLim4": "200000",
      "child1Credit": "20830",
      "child2Credit": "45830",
      "childExtraCredit": "33330",
      "whTable": {
        "80": "80",
        "100": "100",
        "120": "120"
      },
      "pensionMinTable": {
        "2026-h2": "410000",
        "2026-h1": "400000"
      },
      "pensionMaxTable": {
        "2026-h2": "6590000",
        "2026-h1": "6370000"
      },
      "earnedDeductionTiers": [
        {
          "upTo": "5000000",
          "rateNum": "70"
        },
        {
          "upTo": "15000000",
          "rateNum": "40"
        },
        {
          "upTo": "45000000",
          "rateNum": "15"
        },
        {
          "upTo": "100000000",
          "rateNum": "5"
        },
        {
          "upTo": null,
          "rateNum": "2"
        }
      ],
      "progressiveTaxTiers": [
        {
          "upTo": "14000000",
          "rateNum": "6"
        },
        {
          "upTo": "50000000",
          "rateNum": "15"
        },
        {
          "upTo": "88000000",
          "rateNum": "24"
        },
        {
          "upTo": "150000000",
          "rateNum": "35"
        },
        {
          "upTo": "300000000",
          "rateNum": "38"
        },
        {
          "upTo": "500000000",
          "rateNum": "40"
        },
        {
          "upTo": "1000000000",
          "rateNum": "42"
        },
        {
          "upTo": null,
          "rateNum": "45"
        }
      ],
      "taxCreditTiers": [
        {
          "upTo": "1300000",
          "rateNum": "55"
        },
        {
          "upTo": null,
          "rateNum": "30"
        }
      ]
    }
  },
  "nodes": [
    {
      "id": "guardGross",
      "op": "round.clamp",
      "args": [
        "$in.grossAmountKrw"
      ],
      "hardMin": "0",
      "hardMax": "2000000000",
      "errorField": "grossAmountKrw"
    },
    {
      "id": "guardMeal",
      "op": "round.clamp",
      "args": [
        "$in.mealAllowanceKrw"
      ],
      "hardMin": "0",
      "hardMax": "1000000",
      "errorField": "mealAllowanceKrw"
    },
    {
      "id": "guardDependents",
      "op": "round.clamp",
      "args": [
        "$in.dependents"
      ],
      "hardMin": "1",
      "hardMax": "11",
      "errorField": "dependents"
    },
    {
      "id": "guardChildren",
      "op": "round.clamp",
      "args": [
        "$in.children"
      ],
      "hardMin": "0",
      "hardMax": "10",
      "errorField": "children"
    },
    {
      "id": "whRateNum",
      "op": "lookup.exact",
      "args": [
        "$p.whTable",
        "$in.withholdingRate"
      ],
      "errorField": "withholdingRate"
    },
    {
      "id": "pensionMin",
      "op": "lookup.exact",
      "args": [
        "$p.pensionMinTable",
        "$in.ratePeriod"
      ],
      "errorField": "ratePeriod"
    },
    {
      "id": "pensionMax",
      "op": "lookup.exact",
      "args": [
        "$p.pensionMaxTable",
        "$in.ratePeriod"
      ],
      "errorField": "ratePeriod"
    },
    {
      "id": "isAnnual",
      "op": "logic.eq",
      "args": [
        "$in.payMode",
        {
          "literal": "annual"
        }
      ]
    },
    {
      "id": "isSevTrue",
      "op": "logic.eq",
      "args": [
        "$in.severanceIncluded",
        {
          "literal": "true"
        }
      ]
    },
    {
      "id": "annualDivisor",
      "op": "logic.if",
      "args": [
        "$n.isSevTrue",
        "$p.thirteen",
        "$p.twelve"
      ]
    },
    {
      "id": "divisor",
      "op": "logic.if",
      "args": [
        "$n.isAnnual",
        "$n.annualDivisor",
        "$p.one"
      ]
    },
    {
      "id": "grossMonthly",
      "op": "math.divRound",
      "args": [
        "$n.guardGross",
        "$n.divisor"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "grossAnnualFromMonthly",
      "op": "math.mul",
      "args": [
        "$n.grossMonthly",
        "$p.twelve"
      ]
    },
    {
      "id": "grossAnnual",
      "op": "logic.if",
      "args": [
        "$n.isAnnual",
        "$n.guardGross",
        "$n.grossAnnualFromMonthly"
      ]
    },
    {
      "id": "taxFreeMonthly",
      "op": "math.min",
      "args": [
        "$n.grossMonthly",
        "$n.guardMeal"
      ]
    },
    {
      "id": "taxableMonthly",
      "op": "math.sub",
      "args": [
        "$n.grossMonthly",
        "$n.taxFreeMonthly"
      ]
    },
    {
      "id": "hasTaxable",
      "op": "logic.gt",
      "args": [
        "$n.taxableMonthly",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "taxableFloor1000",
      "op": "round.clamp",
      "args": [
        "$n.taxableMonthly"
      ],
      "step": "1000",
      "rounding": "FLOOR"
    },
    {
      "id": "pensionBaseClamped",
      "op": "round.clamp",
      "args": [
        "$n.taxableFloor1000"
      ],
      "clampMin": "$n.pensionMin",
      "clampMax": "$n.pensionMax"
    },
    {
      "id": "pensionBase",
      "op": "logic.if",
      "args": [
        "$n.hasTaxable",
        "$n.pensionBaseClamped",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "pensionTens",
      "op": "math.mulDivRound",
      "args": [
        "$n.pensionBase",
        "$p.pensionRateNum",
        "$p.hundredThousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "pension",
      "op": "math.mul",
      "args": [
        "$n.pensionTens",
        "$p.ten"
      ]
    },
    {
      "id": "isPensionCapped",
      "op": "logic.gt",
      "args": [
        "$n.taxableMonthly",
        "$n.pensionMax"
      ]
    },
    {
      "id": "healthRawTens",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxableMonthly",
        "$p.healthRateNum",
        "$p.million"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "healthRaw",
      "op": "math.mul",
      "args": [
        "$n.healthRawTens",
        "$p.ten"
      ]
    },
    {
      "id": "healthClamped",
      "op": "round.clamp",
      "args": [
        "$n.healthRaw"
      ],
      "clampMin": "$p.healthFeeMin",
      "clampMax": "$p.healthFeeMax"
    },
    {
      "id": "health",
      "op": "logic.if",
      "args": [
        "$n.hasTaxable",
        "$n.healthClamped",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "healthRawAtCap",
      "op": "logic.gte",
      "args": [
        "$n.healthRaw",
        "$p.healthFeeMax"
      ]
    },
    {
      "id": "isHealthCapped",
      "op": "logic.and",
      "args": [
        "$n.hasTaxable",
        "$n.healthRawAtCap"
      ]
    },
    {
      "id": "ltcTens",
      "op": "math.mulDivRound",
      "args": [
        "$n.health",
        "$p.ltcRateNum",
        "$p.hundredThousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "ltc",
      "op": "math.mul",
      "args": [
        "$n.ltcTens",
        "$p.ten"
      ]
    },
    {
      "id": "empTens",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxableMonthly",
        "$p.empRateNum",
        "$p.tenThousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "employment",
      "op": "math.mul",
      "args": [
        "$n.empTens",
        "$p.ten"
      ]
    },
    {
      "id": "totalInsurance",
      "op": "agg.sum",
      "args": [
        "$n.pension",
        "$n.health",
        "$n.ltc",
        "$n.employment"
      ]
    },
    {
      "id": "annualTaxable",
      "op": "math.mul",
      "args": [
        "$n.taxableMonthly",
        "$p.twelve"
      ]
    },
    {
      "id": "earnedDedRaw",
      "op": "tier.progressive",
      "args": [
        "$n.annualTaxable",
        "$p.earnedDeductionTiers"
      ],
      "rateDenominator": "100",
      "roundAt": "total",
      "rounding": "FLOOR"
    },
    {
      "id": "earnedDeduction",
      "op": "math.min",
      "args": [
        "$n.earnedDedRaw",
        "$p.earnedDedCap"
      ]
    },
    {
      "id": "earnedIncomeRaw",
      "op": "math.sub",
      "args": [
        "$n.annualTaxable",
        "$n.earnedDeduction"
      ]
    },
    {
      "id": "earnedIncome",
      "op": "math.max",
      "args": [
        "$n.earnedIncomeRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "personalDeduction",
      "op": "math.mul",
      "args": [
        "$n.guardDependents",
        "$p.personalPerDep"
      ]
    },
    {
      "id": "pensionDeduction",
      "op": "math.mul",
      "args": [
        "$n.pension",
        "$p.twelve"
      ]
    },
    {
      "id": "tCap",
      "op": "math.min",
      "args": [
        "$n.annualTaxable",
        "$p.tCapLimit"
      ]
    },
    {
      "id": "le30m",
      "op": "logic.lte",
      "args": [
        "$n.annualTaxable",
        "$p.t30m"
      ]
    },
    {
      "id": "le45m",
      "op": "logic.lte",
      "args": [
        "$n.annualTaxable",
        "$p.t45m"
      ]
    },
    {
      "id": "le70m",
      "op": "logic.lte",
      "args": [
        "$n.annualTaxable",
        "$p.t70m"
      ]
    },
    {
      "id": "isDep1",
      "op": "logic.eq",
      "args": [
        "$n.guardDependents",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "isDep2",
      "op": "logic.eq",
      "args": [
        "$n.guardDependents",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "t10",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTaxable",
        {
          "int": "10"
        },
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "t40",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTaxable",
        {
          "int": "40"
        },
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "t70",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTaxable",
        {
          "int": "70"
        },
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "t15",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTaxable",
        {
          "int": "15"
        },
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "t20",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTaxable",
        {
          "int": "20"
        },
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "t50",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTaxable",
        {
          "int": "50"
        },
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "tc5",
      "op": "math.mulDivRound",
      "args": [
        "$n.tCap",
        {
          "int": "5"
        },
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "tc10",
      "op": "math.mulDivRound",
      "args": [
        "$n.tCap",
        {
          "int": "10"
        },
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "tc30",
      "op": "math.mulDivRound",
      "args": [
        "$n.tCap",
        {
          "int": "30"
        },
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "isDep1Or2",
      "op": "logic.lte",
      "args": [
        "$n.guardDependents",
        "$p.two"
      ]
    },
    {
      "id": "spBase2or3",
      "op": "logic.if",
      "args": [
        "$n.isDep2",
        "$p.spBase2",
        "$p.spBase3"
      ]
    },
    {
      "id": "spBaseFinal",
      "op": "logic.if",
      "args": [
        "$n.isDep1",
        "$p.spBase1",
        "$n.spBase2or3"
      ]
    },
    {
      "id": "spVarLe30",
      "op": "logic.if",
      "args": [
        "$n.isDep1Or2",
        "$n.t40",
        "$n.t70"
      ]
    },
    {
      "id": "spVarLe45_12",
      "op": "math.sub",
      "args": [
        {
          "int": "1500000"
        },
        "$n.t10"
      ]
    },
    {
      "id": "spVarLe45_3",
      "op": "math.add",
      "args": [
        {
          "int": "1500000"
        },
        "$n.t20"
      ]
    },
    {
      "id": "spVarLe45",
      "op": "logic.if",
      "args": [
        "$n.isDep1Or2",
        "$n.spVarLe45_12",
        "$n.spVarLe45_3"
      ]
    },
    {
      "id": "spVarMid23",
      "op": "logic.if",
      "args": [
        "$n.isDep2",
        "$n.t20",
        "$n.t50"
      ]
    },
    {
      "id": "spVarLe70",
      "op": "logic.if",
      "args": [
        "$n.isDep1",
        "$n.t15",
        "$n.spVarMid23"
      ]
    },
    {
      "id": "spVarHi23",
      "op": "logic.if",
      "args": [
        "$n.isDep2",
        "$n.tc10",
        "$n.tc30"
      ]
    },
    {
      "id": "spVarGt70",
      "op": "logic.if",
      "args": [
        "$n.isDep1",
        "$n.tc5",
        "$n.spVarHi23"
      ]
    },
    {
      "id": "spLowBranch",
      "op": "logic.if",
      "args": [
        "$n.le30m",
        "$n.spVarLe30",
        "$n.spVarLe45"
      ]
    },
    {
      "id": "spHighBranch",
      "op": "logic.if",
      "args": [
        "$n.le70m",
        "$n.spVarLe70",
        "$n.spVarGt70"
      ]
    },
    {
      "id": "spVarFinal",
      "op": "logic.if",
      "args": [
        "$n.le45m",
        "$n.spLowBranch",
        "$n.spHighBranch"
      ]
    },
    {
      "id": "totalTaxDeductions",
      "op": "agg.sum",
      "args": [
        "$n.personalDeduction",
        "$n.pensionDeduction",
        "$n.spBaseFinal",
        "$n.spVarFinal"
      ]
    },
    {
      "id": "taxBaseRaw",
      "op": "math.sub",
      "args": [
        "$n.earnedIncome",
        "$n.totalTaxDeductions"
      ]
    },
    {
      "id": "taxBase",
      "op": "math.max",
      "args": [
        "$n.taxBaseRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "calculatedTax",
      "op": "tier.progressive",
      "args": [
        "$n.taxBase",
        "$p.progressiveTaxTiers"
      ],
      "rateDenominator": "100",
      "roundAt": "total",
      "rounding": "FLOOR"
    },
    {
      "id": "rawTaxCredit",
      "op": "tier.progressive",
      "args": [
        "$n.calculatedTax",
        "$p.taxCreditTiers"
      ],
      "rateDenominator": "100",
      "roundAt": "total",
      "rounding": "FLOOR"
    },
    {
      "id": "le33m",
      "op": "logic.lte",
      "args": [
        "$n.annualTaxable",
        "$p.t33m"
      ]
    },
    {
      "id": "le120m",
      "op": "logic.lte",
      "args": [
        "$n.annualTaxable",
        "$p.tCapLimit"
      ]
    },
    {
      "id": "ex33mRaw",
      "op": "math.sub",
      "args": [
        "$n.annualTaxable",
        "$p.t33m"
      ]
    },
    {
      "id": "ex33m",
      "op": "math.max",
      "args": [
        "$n.ex33mRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "limBand2Pen",
      "op": "math.mulDivRound",
      "args": [
        "$n.ex33m",
        {
          "int": "8"
        },
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "limBand2Raw",
      "op": "math.sub",
      "args": [
        "$p.creditLim1",
        "$n.limBand2Pen"
      ]
    },
    {
      "id": "limBand2",
      "op": "math.max",
      "args": [
        "$p.creditLim2",
        "$n.limBand2Raw"
      ]
    },
    {
      "id": "ex70mRaw",
      "op": "math.sub",
      "args": [
        "$n.annualTaxable",
        "$p.t70m"
      ]
    },
    {
      "id": "ex70m",
      "op": "math.max",
      "args": [
        "$n.ex70mRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "limBand3Pen",
      "op": "math.divRound",
      "args": [
        "$n.ex70m",
        "$p.two"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "limBand3Raw",
      "op": "math.sub",
      "args": [
        "$p.creditLim2",
        "$n.limBand3Pen"
      ]
    },
    {
      "id": "limBand3",
      "op": "math.max",
      "args": [
        "$p.creditLim3",
        "$n.limBand3Raw"
      ]
    },
    {
      "id": "ex120mRaw",
      "op": "math.sub",
      "args": [
        "$n.annualTaxable",
        "$p.tCapLimit"
      ]
    },
    {
      "id": "ex120m",
      "op": "math.max",
      "args": [
        "$n.ex120mRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "limBand4Pen",
      "op": "math.divRound",
      "args": [
        "$n.ex120m",
        "$p.two"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "limBand4Raw",
      "op": "math.sub",
      "args": [
        "$p.creditLim3",
        "$n.limBand4Pen"
      ]
    },
    {
      "id": "limBand4",
      "op": "math.max",
      "args": [
        "$p.creditLim4",
        "$n.limBand4Raw"
      ]
    },
    {
      "id": "lim34",
      "op": "logic.if",
      "args": [
        "$n.le120m",
        "$n.limBand3",
        "$n.limBand4"
      ]
    },
    {
      "id": "lim234",
      "op": "logic.if",
      "args": [
        "$n.le70m",
        "$n.limBand2",
        "$n.lim34"
      ]
    },
    {
      "id": "creditLimit",
      "op": "logic.if",
      "args": [
        "$n.le33m",
        "$p.creditLim1",
        "$n.lim234"
      ]
    },
    {
      "id": "taxCredit",
      "op": "math.min",
      "args": [
        "$n.rawTaxCredit",
        "$n.creditLimit"
      ]
    },
    {
      "id": "determinedTaxRaw",
      "op": "math.sub",
      "args": [
        "$n.calculatedTax",
        "$n.taxCredit"
      ]
    },
    {
      "id": "determinedTax",
      "op": "math.max",
      "args": [
        "$n.determinedTaxRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "baseMonthlyTaxTens",
      "op": "math.divRound",
      "args": [
        "$n.determinedTax",
        {
          "int": "120"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "baseMonthlyTax",
      "op": "math.mul",
      "args": [
        "$n.baseMonthlyTaxTens",
        "$p.ten"
      ]
    },
    {
      "id": "maxChildrenAllowed",
      "op": "math.sub",
      "args": [
        "$n.guardDependents",
        "$p.one"
      ]
    },
    {
      "id": "effectiveChildren",
      "op": "math.min",
      "args": [
        "$n.guardChildren",
        "$n.maxChildrenAllowed"
      ]
    },
    {
      "id": "hasChild0",
      "op": "logic.eq",
      "args": [
        "$n.effectiveChildren",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "hasChild1",
      "op": "logic.eq",
      "args": [
        "$n.effectiveChildren",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "hasChild2",
      "op": "logic.eq",
      "args": [
        "$n.effectiveChildren",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "extraChildrenRaw",
      "op": "math.sub",
      "args": [
        "$n.effectiveChildren",
        "$p.two"
      ]
    },
    {
      "id": "extraChildren",
      "op": "math.max",
      "args": [
        "$n.extraChildrenRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "extraChildAmount",
      "op": "math.mul",
      "args": [
        "$n.extraChildren",
        "$p.childExtraCredit"
      ]
    },
    {
      "id": "child3PlusCredit",
      "op": "math.add",
      "args": [
        "$p.child2Credit",
        "$n.extraChildAmount"
      ]
    },
    {
      "id": "child2OrMore",
      "op": "logic.if",
      "args": [
        "$n.hasChild2",
        "$p.child2Credit",
        "$n.child3PlusCredit"
      ]
    },
    {
      "id": "child1OrMore",
      "op": "logic.if",
      "args": [
        "$n.hasChild1",
        "$p.child1Credit",
        "$n.child2OrMore"
      ]
    },
    {
      "id": "childCredit",
      "op": "logic.if",
      "args": [
        "$n.hasChild0",
        {
          "int": "0"
        },
        "$n.child1OrMore"
      ]
    },
    {
      "id": "afterChildRaw",
      "op": "math.sub",
      "args": [
        "$n.baseMonthlyTax",
        "$n.childCredit"
      ]
    },
    {
      "id": "afterChild",
      "op": "math.max",
      "args": [
        "$n.afterChildRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "incomeTaxTens",
      "op": "math.mulDivRound",
      "args": [
        "$n.afterChild",
        "$n.whRateNum",
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "incomeTax",
      "op": "math.mul",
      "args": [
        "$n.incomeTaxTens",
        "$p.ten"
      ]
    },
    {
      "id": "localTaxTens",
      "op": "math.divRound",
      "args": [
        "$n.incomeTaxTens",
        "$p.ten"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "localIncomeTax",
      "op": "math.mul",
      "args": [
        "$n.localTaxTens",
        "$p.ten"
      ]
    },
    {
      "id": "taxTotal",
      "op": "math.add",
      "args": [
        "$n.incomeTax",
        "$n.localIncomeTax"
      ]
    },
    {
      "id": "totalDeduction",
      "op": "agg.sum",
      "args": [
        "$n.totalInsurance",
        "$n.incomeTax",
        "$n.localIncomeTax"
      ]
    },
    {
      "id": "netMonthlyRaw",
      "op": "math.sub",
      "args": [
        "$n.grossMonthly",
        "$n.totalDeduction"
      ]
    },
    {
      "id": "netMonthly",
      "op": "math.max",
      "args": [
        "$n.netMonthlyRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "netAnnual",
      "op": "math.mul",
      "args": [
        "$n.netMonthly",
        "$p.twelve"
      ]
    },
    {
      "id": "hasGross",
      "op": "logic.gt",
      "args": [
        "$n.grossMonthly",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "grossDenomSafe",
      "op": "logic.if",
      "args": [
        "$n.hasGross",
        "$n.grossMonthly",
        "$p.one"
      ]
    },
    {
      "id": "deductionRateBpsRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalDeduction",
        "$p.tenThousand",
        "$n.grossDenomSafe"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "deductionRateBps",
      "op": "logic.if",
      "args": [
        "$n.hasGross",
        "$n.deductionRateBpsRaw",
        {
          "int": "0"
        }
      ]
    }
  ],
  "outputs": [
    {
      "id": "grossMonthly",
      "ref": "$n.grossMonthly",
      "type": "money",
      "primary": false
    },
    {
      "id": "grossAnnual",
      "ref": "$n.grossAnnual",
      "type": "money",
      "primary": false
    },
    {
      "id": "taxFreeMonthly",
      "ref": "$n.taxFreeMonthly",
      "type": "money",
      "primary": false
    },
    {
      "id": "taxableMonthly",
      "ref": "$n.taxableMonthly",
      "type": "money",
      "primary": false
    },
    {
      "id": "pension",
      "ref": "$n.pension",
      "type": "money",
      "primary": false
    },
    {
      "id": "health",
      "ref": "$n.health",
      "type": "money",
      "primary": false
    },
    {
      "id": "ltc",
      "ref": "$n.ltc",
      "type": "money",
      "primary": false
    },
    {
      "id": "employment",
      "ref": "$n.employment",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalInsurance",
      "ref": "$n.totalInsurance",
      "type": "money",
      "primary": false
    },
    {
      "id": "incomeTax",
      "ref": "$n.incomeTax",
      "type": "money",
      "primary": false
    },
    {
      "id": "localIncomeTax",
      "ref": "$n.localIncomeTax",
      "type": "money",
      "primary": false
    },
    {
      "id": "taxTotal",
      "ref": "$n.taxTotal",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalDeduction",
      "ref": "$n.totalDeduction",
      "type": "money",
      "primary": false
    },
    {
      "id": "netMonthly",
      "ref": "$n.netMonthly",
      "type": "money",
      "primary": true
    },
    {
      "id": "netAnnual",
      "ref": "$n.netAnnual",
      "type": "money",
      "primary": false
    },
    {
      "id": "deductionRateBps",
      "ref": "$n.deductionRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "isPensionCapped",
      "ref": "$n.isPensionCapped",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "isHealthCapped",
      "ref": "$n.isHealthCapped",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
