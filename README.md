# Conversation Agent Research

Research website by Xiang Li.

**Website:** https://clsrwalker.github.io/conversation-agent-research/

The site has two reading pages: Overview and Results. The retained interview
training comparison includes measured speech gains, native-action failures and
AI-development-review limits. Earlier research records remain in the local
research workspace and source history; they are no longer public update pages.

The static files work without a model server. The private Harness Lab is a
separate application and requires the owner's private connection. This site
does not start models, run experiments or provide a live execution dashboard.

GitHub Pages publishes branch `main`, folder `/ (root)`, with `.nojekyll`.
The maintained source is `sites/conversation-agent-research/` in the research
project. Build there with `python build_site.py`, then export with
`python scripts/publication/export_github_pages.py` from the project root.
Review and push this independent checkout. The exporter does not push or delete
stale files automatically. Preserve `.git` and review removals against the
previous managed-file hashes before updating `.github-pages-export.json`.

The publication contains only the curated static output and two aggregate
downloads. Raw transcripts, prompts and individual model outputs stay local.
