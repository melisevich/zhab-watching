Dataset Title: AnuraSearch: Acoustic Classifier and Training Dataset for 11 European Anuran Species

Authors:
Yurii Strus, Vasylyna Strus, Nazar Smirnov, Anna Fedorova, Nataliia Suriadna, Mykola Drohvalenko.

Correspondence:
vasylyna.strus@gmail.com

Description:
This repository contains the dataset and machine learning model files associated with the research article: "Repurposing bird-based acoustic models for amphibian surveys: Strengths and limitations in real-world deployments".

Dataset DOI (concept - always resolves to the newest version): 10.5281/zenodo.17736510

Each release also has its own version DOI:
   v1, 27 November 2025 (published as "FrogNET"): 10.5281/zenodo.17736511
   v2, 3 July 2026 (renamed AnuraSearch):         10.5281/zenodo.21160698
   v3, 3 September 2026 (this release):           minted on publication
Cite the concept DOI unless you need to pin an exact snapshot, in which case cite the
version DOI of the release you used and say so. Note that v1 and v2 do not contain the
round-5 analysis steps described under VERSION HISTORY below.

The repository provides:
1. AnuraSearch: An automated acoustic classifier based on the BirdNET 2.4 architecture (Kahl et al., 2021), optimized for 11 Eastern European anuran species.
2. Training/Test Dataset: The segmented audio clips used for model development and internal evaluation.
3. Reproducibility Package: Analysis code, detection tables, and a step-by-step protocol to reproduce the external-validation metrics, tables and figures reported in the article.


=========================================
FILE STRUCTURE AND CONTENTS
=========================================

1. AnuraSearch_Training_Dataset.zip
   This archive contains the complete dataset and associated metadata files.
   
   Structure inside the ZIP archive:
   - /Train: Directory containing 12,170 audio clips (~80%) used for model training. Files are organized into subfolders labeled by species/class name.
   - /Test: Directory containing 3,043 audio clips (~20%) used for internal testing. Files are organized into subfolders labeled by species/class name.
   - Metadata.csv: A summary table listing all files in the dataset with columns:
        * species: Scientific name of the target class.
        * subset: Indicates 'Train' or 'Test'.
        * path: Relative path to the file.
        * file: Filename.
   - summary_report.txt: A text file containing detailed statistics on file counts per subset and per species folder generated during dataset creation.

   Dataset Statistics:
   - Total audio files: 15,213
   - Format: .wav and .flac files (both formats are compatible with the provided model script)
   - Duration: 3.0 seconds per clip
   - Sample Rate: 24 kHz (mono)


2. AnuraSearch_Model.zip
   Contains the trained classifier (in two interchangeable forms) and training logs.
   - AnuraSearch.tflite: The trained TensorFlow Lite classifier (used as a BirdNET-Analyzer custom classifier).
   - AnuraSearch_Labels.txt: List of classes (species) recognized by the model.
   - AnuraSearch/: The same model as a TensorFlow SavedModel (saved_model.pb, variables/, assets/, classes/, labels/, model_config.json, model_params.csv).
   - AnuraSearch_Params.csv: Log of hyperparameters used for training.
   - AnuraSearch_evaluation.csv: Internal evaluation metrics generated during the training process.
   - AnuraSearch_sample_counts.csv: Statistics on the number of samples per class used.


3. AnuraSearch_Reproducibility_Package.zip
   Analysis code, data and protocol to reproduce the external-validation results reported in the article.
   - scripts/: Python scripts, run in order:
        * calc_metrics_both.py             (STEP 1) baseline metrics for both external test sets
        * recompute_negatives_floor100.py  (STEP 2) negative-set flooring to N- >= 100 + Spearman
        * make_threshold_curves.py         (STEP 3) per-species threshold-sensitivity curves
        * recompute_confidence_only.py     (STEP 4) threshold analyses with no placeholder
                                                    confidence for non-detections, plus
                                                    confidence-calibration diagnostics
        * make_round5_figures_tables.py    (STEP 5) Supplementary Figures S-thr-1/2 and
                                                    S-cal-1/2 and Tables S1-S4
   - data/: BirdNET-Analyzer detection tables (CSV) for the two external test sets (Stage 1: open-access recordings; Stage 2: field recordings).
   - PROTOCOL.md: The exact BirdNET-Analyzer command and full workflow used to generate detections and compute metrics.
   - CHANGELOG.md: What changed in each release of this package, with the round-5 findings.
   - README.md, requirements.txt, LICENSE: documentation, Python dependencies, license.
   - reference_outputs/: expected outputs for verification (steps 2-3), and
     reference_outputs/round5/ for steps 4-5.
   See the package's own README.md for step-by-step reproduction instructions.

   Note: STEP 4 verifies its own output against reference_outputs/metrics_floor100.json
   (294 values) before reporting anything, and exits non-zero if they disagree.


