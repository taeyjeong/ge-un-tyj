# Women in Diplomacy · the write-up (step 12, Dec 3, 2026)

**Who gets sent abroad to represent a country, and what goes with sending a woman?**

This is the summary of a 12-step learning project. Every number here comes from a script. The headline numbers are gathered and cross-checked by `scripts/step12_summary.py` → `data/clean/step12_summary.json` (8 checks, all passed). The slide deck (`deck/`, slides 1–28) shows the same results with charts.

---

## In one paragraph

Women went from **5.9%** of the world's ambassadors in 1998 to **23.4%** in 2024. Countries with more women in government send more women abroad. But when a country's parliament gains women, its ambassadors don't follow, and quota laws don't spill over into diplomacy. For any single posting, the best clue by far is **who held that same post last time**. Next comes the sending country's habit: its share of women at the last list. With those two clues, a model ranks 2024 postings at **AUC 0.78**. The other 19 features (democracy, region, wealth, women in parliament, quota laws…) add at most **0.012**. Some of them do have clear effects of their own, though. The biggest are the destination's and the sender's democracy scores and a destination in the Middle East & North Africa. These are patterns, not causes.

---

## 1 · The question and the data

**Starting question (step 1).** When a government gets more women, does it send more women ambassadors? The check (`QUESTION_CHECK.md`) gave a split answer:
- **Across countries, yes.** +10 points of women MPs goes with +1.8 points of women ambassadors (0.8 to 2.8), even after GDP, democracy, region and year are taken into account.
- **Within a country over time, no.** A rise in women MPs isn't followed by a rise in women ambassadors (rank correlation 0.05).
- **Quota laws don't spill over.** 77 countries adopted one. Their share of women ambassadors then changed by −0.5 points (−2.5 to +1.7) compared with similar countries.

So the project asked a prediction question instead (**step 6**): **for one ambassador posting, how likely is it that a woman was sent, given what was known the year before?**

**Data (steps 2–3).**
- **GenDip** (Towns & Niklasson, University of Gothenburg, v. August 2025): every bilateral head of mission, with gender, in 11 snapshot years from 1968 to 2024.
- **Country measures** from the World Bank, V-Dem, IPU, IDEA and QAROT, always taken from the year **before** the list.
- **GWL Voices**: who led each country's UN mission in each year.

The modelling table has **68,921 postings** from 1998 to 2024. It starts in 1998 because the World Bank's data on women MPs starts in 1997.

## 2 · How it was tested honestly (steps 7–10)

- **Simple rules first (step 7).** These are the bars a model must beat:
  - **Rule A** gives every posting that year's world share. It can't rank postings at all: AUC 0.50.
  - **Rule B, "habit"**, gives each posting the sender's share at the previous list.
  - **Rule C, "last holder"**, was added in step 9. It looks at whether the last ambassador on this same post was a woman.
- **Older years train, newer years test (step 8).** The 2024 list was locked away. Models were compared by **walk-forward** validation: 4 rounds, each trained only on lists from before the year it predicts.
- **Two models (step 9).**
  - **Logistic regression** can be read: each feature gets one weight.
  - **XGBoost** can find combinations of features.
  - Settings were picked on validation (C = 0.01 and max_depth = 2), never on 2024.
- **One test (step 10).** The models were retrained on 1998–2021 (59,530 postings), then scored **once** on 2024: 9,391 postings, 23.7% women.

| 2024 test | AUC (ranking; 0.5 = coin flip) | Brier (lower = better) |
|---|---:|---:|
| Rule A · year average | 0.500 | |
| Rule B · habit | 0.704 | 0.165 |
| Rule C · last holder | 0.774 | 0.151 |
| Logistic regression | 0.778 | 0.148 |
| XGBoost | **0.784** | **0.147** |

- Both models beat habit clearly: XGBoost by **+0.080** (+0.064 to +0.099).
- They only **just** beat "last holder": XGBoost by +0.010 (+0.003 to +0.018). Logistic regression's +0.004 has a range that includes 0.

## 3 · What we found

**Finding 1 · Continuity explains most of it.**
- If the last ambassador on the same post was a woman, the chance the next one is a woman rises by about **+32 points** (logistic regression, 29 to 34; XGBoost +38).
- The sender's habit, from 3% to 18% women last time, adds **+4.9 points** (XGBoost +7.6).
- Adding the last holder to a habit-only model lifts the 2024 AUC from 0.704 to 0.774 (+0.070). No other feature group comes close.
- **What really happened in 2024, with no model:**
  - Posts last held by a man went to a woman **15%** of the time (6,943 postings).
  - Posts last held by a woman went to a woman **57%** of the time (1,898 postings).
