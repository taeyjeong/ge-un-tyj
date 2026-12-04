# Who leads international organizations? What makes a woman more likely to be chosen

*Analysis of 639 heads of 62 international organizations, 1909–2026 · data: GWL Voices, OWID, WhoGov, World Bank, V-Dem*

> **Question.** When an international organization chooses a new head, what makes it more likely to choose a woman?

## In plain terms

**Two things matter most: *when* the choice is made, and *who* makes it.** Almost nothing else we looked at made a clear difference.

1. **When: it has become steadily more likely over time.** Before 1985, only 3 of 234 leaders were women. From 1985 to 2014 about 15% were, and since 2015 about 39%. Each decade, the odds of a woman have roughly doubled.
2. **Who chooses: it matters more than anything about the organization itself.** When the UN Secretary-General appoints the leader, a woman is far more likely than when member countries elect one. For a leader chosen in 2020, the chance is about **58% if appointed vs 24% if elected**. Organizations that pass the job between world regions in turn may be a little less likely to choose a woman, but that is uncertain. Elected posts are catching up: almost always men before 2015, they have been about 27% women since.
3. **What didn't matter:** once timing and who chooses are accounted for, the other measures we tried (women ministers at home, equal laws, democracy, wealth, a woman leader in the past) made no clear difference.
4. **One lead, not a firm finding:** leaders more often are women when they come from countries with more women in parliament. It held up in every check, but it was spotted after looking at the data, so it hasn't been properly tested. It says where women leaders come from, not why members choose them.

**How sure can we be?** Knowing only the year and how the leader is chosen beats guessing, but it is far from perfect. Tested on leaders chosen since 2015, which the model never saw: given one woman and one man, it gave the woman the higher chance about 7 times in 10. It still expected too few women (32% vs 39% actual), because change has been faster than the past trend, especially in elected posts.

**In one sentence:** a woman is most likely to be chosen when the decision is recent and made by appointment rather than election, and elections are now catching up faster than history would suggest.

*These are patterns in who gets chosen, not proof of what causes them. The details and exact numbers follow.*

## In short

1. **Time.** Women's share of new heads rose from 9% in 1985–99 to 35% in 2010–26. The odds of a woman roughly **double every decade** (×2.1, 95% range 1.7–2.8).
2. **How the head is chosen matters most.** Heads appointed by the UN Secretary-General are women far more often than heads elected by member governments: odds **×4.5** (2.6–8.7). For a head chosen in 2020, that is about **58% vs 24%**.
3. **The home country and the organization's history add little.** Women ministers, legal equality, democracy, wealth, and whether the organization had a woman head before all look linked on their own. Once time and selection are accounted for, the links mostly disappear, and none of these measures improved predictions.
4. **One lead to follow up:** heads from countries with more women in parliament are more often women (odds ×1.44 per 10 points). It held in every check, but it was found after looking at the data and couldn't be tested on unseen years.
5. **How well it predicts:** on 109 heads chosen in 2015–2026, which the model never saw, it ranks a woman above a man **69%** of the time (95% range 58–79%; 50% = coin flip). Its chances run a little low (32% predicted vs 39% actual), because women's share kept rising faster than the past trend.

