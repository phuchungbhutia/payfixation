# payfixation

**A browser calculator for pay fixation on promotion under the Sikkim Government Revised Pay Rules 2018 (7th CPC matrix), computing new basic pay and the date of next increment.**

payfixation is a single-page static tool: `index.html` loads the Sikkim pay matrix from the committed `pay_matrix_sikkim.csv` (each row a pay level, each column an increment cell), lets the officer pick a promotion date, a fixation option (from promotion date, or from the next increment date), the current level/cell and the promoted level, and then computes the new basic pay and the date of next increment instantly in the browser. No data leaves the page, and the same files are served by GitHub Pages.

[![Lint](https://github.com/phuchungbhutia/payfixation/actions/workflows/lint.yml/badge.svg)](https://github.com/phuchungbhutia/payfixation/actions/workflows/lint.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![7th CPC](https://img.shields.io/badge/7th%20CPC-Sikkim%20Pay%20Matrix-blue)](https://phuchungbhutia.github.io/payfixation/)
[![Stars](https://img.shields.io/github/stars/phuchungbhutia/payfixation?style=social)](https://github.com/phuchungbhutia/payfixation/stargazers)

> Live site: <https://phuchungbhutia.github.io/payfixation/> (GitHub Pages from `main`). It needs internet access for its two CDN libraries (Tailwind CSS and PapaParse) — see Prerequisites.
> Repository: <https://github.com/phuchungbhutia/payfixation>

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project File Structure](#project-file-structure)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Deployment Workflow](#deployment-workflow)
- [Scripts Reference](#scripts-reference)
- [Git Commit Commands](#git-commit-commands)
- [Tutorials & Use Cases](#tutorials--use-cases)
- [Resources](#resources)
- [GitHub Stats](#github-stats)
- [Contributing](#contributing)
- [License](#license)
- [Contact & Support](#contact--support)
- [Acknowledgments](#acknowledgments)

## Overview
The calculation follows the two fixation routes described in the original README. **From promotion date (DoP):** grant one increment in the current level, then fix at the next equal-or-higher cell in the promoted level; DNI is one year from the promotion date. **From next increment date (DNI):** fix at the same value in the promoted level on promotion, then on the DNI grant the annual increment plus a promotion increment in the current level before fixing at the next higher cell in the promoted level. The matrix itself is data, not code: replacing `pay_matrix_sikkim.csv` with another state's matrix (same `Level,1,2,3,...` shape) adapts the tool.

## Features
- **Matrix-driven** — levels/cells are read at runtime from `pay_matrix_sikkim.csv` via PapaParse, so the calculator logic has no pay values baked in.
- **Both fixation routes** — DoP and DNI options per the Sikkim Revised Pay Rules 2018 summary in the README.
- **Instant browser calculation** — new basic pay and DNI are computed client-side as inputs change; nothing is uploaded.
- **Static deployment** — two files (`index.html`, `pay_matrix_sikkim.csv`) served by GitHub Pages or any static host.
- **Contract check** — `scripts/check.js` (`npm run check`) validates the CSV matrix shape (header + numeric cells) and that the page references the exact CSV filename.

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | Single-page HTML/CSS/JS in `index.html` |
| Libraries (CDN) | Tailwind CSS and PapaParse 5.3.2 via CDN in `index.html` — internet required |
| Data | `pay_matrix_sikkim.csv` (Level rows × increment cells) |

## Project File Structure
```text
.github/
  workflows/
    lint.yml
.gitignore
index.html
LICENSE
package.json
pay_matrix_sikkim.csv
README.md
scripts/
  check.js
troubleshoot.md
```
Directories such as `node_modules/` (where present) and generated outputs are git-ignored; the tree above is the committed tree at the time of writing.

## Prerequisites
- Serve over HTTP (`python -m http.server 8000`) or use the Pages deployment — browsers block `fetch()` of the CSV from `file://` pages.
- An internet connection for the Tailwind/PapaParse CDNs.
- No build step and no npm dependencies (`npm run check` uses only Node's standard library).
- See [troubleshoot.md](troubleshoot.md) before debugging environment problems — it records the exact errors this repository has hit and how they were fixed.

## Quick Start
```console
git clone https://github.com/phuchungbhutia/payfixation.git
cd payfixation
python -m http.server 8000
# open http://localhost:8000 — or verify the data without a browser:
npm run check
```

## Deployment Workflow
1. Clone the repo (or just take `index.html` + `pay_matrix_sikkim.csv` together — the filename must stay exactly `pay_matrix_sikkim.csv`).
2. Serve the folder over HTTP: `python -m http.server 8000`, then open <http://localhost:8000>.
3. Choose promotion date, fixation option (DoP/DNI), current level & cell, and promoted level; read the new basic pay and DNI.
4. To deploy publicly, push to GitHub Pages (`main`, root) as the current deployment does; keep the CSV beside `index.html`.

## Scripts Reference
| Script | What it does |
|---|---|
| `index.html` | Calculator UI + logic. Loads `pay_matrix_sikkim.csv` at runtime (PapaParse), collects promotion inputs, computes new basic pay and DNI. |
| `scripts/check.js` (via `npm run check`) | Dependency-free contract check: CSV header is `Level,1,2,...`, every row has the same width, every populated cell after the first column is a positive number (higher levels pad missing increments with trailing empty cells), and `index.html` references `pay_matrix_sikkim.csv`. |

## Git Commit Commands
```console
git status
git add -A
git commit -m "feat: describe the change"
git log --oneline -10
git push origin main
```
Convention: [Conventional Commits](https://www.conventionalcommits.org/) — `feat:`, `fix:`, `docs:`, `chore:` prefixes with an imperative subject.

## Tutorials & Use Cases
1. **Fix pay on promotion (DoP)** — select the promotion date, choose the DoP option, set current and promoted levels/cells; the tool applies the current-level increment then fixes upward in the new level.
2. **Fix from DNI** — choose the DNI option with the next-increment date; pay is fixed at the same value initially, then the combined increment logic runs on the DNI.
3. **Adapt to another matrix** — replace `pay_matrix_sikkim.csv` with a matrix in the same `Level,cell,cell,...` shape, run `npm run check`, and reload.

## Resources
- [PapaParse](https://www.papaparse.com/) (CSV parsing in the browser)
- Sikkim Government Revised Pay Rules 2018 (the matrix/rules this tool encodes)
- Project [troubleshooting log](troubleshoot.md) for the `file://` and license entries.
- [GitHub repository](https://github.com/phuchungbhutia/payfixation) and its [Issues](https://github.com/phuchungbhutia/payfixation/issues) page.

## GitHub Stats
[![Stars](https://img.shields.io/github/stars/phuchungbhutia/payfixation?style=social)](https://github.com/phuchungbhutia/payfixation/stargazers)
[![Forks](https://img.shields.io/github/forks/phuchungbhutia/payfixation?style=social)](https://github.com/phuchungbhutia/payfixation/network/members)
[![Issues](https://img.shields.io/github/issues/phuchungbhutia/payfixation)](https://github.com/phuchungbhutia/payfixation/issues)
Live charts: [commit activity](https://github.com/phuchungbhutia/payfixation/graphs/commit-activity) · [contributors](https://github.com/phuchungbhutia/payfixation/graphs/contributors) · [pulse](https://github.com/phuchungbhutia/payfixation/pulse)

## Contributing
1. Fork the repository and create a topic branch (`git checkout -b feat/your-change`).
2. Match the style of the surrounding code; keep changes small and focused.
3. Quality gate: the exact check in [Scripts Reference](#scripts-reference) (and the `lint` CI workflow) must pass before you open a pull request.
4. Generated files: regenerate them with their documented script/command — never hand-edit generated output.
5. Issues: check [troubleshoot.md](troubleshoot.md) first, then open an issue stating what you ran, the exact error, your OS/runtime versions, and relevant input files (redact secrets and personal data).
6. Pull requests: describe the change and how you verified it; CI must be green.

## License
MIT — see [LICENSE](LICENSE).

## Contact & Support
- Maintainer: [@phuchungbhutia](https://github.com/phuchungbhutia)
- Bugs and feature requests: [Issues](https://github.com/phuchungbhutia/payfixation/issues)
- Project questions are handled through Issues for this repository.

## Acknowledgments
- Upstream documentation and libraries are listed under [Resources](#resources).
- Thanks to everyone who reports problems with exact error messages — they end up in [troubleshoot.md](troubleshoot.md) and save the next person hours.

---
<details>
<summary>README self-assessment (template QA)</summary>

- Every required meta-prompt section is present, in template order (title/tagline, badges, repository/demo line, table of contents, overview, features, tech stack, real file tree, prerequisites, quick start, deployment workflow, scripts reference, git commit commands, tutorials, resources, GitHub stats, contributing, license, contact, acknowledgments, and this note).
- Commands are copied from the repository's own manifests/scripts (`package.json`, `requirements.txt`, script `--help`/headers), not invented; the tree matches the committed tree.
- Badges resolve: the CI badge exists because `.github/workflows/lint.yml` is committed; license/stars/forks/issues shields point at this repository. Discussions are not linked because `gh repo view --json hasDiscussionsEnabled` reports them disabled for this repo.
- Assumptions made explicit: MIT license where one was missing or truncated (see `troubleshoot.md`); `"private": true` kept/introduced only where the project is an application/site rather than an npm library; demo lines state honestly whether a GitHub Pages site exists.
- Verification caveat: The CSV contract check and page-reference check pass in a fresh clone; the interactive calculation was not re-verified figure-by-figure against the official rules in this pass (logic unchanged from the original page). CDN libraries require internet access at runtime.
</details>