- **Habit and last holder together** (logistic regression, slide 23):

  | Sender's share of women last time | Last holder a man | Last holder a woman |
  |---|---:|---:|
  | 0% | 9% | 34% |
  | 10% | 11% | 40% |
  | 20% | 14% | 46% |
  | 30% | 17% | 52% |
  | 50% | 26% | 65% |

  - A post last held by a woman favours a woman once the sender's habit reaches about 25–30%.
  - A post last held by a man stays with a man almost everywhere.

**Finding 2 · Beyond continuity, democracy and region matter a little.** These are what-if effects in 2024. Each moves one feature from a typical low to a typical high value and keeps everything else as it was. The ranges come from 200 retrains on resampled countries (logistic regression):

| Feature | Low → high | Points of chance | 95% range |
|---|---|---:|---|
| Destination's democracy score | 0.30 → 0.85 | +6.6 | +5.4 to +7.4 |
| Destination in the Middle East & North Africa | vs Europe & Central Asia | −4.8 | −6.3 to −3.8 |
| Sender's democracy score | 0.29 → 0.85 | +4.3 | +1.7 to +7.3 |
| Same region as the destination | no → yes | −2.4 | −3.6 to −1.2 |
| Sender's women MPs | 11% → 28% | +2.1 | +0.9 to +3.2 |
| Sender's women ministers | 10% → 28% | +1.0 | +0.1 to +2.0 |
| Sender's quota law | no → yes | −1.0 | −2.3 to +1.1 (can't tell from 0) |

- These effects are **clear, but they add little to the predictions**. After habit and last holder, the other 19 features lift the AUC by only +0.004 (logistic regression) and +0.012 (XGBoost).
- Both statements can be true. Much of what democracy and region say is already in a country's habit and in who held each post.

**Finding 3 · Women in parliament and quota laws hardly matter for who gets sent.**
- Women MPs: +2.1 points.
- Quota law: about 0.
- This agrees with step 1. Countries that value women in public life do both, but more women in parliament doesn't lead to more women in embassies.

**Finding 4 · The results hold up, with one warning: retrain often.**
- **Countries the model never saw:** with each of 5 groups of sending countries left out of training in turn, XGBoost scores 0.779 on the left-out countries, against 0.784 for countries it had seen.
- **Early vs late years:** 10 of 11 main effects point the same way when trained on 1998–2008 or on 2013–2021.
- **Every region:** the models beat habit in all 7 sending regions. XGBoost's AUC runs from 0.64 for North America (only 2 sending countries) to 0.80 for East Asia & Pacific.
- **Realistic chances:**
  - On average, the models' chances are 0.7 (logistic regression) and 1.1 (XGBoost) points below what happened, against 2.4 for habit.
  - Within groups of postings, XGBoost is off by 3.5 points on average.
- **Country by country (step 11b, slide 25):**
  - **A country's share of women:** the model's average chance is within 5 points of the real share for 78 of 118 countries with 30+ postings (typical miss 3.2 points). The big misses changed course since 2021. Ireland went from 33% to 49% women (predicted 34%), and Cyprus from 23% to 10% (predicted 27%). The miss follows the change almost exactly (rank correlation −0.88): the model expects last list's share.
  - **Which posts go to women, inside one country:** typical AUC 0.71, against 0.78 for all countries together. Inside one country, knowing which countries send more women no longer helps. Best: Kosovo, Croatia, Morocco, where women mostly held posts a woman held before. Worst: Cyprus, South Sudan, Suriname, where women went to posts a man held. Most countries have only 5–20 women, so a single country's score is a hint: the typical 95% range is 0.32 wide. Every country is in `data/clean/step11b_by_country.csv`.
- **Retraining:** a model frozen at 2013 drops to AUC 0.755 by 2024, against 0.784 when retrained. The world keeps changing, so the model has to be retrained to keep up.

**Finding 5 · The guesses (GUESS.md, written before any model ran).**
- **Score guesses:** 4 of 7 held. The 3 misses had one cause: the guesses didn't know about the last-holder column.
- **Feature directions:** 13 of 17 held, 3 can't be told apart from zero, and 1 missed. "Same region" lowers the chance; it isn't ≈ 0.
- **Feature sizes:** 4 of 10 held. Democracy matters more than guessed.

