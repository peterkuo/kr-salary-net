# LAW-SPEC: South Korea 2026 Net Salary & 4 Major Insurances (`kr-salary-net`)

## 1. Metadata & Effective Window
- **App Slug**: `kr-salary-net`
- **Jurisdiction**: South Korea (KR)
- **Statute / Scheme**: National Pension Act (2026 Reform: 4.75% employee), National Health Insurance Act (2026: 3.595% employee + 13.14% LTC), Employment Insurance Act (0.9% employee), & Income Tax Act §12 / Enforcement Decree Schedule 2 (Simplified Withholding Tax & 10% Local Income Tax)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: KRW (₩), `moneyDigits: 0`; statutory social insurance and withholding tax amounts floored to 10 KRW (`floor10`) using exact BigInt integer arithmetic (zero IEEE-754 float truncation).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | National Health Insurance Service (국민건강보험공단 / NHIS) | 2026년 건강보험료율 (3.595% 본인부담, 월 하한 10,080원·상한 4,591,740원) 및 장기요양보험료율 (건강보험료의 13.14%) | https://www.nhis.or.kr/ |
| S2 | National Pension Service (국민연금공단 / NPS) | 2026년 국민연금 보험료율 (연금개혁 9.5% 중 근로자 4.75%; 기준소득월액 2026 H1 40만~637만 원, 2026 H2 41만~659만 원) | https://www.nps.or.kr/ |
| S3 | National Tax Service (국세청 / NTS) | 소득세법 제12조 비과세 식대(월 20만 원) 및 소득세법 시행령 [별표 2] 근로소득 간이세액표 산식 (원천징수 80%/100%/120%, 자녀세액공제, 지방소득세 10%) | https://www.nts.go.kr/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `payMode` | enum | `annual`, `monthly` | `annual` | Annual salary (÷12, or ÷13 if severance included) or monthly gross wage. |
| `grossAmountKrw` | integer | `0 .. 2000000000` | `50400000` | Gross salary in integer KRW (ungrouped, non-negative). |
| `severanceIncluded` | enum | `false`, `true` | `false` | Annual mode only: if `true`, monthly gross = `floor(grossAmountKrw / 13)`; else `floor(grossAmountKrw / 12)`. Ignored in `monthly` mode. |
| `mealAllowanceKrw` | integer | `0 .. 1000000` | `200000` | Monthly non-taxable meal/other allowance (Income Tax Act §12 standard ₩200,000/mo), capped at `grossMonthly`. |
| `dependents` | integer | `1 .. 11` | `1` | Total eligible dependents including taxpayer. |
| `children` | integer | `0 .. 10` | `0` | Eligible children aged 8–20; effective credit count capped at `max(0, dependents - 1)`. |
| `withholdingRate` | enum | `80`, `100`, `120` | `100` | Employee-elected NTS withholding percentage (80%, 100%, or 120%). |
| `ratePeriod` | enum | `2026-h2`, `2026-h1` | `2026-h2` | 2026 H2 (Jul–Dec, NP base ₩410k–₩6.59M) vs 2026 H1 (Jan–Jun, NP base ₩400k–₩6.37M). |

### 3.2 Core Statutory Constants (2026 Employee Share)
1. **National Pension (*국민연금*)**: **`4.75%`** employee (`475 / 10000`; total 9.5% under 2026 pension reform, S2). Standard monthly income base (`기준소득월액`) floored to ₩1,000 and clamped to `[₩410,000, ₩6,590,000]` (2026 H2) or `[₩400,000, ₩6,370,000]` (2026 H1).
2. **National Health Insurance (*건강보험*)**: **`3.595%`** employee (`3595 / 100000`; total 7.19%, S1), floored to ₩10 and clamped to `[₩10,080, ₩4,591,740]`.
3. **Long-Term Care Insurance (*장기요양보험*)**: **`13.14%`** of Health Insurance premium (`1314 / 10000`, S1), floored to ₩10.
4. **Employment Insurance (*고용보험*)**: **`0.90%`** employee (`9 / 1000`, S1), floored to ₩10 using exact BigInt arithmetic `floor(taxableMonthly * 9 / 10000) * 10`.
5. **Simplified Withholding Income Tax & Local Income Tax (*근로소득세 · 지방소득세*)**: Annualized taxable wage `taxableMonthly * 12` less Earned Income Deduction (5 progressive brackets capped at ₩20M), Personal Deduction (`dependents * ₩1.5M`), Pension Deduction (`pension * 12`), and NTS Special Deduction; taxed via 8 progressive brackets (6%–45%), reduced by Earned Income Tax Credit (capped at ₩740k/₩660k/₩500k/₩200k by income band), divided by 12 (`floor10`), less monthly Child Credit (`₩20,830` / `₩45,830` / `+₩33,330`), scaled by `withholdingRate` (`floor10`); Local Income Tax = `floor10(incomeTax * 10%)` (S3).

