---
sidebar_label: Development
---

# Development

Contributions are welcome through [issues](https://github.com/DucanhDaniel/ci-triage-bot/issues) and pull requests.

## Repository layout

| Folder | Contents | Where to edit |
|---|---|---|
| `.github/workflows/` | `triage.yml` and `fix.yml`, called by other repositories | Here |
| `examples/` | Sample files for users | Here |
| `scripts/` | Download the model and test it before a release | Here |
| `website/` | This documentation | Here |
| `src/`, `configs/`, `bundle/`, `tests/` | The bot's code and configuration | In the [research repository](https://github.com/DucanhDaniel/Hierachical_Contrastive_Learning_in_CICD_prediction), then exported here |

If your pull request changes `src/`, the maintainer copies the change to the research repository so the next export doesn't overwrite it.

## Run the tests

You need Python 3.12. The tests don't download the model or use the network.

```bash
pip install -r requirements.txt pytest
PYTHONPATH=src python -m pytest -q
```

## Edit the documentation

You need Node.js 20 or later.

```bash
cd website
npm ci
npm start                  # English
npm start -- --locale vi   # Vietnamese
```

English pages are in `website/docs/`. Vietnamese pages are in `website/i18n/vi/docusaurus-plugin-content-docs/current/`, with the same file names. Update both when you change a page. The site is rebuilt when changes reach `main`.

## Comment text

Text that the bot posts is written in Vietnamese in the code and translated in `src/project3/demo/lang.py`. The tests fail if a translation is missing.
