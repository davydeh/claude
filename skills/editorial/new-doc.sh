#!/bin/zsh
# Usage: new-doc.sh <dest-dir> — scaffolds an editorial document (template, styles, fonts).
set -e
skill="${0:A:h}"; dest="${1:?usage: new-doc.sh <dest-dir>}"
mkdir -p "$dest/fonts"
cp "$skill/template.html" "$dest/doc.html"
cp "$skill/style.css" "$dest/style.css"
cp "$skill"/fonts/* "$dest/fonts/"
[[ -f "$dest/doc.css" ]] || print "/* document-only components — tokens from style.css only */" > "$dest/doc.css"
echo "→ $dest/doc.html  (render: $skill/render.sh $dest/doc.html)"