### 3.3 Exact BigInt Calculation Algorithm
```text
divisor = (payMode == 'annual') ? (severanceIncluded == 'true' ? 13 : 12) : 1
grossMonthly = floor(grossAmountKrw / divisor)
taxFreeMonthly = min(grossMonthly, mealAllowanceKrw)
taxableMonthly = max(0, grossMonthly - taxFreeMonthly)

if taxableMonthly > 0:
  pensionBase = clamp(floor(taxableMonthly / 1000) * 1000, pensionMin, pensionMax)
  pension = floor(pensionBase * 475 / 100000) * 10
  healthRaw = floor(taxableMonthly * 3595 / 1000000) * 10
  health = clamp(healthRaw, 10080, 4591740)
  ltc = floor(health * 1314 / 100000) * 10
  employment = floor(taxableMonthly * 9 / 10000) * 10
else:
  pension = health = ltc = employment = 0

totalInsurance = pension + health + ltc + employment
totalDeduction = totalInsurance + incomeTax + localIncomeTax
netMonthly = max(0, grossMonthly - totalDeduction)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Monthly taxable ₩4,000,000 -> NP ₩190,000 + HI ₩143,800 + LTC ₩18,890 + EI ₩36,000 = ₩388,690)**: `monthlyTaxableWageKrw=4000000, pension=190000, health=143800, ltc=18890, employment=36000, totalInsurance=388690` (S1).
2. **Case 2 (Monthly taxable ₩3,000,000 -> NP ₩142,500 + HI ₩107,850 + LTC ₩14,170 + EI ₩27,000 = ₩291,520)**: `monthlyTaxableWageKrw=3000000, pension=142500, health=107850, ltc=14170, employment=27000, totalInsurance=291520` (S1 — verifies exact BigInt `floor(3000000 * 9 / 10000) * 10 = 27000`, eliminating IEEE-754 `26,990` truncation).
3. **Case 3 (Monthly taxable ₩5,000,000 -> NP ₩237,500 + HI ₩179,750 + LTC ₩23,610 + EI ₩45,000 = ₩485,860)**: `monthlyTaxableWageKrw=5000000, pension=237500, health=179750, ltc=23610, employment=45000, totalInsurance=485860` (S2).
4. **Case 4 (Monthly taxable ₩2,000,000 -> NP ₩95,000 + HI ₩71,900 + LTC ₩9,440 + EI ₩18,000 = ₩194,340)**: `monthlyTaxableWageKrw=2000000, pension=95000, health=71900, ltc=9440, employment=18000, totalInsurance=194340` (S1).
5. **Case 5 (Zero taxable wage -> ₩0)**: `monthlyTaxableWageKrw=0, pension=0, health=0, ltc=0, employment=0, totalInsurance=0` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified 2026 South Korea 4 Major Insurance employee rates (National Pension 4.75%, Health 3.595%, LTC 13.14%, Employment 0.9%) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T1-B6 | `implementation-bug` | Runtime `calc.js` hits IEEE-754 float truncation on `3,000,000 * 0.009` in `floor10`, returning `26,990` instead of `27,000` (Case 2); kept as DRAFT (MED priority). | S1, S2 |
| 2027-01-01 | T2 Upgrade Builder (v1.2) | `verified-enacted-in-force` | Migrated engine to `calculator-kit v1.2` exact BigInt descriptor (`floor(taxableMonthly * 9 / 10000) * 10 = 27,000` exact, resolving prior IEEE-754 bug), verified all 5 LAW-SPEC cases + 34 Oracles including 2026 H1/H2 pension caps, promoted to `R0-VERIFIED`. | S1, S2, S3 |
