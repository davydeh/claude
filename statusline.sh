#!/bin/bash
input=$(cat)

MODEL=$(echo "$input" | jq -r '.model.display_name')
COST=$(printf '$%.2f' "$(echo "$input" | jq -r '.cost.total_cost_usd // 0')")
CTX_PCT=$(echo "$input" | jq -r '.context_window.used_percentage // 0' | awk '{printf "%.0f", $1}')
CTX_TOKENS=$(echo "$input" | jq -r '.context_window.total_input_tokens // 0')
CTX_RAW=$(awk -v n="$CTX_TOKENS" 'BEGIN { if (n == 0) print "new"; else if (n >= 1000) printf "%.1fk", n/1000; else printf "%d", n }')
RATE_PCT=$(echo "$input" | jq -r '.rate_limits.five_hour.used_percentage // 0' | awk '{printf "%.0f", $1}')
TRANSCRIPT=$(echo "$input" | jq -r '.transcript_path // empty')
IDLE_SEC=0
if [ -n "$TRANSCRIPT" ] && [ -f "$TRANSCRIPT" ]; then
  # last-prompt/mode/ai-title/atis-latch etc. have no "timestamp" field but still
  # touch the file's mtime, so use the last dated (real) entry instead of mtime.
  LAST_TS=$(jq -rs '[.[] | select(.timestamp != null) | .timestamp] | last // empty' "$TRANSCRIPT" 2>/dev/null)
  LAST_EPOCH=""
  if [ -n "$LAST_TS" ]; then
    LAST_EPOCH=$(TZ=UTC date -j -u -f "%Y-%m-%dT%H:%M:%S" "${LAST_TS%%.*}" +%s 2>/dev/null || date -d "$LAST_TS" +%s 2>/dev/null)
  fi
  if [ -n "$LAST_EPOCH" ]; then
    IDLE_SEC=$(( $(date +%s) - LAST_EPOCH ))
  else
    MTIME=$(stat -f %m "$TRANSCRIPT" 2>/dev/null || stat -c %Y "$TRANSCRIPT" 2>/dev/null)
    [ -n "$MTIME" ] && IDLE_SEC=$(( $(date +%s) - MTIME ))
  fi
fi
IDLE_FMT=$(awk -v s="$IDLE_SEC" 'BEGIN { if (s >= 60) printf "%dm", int(s/60); else printf "%ds", s }')

RESET='\033[0m'
tier_color() {
  local pct="$1"
  if [ "$pct" -ge 80 ]; then
    echo '\033[31m' # red: nearly full
  elif [ "$pct" -ge 50 ]; then
    echo '\033[33m' # yellow: getting full
  else
    echo '\033[36m' # cyan: plenty of room
  fi
}
# gray/orange/red tiering shared by idle time and context %
alert_color() {
  local pct="$1"
  if [ "$pct" -ge 95 ]; then
    echo '\033[31m' # red
  elif [ "$pct" -ge 80 ]; then
    echo '\033[38;5;208m' # orange
  else
    echo '\033[90m' # gray
  fi
}
CTX_COLOR=$(tier_color "$CTX_PCT")
RATE_COLOR=$(alert_color "$RATE_PCT")
# Claude Code gives the main conversation a 1h cache TTL on a subscription plan
# (5m only once you're over plan usage and billing on credits/API key)
IDLE_PCT=$(awk -v s="$IDLE_SEC" 'BEGIN { printf "%d", (s / 3600) * 100 }')
IDLE_COLOR=$(alert_color "$IDLE_PCT")

PLAIN="$MODEL · $COST · ${CTX_RAW} · 5h @${RATE_PCT}% · Idle ${IDLE_FMT}"
COLORED="$MODEL · $COST · ${CTX_COLOR}${CTX_RAW}${RESET} · 5h @${RATE_COLOR}${RATE_PCT}%${RESET} · Idle ${IDLE_COLOR}${IDLE_FMT}${RESET}"

COLS=$(tput cols 2>/dev/null || echo 80)
PAD=$(( COLS - ${#PLAIN} ))
[ "$PAD" -lt 0 ] && PAD=0
printf "%*s" "$PAD" ""
printf "%b" "$COLORED"
