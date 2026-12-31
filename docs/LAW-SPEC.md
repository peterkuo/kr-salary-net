# LAW-SPEC: South Korea 2026 Net Salary & 4 Major Insurances (`kr-salary-net`)

## 1. Metadata & Effective Window
- **App Slug**: `kr-salary-net`
- **Jurisdiction**: South Korea (KR)
- **Statute / Scheme**: National Pension Act (2026 Reform: 4.75% employee), National Health Insurance Act (2026: 3.595% employee + 13.14% LTC), & Employment Insurance Act (0.9% employee)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: KRW (₩); statutory social insurance contributions rounded down to 10 KRW (`floor10`) or nearest integer KRW.
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | National Health Insurance Service (국민건강보험공단 / NHIS) | 2026년 건강보험료율 (3.595% 본인부담) 및 장기요양보험료율 (건강보험료의 13.14%) | https://www.nhis.or.kr/ |
| S2 | National Pension Service (국민연금공단 / NPS) | 2026년 국민연금 보험료율 (연금개혁 9.5% 중 근로자 4.75%) | https://www.nps.or.kr/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `monthlyTaxableWageKrw` | integer | `>= 0` | `4000000` | Monthly taxable salary (excluding non-taxable meal allowance up to ₩200,000/mo) in KRW. |

### 3.2 Core Statutory Constants (2026 Employee Share)
1. **National Pension (*국민연금*)**: **`4.75%`** employee (raised from 4.5% in 2026 under pension reform; total 9.5%, S2).
2. **National Health Insurance (*건강보험*)**: **`3.595%`** employee (raised from 3.545% in 2026; total 7.19%, S1).
3. **Long-Term Care Insurance (*장기요양보험*)**: **`13.14%`** of Health Insurance premium (`healthIns * 0.1314`, S1).
4. **Employment Insurance (*고용보험*)**: **`0.90%`** employee (S1).

### 3.3 Exact Calculation Algorithm
```text
pension = floor(monthlyTaxableWageKrw * 0.0475 / 10) * 10
health = floor(monthlyTaxableWageKrw * 0.03595 / 10) * 10
ltc = floor(health * 0.1314 / 10) * 10
employment = floor(monthlyTaxableWageKrw * 0.009 / 10) * 10
totalInsurance = pension + health + ltc + employment
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Monthly taxable ₩4,000,000 -> NP ₩190,000 + HI ₩143,800 + LTC ₩18,890 + EI ₩36,000 = ₩388,690)**: `monthlyTaxableWageKrw=4000000, pension=190000, health=143800, ltc=18890, employment=36000, totalInsurance=388690` (S1).
2. **Case 2 (Monthly taxable ₩3,000,000 -> NP ₩142,500 + HI ₩107,850 + LTC ₩14,170 + EI ₩27,000 = ₩291,520)**: `monthlyTaxableWageKrw=3000000, pension=142500, health=107850, ltc=14170, employment=27000, totalInsurance=291520` (S1).
3. **Case 3 (Monthly taxable ₩5,000,000 -> NP ₩237,500 + HI ₩179,750 + LTC ₩23,610 + EI ₩45,000 = ₩485,860)**: `monthlyTaxableWageKrw=5000000, pension=237500, health=179750, ltc=23610, employment=45000, totalInsurance=485860` (S2).
4. **Case 4 (Monthly taxable ₩2,000,000 -> NP ₩95,000 + HI ₩71,900 + LTC ₩9,440 + EI ₩18,000 = ₩194,340)**: `monthlyTaxableWageKrw=2000000, pension=95000, health=71900, ltc=9440, employment=18000, totalInsurance=194340` (S1).
5. **Case 5 (Zero taxable wage -> ₩0)**: `monthlyTaxableWageKrw=0, pension=0, health=0, ltc=0, employment=0, totalInsurance=0` (S1).

## 5. Uncertainties & Open Questions
- **Runtime MISMATCH (MED)**: `calc.js` (`TAX_YEARS['2026-h2']`, lines 8–20) matches all 2026 statutory rates (4.75% / 3.595% / 13.14% / 0.9%) and passes Cases 1, 3, 4, and 5, but `floor10(taxableMonthly * cfg.empRate)` (lines 41, 146) hits an IEEE-754 float truncation bug on Case 2 (`3,000,000 * 0.009 = 26999.999999999996`), returning `employment=26,990` and `totalInsurance=291,510` instead of statutory `27,000` and `291,520`.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified 2026 South Korea 4 Major Insurance employee rates (National Pension 4.75%, Health 3.595%, LTC 13.14%, Employment 0.9%) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T1-B6 | `implementation-bug` | Runtime `calc.js` hits IEEE-754 float truncation on `3,000,000 * 0.009` in `floor10`, returning `26,990` instead of `27,000` (Case 2); kept as DRAFT (MED priority). | S1, S2 |
