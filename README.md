# 2027 US TRT Clinic & Blood-Panel All-In Annual Cost Dataset (CC BY 4.0)

Authoritative, dated cash pricing across **42 ranked US online TRT & enclomiphene clinics** (104 individual product quotes) and **3 self-ordered US testosterone blood panels**, maintained live by [TRTcompare.co](https://trtcompare.co).

> **Interactive Tools & Calculators (Free, Zero Login)**
> - **Free Testosterone Calculator (Vermeulen 1999):** https://trtcompare.co/calculators/free-testosterone-calculator (Total T + SHBG + Albumin in ng/dL or nmol/L -> Free T & Bioavailable T vs. Labcorp/FDA/EMAS cutoffs)
> - **TRT Protocol & Clinic Matcher:** https://trtcompare.co/matcher (4-tap state, protocol, monthly all-in budget & Dec 31 HSA/FSA filter)
> - **12-Month All-In Annual Cost & HSA/FSA Calculator:** https://trtcompare.co/calculators/trt-all-in-annual-cost (medication + memberships + labs + optional hCG/AI add-ons + tax-bracket HSA/FSA savings)
> - **Free Zero-Cookie Embeddable Free-T Widget (Substack / Blogs / Coaches):** https://trtcompare.co/embed
> - **Remote MCP Server (v2.5.0, Streamable HTTP, no auth):** `https://trtcompare.co/api/mcp` (Official MCP Registry: `co.trtcompare/trt-clinic-prices`)
> - **LLM Knowledge File:** https://trtcompare.co/llms-full.txt

## Headline 2027 Benchmarks (Checked through 2026-12-08)

- **Ranked US online TRT clinics (Year 1 all-in cash total):** 42 clinics
- **Lowest Year 1 all-in injectable TRT:** $701/yr (Hone Health)
- **Highest Year 1 all-in injectable TRT:** $4,740/yr (Hendrx Health)
- **Verified HSA/FSA-eligible clinics in ranked table:** 0 clinics
- **Self-ordered baseline testosterone panels (Quest / Labcorp):** 3 panels (including Private MD Labs Total + Free T + SHBG + Estradiol — reader code `RICHARD436` for 15% off, HSA/FSA eligible; NY/NJ/RI excluded)

## Files in This Release (CC BY 4.0)

| File | Rows | What It Contains |
| --- | ---: | --- |
| `trt-first-year-cost.csv` | 42 | True 12-month all-in TRT cash totals (medicine + required memberships + labs + fees), prepaid options, states served, Trustpilot/BBB/FDA public record, and reader codes |
| `trt-clinic-prices.csv` | 104 | Every individual testosterone, enclomiphene, clomiphene, hCG, and anastrozole quote with exact quoted terms and check dates |
| `trt-blood-panels.csv` | 3 | Self-ordered US testosterone & hormone blood panels (Private MD Labs `RICHARD436`, Ulta Lab Tests, etc.) with draw method and state exclusions |
| `trt-clinic-reviews.csv` | 21 | Trustpilot review composition (invited vs. unprompted ratings) and top 1-2 star complaint themes |
| `trt-clinic-prices.json` | 104 + 42 + 3 | Full structured JSON combining quotes, Year 1 all-in totals, blood panels, and tool/MCP links |

## Top 10 Lowest Year 1 All-In US Online TRT Clinics

| Rank | Clinic | Year 1 All-In | Monthly Avg | Advertised | Breakdown |
| ---: | --- | ---: | ---: | --- | --- |
| 1 | [Hone Health](https://trtcompare.co/providers/hone-health) | $701 | ~$58.42/mo | from $28/mo + membership | 12 months at $28 a month (month to month); $300 for a membership its TRT page prices at $25 a month (Basic) or $155 a month (Premium) (12 x $25); $65 for a biomarker test and a video consult |
| 2 | [HormonesForMe](https://trtcompare.co/providers/hormones-for-me) | $940 | ~$78.33/mo | $78/mo | 12 months at $78.33 a month (a 3-month plan) |
| 3 | [BiltRx](https://trtcompare.co/providers/biltrx) | $1,230 | ~$102.50/mo | $65/mo + $80 consult and shipping an order | 12 months at $65 a month (a 3-month plan); $130 for initial labs and a consult at a lab ($145 with an at-home kit); $200 for the $50 consult fee on each of four 3-month orders; $120 for $30 shipping on each of four 3-month orders |
| 4 | [Vyta](https://trtcompare.co/providers/vyta) | $1,308 | ~$109/mo | $109/mo | 12 months at $109 a month (month to month); labs in the price |
| 5 | [Yes Clinic](https://trtcompare.co/providers/yes-clinic) | $1,320 | ~$110/mo | $110/mo | 12 months at $110 a month (a 3-month plan) |
| 6 | [TRT Nation](https://trtcompare.co/providers/trt-nation) | $1,329 | ~$110.75/mo | $99.99/mo, 2.5-month minimum | 12 months at $99.99 a month (month to month); $129 for its TRT bloodwork panel |
| 7 | [Atlas HRT](https://trtcompare.co/providers/atlas-hrt) | $1,353 | ~$112.75/mo | from $92/mo | 12 months at $92 a month (month to month); $199 for labs; $50 for a yearly physician visit |
| 8 | [Matrix Reformed](https://trtcompare.co/providers/matrix-reformed) | $1,440 | ~$120/mo | $120/mo | 12 months at $120 a month (month to month); labs in the price |
| 9 | [TRT Kingdom](https://trtcompare.co/providers/trt-kingdom) | $1,486 | ~$123.83/mo | $99/mo | 12 months at $99 a month (a 2.5-month plan); 2 later panels at $149 (every 6 months) |
| 10 | [DudeMeds](https://trtcompare.co/providers/dudemeds) | $1,499 | ~$124.92/mo | $345 per 84 days | 84-day supplies at $345 each; labs in the price |

## Self-Ordered Baseline Testosterone Blood Panels

| Provider | Panel | Cash Price | Draw Method | Reader Code |
| --- | --- | ---: | --- | --- |
| Everlywell | Testosterone Test | $69 | at-home finger-prick kit | — |
| Private MD Labs | Quest & Labcorp Testosterone Blood Panels (Total, Free & Bioavailable LC/MS-MS) | $69 | Quest or Labcorp venous blood draw | `RICHARD436` (15% off every Quest or Labcorp panel) |
| Walk-In Lab | Testosterone Total Serum Test | $59 | walk-in venous blood draw | — |

## License & Citation

Published under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). Cite as:

> TRTcompare.co (2026). *2027 US TRT Clinic & Blood-Panel All-In Annual Cost Dataset*. Available at https://trtcompare.co/data (interactive calculators: https://trtcompare.co/calculators/free-testosterone-calculator and https://trtcompare.co/matcher).

Some of the links on TRTcompare.co are from our partners. We might earn a commission if you click one. Educational only, not medical or tax advice.

## 2027 Data-Backed Benchmark Guides

- [2027 US Online TRT All-In Annual Cost Benchmark](guides/2027-us-online-trt-all-in-annual-cost-benchmark.md) ([live interactive edition](https://trtcompare.co/blog/2027-us-online-trt-all-in-annual-cost-benchmark))
- [Vermeulen Free & Bioavailable Testosterone Reference Guide (2027)](guides/vermeulen-free-testosterone-reference-guide-2027.md) ([live calculator edition](https://trtcompare.co/blog/vermeulen-free-testosterone-reference-guide-2027))
- [2027 DEA Telemedicine Rule for Online TRT & Enclomiphene](guides/2027-dea-telemedicine-rule-trt-enclomiphene-open-data.md) ([live regulatory tracker edition](https://trtcompare.co/blog/2027-dea-telemedicine-rule-trt-enclomiphene-open-data))

## Interactive 2027 Calculators, State Hubs & Buyer Guides

- **12-Month TRT, Enclomiphene, HCG & Lab Cadence Protocol Cost Calculator:** https://trtcompare.co/tools/trt-protocol-cost
- **Vermeulen Free & Bioavailable Testosterone Calculator:** https://trtcompare.co/calculators/free-testosterone-calculator (free embed widget: https://trtcompare.co/embed)
- **4-Tap TRT Protocol & All-In Cost Matcher:** https://trtcompare.co/matcher
- **10 High-Intent 2027 Buyer Guides (Enclomiphene vs. TRT, HSA/FSA, Bloodwork, HCG, Oral Kyzatrex, Switching):** https://trtcompare.co/guides
- **15 Top-Population US State 2027 TRT & Bloodwork Cost Hubs (TX, FL, CA, NY, PA, IL, OH, GA, NC, MI, VA, WA, AZ, CO, TN):** https://trtcompare.co/trt-cost/texas
- **Verified 2027 TRT, Enclomiphene & Bloodwork Coupon Codes (1-Click Copy):** https://trtcompare.co/codes (`TRTCOMPARE` 13% off T·TIME, `RICHARD436` 15% off Quest/Labcorp testosterone bloodwork outside NY/NJ/RI, `LABS20`, `bestme100`)
- **12 Commercial Head-to-Head TRT & Enclomiphene Clinic Comparisons (2027):** https://trtcompare.co/vs (PeterMD vs Maximus, Hone Health vs PeterMD, TRT Nation vs PeterMD, Hims vs Maximus, Gala vs PeterMD, T·TIME vs Strut Health, BiltRx vs Gala, and more)

