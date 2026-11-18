#!/bin/zsh
# Usage: check.sh doc.html — prints print-quality issues; exits 1 on errors.
set -e
doc="${1:A}"; dir="${doc:h}"; tmp="$dir/.check-${doc:t}"
skill="${0:A:h}"
{ sed 's#</body>##' "$doc"; print '<script>'; cat "$skill/check.js"; print '</script></body>'; } > "$tmp"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --allow-file-access-from-files --virtual-time-budget=5000 --window-size=1200,2000 \
  --dump-dom "file://$tmp" 2>/dev/null > "$tmp.dom"
set +e
python3 -I -c '
import sys, re, json, html
m = re.search(r"data-check=\"([^\"]*)\"", sys.stdin.read())
if not m: print("check: no report (script failed?)"); sys.exit(2)
r = json.loads(html.unescape(m.group(1)))
for kind, items in (("ERROR", r["errors"]), ("warn", r["warnings"])):
    for k, w, d in items: print(f"{kind:5}  {k:16} {w:40} {d}")
print("{} pages · {} errors · {} warnings".format(r["pages"], len(r["errors"]), len(r["warnings"])))
sys.exit(1 if r["errors"] else 0)' < "$tmp.dom"
rc=$?
rm -f "$tmp" "$tmp.dom"
exit $rc