**Finding 6 · Older post history adds nothing (step 13, an extra experiment, slide 28).**
- The models look only one list back. Step 13 added one feature: did a woman hold this post at any list **before** the previous one (for 2024: 1968–2019)?
- The rule was written down before running: keep it if XGBoost gains at least +0.005 AUC on average over the 4 walk-forward rounds and gains in every round. It gained **+0.002** (0.000 in 2019), so it was **not kept**. A second look at 2024 (not a clean test, because 2024 was already opened) shows no change: 0.784 with and without.
- **Why:** in the raw 2024 data, posts last held by a man went to a woman **23%** of the time if a woman held them earlier and **12%** if only men did. But with the country and its habit held the same, the gap is only **+1.1 points** (logistic regression). Posts that had women before mostly belong to countries that send more women everywhere, and the model already knows that.
- So the most recent list already carries almost everything the past says about a post.

## 4 · Limits: what this can't say

1. **The "last holder" is often the same person.** Ambassadors stay 3–4 years, and the later lists are only 1–2 years apart. So "the last holder was a woman" often means "the same woman is still there". GenDip's public file has no person IDs, so we can't separate "kept the same ambassador" from "replaced her with another woman".
   - This fits the timing. The effect is +10 points in 1998–2008, when lists were 5 years apart, and +35 points in 2013–2021, when they were 1–5 years apart.
   - Read Finding 1 as **continuity of posts**, not as proof that women follow women.
2. **Patterns, not causes.** Every effect means "postings like this, with the other features the same, had more women". It doesn't mean that changing that feature would send more women.
3. **Snapshots, not a yearly series.** The 11 lists have uneven gaps (1 to 10 years). Between lists, we don't see what happened.
4. **How gender was recorded changed in 2014.**
   - Before 2014, gender was mostly read from names in a yearbook. Unknown gender falls from 10.4% (2013) to 1.6% (2014).
   - The overlap agrees: 14.7% women in 2013 and 15.3% in 2014. Even so, early years are a little less certain.
5. **Some features are thin.**
   - Women ministers is blank for 30% of training postings (no data before 2005).
   - North America has only 2 sending countries.
   - The smallest diplomatic services have few postings: only 37 in 2024 for services with 5 or fewer heads of mission.
6. **Bilateral posts only.** GenDip has no UN posts. The UN Library list of mission heads has no dates. GWL Voices gives the UN head by year, but it was used here only as a feature (the sender's UN envoy was a woman: +2.2 points).
7. **One test year.** 2024 was opened once, as planned. A different year could score a little higher or lower: 2014 scored 0.84 and 2019 0.73.

## 5 · What could come next

- **Only new appointments.** If person names or IDs can be matched across lists, predict only postings where the ambassador changed. That removes the "same person still there" part of Finding 1, and it's the question that matters most for policy.
- **The UN question by year.** Use GWL Voices as the label: which countries send a woman to lead their UN mission, and when?
- **The spillover result.** "Quota laws put more women in parliament but not in embassies" deserves a robustness pass: other time windows, women ministers, each region.
- **The 2027 list.** When GenDip adds its next snapshot, retrain on 1998–2024 and test once on the new year.

---

## How to rerun everything

From the project folder, in this order (details in `data/BUILD_LOG.md`):

`step03a_clean.py` → `step03b_build.py` → `step01_question_check.py` → `step04_dictionary.py` → `step05_explore.py` → `step07_baseline.py` → `step08_split.py` → `step09_models.py` → `step10_test.py` → `step11_interpret.py` → `step11b_by_country.py` → `step12_summary.py` → `step13_post_history.py` (extra experiment)

Each is run with `.venv/bin/python scripts/<name>.py`. Then `scripts/build_notebooks.py` rebuilds the notebooks. The deck reads the JSON copies in `deck/src/data/`, so it updates itself.

**Sources to cite:** Towns & Niklasson (2025), GenDip dataset v. August 2025; World Bank World Development Indicators; V-Dem v16; IPU Parline and the historical women-in-parliament database; International IDEA gender quotas database; QAROT (Hughes, Paxton, Clayton & Zetterberg 2017); GWL Voices (2025); UN Dag Hammarskjöld Library. Full list with dates: `data/DATA_LOG.md`.
