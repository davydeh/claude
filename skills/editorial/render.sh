#!/bin/zsh
# Usage: render.sh doc.html [out.pdf] — prints to PDF with headless Chrome, then runs check.sh.
set -e
doc="${1:A}"; out="${2:-${doc:r}.pdf}"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --no-pdf-header-footer --allow-file-access-from-files --virtual-time-budget=5000 \
  --print-to-pdf="${out:A}" "file://$doc" 2>/dev/null
echo "→ ${out:A}"
"${0:A:h}/check.sh" "$doc"
