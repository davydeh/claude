---
name: editorial
description: Editorial print design for PDFs and printable pages — workbooks, worksheets, handouts, guides, checklists, posters. Newsreader + handwritten Nanum Pen Script on warm paper, navy ink, coral/cobalt/saffron tones, A4 via headless Chrome. Use for "make this a PDF", "printable", "editorial style", or any document meant to be printed or filled in by hand.
---

# Editorial

A personal-website design language, set for print: Newsreader for everything typeset, Nanum Pen Script for short handwritten asides, navy ink on warm paper, one tone per document part. Pages are HTML in `.page` sections (A4), printed to PDF by Chrome, then checked by `check.sh`.

The standard is **typeset**: every page looks set by a careful human. That means four things, and `check.sh` measures each:

- **No orphans.** No paragraph, label or cell ends with one word alone on its last line. No eyebrow wraps.
- **Crisp.** Every mark is a vector: borders, solid fills, SVG. Writing lines are real elements with borders.
- **Few styles.** Only the seven type styles below, at their token sizes. A block uses at most three of them plus one hand note.
- **Even spacing.** Every gap comes from the spacing scale. Related things sit close together and groups sit further apart. Pages are full, not top-heavy.

## Steps

1. **Scaffold.** `~/.claude/skills/editorial/new-doc.sh <dest-dir>` copies `template.html`, `style.css`, `fonts/` and an empty `doc.css` into the destination. For a document of more than ~5 pages, or one with repeated structures, generate the HTML from a small script (`build.py`). The worked example below shows how.
2. **Compose.** Build pages from the components in `template.html`. Put document-only components in `doc.css`, using tokens only. Give each part of the document one tone class. Make the last writing area on each page `.grow`, so the page fills to the bottom.
3. **Render and check.** Run `~/.claude/skills/editorial/render.sh doc.html [out.pdf]`. It prints the PDF and then runs `check.sh`. Fix every ERROR and every warning, and re-run until the report reads `0 errors · 0 warnings`. Shorter copy or a wider column usually fixes an orphan. Changing a row count or a `.grow` usually fixes overflow or a loose page.
4. **Look.** Run `pdftoppm -r 50 -png out.pdf /tmp/pages/p` and view every page image. The checker can't judge balance, overlap with decorative shapes, or whether a page reads well. This step is done when you've seen every page and each one would pass for professionally typeset.

## Type styles (the complete set)

| Class | Size token | Use |
|---|---|---|
| `.display` | `--t-display` 72pt, 300 | Cover and part-opener titles |
| `.numeral` | `--t-numeral` 40pt, 300, tone | Exercise and section numbers, big counters |
| `.title` / `h2` | `--t-title` 26pt, 500 | Page titles |
| `.head` / `h3` | `--t-head` 14pt, 500 | Block and card titles, pull quotes |
| body, `.label` (600), `.lede` (italic, ink-2) | `--t-body` 10.5pt | Text, prompts, instructions |
| `.eyebrow` | `--t-small` 7.5pt, uppercase, tracked, nowrap | Meta, runners, column headers, sources |
| `.hand` | `--t-hand` 15pt Nanum Pen Script, tone | Short asides: minimum versions, tear-here, nudges |

- Emphasis inside running text is italic, or `<b>` in ink colour at the start of a list item. Coloured bold letters inside sentences add a style, so write the words out instead.
- Keep each hand note to one short line, and use at most one per block.
- SVG text sits in a viewBox whose units equal CSS px, so `font-size: var(--t-…)` holds.

## Spacing

Scale: `--s-1` 1.5 · `--s-2` 2.5 · `--s-3` 4 · `--s-4` 6 · `--s-5` 9 · `--s-6` 14 · `--s-7` 22 (mm). `--line` 9mm is the writing-line pitch, and `--page-x` 16mm is the side margin.

- **Within** a group (label → its lines, eyebrow → title): `--s-1`/`--s-2`.
- **Between** blocks on a page (`.content` gap, columns): `--s-4`.
- **Between** major groups, or on a sparse page: `--s-5`.
- Count writing space in whole rows: `lines(n)` in a build script, or `<div class="lines" data-rows="n">` in hand-written HTML (the template's script expands it).
- A page with more than 25mm empty at the bottom is loose. Give the extra height to a `.grow` area, or pin the last block down with `margin-top: auto`.

## Colour

Tokens only, all solid hex: `--paper`, `--paper-2`, `--ink`, `--ink-2`, `--ink-3`, `--rule`, `--rule-2`, `--navy`. Tones `.tone-coral`, `.tone-cobalt`, `.tone-saffron` and `.tone-ink` each set `--c` (shapes), `--c-ink` (text), `--c-tint` (panels) and `--c-rule` (lines on panels). For a new tone, define the same four as solid hex. Opacity, rgba, gradients, shadows and filters show up in the PDF as soft or rasterised marks, which is why every colour here is solid.

## Components (markup in `template.html`)

The components are: `.page` shell (runner, content, folio), dark `.cover`, part `.opener` (shape variants circle, `.quarter`, `.tile`), `.ex-head` (numeral, eyebrow, title, lede), `.field` + `.lines`, `.grow`, `.cols-2`/`.cols-3`, `.rows` ruled tables (`--cols`), `.panel`, `.pull` quote, `.fill` inline blank, `.checks` + `.box`, `.cutline` tear-off, `.cutouts` cut-out cards, `.toc`, `.sources`.

## Generated documents

For long documents, a `build.py` holds helpers (`lines(n)`, `field(label, rows, grow)`, `head(num, title, lede)`) and one function per page. It numbers the pages before rendering, so cross-references ("see page 24") stay correct, and writes `doc.html`. Then it calls `render.sh`.

## Fit

This design suits documents that are read on paper or filled in by hand. For data-dense dashboards, a brand's own design system, or a plain README, use the tool native to that job.
