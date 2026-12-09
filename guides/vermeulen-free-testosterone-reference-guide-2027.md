---
title: "Vermeulen Free & Bioavailable Testosterone Reference Guide (2027): Formulas, SHBG Traps, and Self-Ordered Lab Costs"
date: "2026-12-09"
excerpt: "How the Vermeulen (1999) mass-action equation converts Total Testosterone, SHBG, and Albumin into Free and Bioavailable Testosterone, why direct immunoassays fail, and how to order morning LC/MS-MS labs in 2027."
author: "TRTcompare.co"
---

*Published December 9, 2026. Clinical thresholds below cite Vermeulen et al. (JCEM, 1999), the European Male Ageing Study (EMAS), FDA testosterone product labels on DailyMed, and Labcorp adult male reference intervals. Lab panel pricing is sourced from the **TRTcompare.co 2027 Open Dataset (`v2027.1`, CC BY 4.0)**, archived on Zenodo (`DOI: 10.5281/zenodo.24989988`) and mirrored on Kaggle (`trtcompare/us-online-trt-clinic-prices`) and GitHub (`founden-bot/trt-clinic-prices`).*

**Total testosterone alone frequently misses clinical hypogonadism—especially in men with elevated SHBG.** Roughly 98% of circulating testosterone in male blood is tightly bound to Sex Hormone-Binding Globulin (SHBG) or loosely bound to albumin, leaving only **1.5% to 2.5%** unbound ("free") and directly able to cross cell membranes and activate androgen receptors.

When a man tests at **520 ng/dL Total Testosterone**—well inside standard adult reference ranges—he is routinely told his hormones are "normal." Yet if his SHBG sits at **68 nmol/L**, his calculated **Free Testosterone is just 66.7 pg/mL**, sitting right on the **EMAS 63.4 pg/mL (220 pmol/L)** lower clinical threshold associated with hypogonadal symptoms.

