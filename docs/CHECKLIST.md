# CycleLens: verified build checklist

Audited 23 December 2026 against the working tree in `D:\CycleLens`.

Status words: **Works** = I ran it and it behaved. **Broken** = I ran it and it failed. **Partial** = some of it exists. **Missing** = no code. Nothing is ticked because a file exists.

How it was checked: the backend ran in a scratch copy with a throwaway database; the frontend went through `npm ci`, `next build`, `eslint` in a scratch copy; the dataset was cross-validated locally. No existing project file was changed; this checklist is the only addition.

## 0. Do these first

- [ ] **Commit and push the frontend.** Its git setup is fixed and all its files are staged, but until you commit and push, this disk still holds the only copy. The old template history is in `_frontend_git_backup/` (ignored locally; delete it when you like).
- [ ] **Commit the backend work.** `cycles.py`, `symptoms.py`, their models and schemas are untracked; the login code is uncommitted.
- [ ] **Keep the PCOS files out of git.** They sit in the project root, where `git add .` would publish them. Move them to `data/raw/` (already ignored) and record source and licence in `data/README.md`.
- [ ] **Replace `JWT_SECRET_KEY`.** The current value appears to contain an ordinary word such as "secret" or "key", so it looks typed, not random (checked by pattern, value not displayed). Use `python -c "import secrets; print(secrets.token_hex(32))"`.
- [ ] **Decide: adults only (18+) for version 1.** Reasons in section 5.

## 1. Backend

| Item | Status | Evidence / what to do |
|---|---|---|
| Signup, duplicate email | Works | 201, then 409 |
| Login, `/auth/me` | Works | 200 with a valid token; 401 without one |
| "Unresolved 401" | Not reproduced | See note below |
| Password over 72 bytes | Broken | 40 accented characters pass validation, then return a 500. Validate bytes, not characters |
| Add and list cycles, symptoms | Works | Scoped to the logged-in user |
| Cycles over 90 days | Broken | Rejected with 422. Remove the cap; long gaps are the signal you want |
| Cycle length | Broken | Client-supplied. Sent 45 for a true 29-day cycle and it was stored. Compute it from consecutive start dates |
| Duplicate, future, implausible dates | Broken | Same start date twice, year 2099 and a 60-day period were all accepted |
| Blank symptom name | Broken | Three spaces are stored as an empty string. Use a fixed symptom list |
| Edit, delete a record | Missing | Needed for correction and erasure |
| Flow, "missed or untracked" flag | Missing | No column. Without the flag the missingness idea has no data |
| `/assessment`, `/predictions/cycle`, `/dashboard/summary` | Missing | |
| Consent, model version tables | Missing | |
| Account deletion, export, password reset | Missing | |
| Login rate limiting | Missing | |
| Tests | Missing | No test file in the project |
| Migrations | Missing | `create_all` never alters an existing table, so new columns will not appear. Add Alembic before changing the schema |
| Config | Partial | `.env` sets `SQLITE_DATABASE_URL`, but the code reads `DATABASE_URL`, so that line does nothing |

**The 401.** Signup, login and `/auth/me` pass end to end. All six stored accounts have lower-case emails and well-formed bcrypt hashes. Two ordinary causes remain: a password that does not match that account, or calling `/auth/me` without the `Authorization: Bearer` header. Test: create a new account in the UI, then log in with it. If that works, the bug was old test credentials.

## 2. Frontend

| Item | Status | Evidence / what to do |
|---|---|---|
| Production build | Works | Fixed 23 December: all routes build |
| Menstrual health page | Works | Written with sources. Needs clinician review before launch |
| Login page | Works | `useSearchParams()` now sits inside `<Suspense>` |
| Lint | Broken | 8 errors, all unescaped apostrophes |
| Home, PCOS, Symptoms | Partial | Render, but thin copy with no sources |
| About | Broken | Old copy of the home page, with its own navbar |
| Signup | Partial | No consent, no age check |
| Dashboard | Partial | Shows name, email and links. No cycle data |
| Cycle and symptom logging | Missing | `api.ts` has no call to `/cycles` or `/symptoms`; both tables hold 0 rows |
| Assessment | Partial | Demo. Discards the input and shows a success message |
| Mobile menu | Missing | Nav links are hidden below the `md` breakpoint, with no replacement |
| Session | Partial | Token in `localStorage`, readable by any injected script. Move to an HttpOnly cookie |
| Empty files | Remove or fill | `Hero`, `InfoSection`, `SectionHeading`, `Disclaimer`, `types/index.ts` |

- [ ] **Update the condition's name.** PCOS was renamed PMOS (polyendocrine metabolic ovarian syndrome) in [The Lancet, May 2026](https://pubmed.ncbi.nlm.nih.gov/42119588/), with a transition of about three years. Diagnostic criteria did not change. Use "PMOS (formerly PCOS)" across the site; keep "PCOS" when naming the dataset.

## 3. Data: the PCOS file

541 rows, 177 labelled PCOS (33%). No duplicate rows.

