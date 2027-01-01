# HANDOFF — kr-salary-net

- **Status**: `PUBLISHED_LEGACY_UPGRADE_v004` (`calculator-kit v1.2` + locked `v1.1.0-shell`, pushed to `origin/main`)
- **Updated**: `2027-01-01`
- **Release**: `v004` (`version.js`)
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Statutory Fix (T2-MEDIUM #17)**: Eliminated IEEE-754 float truncation on Employment Insurance `floor10(3,000,000 * 0.009)` (`26,990` -> exact `27,000` KRW) by migrating to exact BigInt integer arithmetic in `tools/calculator-kit/descriptor.json` (`floor(taxableMonthly * 9 / 10000) * 10`).
- **Test Profile**: `tools/test-profile.json` (`R219 confirmed v004`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs kr-salary-net`
- **Independent Jury 2.2 Audit**: `PASS` (Round 1, **97 / 100**, `0 P0 / 0 P1 / 2 P2`)
