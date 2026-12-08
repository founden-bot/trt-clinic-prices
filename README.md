# US online TRT clinic prices

[![TRTcompare.co MCP connector](https://glama.ai/mcp/connectors/co.trtcompare/trt-clinic-prices/badges/score.svg)](https://glama.ai/mcp/connectors/co.trtcompare/trt-clinic-prices)

What US online testosterone replacement therapy (TRT) clinics charge in cash, and what a first year at each one comes to once its required membership, lab work and fees are added. Every figure is read on the clinic's own website, quoted in its own words, and dated. Published by [TRTcompare.co](https://trtcompare.co/data), which re-reads the clinics and keeps the live copy current; this repository holds the snapshot read by **2026-12-07**.

- **96 cash prices** from **51 clinics**: testosterone injections, cream and oral capsules, enclomiphene, clomiphene, hCG and anastrozole (`trt-clinic-prices.csv`).
- **First-year cost at 41 clinics**, cheapest first, each total broken into medicine, membership, labs and fees, with the clinic's Trustpilot score, BBB grade and FDA warning letters (`trt-first-year-cost.csv`).
- **Who writes 20 clinics' Trustpilot reviews** (read 2026-11-30): each clinic's newest reviews by Trustpilot's own label (invited, redirected, unprompted) with each group's average stars, and what its newest 1- and 2-star reviews mention (`trt-clinic-reviews.csv`).
- Both tables with the column dictionary and the license in one file (`trt-clinic-prices.json`).

## How much does online TRT cost a month?

Counted over a first year, with the membership, first lab work and fees each clinic requires, testosterone from a US online TRT clinic costs from **$701 a year at Hone Health** (about $58 a month) to **$4,740 at Hendrx Health** (about $395 a month). The middle of 41 clinics comes to **$1,840 a year, about $153 a month**. Advertised injection prices start lower because labs and memberships are billed apart: Hone Health "from $28/mo + membership", BiltRx "$65/mo + $80 consult and shipping an order", HormonesForMe "$78/mo". These are cash prices, which is what TRT costs without insurance. Each was read on the clinic's own page between 28 Nov 2026 and 7 Dec 2026; the live figures are at [trtcompare.co/trt-cost](https://trtcompare.co/trt-cost) and every clinic ranked by its first year at [trtcompare.co/cheapest/online-trt-clinics](https://trtcompare.co/cheapest/online-trt-clinics).

## The cheapest TRT online, and what enclomiphene costs

As TRTcompare.co answers these on [its price page](https://trtcompare.co/prices), read by 2026-12-07:

**What is the cheapest TRT online?** Cheapest per 30 days, whatever the plan length: testosterone injections: HormonesForMe, $78/mo on a 3-month plan (goh4m.com, Dec 4, 2026); testosterone cream or gel: Gala, $149/mo on a 3-month plan (galaglp1.com, Dec 2, 2026); oral testosterone capsules: Matrix Reformed for Kyzatrex (oral testosterone undecanoate), from $169/mo (matrixreformed.com, Dec 7, 2026); enclomiphene (compounded, not FDA-approved): T·TIME, $207 per 90 days on a 3-month plan, about $69 per 30 days (ttime.men, Dec 7, 2026), 13% off a first order with code TRTCOMPARE for TRTcompare.co readers. Lower prices that leave out a fee billed beside them, so they are not ranked: Hone Health: testosterone injections from $28/mo + membership, testosterone cream or gel $60/mo + membership, enclomiphene (compounded, not FDA-approved) from $42/mo + membership, plus a membership its TRT page prices at $25 a month (Basic) or $155 a month (Premium) (honehealth.com, Dec 5, 2026); BiltRx: testosterone injections $65/mo + $80 consult and shipping an order, testosterone cream or gel $97.33/mo + $80 consult and shipping an order, enclomiphene (compounded, not FDA-approved) $65/mo + $80 consult and shipping an order, plus a $50 consult fee and $30 shipping on every order, the consult billed once every 12 weeks; labs are billed apart, $130 at a lab or $145 with a home kit to start and $110 or $133 at renewal (biltrx.com, Dec 6, 2026); Hims: testosterone injections from $79/mo + Care+, oral testosterone capsules from $179/mo + Care+, enclomiphene (compounded, not FDA-approved) from $49/mo + Care+, plus a Care+ plan its testosterone page requires to receive medication, which auto-renews at $49 a month and includes two lab tests a year (hims.com, Dec 2, 2026); GobyMeds: testosterone cream or gel from $149/mo, plus lab work at $115 a panel, at the start and every 90 days (gobymeds.com, Dec 7, 2026). Compounded medicines are not FDA-approved.

**How much does enclomiphene cost online?** 24 of the online clinics we list sell it, all of it compounded: "No FDA-approved drugs contain enclomiphene" (FDA Pharmacy Compounding Advisory Committee, 8 Jun 2022 (transcript), fda.gov/media/161294/download, read Nov 22, 2026). Cheapest per 30 days first: T·TIME, $207 per 90 days on a 3-month plan, about $69 per 30 days (ttime.men, Dec 7, 2026), 13% off a first order with code TRTCOMPARE for TRTcompare.co readers; Strut Health, $79 per 30 days (struthealth.com, Dec 2, 2026); TRT Nation, $99.99 for 30 days, $100 per 30 days (trtnation.com, Dec 3, 2026); Ascend Vitality, $99/mo (av-life.com, Dec 4, 2026); Matrix Reformed, $99/mo (matrixreformed.com, Dec 7, 2026); DudeMeds, $375 per 84 days, about $134 per 30 days (dudemeds.com, Dec 2, 2026); ARSYNL Rx, $129/mo (arsynl.com, Dec 2, 2026); Blokes, $139/mo on a 3-month plan (joiandblokes.com, Dec 3, 2026); Gala, $149/mo on a 3-month plan (galaglp1.com, Dec 2, 2026); Heva Health, $149/mo on a 3-month plan (hevahealth.com, Dec 7, 2026); Nu Image Medical, $149/mo (nuimage.com, Dec 3, 2026); Taurus Meds, $149/mo (taurusmeds.com, Dec 7, 2026); AlphaMD, $159/mo on a 3-month plan (alphamd.net, Dec 4, 2026); Healthspan, $159/mo on a 3-month plan (gethealthspan.com, Dec 7, 2026); Male Excel, from $174/mo (maleexcel.com, Dec 5, 2026); Maximus, $179.99/mo (maximustribe.com, Dec 2, 2026); Tuyo Health, $185/mo (tuyohealth.com, Dec 7, 2026); HealthRX, $206/mo (healthrx.com, Dec 1, 2026). Not ranked: Hone Health, from $42/mo + membership, plus a membership its TRT page prices at $25 a month (Basic) or $155 a month (Premium) (honehealth.com, Dec 5, 2026); Hims, from $49/mo + Care+, plus a Care+ plan its testosterone page requires to receive medication, which auto-renews at $49 a month and includes two lab tests a year (hims.com, Dec 2, 2026); BiltRx, $65/mo + $80 consult and shipping an order, plus a $50 consult fee and $30 shipping on every order, the consult billed once every 12 weeks; labs are billed apart, $130 at a lab or $145 with a home kit to start and $110 or $133 at renewal (biltrx.com, Dec 6, 2026); GobyMeds, $116/mo, plus labs at $115 a session (gobymeds.com, Dec 3, 2026); VevaMD, $149/mo + $99 setup (vevamd.com, Dec 1, 2026); Fridays, from $169/mo, no plan length on record (joinfridays.com, Dec 7, 2026). On longer plans: BiltRx, 3-month plan at $65 a month, $195 paid at once, plus a $50 consult fee and $30 shipping on every order, the consult billed once every 12 weeks; labs are billed apart, $130 at a lab or $145 with a home kit to start and $110 or $133 at renewal. Henry Meds' $129/mo testosterone plan also names enclomiphene among its options (henrymeds.com, Dec 7, 2026).

## Key facts, one clinic a line

Each line: the clinic's advertised testosterone price in its own words, the day it was read, what a first year comes to all in, its public record and where it was read.

- **Hone Health** TRT price (5 Dec 2026): from $28/mo + membership; a first year counted at from $701: 12 months at $28 a month (month to month); $300 for a membership its TRT page prices at $25 a month (Basic) or $155 a month (Premium) (12 x $25); $65 for a biomarker test and a video consult. Not priced on its page: later labs; extra vials for higher doses. States: its page lists none. Public record: Trustpilot 4.8 from 12,583 reviews, BBB A+, no FDA warning letter. Read on honehealth.com/mens/testosterone-replacement-therapy; compared at https://trtcompare.co/providers/hone-health
- **HormonesForMe** TRT price (4 Dec 2026): $78/mo; a first year counted at $940: 12 months at $78.33 a month (a 3-month plan). Not priced on its page: labs (self-pay). States: its page lists none. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on goh4m.com/pricing; compared at https://trtcompare.co/providers/hormones-for-me
- **BiltRx** TRT price (6 Dec 2026): $65/mo + $80 consult and shipping an order; a first year counted at $1,230: 12 months at $65 a month (a 3-month plan); $130 for initial labs and a consult at a lab ($145 with an at-home kit); $200 for the $50 consult fee on each of four 3-month orders; $120 for $30 shipping on each of four 3-month orders. States: all 50 states. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on biltrx.com/all-medications/testosterone-injections; compared at https://trtcompare.co/providers/biltrx
- **Vyta** TRT price (28 Nov 2026): $109/mo; a first year counted at $1,308: 12 months at $109 a month (month to month); labs in the price. States: Florida, Michigan and Ohio only. Public record: Trustpilot 4 from 4 reviews, no BBB grade, no FDA warning letter. Read on vyta.co/testosterone-replacement-therapy; compared at https://trtcompare.co/providers/vyta
- **Yes Clinic** TRT price (7 Dec 2026): $110/mo; a first year counted at $1,320: 12 months at $110 a month (a 3-month plan). Not priced on its page: labs. States: its page lists none. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on yesclinic.com/product/trt; compared at https://trtcompare.co/providers/yes-clinic
- **TRT Nation** TRT price (3 Dec 2026): $99.99/mo, 2.5-month minimum; a first year counted at $1,329: 12 months at $99.99 a month (month to month); $129 for its TRT bloodwork panel. Not priced on its page: later labs. States: its page lists none. Public record: Trustpilot 2.2 from 33 reviews, BBB B, no FDA warning letter. Read on trtnation.com/testosterone-therapy; compared at https://trtcompare.co/providers/trt-nation
- **Atlas HRT** TRT price (7 Dec 2026): from $92/mo; a first year counted at from $1,353: 12 months at $92 a month (month to month); $199 for labs; $50 for a yearly physician visit. Not priced on its page: later labs. States: Florida only. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on atlas-hrt.com/treatments/testosterone; compared at https://trtcompare.co/providers/atlas-hrt
- **Matrix Reformed** TRT price (7 Dec 2026): $120/mo; a first year counted at $1,440: 12 months at $120 a month (month to month); labs in the price. States: all but 12 states. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on matrixreformed.com/testosterone; compared at https://trtcompare.co/providers/matrix-reformed
- **TRT Kingdom** TRT price (3 Dec 2026): $99/mo; a first year counted at $1,486: 12 months at $99 a month (a 2.5-month plan); 2 later panels at $149 (every 6 months). States: its page lists none. Public record: no rated Trustpilot profile, BBB A, no FDA warning letter. Read on trtkingdom.com/products/hormone-therapy-testosterone-cypionate-therapy; compared at https://trtcompare.co/providers/trt-kingdom
- **DudeMeds** TRT price (2 Dec 2026): $345 per 84 days; a first year counted at $1,499: 84-day supplies at $345 each; labs in the price. States: all 50 states, District of Columbia. Public record: Trustpilot 2.3 from 11 reviews, BBB D+, no FDA warning letter. Read on dudemeds.com/storefront-data.js; compared at https://trtcompare.co/providers/dudemeds
- **Hims** TRT price (2 Dec 2026): from $79/mo + Care+; a first year counted at from $1,536: 12 months at $79 a month (month to month); $588 for a Care+ plan, required to receive medication, auto-renewing at $49 a month (12 x $49); labs in the price. Not priced on its page: the first at-home test. States: its page lists none. Public record: Trustpilot 2.9 from 9,861 reviews, BBB NR, 1 FDA warning letter. Read on hims.com/testosterone; compared at https://trtcompare.co/providers/hims
- **Fridays** TRT price (7 Dec 2026): from $129/mo; a first year counted at from $1,548: 12 months at $129 a month (month to month); labs in the price. Not priced on its page: later labs. States: its page lists none. Public record: Trustpilot 4.2 from 5,507 reviews, BBB F, no FDA warning letter. Read on joinfridays.com/testosterone; compared at https://trtcompare.co/providers/fridays
- **Tonik Wellness** TRT price (7 Dec 2026): $129/mo; a first year counted at $1,548: 12 months at $129 a month (month to month). Not priced on its page: labs. States: its page does not say. Public record: Trustpilot 4 from 10 reviews, no BBB grade, no FDA warning letter. Read on tonikwellness.com/testosterone-replacement-therapy; compared at https://trtcompare.co/providers/tonik-wellness
- **Henry Meds** TRT price (7 Dec 2026): $129/mo; a first year counted at $1,578: 12 months at $129 a month (month to month); labs in the price; $30 for a consultation fee for each provider evaluation that results in a prescription. States: its page lists none. Public record: Trustpilot 4.3 from 12,551 reviews, BBB F, no FDA warning letter. Read on henrymeds.com/legal/programs; compared at https://trtcompare.co/providers/henry-meds
- **AlphaMD** TRT price (4 Dec 2026): $129/mo; a first year counted at $1,685: 12 months at $129 a month (a 3-month plan); 1 later panel at $88 (every 6 months); $49 for a mandatory initial consultation. States: all 50 states. Public record: Trustpilot 4.5 from 67 reviews, no BBB grade, no FDA warning letter. Read on alphamd.net/featured-treatments/testosterone-replacement-therapy-trt; compared at https://trtcompare.co/providers/alphamd
- **PeterMD** TRT price (5 Dec 2026): $139/mo; a first year counted at $1,763: 12 months at $139 a month (month to month); $95 for a Base Health Panel (listed at $190). Not priced on its page: later labs. States: every state but Alabama and Idaho. Public record: no rated Trustpilot profile, BBB A+, no FDA warning letter. Read on getpetermd.com/mens-trt; compared at https://trtcompare.co/providers/petermd
- **Heva Health** TRT price (7 Dec 2026): $149/mo; a first year counted at $1,788: 12 months at $149 a month (a 3-month plan); labs in the price. States: its page lists none. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on hevahealth.com/hormones; compared at https://trtcompare.co/providers/heva-health
- **MangoRx** TRT price (7 Dec 2026): $149/mo; a first year counted at $1,788: 12 months at $149 a month (month to month); labs in the price. States: every state but Alabama, Alaska, Arkansas and Mississippi. Public record: Trustpilot 4.4 from 18 reviews, BBB A-, no FDA warning letter. Read on mangorx.com/products/trt; compared at https://trtcompare.co/providers/mangorx
- **Taurus Meds** TRT price (7 Dec 2026): $149/mo; a first year counted at $1,837: 12 months at $149 a month (month to month); $49 for the testosterone test and the physician's review. States: all 50 states. Public record: Trustpilot 4.2 from 1,014 reviews, BBB A-, no FDA warning letter. Read on taurusmeds.com/shop/testosterone-cypionate.html; compared at https://trtcompare.co/providers/taurus-meds
- **Gala** TRT price (2 Dec 2026): $149/mo; a first year counted at $1,838: 12 months at $149 a month (a 3-month plan); $50 for the first lab panel, drawn at a lab. States: all but 15 states. Public record: Trustpilot 4.6 from 4,297 reviews, no BBB grade, no FDA warning letter. Read on galaglp1.com/lp/trt; compared at https://trtcompare.co/providers/gala
- **Blokes** TRT price (3 Dec 2026): $149/mo; a first year counted at $1,840: 12 months at $149 a month (a 3-month plan); $52 for initial lab testing. States: all but 16 states. Public record: Trustpilot 4.5 from 1,436 reviews, BBB A+, 1 FDA warning letter. Read on joiandblokes.com/shop/men/hormone-health/testosterone-replacement-therapy; compared at https://trtcompare.co/providers/blokes
- **FEEL30** TRT price (7 Dec 2026): from $149/mo; a first year counted at from $1,887: 12 months at $149 a month (a 12-month plan); $99 for first labs (at-home kit or a nurse visit). States: its page lists none. Public record: Trustpilot 3.7 from 8 reviews, no BBB grade, no FDA warning letter. Read on feel30.com; compared at https://trtcompare.co/providers/feel30
- **VevaMD** TRT price (1 Dec 2026): $149/mo + $99 setup; a first year counted at $1,887: 12 months at $149 a month (month to month); labs in the price; $99 for a one-time setup fee for labs and the first doctor visit on the monthly plan. States: 30 states. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on vevamd.com/trt/cost; compared at https://trtcompare.co/providers/vevamd
- **Verge** TRT price (4 Dec 2026): $160/mo; a first year counted at $1,920: 12 months at $160 a month (a 3-month plan); labs in the price. States: all 50 states. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on startverge.com/mens-hormones-product; compared at https://trtcompare.co/providers/verge
- **TRTBOSS** TRT price (7 Dec 2026): from $149/mo; a first year counted at from $1,937: 12 months at $149 a month (month to month); $149 for initial lab work and a consult. States: its page lists none. Public record: no rated Trustpilot profile, BBB NR, no FDA warning letter. Read on trtboss.com; compared at https://trtcompare.co/providers/trtboss
- **ARSYNL Rx** TRT price (2 Dec 2026): $169/mo; a first year counted at $2,028: 12 months at $169 a month (month to month); labs in the price. Not priced on its page: the first lab panel. States: all 50 states. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on arsynl.com/products/trt-cypionate; compared at https://trtcompare.co/providers/arsynl-rx
- **Elevated Health** TRT price (4 Dec 2026): $169/mo; a first year counted at $2,028: 12 months at $169 a month (month to month); labs in the price. States: all but 8 states. Public record: Trustpilot 4.5 from 28 reviews, no BBB grade, 1 FDA warning letter. Read on trt.elevatedhealth.com; compared at https://trtcompare.co/providers/elevated-health
- **Male Excel** TRT price (5 Dec 2026): from $161.50/mo; a first year counted at from $2,037: 12 months of the medicine at $62.50 a month (month to month); $1,188 for a required Proactive Healthcare Membership, $99 a month paid monthly or $79 a month on the annual plan paid up front (12 x $99); $99 for an at-home hormone test kit, lab analysis and an online consultation. Not priced on its page: later labs; the injection kit. States: all but 11 states. Public record: Trustpilot 4.4 from 7,120 reviews, BBB A+, no FDA warning letter. Read on maleexcel.com/treatments/hrt-costs; compared at https://trtcompare.co/providers/male-excel
- **GobyMeds** TRT price (7 Dec 2026): from $133/mo; a first year counted at from $2,056: 12 months at $133 a month (a 3-month plan); $115 for a lab panel; 3 later panels at $115 (every 3 months). States: its page lists none. Public record: Trustpilot 4.6 from 1,481 reviews, BBB F, no FDA warning letter. Read on gobymeds.com/treatments/trt; compared at https://trtcompare.co/providers/gobymeds
- **HealthRX** TRT price (1 Dec 2026): $179/mo; a first year counted at $2,148: 12 months at $179 a month (month to month). Not priced on its page: labs. States: its page lists none. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on healthrx.com/products/testosterone-cypionate; compared at https://trtcompare.co/providers/healthrx
- **Low T Center** TRT price (6 Dec 2026): $135/mo + $135 a follow-up visit; a first year counted at $2,160: 12 months at $135 a month (month to month); $135 for a second, confirming test with the provider consultation and first injection (the first test is free); 3 later panels at $135 (every 3 months). States: its page does not say. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on lowtcenter.com/self-testosterone-injections; compared at https://trtcompare.co/providers/low-t-center
- **Healthspan** TRT price (7 Dec 2026): $184.07/mo; a first year counted at $2,209: 12 months of the medicine at $85.07 a month (a 3-month plan); $1,188 for a required Men's Hormone Care Membership, $297 every 3 months or $950 a year (12 x $99); labs in the price. States: every state but New York, New Jersey and Rhode Island. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on gethealthspan.com/treatments/testosterone-injections; compared at https://trtcompare.co/providers/healthspan
- **Maximus** TRT price (2 Dec 2026): $179.99/mo; a first year counted at $2,260: 12 months at $179.99 a month (month to month); $99.99 for its at-home testosterone test. Not priced on its page: later labs. States: every state but Connecticut. Public record: Trustpilot 4.4 from 1,125 reviews, BBB A+, 1 FDA warning letter. Read on maximustribe.com/testosterone/Testosterone-Cream; compared at https://trtcompare.co/providers/maximus
- **Royal Medical Center** TRT price (4 Dec 2026): $195/mo; a first year counted at $2,340: 12 months at $195 a month (month to month); labs in the price. States: its page does not say. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on royalmedicalcenters.com/product/all-inclusive-testosterone-replacement-therapy-trt; compared at https://trtcompare.co/providers/royal-medical-center
- **Fountain TRT** TRT price (5 Dec 2026): from $199/mo; a first year counted at from $2,388: 12 months at $199 a month (month to month). Not priced on its page: labs. States: 20 states. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on fountaintrt.com; compared at https://trtcompare.co/providers/fountain-trt
- **Nu Image Medical** TRT price (3 Dec 2026): $189/mo; a first year counted at $2,397: 12 months at $189 a month (a 3-month plan); $129 for an at-home Tasso+ lab kit (shipping included). Not priced on its page: later labs. States: all 50 states. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on nuimage.com/testosterone-injection; compared at https://trtcompare.co/providers/nu-image-medical
- **Precision Telemed** TRT price (28 Nov 2026): $199.99/mo; a first year counted at $2,400: 12 months at $199.99 a month (month to month); labs in the price. States: its page does not say. Public record: Trustpilot 4.8 from 101 reviews, BBB NR, no FDA warning letter. Read on precisiontelemed.com/testosterone; compared at https://trtcompare.co/providers/precision-telemed
- **Tmates** TRT price (1 Dec 2026): $200/mo; a first year counted at $2,400: 12 months at $200 a month (month to month); labs in the price. States: its page does not say. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on tmates.com/products/testosterone-cypionate; compared at https://trtcompare.co/providers/tmates
- **Tuyo Health** TRT price (7 Dec 2026): $179/mo; a first year counted at $2,544: 12 months at $179 a month (month to month); $99 for first labs and a doctor visit (listed at $170); 3 later panels at $99 (every 3 months). States: 20 states. Public record: Trustpilot 4.5 from 101 reviews, BBB A, 1 FDA warning letter. Read on tuyohealth.com/testosterone; compared at https://trtcompare.co/providers/tuyo-health
- **Rex MD** TRT price (7 Dec 2026): from $250/mo; a first year counted at from $3,099: 12 months at $250 a month (month to month); $99 for the first lab panel and consult. States: all 50 states. Public record: Trustpilot 4.7 from 5,287 reviews, BBB B-, no FDA warning letter. Read on rexmd.com/our-medications/testosterone-program; compared at https://trtcompare.co/providers/rex-md
- **Hendrx Health** TRT price (7 Dec 2026): $395/mo; a first year counted at $4,740: 12 months at $395 a month (month to month); labs in the price. States: its page does not say. Public record: no rated Trustpilot profile, no BBB grade, no FDA warning letter. Read on hendrxhealth.com; compared at https://trtcompare.co/providers/hendrx-health

## Cheapest online TRT clinic in each state

The clinic with the lowest first year among those whose own page says it treats men in the state, and how many clinics name the state. A clinic whose page lists no states is left out of this column (it may still serve you); each state's page has every clinic, that state's own telehealth law quoted, and the matcher preset. The law column is the state's own rule on prescribing a controlled substance (testosterone is Schedule III) by telehealth, as the Center for Connected Health Policy compiles it (read 26 Nov 2026); the DEA's final telemedicine rule, published 2 Dec 2026, keeps video prescribing of testosterone going after the flexibilities end on 31 Dec 2026: under the same conditions until 15 Aug 2027, then for clinicians who hold or have applied for its new telemedicine registration ([what it means](https://trtcompare.co/trt-telehealth-rule)).

| State | Cheapest clinic that names the state | First year | Clinics naming it | State law on controlled drugs by telehealth | Page |
|---|---|---|---|---|---|
| Alabama | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 12 | in-person encounter first | [Alabama TRT prices](https://trtcompare.co/prices/states/alabama) |
| Alaska | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 15 | no in-person rule of its own | [Alaska TRT prices](https://trtcompare.co/prices/states/alaska) |
| Arizona | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 20 | no in-person rule of its own | [Arizona TRT prices](https://trtcompare.co/prices/states/arizona) |
| Arkansas | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 12 | in-person exam first | [Arkansas TRT prices](https://trtcompare.co/prices/states/arkansas) |
| California | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 20 | no in-person rule of its own | [California TRT prices](https://trtcompare.co/prices/states/california) |
| Colorado | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 20 | no in-person rule of its own | [Colorado TRT prices](https://trtcompare.co/prices/states/colorado) |
| Connecticut | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 13 | bars Schedule III by telehealth outside named exceptions | [Connecticut TRT prices](https://trtcompare.co/prices/states/connecticut) |
| Delaware | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 15 | no in-person rule of its own | [Delaware TRT prices](https://trtcompare.co/prices/states/delaware) |
| District of Columbia | Matrix Reformed ($120/mo) | $1,440 | 2 | no in-person rule of its own | [District of Columbia TRT prices](https://trtcompare.co/prices/states/district-of-columbia) |
| Florida | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 22 | no in-person rule of its own | [Florida TRT prices](https://trtcompare.co/prices/states/florida) |
| Georgia | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 16 | in-person exam first | [Georgia TRT prices](https://trtcompare.co/prices/states/georgia) |
| Hawaii | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 13 | no in-person rule of its own | [Hawaii TRT prices](https://trtcompare.co/prices/states/hawaii) |
| Idaho | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 16 | no in-person rule of its own | [Idaho TRT prices](https://trtcompare.co/prices/states/idaho) |
| Illinois | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 19 | no in-person rule of its own | [Illinois TRT prices](https://trtcompare.co/prices/states/illinois) |
| Indiana | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 20 | no in-person rule of its own | [Indiana TRT prices](https://trtcompare.co/prices/states/indiana) |
| Iowa | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 17 | no in-person rule of its own | [Iowa TRT prices](https://trtcompare.co/prices/states/iowa) |
| Kansas | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [Kansas TRT prices](https://trtcompare.co/prices/states/kansas) |
| Kentucky | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [Kentucky TRT prices](https://trtcompare.co/prices/states/kentucky) |
| Louisiana | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 13 | in-person exam first | [Louisiana TRT prices](https://trtcompare.co/prices/states/louisiana) |
| Maine | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [Maine TRT prices](https://trtcompare.co/prices/states/maine) |
| Maryland | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 17 | no in-person rule of its own | [Maryland TRT prices](https://trtcompare.co/prices/states/maryland) |
| Massachusetts | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [Massachusetts TRT prices](https://trtcompare.co/prices/states/massachusetts) |
| Michigan | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 20 | no in-person rule of its own | [Michigan TRT prices](https://trtcompare.co/prices/states/michigan) |
| Minnesota | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 13 | in-person exam first | [Minnesota TRT prices](https://trtcompare.co/prices/states/minnesota) |
| Mississippi | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 14 | no in-person rule of its own | [Mississippi TRT prices](https://trtcompare.co/prices/states/mississippi) |
| Missouri | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 16 | no in-person rule of its own | [Missouri TRT prices](https://trtcompare.co/prices/states/missouri) |
| Montana | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [Montana TRT prices](https://trtcompare.co/prices/states/montana) |
| Nebraska | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [Nebraska TRT prices](https://trtcompare.co/prices/states/nebraska) |
| Nevada | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 17 | no in-person rule of its own | [Nevada TRT prices](https://trtcompare.co/prices/states/nevada) |
| New Hampshire | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 15 | no in-person rule of its own | [New Hampshire TRT prices](https://trtcompare.co/prices/states/new-hampshire) |
| New Jersey | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [New Jersey TRT prices](https://trtcompare.co/prices/states/new-jersey) |
| New Mexico | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 17 | no in-person rule of its own | [New Mexico TRT prices](https://trtcompare.co/prices/states/new-mexico) |
| New York | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 19 | no in-person rule of its own | [New York TRT prices](https://trtcompare.co/prices/states/new-york) |
| North Carolina | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [North Carolina TRT prices](https://trtcompare.co/prices/states/north-carolina) |
| North Dakota | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 15 | no in-person rule of its own | [North Dakota TRT prices](https://trtcompare.co/prices/states/north-dakota) |
| Ohio | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 20 | no in-person rule of its own | [Ohio TRT prices](https://trtcompare.co/prices/states/ohio) |
| Oklahoma | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 16 | in-person exam first | [Oklahoma TRT prices](https://trtcompare.co/prices/states/oklahoma) |
| Oregon | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [Oregon TRT prices](https://trtcompare.co/prices/states/oregon) |
| Pennsylvania | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 16 | no in-person rule of its own | [Pennsylvania TRT prices](https://trtcompare.co/prices/states/pennsylvania) |
| Rhode Island | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 10 | in-person exam first | [Rhode Island TRT prices](https://trtcompare.co/prices/states/rhode-island) |
| South Carolina | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 16 | no in-person rule of its own | [South Carolina TRT prices](https://trtcompare.co/prices/states/south-carolina) |
| South Dakota | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 17 | no in-person rule of its own | [South Dakota TRT prices](https://trtcompare.co/prices/states/south-dakota) |
| Tennessee | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 20 | no in-person rule of its own | [Tennessee TRT prices](https://trtcompare.co/prices/states/tennessee) |
| Texas | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 19 | no in-person rule of its own | [Texas TRT prices](https://trtcompare.co/prices/states/texas) |
| Utah | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [Utah TRT prices](https://trtcompare.co/prices/states/utah) |
| Vermont | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [Vermont TRT prices](https://trtcompare.co/prices/states/vermont) |
| Virginia | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 20 | no in-person rule of its own | [Virginia TRT prices](https://trtcompare.co/prices/states/virginia) |
| Washington | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 19 | no in-person rule of its own | [Washington TRT prices](https://trtcompare.co/prices/states/washington) |
| West Virginia | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 18 | no in-person rule of its own | [West Virginia TRT prices](https://trtcompare.co/prices/states/west-virginia) |
| Wisconsin | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 19 | no in-person rule of its own | [Wisconsin TRT prices](https://trtcompare.co/prices/states/wisconsin) |
| Wyoming | BiltRx ($65/mo + $80 consult and shipping an order) | $1,230 | 17 | no in-person rule of its own | [Wyoming TRT prices](https://trtcompare.co/prices/states/wyoming) |

## Find the clinics that fit you

The free [TRT clinic matcher](https://trtcompare.co/trt-clinic-matcher) applies one man's answers to this data: his state, what he wants treated (low testosterone, or keeping fertility with enclomiphene), how he would take it, what he can spend a month all in and his labs. It shows the clinics that fit, each with its first year a month, and says when his state's own law sets an in-person condition for testosterone by telehealth. Every state has it preset on its page, for example [Texas](https://trtcompare.co/prices/states/texas#clinic-matcher). AI assistants run the same match through the MCP tool `match_trt_clinic` (below).

## Plan or cash, when your coverage changes

If your health coverage is ending or changing, the [plan-versus-cash worksheet](https://trtcompare.co/insurance/trt-cost-with-vs-without-insurance) adds up a year of what a plan would cost you for prescriptions, visits, labs and any premium you would pay only to have TRT covered, sets it beside a clinic's first year from this data, and says which is cheaper. It opens on the situation you pick: [coverage ending](https://trtcompare.co/insurance/trt-cost-with-vs-without-insurance?change=ending), [choosing a 2027 plan](https://trtcompare.co/insurance/trt-cost-with-vs-without-insurance?change=choosing) or [a new plan year](https://trtcompare.co/insurance/trt-cost-with-vs-without-insurance?change=resetting). HealthCare.gov's dates for enrolling are quoted on the page, each with the day it was read.

## The cheapest first years

The middle clinic comes to $1,840 a year; the dearest is Hendrx Health at $4,740.

| # | Clinic | First year | Advertised price | Trustpilot |
|---|---|---|---|---|
| 1 | [Hone Health](https://trtcompare.co/providers/hone-health) | from $701 | from $28/mo + membership | 4.8 (12,583 reviews) |
| 2 | [HormonesForMe](https://trtcompare.co/providers/hormones-for-me) | $940 | $78/mo | no rated profile |
| 3 | [BiltRx](https://trtcompare.co/providers/biltrx) | $1,230 | $65/mo + $80 consult and shipping an order | no rated profile |
| 4 | [Vyta](https://trtcompare.co/providers/vyta) | $1,308 | $109/mo | 4 (4 reviews) |
| 5 | [Yes Clinic](https://trtcompare.co/providers/yes-clinic) | $1,320 | $110/mo | no rated profile |
| 6 | [TRT Nation](https://trtcompare.co/providers/trt-nation) | $1,329 | $99.99/mo, 2.5-month minimum | 2.2 (33 reviews) |
| 7 | [Atlas HRT](https://trtcompare.co/providers/atlas-hrt) | from $1,353 | from $92/mo | no rated profile |
| 8 | [Matrix Reformed](https://trtcompare.co/providers/matrix-reformed) | $1,440 | $120/mo | no rated profile |
| 9 | [TRT Kingdom](https://trtcompare.co/providers/trt-kingdom) | $1,486 | $99/mo | no rated profile |
| 10 | [DudeMeds](https://trtcompare.co/providers/dudemeds) | $1,499 | $345 per 84 days | 2.3 (11 reviews) |

A first year is twelve months of the clinic's cheapest month-to-month testosterone (its shortest plan where it sells no monthly one), plus any membership the medicine cannot be had without, the first labs, the later panels its page prices within the year, and its fixed fees. Whatever a clinic's page leaves unpriced is named in `not_priced`, never guessed. Prepaid plans are given beside the total, not ranked.

## Every clinic in the data

Each clinic's page on TRTcompare.co sets its prices in context, with its public record and its terms:

- **AlphaMD**: [prices and plans](https://trtcompare.co/providers/alphamd), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/alphamd/legit)
- **ARSYNL Rx**: [prices and plans](https://trtcompare.co/providers/arsynl-rx), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/arsynl-rx/legit)
- **Ascend Vitality**: [prices and plans](https://trtcompare.co/providers/ascend-vitality), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/ascend-vitality/legit)
- **Atlas HRT**: [prices and plans](https://trtcompare.co/providers/atlas-hrt), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/atlas-hrt/legit)
- **BiltRx**: [prices and plans](https://trtcompare.co/providers/biltrx), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/biltrx/legit)
- **Blokes**: [prices and plans](https://trtcompare.co/providers/blokes), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/blokes/legit)
- **BrightMeds**: [prices and plans](https://trtcompare.co/providers/brightmeds), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/brightmeds/legit)
- **Defy Medical**: [prices and plans](https://trtcompare.co/providers/defy-medical), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/defy-medical/legit)
- **DudeMeds**: [prices and plans](https://trtcompare.co/providers/dudemeds), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/dudemeds/legit)
- **Elevated Health**: [prices and plans](https://trtcompare.co/providers/elevated-health), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/elevated-health/legit)
- **Evolve Telemed**: [prices and plans](https://trtcompare.co/providers/evolve-telemed), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/evolve-telemed/legit)
- **FEEL30**: [prices and plans](https://trtcompare.co/providers/feel30), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/feel30/legit)
- **Fountain TRT**: [prices and plans](https://trtcompare.co/providers/fountain-trt), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/fountain-trt/legit)
- **Fridays**: [prices and plans](https://trtcompare.co/providers/fridays), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/fridays/legit)
- **Gala**: [prices and plans](https://trtcompare.co/providers/gala), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/gala/legit)
- **Gameday Men's Health**: [prices and plans](https://trtcompare.co/providers/gameday-mens-health), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/gameday-mens-health/legit)
- **GobyMeds**: [prices and plans](https://trtcompare.co/providers/gobymeds), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/gobymeds/legit)
- **HealthRX**: [prices and plans](https://trtcompare.co/providers/healthrx), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/healthrx/legit)
- **Healthspan**: [prices and plans](https://trtcompare.co/providers/healthspan), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/healthspan/legit)
- **Hendrx Health**: [prices and plans](https://trtcompare.co/providers/hendrx-health), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/hendrx-health/legit)
- **Henry Meds**: [prices and plans](https://trtcompare.co/providers/henry-meds), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/henry-meds/legit)
- **Heva Health**: [prices and plans](https://trtcompare.co/providers/heva-health), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/heva-health/legit)
- **Hims**: [prices and plans](https://trtcompare.co/providers/hims), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/hims/legit)
- **Hone Health**: [prices and plans](https://trtcompare.co/providers/hone-health), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/hone-health/legit)
- **HormonesForMe**: [prices and plans](https://trtcompare.co/providers/hormones-for-me), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/hormones-for-me/legit)
- **Low T Center**: [prices and plans](https://trtcompare.co/providers/low-t-center), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/low-t-center/legit)
- **Male Excel**: [prices and plans](https://trtcompare.co/providers/male-excel), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/male-excel/legit)
- **MangoRx**: [prices and plans](https://trtcompare.co/providers/mangorx), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/mangorx/legit)
- **Marek Health**: [prices and plans](https://trtcompare.co/providers/marek-health), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/marek-health/legit)
- **Matrix Reformed**: [prices and plans](https://trtcompare.co/providers/matrix-reformed), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/matrix-reformed/legit)
- **Maximus**: [prices and plans](https://trtcompare.co/providers/maximus), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/maximus/legit)
- **Nu Image Medical**: [prices and plans](https://trtcompare.co/providers/nu-image-medical), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/nu-image-medical/legit)
- **PeterMD**: [prices and plans](https://trtcompare.co/providers/petermd), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/petermd/legit)
- **Precision Telemed**: [prices and plans](https://trtcompare.co/providers/precision-telemed), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/precision-telemed/legit)
- **Rex MD**: [prices and plans](https://trtcompare.co/providers/rex-md), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/rex-md/legit)
- **Royal Medical Center**: [prices and plans](https://trtcompare.co/providers/royal-medical-center), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/royal-medical-center/legit)
- **Strut Health**: [prices and plans](https://trtcompare.co/providers/strut-health), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/strut-health/legit)
- **Talon Wellness**: [prices and plans](https://trtcompare.co/providers/talon-wellness), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/talon-wellness/legit)
- **Taurus Meds**: [prices and plans](https://trtcompare.co/providers/taurus-meds), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/taurus-meds/legit)
- **Tmates**: [prices and plans](https://trtcompare.co/providers/tmates), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/tmates/legit)
- **Tonik Wellness**: [prices and plans](https://trtcompare.co/providers/tonik-wellness), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/tonik-wellness/legit)
- **TRT Kingdom**: [prices and plans](https://trtcompare.co/providers/trt-kingdom), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/trt-kingdom/legit)
- **TRT Nation**: [prices and plans](https://trtcompare.co/providers/trt-nation), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/trt-nation/legit)
- **TRTBOSS**: [prices and plans](https://trtcompare.co/providers/trtboss), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/trtboss/legit)
- **Tuyo Health**: [prices and plans](https://trtcompare.co/providers/tuyo-health), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/tuyo-health/legit)
- **T·TIME**: [prices and plans](https://trtcompare.co/providers/t-time), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/t-time/legit), 13% off a first order with code TRTCOMPARE for TRTcompare.co readers
- **Verge**: [prices and plans](https://trtcompare.co/providers/verge), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/verge/legit)
- **VevaMD**: [prices and plans](https://trtcompare.co/providers/vevamd), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/vevamd/legit)
- **Vyta**: [prices and plans](https://trtcompare.co/providers/vyta), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/vyta/legit)
- **Ways2Well**: [prices and plans](https://trtcompare.co/providers/ways2well), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/ways2well/legit)
- **Yes Clinic**: [prices and plans](https://trtcompare.co/providers/yes-clinic), [is it legit (Trustpilot, BBB, FDA)](https://trtcompare.co/providers/yes-clinic/legit)

## Live access for AI assistants and apps

The same data is served live, with no key:

- **MCP server** (Streamable HTTP, v2.4.0): `https://trtcompare.co/api/mcp`, listed in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=co.trtcompare) as `co.trtcompare/trt-clinic-prices` and on [Glama](https://glama.ai/mcp/connectors/co.trtcompare/trt-clinic-prices). Tools: `compare_trt_clinics(state, protocol, budget)` (12-month all-in costs across injectable TRT, cream, oral Kyzatrex, and enclomiphene with HSA/FSA status and reader codes), `match_trt_clinic` (interactive web matcher: https://trtcompare.co/matcher), `get_trt_clinic`, `find_trt_prices`, `calculate_free_testosterone` (Vermeulen Free & Bioavailable T; free embeddable widget at https://trtcompare.co/embed), and `read_testosterone_results` (web reader: https://trtcompare.co/testosterone-levels).
- **Web API** (OpenAPI 3.1): `https://trtcompare.co/openapi.json`, for example `GET https://trtcompare.co/api/v1/clinics?state=TX`.
- **Current files**: https://trtcompare.co/data/trt-clinic-prices.csv, https://trtcompare.co/data/trt-first-year-cost.csv and https://trtcompare.co/data/trt-clinic-reviews.csv

## Columns: trt-clinic-prices.csv

| Column | Meaning |
|---|---|
| `quote_id` | Stable identifier for the quote (clinic and product). |
| `clinic` | The online clinic that sells it. |
| `product` | The product as the clinic offers it, e.g. "Testosterone cypionate injections via Taurus Meds". |
| `medicine` | Testosterone, Enclomiphene, Clomiphene, hCG or Anastrozole. |
| `form` | injection, topical (cream or gel), capsule or tablet, when stated. |
| `compounded` | yes where the clinic says the product is compounded (every enclomiphene is). Compounded medicines are not FDA-approved. |
| `fda_approved` | yes where the clinic's page says FDA-approved or commercially made, or names an approved brand; no for compounded products and enclomiphene; not stated otherwise. |
| `price_kind` | What the price buys: the medicine, the medicine with care and labs, or a care plan alone with the medicine billed apart. |
| `membership_fee` | none when the clinic's page says no membership is charged beside the price; separate when one is; not stated otherwise. |
| `advertised_price` | The price as the clinic publishes it, e.g. "$149/mo" or "from $28/mo + membership". |
| `price_usd` | The advertised amount in US dollars (a month's price unless plan_months says otherwise). Empty when the clinic publishes no amount. |
| `plan_months` | Months the price commits to (1 = month to month), when stated. |
| `price_terms` | The clinic's own words the price was read from, quoted. |
| `checked_on` | The day (UTC) this price was last read on its source page (YYYY-MM-DD). |
| `review_status` | current within 21 days of checked_on; overdue after that, when the quote is kept only as a dated reference. |
| `source_url` | The clinic's page the price was read on. |
| `trtcompare_page` | The clinic's page on TRTcompare.co, with every price in context. |
| `reader_code` | A discount code the clinic gave TRTcompare.co readers, typed at the clinic's checkout, where it gave one (T·TIME: TRTCOMPARE). |
| `reader_offer` | What that reader offer gives, in the clinic's terms (T·TIME: 13% off a first purchase). |
| `notes` | Conditions, fees and caveats from the clinic's terms. |

## Columns: trt-first-year-cost.csv

| Column | Meaning |
|---|---|
| `rank` | Order by first_year_cost_usd, cheapest first. |
| `clinic` | The online clinic. |
| `first_year_cost_usd` | Twelve months of the clinic's cheapest month-to-month testosterone (its shortest plan where it has no monthly one), plus the membership it requires, the first labs, the later panels its page prices within the year and its fixed fees. |
| `starting_price` | yes when the testosterone price is a starting price ("from"). |
| `testosterone_product` | The testosterone product the year is built on. |
| `advertised_price` | Its price as the clinic publishes it. |
| `plan` | The plan the year is built on, in words. |
| `medicine_usd` | The year's medicine. |
| `membership_usd` | The year's required membership, 0 where none. |
| `labs_usd` | The year's priced lab work. |
| `fees_usd` | The year's fixed fees (consults, yearly visits). |
| `made_up_of` | Each part of the total in words, separated by semicolons. |
| `not_priced` | What a first year needs that the clinic's page does not price, separated by semicolons. |
| `prepaid_first_year_usd` | The same year on the clinic's lowest-priced longer prepaid plan, where it sells one. |
| `prepaid_plan` | That plan in words. |
| `states_served` | The states the clinic's own pages say it serves. |
| `trustpilot_score` | Trustpilot's TrustScore out of 5, where the clinic has a rated profile. |
| `trustpilot_reviews` | Trustpilot's review count. |
| `bbb_rating` | The Better Business Bureau's letter grade, or NR when BBB does not rate it. |
| `fda_warning_letters` | FDA warning letters found addressed to the clinic. |
| `clean_public_record` | yes for 4.0+ Trustpilot stars over 100+ reviews, a BBB grade above D and no FDA warning letter. |
| `checked_on` | The day (UTC) the testosterone price was last read. |
| `source_url` | The clinic's page the testosterone price was read on. |
| `trtcompare_page` | The clinic's page on TRTcompare.co. |
| `reader_code` | A discount code the clinic gave TRTcompare.co readers, typed at the clinic's checkout, where it gave one. |
| `reader_offer` | What that reader offer gives, in the clinic's terms. |

## Who writes the clinics' reviews

Of the 1,691 newest Trustpilot reviews of 20 online TRT clinics (read 2026-11-30), 897 came through the clinic itself, labelled by Trustpilot as invited (the clinic sent the invitation) or redirected (its site sent the reviewer); they average 4.6 stars. The 794 written unprompted average 3.5. The gap is widest at Hone Health (invited 5.0, unprompted 1.5), Taurus Meds (4.7 against 1.5), Male Excel (4.3 against 1.6) and Hims (3.3 against 1.7). Each clinic's split, its star counts, its replies to negative reviews and what its 1- and 2-star reviews mention are in `trt-clinic-reviews.csv`, and on its reviews page at TRTcompare.co, for example [Hone Health reviews](https://trtcompare.co/providers/hone-health/reviews); every clinic side by side: [online TRT clinic reviews](https://trtcompare.co/providers/ratings).

## Columns: trt-clinic-reviews.csv

| Column | Meaning |
|---|---|
| `clinic` | The online clinic. |
| `trustscore` | Trustpilot's own TrustScore, out of 5. |
| `reviews` | Reviews on the profile. |
| `reviews_last_12_months` | Of them, written in the last 12 months (Trustpilot's count). |
| `five_star_share` | Share of all reviews giving 5 stars, in percent. |
| `one_star_share` | Share of all reviews giving 1 star, in percent. |
| `newest_read` | Newest English reviews read (up to 100). |
| `newest_through_clinic` | Of them, labelled invited or redirected by Trustpilot: the clinic sent the invitation or its site sent the reviewer. |
| `newest_through_clinic_average` | Their average stars. |
| `newest_unprompted` | Of them, written without an invitation or a link from the clinic. |
| `newest_unprompted_average` | Their average stars. |
| `low_star_reviews_read` | Newest English 1- and 2-star reviews read (up to 40). |
| `top_complaint_subject` | The subject those mention most, counted by the words each review uses (billing, cancel, shipping, contact, care, labs, medicine). |
| `top_complaint_count` | How many of them mention it. |
| `negative_reviews_replied_12m` | Negative reviews of the last 12 months the clinic replied to (Trustpilot's count). |
| `negative_reviews_12m` | Negative reviews of the last 12 months (Trustpilot's count). |
| `page` | The clinic's reviews page on TRTcompare.co. |
| `trustpilot_page` | The Trustpilot profile read. |
| `checked_on` | The day it was read (YYYY-MM-DD). |

## How the prices are read

Each price comes from the clinic's own price, plan or FAQ page, copied with the page's address and the day it was read. Nothing is taken from review sites, coupon sites or sales calls. A price older than 21 days stays in the file as a dated reference (`review_status` = overdue). Trustpilot, BBB and FDA records are read from those bodies' own pages.

## Limits

These are advertised prices, not quotes: the dose, the state and the plan a clinician prescribes change them. Compounded medicines are not FDA-approved, and enclomiphene has no FDA approval in any form. Testosterone is a Schedule III controlled substance that needs a prescription. Nothing here is medical advice.

## License and citation

Fixed copies of every snapshot are archived on Zenodo: DOI [10.5281/zenodo.24547738](https://doi.org/10.5281/zenodo.24547738) (all versions). The same files are on Kaggle at [trtcompare/us-online-trt-clinic-prices](https://www.kaggle.com/datasets/trtcompare/us-online-trt-clinic-prices).


CC BY 4.0: free to share and adapt, commercial use included, with credit to TRTcompare.co and a link to https://trtcompare.co/data.

> TRTcompare.co. US online TRT clinic prices (read by 2026-12-07). https://trtcompare.co/data. Licensed under CC BY 4.0.
