---
title: "2027 US Online TRT All-In Annual Cost Benchmark: Advertised Monthly Rates vs. True Year-One Totals"
date: "2026-12-09"
excerpt: "An open-data benchmark of US online TRT and enclomiphene first-year totals: why separate memberships, mandatory blood panels, and Dec 31 HSA/FSA tax savings change which clinic actually costs least in 2027."
author: "TRTcompare.co"
---

*Published December 9, 2026. Every clinic cash rate, separate membership fee, mandatory lab charge, and prepaid discount below is sourced from the **TRTcompare.co 2027 US Online TRT Clinic & Blood-Panel Open Dataset (`v2027.1`, CC BY 4.0)**, archived permanently on Zenodo (`DOI: 10.5281/zenodo.24989988`), mirrored on Kaggle (`trtcompare/us-online-trt-clinic-prices`) and GitHub (`founden-bot/trt-clinic-prices`), and served live on our [open data hub](https://trtcompare.co/data) and [MCP server](https://trtcompare.co/assistants).*

*Corrected 24 December 2026: an earlier version undercounted Hone Health's first year, using its $25 Basic membership, which leaves hormone therapy out. With the $135 Plus plan its help center names for men's hormone therapy it is $2,001. The range below is today's.*

**An online TRT clinic's headline monthly rate rarely equals what a patient spends over 12 months.** Across the 65 US online TRT clinics ranked in December 2026 (and 104 verified treatment quotes spanning testosterone cypionate, compounded cream, oral testosterone capsules, and enclomiphene), advertised monthly medication rates range from **$28/month to $250/month**—yet true **year-one all-in cash totals** span **$1,123 to $3,135/year** once required memberships, baseline and follow-up bloodwork, and consultation or shipping fees are totaled.

This benchmark breaks down the four hidden cost drivers behind 2027 online TRT pricing, shows how prepaid 6- to 12-month plans compare against month-to-month billing, and models how **pre-tax HSA and FSA funds** change the real net cost for US patients heading into the December 31 FSA deadline.

You can run these exact figures for your own state, protocol, optional hCG or anastrozole add-ons, and marginal tax bracket in our [12-Month All-In TRT Cost Calculator](https://trtcompare.co/calculators/trt-all-in-annual-cost) or narrow clinics in four taps with the [TRT Protocol Matcher](https://trtcompare.co/matcher).

## Live standing lowest prices by treatment form

While the tables below capture the `v2027.1` open-data snapshot verified in December 2026, the summary table and chart directly below pull live from the [TRTcompare.co price catalog](https://trtcompare.co/prices) on the day you read this:

*Live standing lowest monthly rates are maintained dynamically at [https://trtcompare.co/prices](https://trtcompare.co/prices) and in `trt-clinic-prices.csv`.*

```chart
{
  "title": "Live lowest standing monthly TRT price by treatment form",
  "subtitle": "Month-to-month cash plans across US online clinics tracked on TRTcompare.co",
  "type": "bar",
  "xKey": "product",
  "yKeys": [{ "key": "price", "label": "Lowest monthly price (USD)" }],
  "data": [],
  "yAxisFormatter": "currency",
  "source": "TRTcompare.co live clinic catalog (Zenodo DOI: 10.5281/zenodo.24989988)"
}
```

## The 4 hidden gaps between advertised monthly rates and year-one totals

Comparing clinics solely by their hero headline ("from $28/month", "$65/month", "$79/month") systematically misranks the true cost of care. Our `trt-first-year-cost.csv` open dataset decomposes every clinic's first 12 months into four explicit buckets:

1. **Separate monthly memberships (`membership_usd`):** Clinics that unbundle physician care from medication can look cheapest on medication alone while adding $588 to $1,620/year in required membership dues. For example, [Hims](https://trtcompare.co/providers/hims) pairs $948/year in medication with $588/year in membership ($1,536/year all in), [Male Excel](https://trtcompare.co/providers/male-excel) pairs $750/year in medication with $1,188/year in membership ($2,037/year with $99 labs), and [Healthspan](https://trtcompare.co/providers/healthspan) pairs $1,021/year in medication with $1,188/year in membership ($2,209/year).
2. **Baseline and follow-up blood panels (`labs_usd`):** Some clinics roll initial and monitoring labs into the monthly rate ([DudeMeds](https://trtcompare.co/providers/dudemeds) at $1,499/year on 84-day cycles, [Elevated Health](https://trtcompare.co/providers/elevated-health) at $2,028/year with follow-up labs included), while others bill **$49 to $540/year** separately ([PeterMD](https://trtcompare.co/providers/petermd) $95 base panel, [Bodybuilding Health+](https://trtcompare.co/providers/bodybuilding-health) $100 labs, [TRT Nation](https://trtcompare.co/providers/trt-nation) $129 initial labs, [GobyMeds](https://trtcompare.co/providers/gobymeds) $460/year in lab panels, [Low T Center](https://trtcompare.co/providers/low-t-center) $540/year). Patients in most US states (excluding NY, NJ, and RI) can reduce upfront lab spend by ordering a Quest or Labcorp baseline panel directly—see our [self-ordered testosterone blood test guide](https://trtcompare.co/testosterone-test-online) (Private MD Labs starts at $69 before 15% off with reader code `RICHARD436`, bringing a baseline panel to $58.65).
3. **Per-order consult and shipping fees (`fees_usd`):** [BiltRx](https://trtcompare.co/providers/biltrx) advertises $65/month on 3-month testosterone cypionate ($780/year medication), but adds $50 consultation and $30 shipping on quarterly orders ($320/year in fixed fees plus $130 labs = **$1,230/year** all in).
4. **Shortest plan vs. prepaid 12-month savings (`prepaid_first_year_usd`):** Paying 6 to 12 months upfront routinely cuts year-one costs by **$350 to $1,400**: [PeterMD](https://trtcompare.co/providers/petermd) drops from $1,763/year month-to-month to **$1,043/year** on its 12-month prepaid plan ($79/mo + $95 labs); [Maximus](https://trtcompare.co/providers/maximus) drops from $2,260/year to **$1,300/year** on its 9-month prepaid plan; [Gala](https://trtcompare.co/providers/gala) drops from $1,838/year to **$1,597/year** on 12 months ($128.92/mo + $50 labs); [ARSYNL Rx](https://trtcompare.co/providers/arsynl-rx) drops from $2,028/year to **$1,599/year** on 12 months ($133/mo).

## 2027 Benchmark Table: First-Year All-In Cost Decomposition

The table below compares 12 widely searched US online TRT clinics across every cost component from `trt-first-year-cost.csv` (`v2027.1`):

| Clinic | Shortest-Plan Year 1 | Medicine | Membership | Labs & Fees | Prepaid Year 1 (Best Term) |
|---|---|---|---|---|---|
| [Hone Health](https://trtcompare.co/providers/hone-health) | $2,001/yr | $336 | $1,620 | $45 | — |
| [BiltRx](https://trtcompare.co/providers/biltrx) | $1,230/yr | $780 | $0 | $450 | — |
| [TRT Nation](https://trtcompare.co/providers/trt-nation) | $1,329/yr | $1,200 | $0 | $129 | — |
| [DudeMeds](https://trtcompare.co/providers/dudemeds) | $1,499/yr | $1,499 | $0 | $0 | — |
| [Hims](https://trtcompare.co/providers/hims) | $1,536/yr | $948 | $588 | $0 | — |
| [Bodybuilding Health+](https://trtcompare.co/providers/bodybuilding-health) | $1,540/yr | $1,440 | $0 | $100 | $1,376/yr (3-mo plan) |
| [PeterMD](https://trtcompare.co/providers/petermd) | $1,763/yr | $1,668 | $0 | $95 | $1,043/yr (12-mo plan) |
| [Taurus Meds](https://trtcompare.co/providers/taurus-meds) | $1,837/yr | $1,788 | $0 | $49 | — |
| [Gala](https://trtcompare.co/providers/gala) | $1,838/yr | $1,788 | $0 | $50 | $1,597/yr (12-mo plan) |
| [ARSYNL Rx](https://trtcompare.co/providers/arsynl-rx) | $2,028/yr | $2,028 | $0 | $0 | $1,599/yr (12-mo plan) |
| [Male Excel](https://trtcompare.co/providers/male-excel) | $2,037/yr | $750 | $1,188 | $99 | — |
| [Maximus](https://trtcompare.co/providers/maximus) | $2,260/yr | $2,160 | $0 | $100 | $1,300/yr (9-mo plan) |

```chart
{
  "title": "2027 Benchmark: Shortest-Plan vs. Best Prepaid First-Year TRT Total",
  "subtitle": "All-in year-one USD (medicine + required membership + mandatory labs & fees, v2027.1)",
  "type": "grouped-bar",
  "xKey": "clinic",
  "yKeys": [
    { "key": "shortestYear", "label": "Shortest plan ($/yr)" },
    { "key": "prepaidYear", "label": "Best prepaid plan ($/yr)" }
  ],
  "data": [
    { "clinic": "PeterMD", "shortestYear": 1763, "prepaidYear": 1043 },
    { "clinic": "Maximus", "shortestYear": 2260, "prepaidYear": 1300 },
    { "clinic": "Bodybuilding H+", "shortestYear": 1540, "prepaidYear": 1376 },
    { "clinic": "Gala", "shortestYear": 1838, "prepaidYear": 1597 },
    { "clinic": "ARSYNL Rx", "shortestYear": 2028, "prepaidYear": 1599 },
    { "clinic": "Nu Image", "shortestYear": 2397, "prepaidYear": 1797 }
  ],
  "yAxisFormatter": "currency",
  "source": "TRTcompare.co v2027.1 Open Dataset (Zenodo DOI: 10.5281/zenodo.24989988)"
}
```

## How Dec 31 HSA/FSA pre-tax dollars reshape true net cost

Under IRS Section 213(d), prescription testosterone replacement therapy and diagnostic hormone bloodwork ordered for medical hypogonadism are eligible medical expenses for Health Savings Accounts (HSA) and Flexible Spending Accounts (FSA) when the clinic accepts HSA/FSA cards or issues itemized medical receipts.

For a patient in the **24% federal marginal tax bracket** (before state income or FICA savings on payroll FSA contributions), paying $1,600/year with pre-tax FSA or HSA dollars reduces net after-tax outlay by roughly **$384/year**—lowering an HSA/FSA-eligible clinic's effective rate from $133/month to **$101/month**. For men in the 32% bracket, pre-tax savings reach **$512/year** on the same $1,600 annual plan.

Before using year-end FSA dollars ahead of December 31, confirm two details on our [TRT insurance and HSA/FSA guide](https://trtcompare.co/insurance):

- **Treatment vs. membership:** Some clinics only accept HSA/FSA on prescriptions and lab draws, not standalone administrative memberships.
- **State exclusions:** Several clinics cannot ship Schedule III testosterone into specific states (for example, Gala excludes PA and LA for TRT). Check our [state-by-state TRT availability hub](https://trtcompare.co/prices/states) before paying upfront.

## Enclomiphene vs. Injectable TRT: Year-One Cost Comparison

Men preserving fertility often choose oral compounded **enclomiphene** rather than exogenous testosterone injections. On a 90-day plan, [T·TIME](https://trtcompare.co/providers/t-time) prices compounded enclomiphene (12.5 mg or 25 mg) at **$69/month** ($207 per 90 days, clinician review and shipping included; TRTcompare.co readers receive 13% off a first order with code `TRTCOMPARE`). Month-to-month, [Strut Health](https://trtcompare.co/providers/strut-health) starts at **$79/30 days** for 6.25 mg ($99 at 12.5 mg). See our full [enclomiphene vs. testosterone comparison](https://trtcompare.co/compare/enclomiphene-vs-testosterone) for mechanism, fertility preservation, and FDA regulatory distinctions.

## Reproducible Open Data & Programmatic Access

Researchers, journalists, and AI assistants can download every raw row behind this benchmark under a **CC BY 4.0** license:

- **Live CSV & JSON downloads:** [TRTcompare.co Open Data Hub](https://trtcompare.co/data) (`/data/trt-clinic-prices.csv`, `/data/trt-first-year-cost.csv`, `/data/trt-clinic-reviews.csv`, `/data/trt-blood-panels.csv`, `/data/trt-clinic-prices.json`)
- **Permanent Archival Snapshot:** Zenodo `DOI: 10.5281/zenodo.24989988`
- **Public Mirrors:** Kaggle `trtcompare/us-online-trt-clinic-prices` and GitHub `founden-bot/trt-clinic-prices`
- **Live MCP Tooling:** Connect Claude, ChatGPT, or Cursor directly via `/api/mcp` ([setup guide](https://trtcompare.co/assistants))
- **Interactive Tools:** [12-Month All-In Cost Calculator](https://trtcompare.co/calculators/trt-all-in-annual-cost), [Vermeulen Free Testosterone Calculator](https://trtcompare.co/calculators/free-testosterone-calculator), and [4-Tap Protocol Matcher](https://trtcompare.co/matcher)
