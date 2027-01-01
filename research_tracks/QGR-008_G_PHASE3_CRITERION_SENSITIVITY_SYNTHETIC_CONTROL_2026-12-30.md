# SCM crosswalk — false-positive criterion vs sensitivity

Four arbitrary score bins, 100 synthetic null and100 known ordinary-artifact labels. At threshold 1/2/3/4, null false alarms .55/.20/.05/0 while known-label sensitivities .95/.80/.45/0. A no-output rule avoids all false positives but detects none of even known synthetic labels. The score is arbitrary, not camera SNR, EMVA threshold, sensor data or supernatural source probability. Thresholds descriptive, not trained or validated; no claim of existence or communication. UQ SCM canonical home retained; next independent held-out synthetic labels.

Source: EMVA [1288 General Release 4.0](https://www.emva.org/wp-content/uploads/EMVA1288General_4.0Release.pdf#page=8), 2021-06-16, reference only; UQ SCM [evidence roadmap](https://github.com/KitvisetLabs/UQPU-GPU-Replacement-Research/blob/fb09bdafd0252a0fcbeb783e54f672b889d29736/docs/SCM_RESEARCH_PROGRAM_AND_EVIDENCE_ROADMAP_2026-09-27.md), original synthetic score fixtures.

[Structured result](QGR-008_G_PHASE3_CRITERION_SENSITIVITY_SYNTHETIC_CONTROL_2026-12-30.json), reproduce `node scripts/qgr008g_phase3_criterion_sensitivity.mjs`; V8 independently evaluated, independent review pending.