These are patterns in who gets chosen, **not causes**. See [What this doesn't show](#what-this-doesnt-show).

---

## 1 · Data

| Source | What it gives |
|---|---|
| **GWL Voices**, Women in Multilateralism | **Every head** of 62 international organizations: gender, nationality, start year (639 heads, 89 women) |
| Our World in Data (from V-Dem) | Was the home country's chief executive a woman? |
| WhoGov v4.0 (Nyrup & Bramwell) | Women's share of ministers; woman foreign minister |
| World Bank | Women in parliament (from 1997); GDP per person |
| World Bank, Women Business and the Law | Legal equality index (1–100, 1970–2023) |
| V-Dem v16 | Democracy (electoral democracy index) |

- Every home-country value is taken from the **year before** the head started, for the head's own country.
- How each organization chooses its head (appointed by the Secretary-General, elected by members, or regional rotation) was written by hand from each organization's rules: `data/reference/org_selection.csv`.
- Two wrong rows were corrected and one typo fixed. All are recorded in `data/reference/corrections.csv`; raw files are never edited.

**Rows used.** Acting heads (22) are left out. Before 1985 only 3 of 234 heads were women, too few to learn from, so the analysis uses the **383 heads chosen from 1985 on, 82 of them women (21%)**.

## 2 · What the data shows before any model

![Women's share of new heads](figures/step05_1_trend.png)

- **The trend:** 9% of heads were women in 1985–99, 16% in 2000–09, 35% in 2010–26.
- **How the head is chosen:** 34% women when the Secretary-General appoints (169 heads), 12% when member governments elect (173), 7% for UN General Assembly presidents by rotation (41). The gap is there in every period.
- **Home country:** heads from countries with more women ministers, more women MPs or more equal laws are more often women. But all three of these also rose over time, so they are tangled with the trend.

![By how the head is chosen](figures/step05_2_selection.png)

## 3 · Method

| Step | What was done | Why |
|---|---|---|
| Label | `woman` = 1 if the new head is a woman | Only 21% are, so **accuracy is misleading**: always guessing "man" is right 79% of the time. Models are judged by **ranking** (AUC) and **honest chances** (Brier score). |
| Baselines | Four simple rules: always man, time only, selection only, time + selection | A model has to beat these to have learned anything. |
| Split by time | Learn from 1985–2014 (274 heads, 40 women); test on 2015–2026 (109 heads, 42 women) | Predict the future from the past. A random split would let the model learn from 2020 and "predict" 2012. The test set was used **once**. |
| Model | Firth logistic regression | Made for small samples and rare outcomes; keeps estimates stable when a group has almost no women. |
| Choosing inputs | Start from time + selection, then try adding one input at a time, tested on 2005–09 and 2010–14 using only earlier years | The rule for keeping an input was fixed **before** seeing the results. |
| Interpretation | All 383 heads; ranges from resampling whole organizations; correction for testing 9 measures | Heads of the same organization aren't independent; testing many measures invites false positives. |

## 4 · Results

### 4.1 No extra input improved the prediction

Each candidate was added to start year + selection and tested on 102 heads (24 women) chosen 2005–2014, each predicted only from earlier years. To be kept, an input had to lower log loss **and** raise AUC, and win in at least 80% of resamples. **None did.**

| Added input | Log loss (base 0.540) | AUC (base 0.69) | Beat base (resamples) | Kept |
|---|---|---|---|---|
| + Woman leads home country | 0.527 | 0.68 | 77% | no |
| + Organization ever had a woman head | 0.536 | 0.68 | 88% | no |
| + Previous head a woman | 0.538 | 0.68 | 70% | no |
| + GDP per person (×2.7, log scale) | 0.539 | 0.68 | 70% | no |
| + Women ministers at home (per 10 points) | 0.540 | 0.68 | 47% | no |
| + Legal equality, WBL (per 10 points) | 0.541 | 0.71 | 49% | no |
| + Woman foreign minister at home | 0.546 | 0.68 | 26% | no |
| + Democracy, V-Dem (per 0.1) | 0.552 | 0.69 | 5% | no |

So the final model is **start year + how the head is chosen**.

### 4.2 The final score, on unseen years

![Model vs baselines on 2015–2026](figures/step10_1_vs_baselines.png)

| Rule (all fitted on 1985–2014) | AUC (95% range) | Brier | Average chance |
|---|---|---|---|
| Always man | 0.50 (0.50–0.50) | 0.294 | 15% |
| Time only | 0.53 (0.41–0.63) | 0.239 | 34% |
| Selection only | 0.66 (0.57–0.76) | 0.276 | 14% |
| Time + selection (step 7) | 0.69 (0.58–0.79) | 0.220 | 31% |
| **Final model (step 9)** | 0.69 (0.58–0.79) | 0.219 | 32% |

Actual share of women in the test years: **39%**.

- The model clearly beats the three simpler rules. It ties time + selection, as expected: same inputs, different fitting method.
- **The ranking holds:** of the heads it rated most likely, 59% were women; least likely, 19%.
- **Its chances run low**, most of all for elected heads: 17% predicted vs 27% actual. Appointed heads are close (52% vs 55%).

![Predicted vs actual by group](figures/step10_2_calibration.png)

### 4.3 What is linked to choosing a woman

Estimated on all 383 heads. The 95% ranges come from 1,000 resamples of whole organizations.

**Time and selection.** Each decade multiplies the odds of a woman by ×2.1 (1.7–2.8). Appointment by the Secretary-General vs election multiplies them by ×4.5 (2.6–8.7). Both held across every check: without UNGA, with year groups instead of a straight-line trend, with ordinary instead of Firth regression, without 2025–26, on training years only, and with home-country measures added. Across all of them the decade effect stayed between ×1.8 and ×2.2, and the selection gap between ×4.1 and ×5.7.

| Chance the new head is a woman | 1990 | 2005 | 2020 |
|---|---|---|---|
| Appointed by the Secretary-General | 13% | 31% | 58% (47–68%) |
| Elected by member governments | 3% | 9% | 24% (15–32%) |

**Home country and history.** Taken alone, most measures look linked. After accounting for start year and selection, they shrink toward "no link" (×1.00):

![Each measure, alone vs after time and selection](figures/step11_1_measures.png)

| Measure | Heads | Alone | After start year + selection | p (corrected for 9 tests) |
|---|---|---|---|---|
| Women MPs at home (per 10 points) | 267 | ×1.65 (1.34–2.07) | ×1.44 (1.15–1.89) | 0.02 |
| Previous head a woman | 367 | ×2.04 (1.02–3.89) | ×0.75 (0.35–1.43) | 1.00 |
| Woman leads home country | 376 | ×2.30 (0.99–4.79) | ×1.52 (0.55–4.05) | 1.00 |
| Women ministers at home (per 10 points) | 377 | ×1.41 (1.21–1.67) | ×1.08 (0.88–1.37) | 1.00 |
| Democracy, V-Dem (per 0.1) | 378 | ×0.99 (0.89–1.13) | ×0.96 (0.86–1.09) | 1.00 |
| Woman foreign minister at home | 376 | ×1.70 (0.80–2.98) | ×1.27 (0.55–2.66) | 1.00 |
| Legal equality, WBL (per 10 points) | 372 | ×1.31 (1.10–1.70) | ×1.06 (0.86–1.34) | 1.00 |
| Organization ever had a woman head | 383 | ×2.14 (1.22–4.63) | ×1.11 (0.56–1.90) | 1.00 |
| GDP per person (×2.7, log scale) | 381 | ×1.16 (0.93–1.53) | ×0.99 (0.81–1.26) | 1.00 |

- **Women ministers, legal equality, an organization's past women heads, democracy and wealth** show no clear link once time and selection are known. Their raw links came mostly from rising over the same years.
- **A woman leading the home country** stays at ×1.52, but the range (0.55–4.05) is too wide to say anything.
- **Women in parliament is the exception:** odds ×1.44 per 10 points (1.15–1.89). From a country at the lower quartile of these heads (11% women MPs) to one at the upper quartile (30%), that is about ×2.0 the odds.
  - It held in every check I tried (×1.44–×1.62). On the same rows the other measures show no link (×0.95–×1.13).
  - But it exists only from 1997, so it couldn't be tested for prediction. It is a lead, not a result.

**Is the gap closing?** Elected heads went from 3% women (1985–99) to 28% (2015–26); appointed heads from 18% to 55%. Elected heads' odds rose faster (×2.8 vs ×1.8 per decade), but the evidence for a real difference is weak (p = 0.08). It matches the model under-predicting elected heads after 2015. Suggestive, not shown.

![Appointed vs elected over time](figures/step11_2_gap_over_time.png)

## What this doesn't show

- **Causes.** Organizations whose head the Secretary-General appoints may differ in other ways: their field, their size, or deliberate parity policies such as the UN's 2017 system-wide gender parity strategy (not tested here). The data shows *who* is chosen, not *why*.
- **Member states' motives.** The home-country measures describe the **head's own country**, but member states make the choice. The women-in-parliament link says which countries women heads come from, perhaps where women candidates are put forward. It doesn't say why members vote for them.
- **Small effects.** 383 heads, 82 women, 62 organizations. Small effects can't be ruled in or out, and many ranges are wide.
- **The latest years.** Only a handful of heads started in 2025–26, so a recent change of direction wouldn't show yet.

## Reproduce

```bash
python3.13 -m venv .venv && .venv/bin/pip install -r requirements.txt
.venv/bin/jupyter lab analysis.ipynb   # Run all: rebuilds every table, number and chart
.venv/bin/python scripts/step12_report.py   # rebuilds this report from the saved numbers
```

- Code: `scripts/step01`–`step12` · walkthrough: `analysis.ipynb`.
- Numbers: `data/clean/step*.json` · sources and versions: `data/DATA_LOG.md`.

*Every number in this report is read from `data/clean/step*.json` by `scripts/step12_report.py`.*
