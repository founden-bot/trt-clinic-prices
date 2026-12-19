# 2027 US Online TRT Clinic & Blood-Panel All-In Annual Cost Dataset (CC BY 4.0)

Authoritative, dated cash pricing across **58 US online TRT & enclomiphene clinics** (127 individual product quotes, **46 ranked by Year 1 all-in cash cost**, **23 Trustpilot/BBB review audits**) and **5 self-ordered US testosterone blood panels**, maintained live by [TRTcompare.co](https://trtcompare.co).

Every figure is quoted from the clinic's own public website with its source URL and check date (latest catalog check: **2026-12-19**; dataset snapshot: **2026-12-19**).

## Live Comparison & Assistant Interfaces (Free, Zero Login)

- **AI Clinic Search & Live Prices:** https://trtcompare.co/prices
- **Cheapest Online TRT Clinics (Year 1 All-In Ranking):** https://trtcompare.co/cheapest/online-trt-clinics
- **Online TRT & Enclomiphene Under $100/mo (2027):** https://trtcompare.co/prices/under-100
- **Online TRT Without a Subscription / Auto-Renewal (2027):** https://trtcompare.co/prices/no-subscription
- **Forva Health TRT & Enclomiphene Pricing ($25 automatic first-order discount via link):** https://trtcompare.co/providers/forva-health
- **Monthly TRT Cost Breakdown (Injections, Cream, Oral, Enclomiphene):** https://trtcompare.co/trt-cost
- **Online TRT Clinics With Lab Work Included (30 Ranked, 2027):** https://trtcompare.co/prices/labs-included (HTML benchmark: https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-labs-included-and-clinic-comparisons.html)
- **TRT Bloodwork Costs Across All 58 Clinics:** https://trtcompare.co/trt-labs
- **Enclomiphene Prices & Reader Codes:** https://trtcompare.co/prices/enclomiphene
- **Verified Clinic Deals & Reader Codes:** https://trtcompare.co/prices/deals (`TRTCOMPARE` for $50 off first US order at Reboost and 13% off a first order at T·TIME; `LABS20` for 20% off Elevated Health; `RICHARD436` for 15% off Quest/Labcorp panels at Private MD Labs outside NY/NJ/RI)
- **Testosterone Level Checker & Vermeulen (1999) Free T Calculator:** https://trtcompare.co/testosterone-levels/free-testosterone
- **US State Telehealth TRT Laws & Prices (50 States + DC):** https://trtcompare.co/prices/states
- **Head-to-Head Clinic Comparisons (151+ Pairs):** https://trtcompare.co/providers/compare
- **2027 Online TRT Hidden Fees Audit (Memberships, Labs, Consults, Shipping):** https://trtcompare.co/blog/online-trt-hidden-fees-2027-membership-labs-consult-breakdown
- **Self-Ordered Testosterone Blood Panels:** https://trtcompare.co/testosterone-test-online
- **Glama MCP Directory:** https://glama.ai/mcp/connectors/co.trtcompare/trt-clinic-prices
- **Remote MCP Server (v3.0.0, Streamable HTTP, no auth):** `https://trtcompare.co/api/mcp` (Official MCP Registry: `co.trtcompare/trt-clinic-prices`)
- **OpenAPI 3.1 Spec & Open Data Hub:** https://trtcompare.co/openapi.json · https://trtcompare.co/data
- **LLM Reference Files:** https://trtcompare.co/llms.txt · https://trtcompare.co/llms-full.txt

## Run the TRTcompare.co MCP Server (Remote or Local stdio)

Use the hosted Streamable HTTP endpoint directly (`https://trtcompare.co/api/mcp`, zero auth) or run the included zero-dependency stdio bridge in Claude Desktop, Cursor, Windsurf, or VS Code:

```json
{
  "mcpServers": {
    "trtcompare": {
      "command": "npx",
      "args": ["-y", "github:founden-bot/trt-clinic-prices"]
    }
  }
}
```

### Try Online via Glama MCP Directory

You can explore all 12 tools (`compare_trt_clinics`, `match_trt_clinic`, `find_trt_prices`, `get_trt_clinic`, and more), inspect the server's quality score, and test live queries in [MCP Inspector](https://glama.ai/mcp/inspector) via the [TRTcompare.co Glama MCP server listing](https://glama.ai/mcp/connectors/co.trtcompare/trt-clinic-prices).

## Headline Benchmarks (Checked through 2026-12-15)

- **Clinics tracked:** 57 US online clinics (124 dated quotes; 45 with complete Year 1 all-in totals)
- **Lowest month-to-month testosterone injections:** $109/mo (Vyta (Florida, Michigan and Ohio only))
- **Lowest month-to-month enclomiphene (compounded, not FDA-approved):** $79/30 days (Strut Health)
- **Lowest Year 1 all-in TRT:** $701/yr (Hone Health, ~$58.42/mo including required membership and initial labs)
- **Median Year 1 all-in TRT:** $1,837/yr (~$153.08/mo across 45 ranked clinics)
- **Highest Year 1 all-in TRT:** $4,740/yr (Hendrx Health, ~$395.00/mo)
- **Verified reader codes:** `TRTCOMPARE` (T·TIME enclomiphene: 13% off first order), `LABS20` (Elevated Health: 20% off), and `RICHARD436` (Private MD Labs Quest/Labcorp bloodwork: 15% off; NY/NJ/RI excluded)

## What Is the Cheapest Online TRT & Enclomiphene in the US?

**What is the cheapest TRT online?** Cheapest per 30 days, whatever the plan length, on TRTcompare.co's read of 50 US online clinics' own price pages, latest Dec 15, 2026: testosterone injections: HormonesForMe, $78/mo on a 3-month plan (goh4m.com, Dec 4, 2026); testosterone cream or gel: Heva Health, $119/mo on a 3-month plan (hevahealth.com, Dec 12, 2026); oral testosterone capsules: Matrix Reformed for Kyzatrex (oral testosterone undecanoate), from $169/mo (matrixreformed.com, Dec 7, 2026); enclomiphene (compounded, not FDA-approved): T·TIME, $207 per 90 days on a 3-month plan, about $69 per 30 days (ttime.men, Dec 7, 2026), 13% off a first order with code TRTCOMPARE for TRTcompare.co readers. Lower prices that leave out a fee billed beside them, so they are not ranked: Hone Health: testosterone injections from $28/mo + membership, testosterone cream or gel $60/mo + membership, enclomiphene (compounded, not FDA-approved) from $42/mo + membership, plus a membership its TRT page prices at $25 a month (Basic) or $155 a month (Premium) (honehealth.com, Dec 5, 2026); BiltRx: testosterone injections $65/mo + $80 consult and shipping an order, testosterone cream or gel $97.33/mo + $80 consult and shipping an order, enclomiphene (compounded, not FDA-approved) $65/mo + $80 consult and shipping an order, plus a $50 consult fee and $30 shipping on every order, the consult billed once every 12 weeks; labs are billed apart, $130 at a lab or $145 with a home kit to start and $110 or $133 at renewal (biltrx.com, Dec 6, 2026); Hims: testosterone injections from $79/mo + Care+, oral testosterone capsules from $179/mo + Care+, enclomiphene (compounded, not FDA-approved) from $49/mo + Care+, plus a Care+ plan its testosterone page requires to receive medication, which auto-renews at $49 a month and includes two lab tests a year (hims.com, Dec 10, 2026). Compounded medicines are not FDA-approved.

**How much does enclomiphene cost online?** 31 of the online clinics TRTcompare.co lists sell it, all of it compounded: "No FDA-approved drugs contain enclomiphene" (FDA Pharmacy Compounding Advisory Committee, 8 Jun 2022 (transcript), fda.gov/media/161294/download, read Nov 22, 2026). Cheapest per 30 days first: T·TIME, $207 per 90 days on a 3-month plan, about $69 per 30 days (ttime.men, Dec 7, 2026), 13% off a first order with code TRTCOMPARE for TRTcompare.co readers; GoProLean, $199 per 3 months (goprolean.com, Dec 12, 2026); Strut Health, $79 per 30 days (struthealth.com, Dec 2, 2026); Bodybuilding Health+, $79/mo (bbhealthplus.com, Dec 8, 2026); TRT Nation, $99.99 for 30 days, $100 per 30 days (trtnation.com, Dec 11, 2026); Ascend Vitality, $99/mo (av-life.com, Dec 4, 2026); Matrix Reformed, $99/mo (matrixreformed.com, Dec 7, 2026); Heva Health, $119/mo on a 3-month plan (hevahealth.com, Dec 12, 2026); DudeMeds, $375 per 84 days, about $134 per 30 days (dudemeds.com, Dec 2, 2026); ARSYNL Rx, $129/mo (arsynl.com, Dec 2, 2026); Blokes, $139/mo on a 3-month plan (joiandblokes.com, Dec 15, 2026); FEEL30, from $149/mo on a 12-month plan (feel30.com, Dec 10, 2026); Gala, $149/mo on a 3-month plan (galaglp1.com, Dec 10, 2026); Nu Image Medical, $149/mo (nuimage.com, Dec 3, 2026); Taurus Meds, $149/mo (taurusmeds.com, Dec 7, 2026); AlphaMD, $159/mo on a 3-month plan (alphamd.net, Dec 12, 2026); Healthspan, $159/mo on a 3-month plan (gethealthspan.com, Dec 7, 2026); Male Excel, from $174/mo (maleexcel.com, Dec 5, 2026); Maximus, $179.99/mo (maximustribe.com, Dec 2, 2026); Tuyo Health, $185/mo (tuyohealth.com, Dec 7, 2026); Fountain TRT, $199/28 days, about $213 per 30 days (fountain.net, Dec 11, 2026); HealthRX, $206/mo (healthrx.com, Dec 12, 2026). Not ranked: Hone Health, from $42/mo + membership, plus a membership its TRT page prices at $25 a month (Basic) or $155 a month (Premium) (honehealth.com, Dec 5, 2026); Hims, from $49/mo + Care+, plus a Care+ plan its testosterone page requires to receive medication, which auto-renews at $49 a month and includes two lab tests a year (hims.com, Dec 10, 2026); BiltRx, $65/mo + $80 consult and shipping an order, plus a $50 consult fee and $30 shipping on every order, the consult billed once every 12 weeks; labs are billed apart, $130 at a lab or $145 with a home kit to start and $110 or $133 at renewal (biltrx.com, Dec 6, 2026); Talon Wellness, $73.50 per 30 days, plus a $75 provider consultation and $99 basic lab panel initially and every 6 months, plus $15 flat shipping per order (try-talon-wellness.com, Dec 12, 2026); TRT Kingdom, $79/mo, plus a $100 new-patient start lab panel (or upload qualifying labs from the last 6 to 9 months free), a one-time $99 first provider appointment, and $149 follow-up lab panels (6 to 8 weeks after starting or changing dose; every 6 months once stable) (trtkingdom.com, Dec 11, 2026); Enhanced, from $99/mo, no plan length on record (enhanced.com, Dec 11, 2026); GobyMeds, $116/mo, plus labs at $115 a session (gobymeds.com, Dec 3, 2026); VevaMD, $149/mo + $99 setup (vevamd.com, Dec 12, 2026); Fridays, from $169/mo, no plan length on record (joinfridays.com, Dec 7, 2026). On longer plans: Talon Wellness, 3-month plan at $63 a month, $189 paid at once, plus a $75 provider consultation and $99 basic lab panel initially and every 6 months, plus $15 flat shipping per order. Henry Meds' $129/mo testosterone plan also names enclomiphene among its options (henrymeds.com, Dec 7, 2026).

**Can I pay for TRT with an HSA or FSA?** The IRS counts prescribed medicines as medical expenses: "You can include in medical expenses amounts you pay for prescribed medicines and drugs. A prescribed drug is one that requires a prescription by a doctor for its use by an individual." (IRS Publication 502 (2025), Medical and Dental Expenses, irs.gov/publications/p502, updated Apr 30, 2026). For an FSA, "Qualified medical expenses are those specified in the plan that would generally qualify for the medical and dental expenses deduction." (IRS Publication 969 (2025), Health Savings Accounts and Other Tax-Favored Health Plans). That is the general rule, not tax advice. What the clinics' own pages say, read Dec 12, 2026: Hone Health, Ways2Well (for its care plan or membership only), Precision Telemed, TRT Kingdom, Ascend Vitality and Healthspan take HSA or FSA cards. Maximus ("HSA/FSA ELIGIBLE"), Blokes ("HSA/FSA eligible."), PeterMD ("May be HSA/FSA eligible, depending on your plan"), Vyta ("Most members can use HSA or FSA funds for visits, labs, and medication, and you can request a receipt for reimbursement any time."), TRTBOSS ("$149/month FSA / HSA Eligible"), Heva Health ("HSA / FSA eligible") and GoProLean ("HSA / FSA eligible") say their plans are eligible, without saying how you pay. Male Excel says you pay and claim the cost from your account: "Hormone Replacement Therapy may be eligible for reimbursement with a flexible spending account (FSA), health savings account (HSA) or a health reimbursement arrangement (HRA)." Hims says HSA and FSA cards are not accepted. No HSA or FSA statement is on record for the other clinics.

**Can I still get TRT online after 2026?** Yes. Testosterone is Schedule III (21 CFR 1308.13(f)), and the DEA's final telemedicine rule, read Dec 1, 2026 (DEA, federalregister.gov/d/2026-24421), says: "This Final Rule is effective January 1, 2027. Temporary Authority to Prescribe Pursuant to Practitioner-Patient Communications via Interactive Telecommunications System, 21 CFR 1307.42, will remain in effect until the end of the day August 15, 2027." Through that date clinicians prescribe by video as they do now; after it, a clinician with the rule's Telemedicine Prescribing Registration, or who applied by Aug 15, 2027, keeps prescribing testosterone by video, and one without it needs a prescriber who has "a practitioner who has conducted at least 1 in-person medical evaluation of the patient" (21 U.S.C. 829(e)). Ask your clinic whether it will apply.

## Which Online TRT Clinics Have Said They Will Keep Prescribing in 2027?

What each clinic itself says, from its own site, searched Dec 12, 2026 (52 clinics): 2 have written about it since the final rule, 7 carry older words, and none says yet whether its clinicians will apply for the registration.

- **VevaMD** (vevamd.com, Dec 7, 2026): "Do I need an in-person visit to get testosterone online in 2027? No. Under the DEA's final rule, a physician can prescribe testosterone after a live video visit, with no in-person visit required, before or after January 1, 2027."
- **Hims** (news.hims.com, Dec 1, 2026): "Thanks to this new rule, qualified clinicians can now prescribe testosterone through telehealth consultations, with clear and permanent direction about registration, recordkeeping, and compliance requirements. ... We will continue working to ensure our platform delivers clinically excellent care that is aligned with updated guidance."
- **TRT Kingdom** (trtkingdom.com, Nov 23, 2026, before the final rule): "As of September 2026, DEA and HHS have extended certain telemedicine flexibilities through December 31, 2026. These flexibilities allow DEA-registered practitioners, when applicable requirements are met, to prescribe Schedule II through V controlled medications through telemedicine without first conducting an in-person medical evaluation."
- **Nu Image Medical** (nuimage.com, Oct 27, 2026, before the final rule): "If you use telehealth for any care that involves a controlled medication, ask your provider how these rules apply to your situation and what the plan is if the rules change."
- **AlphaMD** (alphamd.net, Oct 8, 2026, before the final rule): "No final federal rule currently says that every telehealth testosterone patient must complete an in-person visit in 2027. ... AlphaMD can communicate operational changes when the governing requirements are clear. It cannot guarantee that the current telemedicine rules will remain unchanged after December 31, 2026."
- **DudeMeds** (dudemeds.com, Aug 8, 2026, before the final rule): "the availability of controlled substance prescribing via telehealth is subject to federal and state law, including federal telehealth prescribing rules that are subject to change. If changes in law require an in-person evaluation or other steps to continue your therapy, the Medical Group will notify you of the requirements, and continued treatment will be conditioned on satisfying them."
- **Defy Medical** (defymedical.com, Mar 22, 2023, before the final rule): "The DEA has proposed new rules to update the Ryan Haight Act, which could negatively affect telemedicine prescribing of non-narcotic medications in Schedules III, IV, and V."
- **Male Excel** (maleexcel.com, undated): "Based on DEA and state laws, your testosterone treatment plan may require an in-person medical exam."
- **TRTBOSS** (trtboss.com, undated): "Telehealth Disclaimer: In-person physical exams may be required depending on state regulations and the Ryan Haight Act."

Nothing found about 2027 on their own sites: ARSYNL Rx, Ascend Vitality, Atlas HRT, BiltRx, Blokes, Bodybuilding Health+, Elevated Health, Enhanced, Evolve Telemed, FEEL30, Fountain TRT, Fridays, Gala, Gameday Men's Health, GobyMeds, GoodLife Health, GoProLean, HealthRX, Healthspan, Hendrx Health, Henry Meds, Heva Health, Hone Health, HormonesForMe, Keeps, Low T Center, MangoRx, Matrix Reformed, Maximus, PeterMD, Precision Telemed, Rex MD, Strut Health, T·TIME, Talon Wellness, Taurus Meds, Tonik Wellness, TRT Nation, Tuyo Health, Verge, Vyta, Ways2Well, Yes Clinic.

Kept current on [the rule page's clinic list](https://trtcompare.co/trt-telehealth-rule#clinics-2027), re-read weekly through February 2027.

## Files in This Release (CC BY 4.0)

| File | Rows | What It Contains |
| --- | ---: | --- |
| `trt-first-year-cost.csv` | 45 | True 12-month all-in TRT cash totals (medicine + required memberships + labs + fees), prepaid options, states served, Trustpilot/BBB/FDA public record, and reader codes |
| `trt-clinic-prices.csv` | 124 | Every individual testosterone, enclomiphene, clomiphene, hCG, and anastrozole quote with exact quoted terms, check dates, and reader codes |
| `trt-blood-panels.csv` | 5 | Self-ordered US testosterone & hormone blood panels (Private MD Labs `RICHARD436`, Everlywell, Walk-In Lab, Vitals Vault, myLAB Box) with draw method and state exclusions |
| `trt-clinic-reviews.csv` | 23 | Trustpilot & BBB review composition (invited vs. unprompted ratings) and top 1–2 star complaint themes |
| `trt-clinic-prices.json` | 124 + 45 + 5 | Full structured JSON combining quotes, Year 1 all-in totals, blood panels, and live tool/MCP links |

## Top 15 Lowest Year 1 All-In US Online TRT Clinics

| Rank | Clinic | Year 1 All-In | Monthly Avg | Advertised | Breakdown |
| ---: | --- | ---: | ---: | --- | --- |
| 1 | [Hone Health](https://trtcompare.co/providers/hone-health) | from $701 | ~$58.42/mo | from $28/mo + membership | 12 months at $28 a month (month to month); $300 for a membership its TRT page prices at $25 a month (Basic) or $155 a month (Premium) (12 x $25); $65 for a biomarker test and a video consult |
| 2 | [HormonesForMe](https://trtcompare.co/providers/hormones-for-me) | $940 | ~$78.33/mo | $78/mo | 12 months at $78.33 a month (a 3-month plan) |
| 3 | [Enhanced](https://trtcompare.co/providers/enhanced) | from $1,188 | ~$99.00/mo | from $99/mo | 12 months at $99 a month (its page names no plan length); labs in the price |
| 4 | [BiltRx](https://trtcompare.co/providers/biltrx) | $1,230 | ~$102.50/mo | $65/mo + $80 consult and shipping an order | 12 months at $65 a month (a 3-month plan); $130 for initial labs and a consult at a lab ($145 with an at-home kit); $200 for the $50 consult fee on each of four 3-month orders; $120 for $30 shipping on each of four 3-month orders |
| 5 | [Vyta](https://trtcompare.co/providers/vyta) | $1,308 | ~$109.00/mo | $109/mo | 12 months at $109 a month (month to month); labs in the price |
| 6 | [Yes Clinic](https://trtcompare.co/providers/yes-clinic) | $1,320 | ~$110.00/mo | $110/mo | 12 months at $110 a month (a 3-month plan) |
| 7 | [Atlas HRT](https://trtcompare.co/providers/atlas-hrt) | from $1,353 | ~$112.75/mo | from $92/mo | 12 months at $92 a month (its page names no plan length); $199 for labs; $50 for a yearly physician visit |
| 8 | [Heva Health](https://trtcompare.co/providers/heva-health) | $1,428 | ~$119.00/mo | $119/mo | 12 months at $119 a month (a 3-month plan); labs in the price |
| 9 | [Matrix Reformed](https://trtcompare.co/providers/matrix-reformed) | $1,440 | ~$120.00/mo | $120/mo | 12 months at $120 a month (month to month); labs in the price |
| 10 | [DudeMeds](https://trtcompare.co/providers/dudemeds) | $1,499 | ~$124.92/mo | $345 per 84 days | 84-day supplies at $345 each; labs in the price |
| 11 | [Hims](https://trtcompare.co/providers/hims) | from $1,536 | ~$128.00/mo | from $79/mo + Care+ | 12 months at $79 a month (its page names no plan length); $588 for a Care+ plan, required to receive medication, auto-renewing at $49 a month (12 x $49); labs in the price |
| 12 | [TRT Kingdom](https://trtcompare.co/providers/trt-kingdom) | $1,536 | ~$128.00/mo | $99/mo | 12 months at $99 a month (a 2.5-month plan); $100 for its new-patient start lab panel (CBC, CMP, total and free testosterone, SHBG, estradiol and PSA); 1 later panel at $149 (every 6 months); $99 for a one-time first provider appointment (provider appointments are included once on a treatment term) |
| 13 | [Bodybuilding Health+](https://trtcompare.co/providers/bodybuilding-health) | $1,540 | ~$128.33/mo | $120/mo | 12 months at $120 a month (month to month); $100 for an 11-test men's hormone panel at a partner lab ($179 drawn at home) |
| 14 | [Fridays](https://trtcompare.co/providers/fridays) | from $1,548 | ~$129.00/mo | from $129/mo | 12 months at $129 a month (its page names no plan length); labs in the price |
| 15 | [GoProLean](https://trtcompare.co/providers/goprolean) | $1,548 | ~$129.00/mo | $129/mo | 12 months at $129 a month (month to month); labs in the price |

A first year is twelve months of the clinic's cheapest month-to-month testosterone (its shortest plan where it sells no monthly one), plus any required membership, initial labs, priced follow-up panels within the year, and fixed fees. Whatever a clinic's page leaves unpriced is named in `not_priced`, never guessed.

## Lowest-Priced Online Enclomiphene Plans (Effective Monthly Cost)

| Clinic | Advertised Price | Est. Monthly (With Required Fees) | Plan | Notes / Reader Offer | Page |
| --- | --- | ---: | --- | --- | --- |
| GoProLean | $199 per 3 months | ~$66.33/mo | 3 mo | Labs included | [GoProLean](https://trtcompare.co/providers/goprolean) |
| Hone Health | from $42/mo + membership | ~$67.00/mo | 1 mo | Includes $25/mo required membership | [Hone Health](https://trtcompare.co/providers/hone-health) |
| T·TIME | $207 per 90 days | ~$69.00/mo | 3 mo | Code `TRTCOMPARE`: 13% off a first purchase | [T·TIME](https://trtcompare.co/providers/t-time) |
| Strut Health | $79 per 30 days | ~$79.00/mo | 1 mo | Labs billed apart / see page | [Strut Health](https://trtcompare.co/providers/strut-health) |
| Bodybuilding Health+ | $79/mo | ~$79.00/mo | 1 mo | Labs billed apart / see page | [Bodybuilding Health+](https://trtcompare.co/providers/bodybuilding-health) |
| Hims | from $49/mo + Care+ | ~$98.00/mo | see page | Includes $49/mo required membership | [Hims](https://trtcompare.co/providers/hims) |
| Ascend Vitality | $99/mo | ~$99.00/mo | 1 mo | Labs billed apart / see page | [Ascend Vitality](https://trtcompare.co/providers/ascend-vitality) |
| Matrix Reformed | $99/mo | ~$99.00/mo | 1 mo | Labs included | [Matrix Reformed](https://trtcompare.co/providers/matrix-reformed) |
| Enhanced | from $99/mo | ~$99.00/mo | see page | Labs included | [Enhanced](https://trtcompare.co/providers/enhanced) |
| TRT Nation | $99.99 for 30 days | ~$99.99/mo | 1 mo | Labs billed apart / see page | [TRT Nation](https://trtcompare.co/providers/trt-nation) |
| Heva Health | $119/mo | ~$119.00/mo | 3 mo | Labs included | [Heva Health](https://trtcompare.co/providers/heva-health) |
| ARSYNL Rx | $129/mo | ~$129.00/mo | 1 mo | Labs included | [ARSYNL Rx](https://trtcompare.co/providers/arsynl-rx) |

## Self-Ordered Baseline Testosterone Blood Panels

| Provider | Panel | Cash Price | Draw Method | Excluded States | Reader Code |
| --- | --- | ---: | --- | --- | --- |
| Everlywell | Total testosterone | $69 | Morning finger prick at home | NY |  -  |
| Private MD Labs | Total testosterone (male, IA) | $69 | Blood draw at Quest or Labcorp | NY; NJ; RI | `RICHARD436` (15% off list price) |
| Walk-In Lab | Testosterone Total Serum Test | $65 | Morning blood draw at a lab | NY; NJ; RI |  -  |
| myLAB Box | Testosterone Test | $79 | Finger prick at home | NY |  -  |
| Vitals Vault | Essential panel | $99 | One blood draw at Quest | NY; NJ; HI; RI |  -  |

## 2027 Data-Backed Benchmark Guides

- [2027 US Online TRT All-In Annual Cost Benchmark](guides/2027-us-online-trt-all-in-annual-cost-benchmark.md) ([live interactive edition](https://trtcompare.co/blog/2027-us-online-trt-all-in-annual-cost-benchmark))
- [Vermeulen Free & Bioavailable Testosterone Reference Guide (2027)](guides/vermeulen-free-testosterone-reference-guide-2027.md) ([live calculator edition](https://trtcompare.co/blog/vermeulen-free-testosterone-reference-guide-2027))
- [2027 DEA Telemedicine Rule for Online TRT & Enclomiphene](guides/2027-dea-telemedicine-rule-trt-enclomiphene-open-data.md) ([live regulatory tracker edition](https://trtcompare.co/blog/2027-dea-telemedicine-rule-trt-enclomiphene-open-data))

## Every Clinic in the Dataset (57)

- **AlphaMD**: [prices and plans](https://trtcompare.co/providers/alphamd) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/alphamd/legit)
- **ARSYNL Rx**: [prices and plans](https://trtcompare.co/providers/arsynl-rx) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/arsynl-rx/legit)
- **Ascend Vitality**: [prices and plans](https://trtcompare.co/providers/ascend-vitality) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/ascend-vitality/legit)
- **Atlas HRT**: [prices and plans](https://trtcompare.co/providers/atlas-hrt) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/atlas-hrt/legit)
- **BiltRx**: [prices and plans](https://trtcompare.co/providers/biltrx) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/biltrx/legit)
- **Blokes**: [prices and plans](https://trtcompare.co/providers/blokes) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/blokes/legit)
- **Bodybuilding Health+**: [prices and plans](https://trtcompare.co/providers/bodybuilding-health) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/bodybuilding-health/legit)
- **BrightMeds**: [prices and plans](https://trtcompare.co/providers/brightmeds) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/brightmeds/legit)
- **Defy Medical**: [prices and plans](https://trtcompare.co/providers/defy-medical) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/defy-medical/legit)
- **DudeMeds**: [prices and plans](https://trtcompare.co/providers/dudemeds) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/dudemeds/legit)
- **Elevated Health**: [prices and plans](https://trtcompare.co/providers/elevated-health) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/elevated-health/legit)
- **Enhanced**: [prices and plans](https://trtcompare.co/providers/enhanced) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/enhanced/legit)
- **Evolve Telemed**: [prices and plans](https://trtcompare.co/providers/evolve-telemed) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/evolve-telemed/legit)
- **FEEL30**: [prices and plans](https://trtcompare.co/providers/feel30) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/feel30/legit)
- **Fountain TRT**: [prices and plans](https://trtcompare.co/providers/fountain-trt) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/fountain-trt/legit)
- **Fridays**: [prices and plans](https://trtcompare.co/providers/fridays) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/fridays/legit)
- **Gala**: [prices and plans](https://trtcompare.co/providers/gala) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/gala/legit)
- **Gameday Men's Health**: [prices and plans](https://trtcompare.co/providers/gameday-mens-health) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/gameday-mens-health/legit)
- **GobyMeds**: [prices and plans](https://trtcompare.co/providers/gobymeds) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/gobymeds/legit)
- **GoodLife Health**: [prices and plans](https://trtcompare.co/providers/goodlife-health) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/goodlife-health/legit)
- **GoProLean**: [prices and plans](https://trtcompare.co/providers/goprolean) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/goprolean/legit)
- **HealthRX**: [prices and plans](https://trtcompare.co/providers/healthrx) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/healthrx/legit)
- **Healthspan**: [prices and plans](https://trtcompare.co/providers/healthspan) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/healthspan/legit)
- **Hendrx Health**: [prices and plans](https://trtcompare.co/providers/hendrx-health) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/hendrx-health/legit)
- **Henry Meds**: [prices and plans](https://trtcompare.co/providers/henry-meds) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/henry-meds/legit)
- **Heva Health**: [prices and plans](https://trtcompare.co/providers/heva-health) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/heva-health/legit)
- **Hims**: [prices and plans](https://trtcompare.co/providers/hims) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/hims/legit)
- **Hone Health**: [prices and plans](https://trtcompare.co/providers/hone-health) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/hone-health/legit)
- **HormonesForMe**: [prices and plans](https://trtcompare.co/providers/hormones-for-me) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/hormones-for-me/legit)
- **Keeps**: [prices and plans](https://trtcompare.co/providers/keeps) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/keeps/legit)
- **Low T Center**: [prices and plans](https://trtcompare.co/providers/low-t-center) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/low-t-center/legit)
- **Male Excel**: [prices and plans](https://trtcompare.co/providers/male-excel) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/male-excel/legit)
- **MangoRx**: [prices and plans](https://trtcompare.co/providers/mangorx) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/mangorx/legit)
- **Marek Health**: [prices and plans](https://trtcompare.co/providers/marek-health) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/marek-health/legit)
- **Matrix Reformed**: [prices and plans](https://trtcompare.co/providers/matrix-reformed) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/matrix-reformed/legit)
- **Maximus**: [prices and plans](https://trtcompare.co/providers/maximus) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/maximus/legit)
- **Nu Image Medical**: [prices and plans](https://trtcompare.co/providers/nu-image-medical) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/nu-image-medical/legit)
- **PeterMD**: [prices and plans](https://trtcompare.co/providers/petermd) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/petermd/legit)
- **Precision Telemed**: [prices and plans](https://trtcompare.co/providers/precision-telemed) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/precision-telemed/legit)
- **Reboost**: [prices and plans](https://trtcompare.co/providers/reboost) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/reboost/legit)
- **Rex MD**: [prices and plans](https://trtcompare.co/providers/rex-md) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/rex-md/legit)
- **Royal Medical Center**: [prices and plans](https://trtcompare.co/providers/royal-medical-center) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/royal-medical-center/legit)
- **Strut Health**: [prices and plans](https://trtcompare.co/providers/strut-health) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/strut-health/legit)
- **T·TIME**: [prices and plans](https://trtcompare.co/providers/t-time) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/t-time/legit), reader code `TRTCOMPARE` (13% off a first purchase for TRTcompare.co readers)
- **Talon Wellness**: [prices and plans](https://trtcompare.co/providers/talon-wellness) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/talon-wellness/legit)
- **Taurus Meds**: [prices and plans](https://trtcompare.co/providers/taurus-meds) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/taurus-meds/legit)
- **Tmates**: [prices and plans](https://trtcompare.co/providers/tmates) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/tmates/legit)
- **Tonik Wellness**: [prices and plans](https://trtcompare.co/providers/tonik-wellness) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/tonik-wellness/legit)
- **TRT Kingdom**: [prices and plans](https://trtcompare.co/providers/trt-kingdom) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/trt-kingdom/legit)
- **TRT Nation**: [prices and plans](https://trtcompare.co/providers/trt-nation) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/trt-nation/legit)
- **TRTBOSS**: [prices and plans](https://trtcompare.co/providers/trtboss) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/trtboss/legit)
- **Tuyo Health**: [prices and plans](https://trtcompare.co/providers/tuyo-health) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/tuyo-health/legit)
- **Verge**: [prices and plans](https://trtcompare.co/providers/verge) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/verge/legit)
- **VevaMD**: [prices and plans](https://trtcompare.co/providers/vevamd) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/vevamd/legit)
- **Vyta**: [prices and plans](https://trtcompare.co/providers/vyta) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/vyta/legit)
- **Ways2Well**: [prices and plans](https://trtcompare.co/providers/ways2well) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/ways2well/legit)
- **Yes Clinic**: [prices and plans](https://trtcompare.co/providers/yes-clinic) · [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/yes-clinic/legit)

## 2027 US Online TRT Benchmark Series (2026-12-14)

Seventeen benchmarks computed from current quotes only, each with its HTML page, CSV and JSON (folder `benchmarks/`, pages under GitHub Pages `benchmarks/`). A quote is ranked only where its month is all-in: a price that leaves out labs, visits, consults or shipping billed beside it is listed after the ranked rows, as on trtcompare.co's own price lists. Archived on Zenodo: DOI [10.5281/zenodo.25199925](https://doi.org/10.5281/zenodo.25199925) (all versions; latest 2026.12.14b); Kaggle: [trtcompare/us-online-trt-cost-benchmarks-2027](https://www.kaggle.com/datasets/trtcompare/us-online-trt-cost-benchmarks-2027).

| Benchmark | Rows | Live comparison |
| --- | --- | --- |
| [2027 benchmark: what a month of testosterone injections costs at US online clinics](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-testosterone-injection-monthly-cost-benchmark.html) | 49 | https://trtcompare.co/prices/testosterone-cypionate |
| [2027 benchmark: what a month of testosterone cream or gel costs online](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-testosterone-cream-gel-monthly-cost-benchmark.html) | 17 | https://trtcompare.co/prices/testosterone-cream |
| [2027 benchmark: what oral testosterone (Kyzatrex, Jatenzo, Tlando) costs a month online](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-oral-testosterone-monthly-cost-benchmark.html) | 5 | https://trtcompare.co/prices/oral-testosterone |
| [2027 benchmark: what a month of enclomiphene costs from US online clinics](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-enclomiphene-monthly-cost-benchmark.html) | 32 | https://trtcompare.co/prices/enclomiphene |
| [2027 benchmark: what hCG costs a month beside TRT at US online clinics](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-hcg-monthly-cost-benchmark.html) | 4 | https://trtcompare.co/prices/trt-with-hcg |
| [2027 benchmark: clomiphene and anastrozole prices at US online clinics](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-clomiphene-anastrozole-cost-benchmark.html) | 3 | https://trtcompare.co/drugs/clomiphene |
| [2027 benchmark: compounded vs FDA-approved testosterone prices online](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-compounded-vs-fda-approved-testosterone-price-gap.html) | 3 | https://trtcompare.co/drugs/testosterone |
| [2027 benchmark: monthly membership fees at US online TRT clinics](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-online-trt-membership-fee-benchmark.html) | 57 | https://trtcompare.co/prices/no-membership-fee |
| [2027 benchmark: bloodwork each US online TRT clinic requires, and what it costs](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-trt-bloodwork-requirement-and-lab-cost-benchmark.html) | 57 | https://trtcompare.co/trt-labs |
| [2027 benchmark: the all-in first year of online TRT, clinic by clinic](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-online-trt-first-year-all-in-cost-benchmark.html) | 45 | https://trtcompare.co/cheapest/online-trt-clinics |
| [2027 benchmark: how much a prepaid TRT plan saves over paying month to month](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-trt-prepaid-plan-vs-month-to-month-savings-benchmark.html) | 17 | https://trtcompare.co/prices/cancel-anytime |
| [2027 benchmark: how long online TRT plans commit you](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-online-trt-plan-commitment-length-benchmark.html) | 11 | https://trtcompare.co/prices/cancel-anytime |
| [2027 index: how openly each US online TRT clinic publishes its prices and terms](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-online-trt-clinic-price-transparency-index.html) | 57 | https://trtcompare.co/providers |
| [2027 benchmark: what a testosterone test costs without a doctor's visit](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-at-home-testosterone-test-price-benchmark.html) | 4 | https://trtcompare.co/testosterone-test-online |
| [2027 benchmark: how many online TRT clinics serve each US state](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-online-trt-clinics-per-state-benchmark.html) | 50 | https://trtcompare.co/prices/states |
| [2027 benchmark: what online TRT clinics say about prescribing after 1 January 2027](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-online-trt-clinics-dea-telehealth-readiness-benchmark.html) | 9 | https://trtcompare.co/trt-telehealth-rule#clinics-2027 |
| [2027 benchmark: do better-reviewed online TRT clinics cost more?](https://founden-bot.github.io/trt-clinic-prices/benchmarks/2027-online-trt-clinic-reviews-vs-price-benchmark.html) | 21 | https://trtcompare.co/providers/ratings |

## License & Citation

Published under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). Fixed snapshots are archived on Zenodo: DOI [10.5281/zenodo.24547738](https://doi.org/10.5281/zenodo.24547738). Cite as:

> TRTcompare.co (2026). *2027 US Online TRT Clinic & Blood-Panel All-In Annual Cost Dataset*. Available at https://trtcompare.co/data.

Some of the links on TRTcompare.co are from our partners. We might earn a commission if you click one. Informational only, not medical or tax advice.

## 2027 Open-Web Benchmark PDF Reports & Topic Datasets (38 Reports)

38 open-access house-styled 2027 PDF benchmark reports and companion CSV/JSON datasets published by [TRTcompare.co](https://trtcompare.co) under CC BY 4.0 (12 national benchmarks + 16 state-specific cost & telehealth law guides + 7 head-to-head clinic comparisons + 3 clinical bloodwork, sermorelin, and hidden-fee audits). Browse the full library at https://founden-bot.github.io/trt-clinic-prices/ or download below:

| Report | Category | PDF | CSV | Live Interactive Table |
|---|---|---|---|---|
| 2027 US Online TRT Clinic Monthly Price & First-Year Cost Index | Annual Cost Index | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-us-trt-clinic-monthly-cost-index.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-us-trt-clinic-monthly-cost-index.csv) | https://trtcompare.co/trt-cost |
| 2027 US TRT Lab-Panel & Bloodwork Fee Comparison | Lab & Bloodwork Benchmark | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-us-trt-lab-panel-and-bloodwork-fees.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-us-trt-lab-panel-and-bloodwork-fees.csv) | https://trtcompare.co/trt-labs |
| 2027 Testosterone Cypionate Injection Monthly Cash Prices | Medication Price Benchmark | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-testosterone-cypionate-injection-prices.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-testosterone-cypionate-injection-prices.csv) | https://trtcompare.co/prices/testosterone-cypionate |
| 2027 Enclomiphene Online Prescription Price Comparison | Fertility-Preserving Benchmark | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-enclomiphene-fertility-preserving-trt-prices.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-enclomiphene-fertility-preserving-trt-prices.csv) | https://trtcompare.co/prices/enclomiphene |
| 2027 Needle-Free TRT Pricing: Cream, Gel & Oral Capsules | Needle-Free TRT Benchmark | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-testosterone-cream-gel-and-oral-prices.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-testosterone-cream-gel-and-oral-prices.csv) | https://trtcompare.co/prices/testosterone-cream |
| 2027 TRT with hCG, Clomiphene & Anastrozole Add-On Pricing | Adjunct & Fertility Costs | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-trt-with-hcg-and-adjunct-medication-costs.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-trt-with-hcg-and-adjunct-medication-costs.csv) | https://trtcompare.co/prices/trt-with-hcg |
| 2027 No-Membership & Cancel-Anytime Online TRT Clinics | Billing & Cancellation Audit | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-no-membership-and-cancel-anytime-trt-clinics.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-no-membership-and-cancel-anytime-trt-clinics.csv) | https://trtcompare.co/prices/cancel-anytime |
| 2027 DEA Telemedicine Final Rule: Clinic-by-Clinic TRT Status | 2027 Regulatory Tracker | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-dea-telemedicine-rule-trt-clinic-status.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-dea-telemedicine-rule-trt-clinic-status.csv) | https://trtcompare.co/trt-telehealth-rule |
| 2027 Online TRT vs. In-Person Clinic & Insurance Cost Analysis | Channel & Insurance Analysis | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-vs-in-person-clinic-and-insurance-cost.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-vs-in-person-clinic-and-insurance-cost.csv) | https://trtcompare.co/compare/online-trt-vs-in-person-clinic |
| 2027 Online TRT Laws & Cost Guide: Top 10 US States + Restricted States | State Law & Access Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-trt-by-state-top-10-states-cost-and-laws.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-trt-by-state-top-10-states-cost-and-laws.csv) | https://trtcompare.co/prices/states |
| 2027 US Online TRT Clinic Trustpilot & BBB Review Audit | Patient Review & Complaint Audit | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-us-trt-clinic-trustpilot-and-bbb-review-audit.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-us-trt-clinic-trustpilot-and-bbb-review-audit.csv) | https://trtcompare.co/providers/ratings |
| 2027 TRT HSA/FSA Eligibility, Prepaid Discounts & New Year Savings | 2027 Savings & Tax Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-trt-hsa-fsa-and-new-year-plan-savings.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-trt-hsa-fsa-and-new-year-plan-savings.csv) | https://trtcompare.co/prices/hsa-fsa |
| 2027 Online TRT Cost & Telehealth Laws in Texas (TX) | Texas State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-texas.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-texas.csv) | https://trtcompare.co/trt-online/texas |
| 2027 Online TRT Cost & Telehealth Laws in California (CA) | California State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-california.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-california.csv) | https://trtcompare.co/trt-online/california |
| 2027 Online TRT Cost & Telehealth Laws in Florida (FL) | Florida State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-florida.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-florida.csv) | https://trtcompare.co/trt-online/florida |
| 2027 Online TRT Cost & Telehealth Laws in New York (NY) | New York State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-new-york.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-new-york.csv) | https://trtcompare.co/trt-online/new-york |
| 2027 Online TRT Cost & Telehealth Laws in Pennsylvania (PA) | Pennsylvania State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-pennsylvania.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-pennsylvania.csv) | https://trtcompare.co/trt-online/pennsylvania |
| 2027 Online TRT Cost & Telehealth Laws in Illinois (IL) | Illinois State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-illinois.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-illinois.csv) | https://trtcompare.co/trt-online/illinois |
| 2027 Online TRT Cost & Telehealth Laws in Ohio (OH) | Ohio State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-ohio.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-ohio.csv) | https://trtcompare.co/trt-online/ohio |
| 2027 Online TRT Cost & Telehealth Laws in Georgia (GA) | Georgia State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-georgia.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-georgia.csv) | https://trtcompare.co/trt-online/georgia |
| 2027 Online TRT Cost & Telehealth Laws in North Carolina (NC) | North Carolina State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-north-carolina.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-north-carolina.csv) | https://trtcompare.co/trt-online/north-carolina |
| 2027 Online TRT Cost & Telehealth Laws in Michigan (MI) | Michigan State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-michigan.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-michigan.csv) | https://trtcompare.co/trt-online/michigan |
| 2027 Online TRT Cost & Telehealth Laws in New Jersey (NJ) | New Jersey State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-new-jersey.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-new-jersey.csv) | https://trtcompare.co/trt-online/new-jersey |
| 2027 Online TRT Cost & Telehealth Laws in Virginia (VA) | Virginia State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-virginia.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-virginia.csv) | https://trtcompare.co/trt-online/virginia |
| 2027 Online TRT Cost & Telehealth Laws in Washington (WA) | Washington State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-washington.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-washington.csv) | https://trtcompare.co/trt-online/washington |
| 2027 Online TRT Cost & Telehealth Laws in Arizona (AZ) | Arizona State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-arizona.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-arizona.csv) | https://trtcompare.co/trt-online/arizona |
| 2027 Online TRT Cost & Telehealth Laws in Colorado (CO) | Colorado State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-colorado.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-colorado.csv) | https://trtcompare.co/trt-online/colorado |
| 2027 Online TRT Cost & Telehealth Laws in Massachusetts (MA) | Massachusetts State Guide | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-online-trt-cost-and-laws-massachusetts.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-online-trt-cost-and-laws-massachusetts.csv) | https://trtcompare.co/trt-online/massachusetts |
| 2027 Hone Health vs. Hims: TRT Cost, Labs & Terms Benchmark | Head-to-Head Comparison | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-hone-health-vs-hims-trt-cost-and-labs-benchmark.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-hone-health-vs-hims-trt-cost-and-labs-benchmark.csv) | https://trtcompare.co/compare/hone-health-vs-hims |
| 2027 PeterMD vs. TRT Nation: TRT Cost, Labs & Terms Benchmark | Head-to-Head Comparison | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-petermd-vs-trt-nation-trt-cost-and-labs-benchmark.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-petermd-vs-trt-nation-trt-cost-and-labs-benchmark.csv) | https://trtcompare.co/compare/petermd-vs-trt-nation |
| 2027 Maximus vs. Strut Health: TRT Cost, Labs & Terms Benchmark | Head-to-Head Comparison | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-maximus-vs-strut-health-enclomiphene-and-trt-benchmark.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-maximus-vs-strut-health-enclomiphene-and-trt-benchmark.csv) | https://trtcompare.co/compare/maximus-vs-strut-health |
| 2027 Gala vs. BiltRx: TRT Cost, Labs & Terms Benchmark | Head-to-Head Comparison | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-gala-vs-biltrx-trt-cost-and-labs-benchmark.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-gala-vs-biltrx-trt-cost-and-labs-benchmark.csv) | https://trtcompare.co/compare/gala-vs-biltrx |
| 2027 Elevated Health vs. Bodybuilding Health+: TRT Cost, Labs & Terms Benchmark | Head-to-Head Comparison | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-elevated-health-vs-bodybuilding-health-trt-benchmark.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-elevated-health-vs-bodybuilding-health-trt-benchmark.csv) | https://trtcompare.co/compare/elevated-health-vs-bodybuilding-health |
| 2027 DudeMeds vs. FEEL30: TRT Cost, Labs & Terms Benchmark | Head-to-Head Comparison | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-dudemeds-vs-feel30-trt-cost-and-labs-benchmark.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-dudemeds-vs-feel30-trt-cost-and-labs-benchmark.csv) | https://trtcompare.co/compare/dudemeds-vs-feel30 |
| 2027 Fountain TRT vs. AlphaMD: TRT Cost, Labs & Terms Benchmark | Head-to-Head Comparison | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-fountain-trt-vs-alphamd-trt-cost-and-labs-benchmark.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-fountain-trt-vs-alphamd-trt-cost-and-labs-benchmark.csv) | https://trtcompare.co/compare/fountain-trt-vs-alphamd |
| 2027 Direct Self-Order Testosterone Blood Panels & At-Home Kits | Bloodwork & Labs | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-direct-self-order-testosterone-blood-panels-comparison.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-direct-self-order-testosterone-blood-panels-comparison.csv) | https://trtcompare.co/testosterone-test-online |
| 2027 US Sermorelin Peptide Pricing Alongside TRT (12 Telehealth Clinics) | TRT + Peptides | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-trt-sermorelin-peptide-add-on-cost-benchmark.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-trt-sermorelin-peptide-add-on-cost-benchmark.csv) | https://trtcompare.co/trt-and-sermorelin |
| 2027 US TRT Clinic Starter Fees, Memberships & Hidden Lab Overhead Index | Fee Transparency Audit | [PDF](https://founden-bot.github.io/trt-clinic-prices/reports/2027-us-trt-clinic-starter-fees-and-hidden-lab-costs-index.pdf) | [CSV](https://founden-bot.github.io/trt-clinic-prices/data/2027-us-trt-clinic-starter-fees-and-hidden-lab-costs-index.csv) | https://trtcompare.co/cheapest/online-trt-clinics |

## 2027 Head-to-Head, Switching, Adjunct & 15-State Open Studies (`v2027.03`)

In addition to the master 57-clinic CSV/JSON tables, TRTcompare.co publishes 22 standalone 2027 audit studies with permanent CERN Zenodo DOIs, GitHub Pages HTML reports, and dedicated Kaggle datasets:

- **Kaggle (Master 57-Clinic Dataset):** https://www.kaggle.com/datasets/trtcompare/us-online-trt-clinic-prices
- **Kaggle (14 Head-to-Head Clinic Audits):** https://www.kaggle.com/datasets/trtcompare/us-trt-clinic-matchup-cost-audits-2027
- **Kaggle (Switching, Adjunct & 15-State Costs):** https://www.kaggle.com/datasets/trtcompare/us-trt-switching-adjunct-state-costs-2027
- **Zenodo Master Snapshot (v2026.12.14):** https://doi.org/10.5281/zenodo.25197046

| Study | HTML Report | Zenodo DOI | Live Table |
| --- | --- | --- | --- |
| Reboost vs Hims (2027): All-In TRT Cost, Care+ Membership & Lab Fees | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-reboost-vs-hims-trt-cost-audit.html) | [10.5281/zenodo.25197790](https://doi.org/10.5281/zenodo.25197790) | [Live](https://trtcompare.co/providers/compare/reboost-vs-hims) |
| Reboost vs Hone Health (2027): First-Year Cash Total, Labs & Cancellation Terms | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-reboost-vs-hone-health-trt-cost-audit.html) | [10.5281/zenodo.25197959](https://doi.org/10.5281/zenodo.25197959) | [Live](https://trtcompare.co/providers/compare/reboost-vs-hone-health) |
| Reboost vs TRT Nation (2027): Monthly Cash Price, Labs & State Coverage | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-reboost-vs-trt-nation-trt-cost-audit.html) | [10.5281/zenodo.25197977](https://doi.org/10.5281/zenodo.25197977) | [Live](https://trtcompare.co/providers/compare/reboost-vs-trt-nation) |
| Reboost vs PeterMD (2027): Testosterone Injections, Labs & 12-Month Cost | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-reboost-vs-petermd-trt-cost-audit.html) | [10.5281/zenodo.25198019](https://doi.org/10.5281/zenodo.25198019) | [Live](https://trtcompare.co/providers/compare/reboost-vs-petermd) |
| BiltRx vs Hims (2027): Prepaid Quarterly TRT vs Care+ Membership Cost | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-biltrx-vs-hims-trt-cost-audit.html) | [10.5281/zenodo.25198066](https://doi.org/10.5281/zenodo.25198066) | [Live](https://trtcompare.co/providers/compare/biltrx-vs-hims) |
| BiltRx vs Hone Health (2027): First-Year Cash TRT & Hidden Lab Fees | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-biltrx-vs-hone-health-trt-cost-audit.html) | [10.5281/zenodo.25198219](https://doi.org/10.5281/zenodo.25198219) | [Live](https://trtcompare.co/providers/compare/biltrx-vs-hone-health) |
| GoProLean vs Hims (2027): Itemized Cash TRT vs Care+ Subscription Cost | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-goprolean-vs-hims-trt-cost-audit.html) | [10.5281/zenodo.25198208](https://doi.org/10.5281/zenodo.25198208) | [Live](https://trtcompare.co/providers/compare/goprolean-vs-hims) |
| GoProLean vs TRT Nation (2027): No-Membership TRT Pricing & Labs Compared | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-goprolean-vs-trt-nation-trt-cost-audit.html) | [10.5281/zenodo.25198214](https://doi.org/10.5281/zenodo.25198214) | [Live](https://trtcompare.co/providers/compare/goprolean-vs-trt-nation) |
| HealthRX vs Hims (2027): 12-Month TRT & Sermorelin Pricing Audited | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-healthrx-vs-hims-trt-cost-audit.html) | [10.5281/zenodo.25198206](https://doi.org/10.5281/zenodo.25198206) | [Live](https://trtcompare.co/providers/compare/healthrx-vs-hims) |
| FEEL30 vs Hims (2027): All-Inclusive TRT vs Care+ Membership First-Year Cost | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-feel30-vs-hims-trt-cost-audit.html) | [10.5281/zenodo.25198225](https://doi.org/10.5281/zenodo.25198225) | [Live](https://trtcompare.co/providers/compare/feel30-vs-hims) |
| AlphaMD vs TRT Nation (2027): Labs-First TRT Pricing, Discounts & First-Year Cost | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-alphamd-vs-trt-nation-trt-cost-audit.html) | [10.5281/zenodo.25198238](https://doi.org/10.5281/zenodo.25198238) | [Live](https://trtcompare.co/providers/compare/alphamd-vs-trt-nation) |
| Enhanced vs Bodybuilding Health+ (2027): Testosterone Cypionate, Cream & Enclomiphene First-Year Cost | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-enhanced-vs-bodybuilding-health-trt-cost-audit.html) | [10.5281/zenodo.25198232](https://doi.org/10.5281/zenodo.25198232) | [Live](https://trtcompare.co/providers/compare/enhanced-vs-bodybuilding-health) |
| Nu Image Medical vs Hims (2027): Multi-Month TRT, Enclomiphene & Care+ Membership First-Year Cost | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-nu-image-medical-vs-hims-trt-cost-audit.html) | [10.5281/zenodo.25198234](https://doi.org/10.5281/zenodo.25198234) | [Live](https://trtcompare.co/providers/compare/nu-image-medical-vs-hims) |
| Healthspan vs Hone Health (2027): Membership Fees, Enclomiphene & Trustpilot Review Audit | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-healthspan-vs-hone-health-trt-cost-audit.html) | [10.5281/zenodo.25198264](https://doi.org/10.5281/zenodo.25198264) | [Live](https://trtcompare.co/providers/compare/healthspan-vs-hone-health) |
| Switching Online TRT Clinics in 2027: 17+ US Clinics Accepting Recent Outside Labs | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-switching-online-trt-clinics-outside-labs-index.html) | [10.5281/zenodo.25198266](https://doi.org/10.5281/zenodo.25198266) | [Live](https://trtcompare.co/switch) |
| Insurance vs Cash-Pay Online TRT in 2027: Medicare, TRICARE, Aetna, Cigna, UHC & BCBS Benchmark | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-insurance-vs-cash-pay-online-trt-cost-benchmark.html) | [10.5281/zenodo.25198272](https://doi.org/10.5281/zenodo.25198272) | [Live](https://trtcompare.co/insurance) |
| TRT and Erectile Dysfunction (2027): Online Tadalafil & Sildenafil Cash Cost Benchmark | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-trt-and-erectile-dysfunction-tadalafil-sildenafil-cost.html) | [10.5281/zenodo.25198296](https://doi.org/10.5281/zenodo.25198296) | [Live](https://trtcompare.co/trt-and-ed) |
| TRT and Hair Loss (2027): Online Finasteride & Minoxidil Cash Cost Benchmark | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-trt-and-hair-loss-finasteride-minoxidil-cost.html) | [10.5281/zenodo.25198284](https://doi.org/10.5281/zenodo.25198284) | [Live](https://trtcompare.co/trt-and-hair-loss) |
| TRT and Weight Loss (2027): Compounded & Brand GLP-1 Cash Costs Beside TRT | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-trt-and-weight-loss-glp1-cash-cost-benchmark.html) | [10.5281/zenodo.25198292](https://doi.org/10.5281/zenodo.25198292) | [Live](https://trtcompare.co/trt-and-weight-loss) |
| 2027 Online TRT Cost & State Telehealth Laws: Tennessee, Indiana, Maryland, Minnesota & Missouri | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-online-trt-cost-and-laws-tn-in-md-mn-mo.html) | [10.5281/zenodo.25198300](https://doi.org/10.5281/zenodo.25198300) | [Live](https://trtcompare.co/prices/states/tennessee) |
| 2027 Online TRT Cost & State Telehealth Laws: Wisconsin, South Carolina, Alabama, Louisiana & Connecticut | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-online-trt-cost-and-laws-wi-sc-al-la-ct.html) | [10.5281/zenodo.25198304](https://doi.org/10.5281/zenodo.25198304) | [Live](https://trtcompare.co/prices/states/wisconsin) |
| 2027 Online TRT Cost & State Telehealth Laws: Oregon, Oklahoma, Nevada, Utah & Kentucky | [Read](https://founden-bot.github.io/trt-clinic-prices/studies/2027-online-trt-cost-and-laws-or-ok-nv-ut-ky.html) | [10.5281/zenodo.25198306](https://doi.org/10.5281/zenodo.25198306) | [Live](https://trtcompare.co/prices/states/oregon) |

## Verified 2026-12-19 Permanent Mirrors (Zenodo DataCite DOIs & Kaggle)

- **Zenodo Master Dataset (v2026-12-19, 6 CSV/JSON files):** https://doi.org/10.5281/zenodo.25411554
- **Zenodo 30 Labs-Included TRT Clinics Audit:** https://doi.org/10.5281/zenodo.25411561
- **Zenodo Self-Ordered Testosterone Blood Test Benchmark:** https://doi.org/10.5281/zenodo.25411614
- **Zenodo Lowest Upfront Cost & New Year 2027 TRT Deals Audit:** https://doi.org/10.5281/zenodo.25411618
- **Kaggle Master Dataset (v16):** https://www.kaggle.com/datasets/trtcompare/us-online-trt-clinic-prices
- **Kaggle 2027 Labs-Included Clinics & Blood Tests:** https://www.kaggle.com/datasets/trtcompare/us-trt-labs-included-and-blood-tests-2027
- **GitHub Release v2026.12.19 (MCP v3.1.0):** https://github.com/founden-bot/trt-clinic-prices/releases/tag/v2026.12.19