You can plug your own Total T, SHBG, and Albumin directly into our [Vermeulen Free & Bioavailable Testosterone Calculator](https://trtcompare.co/calculators/free-testosterone-calculator), or embed the free standalone widget on any coaching, medical, or fitness website from our [embed hub](https://trtcompare.co/embed).

## Why Vermeulen (1999) Beats Direct Free-T Immunoassays

Equilibrium dialysis paired with LC/MS-MS is the laboratory gold standard for measuring Free Testosterone, but it is expensive and slower than routine bloodwork. As a cheaper shortcut, many standard clinic panels use **direct analog radioimmunoassays**—which Endocrine Society guidelines explicitly warn are inaccurate and systematically correlate poorly with equilibrium dialysis.

In 1999, Vermeulen, Verdonck, and Kaufman (*Journal of Clinical Endocrinology & Metabolism*, 84(10):3666–3672) validated a mass-action equilibrium calculation that closely matches equilibrium dialysis using three inexpensive, widely standardized assays:

1. **Total Testosterone** (converted to nmol/L via `ng/dL ÷ 28.842`)
2. **SHBG** (in nmol/L)
3. **Serum Albumin** (in g/dL, defaulting to **4.3 g/dL** when a basic hormone panel omits a metabolic panel)

Using binding affinity constants `K_a = 3.6 × 10⁴ L/mol` (albumin) and `K_t = 1.0 × 10⁹ L/mol` (SHBG), solving the quadratic mass-action equation yields both **Free Testosterone** (pg/mL, ng/dL, pmol/L, and % of Total T) and **Bioavailable Testosterone** (the combined free + weakly albumin-bound fraction).

## Worked Reference Scenarios: How SHBG Drives Free Testosterone

The table and chart below show four realistic patient profiles computed by our open Vermeulen engine (`/calculators/free-testosterone-calculator` and MCP tool `calculate_free_testosterone` on `/api/mcp`), assuming standard adult Albumin of 4.3 g/dL:

| Profile | Total T | SHBG | Calculated Free T | Bioavailable T | Clinical Standing (FDA / EMAS) |
|---|---|---|---|---|---|
| Low T baseline | 245 ng/dL | 34 nmol/L | **48.6 pg/mL** (1.98%) | 114 ng/dL (46.5%) | Below 300 ng/dL FDA floor & 63.4 pg/mL EMAS cutoff |
| Borderline gray zone | 310 ng/dL | 42 nmol/L | **54.5 pg/mL** (1.76%) | 128 ng/dL (41.2%) | Above 300 ng/dL Total, **below** 63.4 pg/mL Free T |
| High-SHBG trap | 520 ng/dL | 68 nmol/L | **66.7 pg/mL** (1.28%) | 156 ng/dL (30.1%) | Normal Total T, borderline-low Free T (only 1.28% free) |
| Healthy mid-range | 620 ng/dL | 32 nmol/L | **135.4 pg/mL** (2.18%) | 317 ng/dL (51.2%) | Well within Labcorp & EMAS adult ranges |

```chart
{
  "title": "How SHBG alters Calculated Free Testosterone (Vermeulen 1999)",
  "subtitle": "Calculated Free T in pg/mL across 4 real-world male lab profiles (Albumin 4.3 g/dL)",
  "type": "bar",
  "xKey": "profile",
  "yKeys": [{ "key": "freePgMl", "label": "Calculated Free T (pg/mL)" }],
  "data": [
    { "profile": "245 / SHBG 34", "freePgMl": 49 },
    { "profile": "310 / SHBG 42", "freePgMl": 55 },
    { "profile": "520 / SHBG 68", "freePgMl": 67 },
    { "profile": "620 / SHBG 32", "freePgMl": 135 }
  ],
  "source": "TRTcompare.co Vermeulen (1999) calculator & /api/mcp"
}
```

## Key Clinical Thresholds Every US Patient Should Know

Online TRT clinics and endocrinologists evaluate morning blood draws (taken **7:00 AM – 10:00 AM fasted**, when diurnal testosterone peaks) against three core benchmarks:

- **FDA Product Label Floor (`300 ng/dL`):** FDA-approved testosterone labels specify confirming serum testosterone below 300 ng/dL on **two separate mornings** before diagnosing primary or secondary hypogonadism.
- **Labcorp Adult Male Reference Range (`264 – 916 ng/dL`):** The harmonized CDC reference interval for non-obese healthy men ages 19–39.
- **EMAS Free Testosterone Cutoff (`63.4 pg/mL` / `220 pmol/L`):** In the European Male Ageing Study, three sexual symptoms combined with Total T below 320 ng/dL (11 nmol/L) and calculated Free T below 63.4 pg/mL (220 pmol/L) best defined late-onset hypogonadism.

For a deeper look at estradiol, hematocrit, PSA, and LH/FSH alongside your testosterone reading, use our [Is My Testosterone Low? lab reader](https://trtcompare.co/testosterone-levels).

## 2027 Self-Ordered Blood Panel Pricing (No Doctor Visit Required)

Many men prefer pulling clean morning baseline labs **before** committing to an online TRT clinic—both to confirm whether treatment is medically warranted and to avoid paying a clinic's $95–$199 intake lab markup if they upload recent results within 90 days.

From `trt-blood-panels.csv` in our `v2027.1` open dataset:

| Lab Marketplace | Panel | Cash Price | Draw Method | Restricted States | Reader Code |
|---|---|---|---|---|---|
| Private MD Labs | Quest & Labcorp Testosterone Panels (Total, Free LC/MS-MS, SHBG, Estradiol) | $69 (**$58.65** w/ code) | Venous Quest or Labcorp | NY, NJ, RI | `RICHARD436` (15% off) |
| Walk-In Lab | Testosterone Total Serum Test | $59 | Venous Quest or Labcorp | NY, NJ, RI | — |
| Everlywell | At-Home Testosterone Test | $69 | Finger-prick kit | NY | — |

Most US online TRT clinics also verify whether they accept outside bloodwork drawn within the past 60 to 90 days. You can filter specifically for clinics that accept your own labs (or include labs in their monthly price) inside our [4-Tap TRT Protocol Matcher](https://trtcompare.co/matcher) or compare full lab policies on our [TRT lab tests guide](https://trtcompare.co/trt-labs).

## Embed the Free Testosterone Calculator or Query via API/MCP

Strength coaches, health writers, and clinic educators can add a zero-dependency, responsive Vermeulen Free Testosterone widget directly to any article or dashboard using our [free embed snippet](https://trtcompare.co/embed) (`/embed/free-testosterone`). Developers and AI agents can also call `calculate_free_testosterone` directly over Streamable HTTP JSON-RPC at `/api/mcp` ([AI assistant setup](https://trtcompare.co/assistants)) or download `trt-blood-panels.csv` from our [open data hub](https://trtcompare.co/data) (Zenodo `DOI: 10.5281/zenodo.24989988`).
