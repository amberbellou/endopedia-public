# Endopedia

An interactive guide to endometriosis and period pain. It helps people spot the signs and know when period pain is worth talking to a doctor about. It is written for ages 14 to 18, and anyone can use it.

**Status:** prototype. The medical wording has not been reviewed by a doctor yet.

- `site/` – the tool (static HTML, no build step). All text lives in `site/content.js`.
- `site/img/born/` – drawings for Born with differences, cropped from openly licensed papers by `tools/crop_born.py`.
- `site/img/explore/` – image explorer pictures, made by `tools/make_explore.py`.
- `site/img/hormones/` and `site/img/bc/` – hormone charts and birth control drawings, made by `tools/make_hormones.py`.
- `site/img/pain/` – shared-nerves drawing, made by `tools/make_pain.py`.
- `site/img/pmos/` – PMOS pictures, made by `tools/make_pmos.py`.
- `site/img/uterus/` – fibroid and adenomyosis pictures, made by `tools/make_uterus.py`.
- `site/img/endo/` – endometriosis pictures, made by `tools/make_endo.py`.
- `site/img/share.png` – the picture shown when the link is shared, made by `tools/make_share_image.js`. Rerun it after changing the first page.
- `sources/` – picture library, licenses and the source list for later sections.
- `BRIEF.md` – design brief for Module 1.
- `CARDS.md` – "In their own words" card drafts and questions for the medical advisor.
- `TESTIMONIES.md` – how Voices stories are collected: interviews with adults, written consent, anonymous option, right to withdraw.

Run locally: `python3 -m http.server 8793 --directory site`, then open http://localhost:8793.

Privacy: the tool collects nothing. No accounts, no analytics, nothing stored.
