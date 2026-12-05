---
title: "Thirteen pipelines, one hundred patients, and the discipline not to trust a perfect score"
description: "What repeated cross-validation and a leakage sensitivity analysis can tell you on a 100-row medical dataset — and what they cannot."
date: "2026-10-04"
readingTime: "5 min"
---

The liver-cirrhosis project compares thirteen scikit-learn pipelines on a dataset of one hundred patients. Several of them report cross-validated accuracy above 0.98, and the best reports 1.00 on a held-out test set. On a different dataset, that table would be a red flag. Here it is a reason to slow down and explain what the numbers do and do not mean.

This is not a story about a model. It is a story about evaluation design: the part of an ML project that decides whether the model result is worth believing.

## A hundred rows is small enough to mislead

The dataset has 100 patients and 37 columns. After dropping the patient identifier and the target, 35 candidate features remain. The class split is 42 decompensated, 36 no cirrhosis and 22 compensated. The held-out test set is 20 patients.

Twenty patients means one misclassified patient moves test accuracy by five percentage points. A single split can therefore make a model look excellent or mediocre without changing the model at all. That is why the project leans on repeated stratified cross-validation for model comparison and treats the held-out set as a final check rather than a tuning signal.

## Leakage is a design problem

The obvious preprocessing mistakes are easy to list: forgetting to drop the patient ID, fitting a scaler before the split, or letting a category silently become missing data. The project handles those. The identifier is dropped, scaling sits inside each pipeline, and the string `"None"` in alcohol consumption is preserved as a real category instead of being coerced to `NaN` by a default CSV read.

The harder leakage question is clinical. `Fibrosis_Stage`, `MELD_Score` and `Child_Pugh_Class` are severity assessments tied closely to the diagnosis. A model that uses them may be learning the label through a proxy rather than learning from the available clinical measurements.

The project makes that explicit with two scenarios. Scenario A excludes the three severity scores. Scenario B adds them back so their effect can be measured instead of argued about. The result is useful: adding them improved cross-validated macro-F1 by only about 0 to 0.03, because the remaining features already separate the classes almost perfectly. That is a finding about this dataset, not permission to use the scores in a real triage setting.

## What was measured

Each model was evaluated with a consistent protocol:

- Repeated stratified 5-fold cross-validation, five repeats, for 25 fits per model on the training set.
- A held-out test set of 20 patients, touched only after the comparison.
- Accuracy, balanced accuracy, macro and weighted precision/recall/F1, ROC-AUC (one-vs-rest), MCC and Cohen's kappa.
- Confusion matrices, ROC curves, per-class reports and permutation importance.

In the project's Scenario A table, Extra Trees reports 0.998 cross-validated accuracy and 1.00 test accuracy. LDA reports 0.7425 cross-validated accuracy — and also 1.00 test accuracy. That second row is the most instructive result in the table. The weakest model by cross-validation gets a perfect score on twenty patients. The test set is too small to separate the models; the cross-validated comparison is doing the real work.

> **Update, December 2026:** the figures above are the notebook's Scenario A table (five repeats). The repository now also carries a reproducible script, `eval/eval_liver.py` (seed 42, three repeats so it runs in seconds; see `EVALUATION.md` in the repo): Extra Trees 0.996 ± 0.016 CV accuracy, LDA 0.688 ± 0.072 — and LDA still scores 1.00 on the same 20-patient holdout. The first version of this paragraph quoted LDA at 0.715; the notebook's committed table shows 0.7425, corrected here. The conclusion is unchanged under both protocols: the weakest model by cross-validation still gets a perfect score on twenty patients.

## Why a near-perfect result is plausible here

The README is unusually direct about this: many individual features correlate above 0.9 with the target, which suggests the data is synthetic or curated. The near-perfect scores reflect that property. They are not evidence that cirrhosis can be diagnosed from these features in a clinic.

This is the distinction between a benchmark result and a deployment claim. The benchmark can be correct and still tell you almost nothing about a hospital. A model that separates a clean, low-noise table is not the same object as a model that works on messy admissions data, missing labs, different equipment and a patient population that has changed since collection.

## A checklist for small tabular evaluations

The project does not get everything right — no project does — but the parts worth copying are structural:

- **Start with a baseline.** Logistic regression belongs in the table, not in a footnote.
- **Repeat the validation.** One stratified split is a sample, not a result.
- **Keep the test set boring.** No model selection, no threshold tuning, no “just one more look”.
- **Model leakage as scenarios.** Show the score with and without the suspicious features.
- **Report per-class metrics.** Accuracy hides the 22-patient compensated class.
- **Write the limitation next to the result.** A caveat in a different document is a caveat nobody reads.

## What I would do next

The next step is not a larger model. It is a stronger estimate of uncertainty: nested cross-validation for hyperparameters, bootstrap intervals around the metrics, probability calibration, and an external cohort from a different source. Shrinkage LDA would address the ill-conditioned covariance that makes the plain LDA row unstable. SHAP would help explain the features the models rely on, but only after the evaluation is trustworthy.

The project is an educational and research exercise, not a medical device. That sentence belongs in the README, the case study and any conversation about the result. A perfect score is not a licence to skip it.

## The takeaway

The most useful habit in applied ML is not reaching for a better estimator. It is asking what would have to be true for this number to mean something. On a hundred patients, the answer is usually: more validation, more honesty about the data, and a clear line between a benchmark and a claim.
