# Troubleshooting — payfixation

Every problem hit while building/running payfixation, with cause and the fix that shipped (or, where marked OPEN, the known blocker that remains). Read this before debugging — most traps are environment-specific and repeat.

## 1. 1. Setup & environment
### 1.1 Opening `index.html` directly (`file://`) shows a calculator that never loads its matrix
- **Problem:** The page fetches `pay_matrix_sikkim.csv` with PapaParse; browsers block `fetch()` of local files from `file://` pages (CORS/null origin), so levels never populate.
- **Cause:** Double-click-to-open testing instead of serving the folder.
- **Fix:** Serve with `python -m http.server 8000` (or use the Pages deployment); documented in Quick Start.

### 1.2 `.gitignore` patterns were backslash-escaped (`.DS\_Store`, `node\_modules/`, `\*.log`) and matched nothing
- **Problem:** The ignore file had been round-tripped through Markdown escaping, so every pattern contained a literal backslash and Git ignored none of the intended junk (underscore/star/tilde entries).
- **Cause:** `.gitignore` content passed through a Markdown renderer that escaped `_`, `*` and `~`.
- **Fix:** Replaced with a clean, unescaped pattern list (`.DS_Store`, `node_modules/`, `.env`, `*.log`, caches, editor/OS junk).

### 1.3 Higher pay levels have trailing empty CSV cells (by design)
- **Problem:** The first version of `scripts/check.js` failed with `FAIL row 16 cell 38 is not a positive number:` (empty cell) against the committed matrix.
- **Cause:** Levels 15 and above have fewer increment cells than level 1; the CSV pads each row to the same width with trailing empty cells. That padding is intentional matrix shape, not corruption.
- **Fix:** The check now requires every *populated* cell to be a positive number and allows empties only as a trailing suffix of a row; an empty cell before the last populated cell still fails.
## 2. 7. Publishing & repo
### 7.1 README claimed MIT but no LICENSE file existed
- **Problem:** The README ended with 'MIT — Free to use...' yet the repo contained no `LICENSE`, so GitHub showed 'No license' and the claim was unenforceable/ambiguous.
- **Cause:** License section written without committing the license text.
- **Fix:** Added the complete standard MIT `LICENSE` (`Copyright (c) 2026 phuchungbhutia`).

### 7.1 Wrong active `gh` account on a multi-account machine
- **Problem:** `gh auth status` showed the owner account `phuchungbhutia` with `Active account: false` (another account was active), so pushes could have gone to the wrong identity or failed with 403.
- **Cause:** This machine has more than one logged-in GitHub account; `gh` only uses the active one.
- **Fix:** `gh auth switch --user phuchungbhutia`, then confirm with `gh auth status` (owner = Active: true) and `gh api user --jq .login` before any push.

## 3. 4. Runtime
### 4.1 Page depends on two CDNs; offline it renders unstyled and cannot parse the CSV
- **Problem:** Tailwind CSS and PapaParse are loaded from CDNs in `index.html`. With no internet the styling fails and the matrix never loads, with no fallback.
- **Cause:** CDN convenience with no local copies.
- **Fix:** Documented as a prerequisite (internet required, or use the Pages deployment which has the same requirement). Vendoring the libraries locally is a possible future change, not made here to avoid committing large third-party copies blindly.

---
*Last updated 2026-12-12 alongside the repository audit/fix pass (manifests, license, CI lint, templated README, fresh-clone verification). Add an entry whenever a problem costs more than 15 minutes to diagnose.*