=========================================
VERSION HISTORY
=========================================

v3 (3 September 2026) - round-5 revision of the article.
   Only AnuraSearch_Reproducibility_Package.zip and this README changed; the
   model and the training dataset are unchanged.
   - Added STEP 4 (recompute_confidence_only.py) and STEP 5
     (make_round5_figures_tables.py), plus reference_outputs/round5/ and
     CHANGELOG.md.
   - A clip with no detection for the focal species is no longer given a
     placeholder confidence of 0.0. It carries no confidence and contributes to
     the confusion matrix as a False Negative (verified positive) or a True
     Negative (verified negative). This changes NO metric reported in the
     article: confusion matrices are identical at every threshold >= 0.01, and
     AUROC/AUPRC are unchanged, because no confidence below 0.05 exists in these
     data (lowest observed 0.0502).
   - Corrected an artefact in Supplementary Tables S1/S2: the
     Balanced-Accuracy-optimal threshold reported as 0.01 for nearly every
     species is properly 0.05, i.e. "accept every detection the classifier
     reports". Threshold analyses are now reported over [0.05, 1.00].
   - New finding: the confidence score is not a calibrated measure of
     reliability. Among clips that produced a detection it separates correct
     from incorrect detections barely better than chance in field data
     (detection-only AUROC 0.582, 95% CI 0.554-0.611), because 90-96% of
     detections are saturated above 0.75. Confidence should not be used to rank
     clips by trustworthiness or to skip manual verification.
   - Documentation fix: the shipped test-set CSVs were analysed with a lower
     minimum reporting confidence than the --min_conf 0.1 used for the
     archive-wide run. Re-analysing that audio requires --min_conf 0.05.
   - Documentation fix: README.md, PROTOCOL.md and LICENSE inside the package
     cited the v2 VERSION DOI, which stops pointing at the current release as
     soon as a new version is published. They now cite the CONCEPT DOI
     10.5281/zenodo.17736510, and README.md carries the per-version DOI table.
   See CHANGELOG.md inside the package for the full list.

v2 (3 July 2026) - renamed FrogNET to AnuraSearch throughout; DOI aligned;
   scripts given command-line interfaces and package-relative default paths.

v1 (30 June 2026) - initial release of the reproducibility package.


=========================================
TAXONOMIC COVERAGE
=========================================

The model is trained to detect the following classes:
1.  Bombina bombina (Fire-bellied Toad)
2.  Bombina variegata (Yellow-bellied Toad)
3.  Bufo bufo (Common Toad)
4.  Bufotes viridis (European Green Toad)
5.  Hyla orientalis (Eastern Tree Frog)
6.  Pelobates fuscus (Common Spadefoot)
7.  Pelophylax lessonae (Pool Frog)
8.  Pelophylax ridibundus (Marsh Frog)
9.  Rana arvalis (Moor Frog)
10. Rana dalmatina (Agile Frog)
11. Rana temporaria (Common Frog)

* Background / Noise (Negative samples)


=========================================
DATA SOURCES AND ACKNOWLEDGMENTS
=========================================

This dataset aggregates audio recordings from three primary sources:
1. Original field recordings collected by the authors in the Strict Nature Reserve "Roztochya" (Ukraine), but only for Background class.
2. Open-access recordings from Xeno-canto (https://xeno-canto.org/).
3. Open-access recordings from Observation.org (https://observation.org/).

Note on filenames: Due to the preprocessing workflow (segmentation into uniform 3-second clips, resampling, and randomization), mapping to individual original source filenames has been omitted. All external recordings were obtained under Creative Commons licenses (CC-BY, CC-BY-NC) allowing for scientific use. We gratefully acknowledge the community of recordists who contributed to these open databases.


=========================================
LICENSE
=========================================

This dataset is licensed under the Creative Commons Attribution 4.0 International (CC-BY 4.0).
You are free to share and adapt the material, provided you give appropriate credit to the authors and the source.


=========================================
REFERENCES
=========================================

Kahl, S., Wood, C.M., Eibl, M. & Klinck, H. (2021) BirdNET: A deep learning solution for avian diversity monitoring. Ecological Informatics, 61, 101236. https://doi.org/10.1016/j.ecoinf.2021.101236