| Finding | Consequence |
|---|---|
| `Cycle length(days)` has a median of 5 and a maximum of 12 | It is almost certainly days of bleeding, not cycle length. Never map a user's 28 to it |
| 206 of 541 women (38%) are pregnant | Hormones and cycle answers mean something different in pregnancy. Report results with and without them |
| Ages run from 20 to 48 | No evidence at all for teenagers |
| `Cycle(R/I)` is coded 2 and 4, plus one 5 | Presumably regular and irregular. Confirm from the source |
| Impossible values: pulse 13, systolic 12, diastolic 8, FSH 5052 | Set rules before modelling and log each change |
| Text in numeric columns: `1.99.` and `a` | Coerce to missing |
| The spreadsheet's instructions tell staff to leave no blanks and to colour "manipulated" data | Some values may be filled in, not measured |

### Baseline: what each set of inputs can do

Five-fold cross-validation, repeated five times, out-of-fold predictions averaged; 95% bootstrap intervals. Better of logistic regression (LR) and random forest (RF) by AUC. No tuning. "Specificity" is at 90% sensitivity, with the threshold picked on the same predictions, so it is slightly flattering.

| Inputs | Model | AUC | 95% interval | Specificity |
|---|---|---|---|---|
| All 41 features | RF | 0.959 | 0.941 to 0.974 | 0.865 |
| Left and right follicle counts only | LR | 0.895 | 0.863 to 0.922 | 0.668 |
| Everything except ultrasound | RF | 0.891 | 0.860 to 0.920 | 0.701 |
| 8 things a user can answer: age, BMI, irregular cycles, 5 symptoms | LR | 0.880 | 0.846 to 0.911 | 0.604 |
| The current assessment form: age, height, weight, cycle length | RF | 0.717 | 0.673 to 0.759 | 0.291 |

- Follicle count is part of how PCOS is diagnosed, so high scores on all features largely rediscover the label.
- The honest ceiling here is about 0.88, inside one hospital sample, before any real user is seen.
- If 10% of users had PCOS (an illustrative figure), that 8-question model at 90% sensitivity would be right about **1 time in 5** when it flags someone (PPV 0.20).
- LR trained on the current form's fields gives a 25-year-old (160 cm, 60 kg) 0.398 for "5 days", 0.002 for 28 and 0.000 for 60. Longer cycles look *safer*, which is backwards.

## 4. Machine learning

- [ ] Write `data/README.md`: source, licence, what each column means, the findings above.
- [ ] Rebuild the form around the 8 answerable inputs. Drop "cycle length" as a model input.
- [ ] Keep logistic regression as the default. Add a complex model only if it beats LR beyond the interval.
- [ ] Report every result with and without pregnant women, and with and without ultrasound.
- [ ] Compare against a plain rule: irregular cycles plus excess hair growth. If the model does not beat it, ship the rule.
- [ ] Leave the 120,000-row survey out until its source and label are documented.
- [ ] Forecast: median of past cycles, then an empirical interval. Require at least 3 cycles before showing a range.
- [ ] Measure interval coverage: an "80%" range must contain about 80% of real start dates.
- [ ] Save the whole pipeline with column names, training-data hash and metrics.

## 5. Scope and law

- [ ] **18+ gate at signup.** India's DPDP Act treats everyone under 18 as a child, requires verifiable parental consent, and bars tracking or behavioural monitoring of children. These duties start in mid-May 2027. The exemption covers clinical establishments and health professionals; a consumer app probably does not qualify. Get legal advice before including minors.
- [ ] Separate consent for storing health data and for research use, each with a version and timestamp.
- [ ] Account deletion that really removes the records.
- [ ] Results wording reviewed by a gynaecologist before anyone outside the team sees it.

## 6. Build order

Each stage has an exit test. Do not start the next until it passes.

1. **Safe and buildable.** Section 0, lint (the build blockers are fixed). *Exit: a fresh clone from GitHub builds.*
2. **One real loop.** Log a period, see it on a calendar, edit it, delete it; length computed by the server. *Exit: automated tests cover this loop and that user A cannot read user B's records.*
3. **Forecast.** Median and interval from the user's own history. *Exit: measured coverage on held-out cycles.*
4. **Symptoms and consent.** Fixed symptom list, 18+ gate, deletion. *Exit: deleting an account leaves no rows.*
5. **Screening.** 8-question form, LR against the plain rule, versioned model. *Exit: written model card with the limits above.*
6. **Deploy.** PostgreSQL, migrations, HTTPS, HttpOnly cookie, rate limiting.

**Cut from version 1:** clinic directory, breast health, menopause, weight, mental wellness, chatbot, wearables, appointment booking, PDF reports.

## 7. Research claim

- [ ] **Drop "missingness-aware, uncertainty-aware forecasting" as the novelty.** Li, Urteaga and colleagues published it using 186,000 users and over 2 million cycles: [skipped tracking](https://pmc.ncbi.nlm.nih.gov/articles/PMC8714275), [calibrated intervals](https://pmc.ncbi.nlm.nih.gov/articles/PMC8782440). Implement and cite their idea.
- [ ] **Drop the combined question** (do cycle dynamics improve PCOS assessment?). The PCOS file is one snapshot per woman, so it cannot answer it.
- [ ] **Candidate replacement:** how much reported PCOS-model performance on this file survives once diagnostic-criterion features, pregnant women and the mislabelled cycle column are handled? [One published study](https://pmc.ncbi.nlm.nih.gov/articles/PMC8965679) uses that column as "length of menstrual cycle" with a median near 5. Check first that nobody has already published this critique.
- [ ] For forecasting data, evaluate the [Marquette cycle data](https://epublications.marquette.edu/data_nfp/7) and [mcPHASES](https://www.physionet.org/content/mcphases/1.0.1/). Check licence and size before relying on either.
