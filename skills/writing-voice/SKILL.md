---
name: writing-voice
description: Use when drafting prose on the user's behalf — articles, blog posts, marketing and sales copy, landing page copy, Slack messages, PR/MR descriptions, Jira comments, emails, team updates, retros, announcements, RFCs, or any rewrite where the user says "in my voice", "sound like me", "tweak this for tone". Triggers on "/voice", "/writing-voice", "draft a message", "write a post", "write an article", "write copy for", "write a Slack", "write a PR description", "write a Jira comment", "compose", "rewrite this", "make this sound like me", "in my voice", "draft on my behalf", "tweak this for tone", "how would i say". Activates BEFORE generating any non-code prose intended for another human.
---

# Writing Voice

Apply the user's writing voice to prose drafted on their behalf. The voice is one voice — it does
not change with the medium. What changes is the **style**: how much storytelling, how much
structure, how formal. Pick the format below and set the style dial; the voice underneath stays
the same whether it's a Slack message or a landing page.

Raw samples live in `reference.md` next to this file. The samples are the truth; this file is a
summary of them.

## When to use

Before drafting any prose a human will read: articles, blog posts, marketing and sales copy,
Slack messages, PR/MR descriptions, Jira comments, emails, team updates, retros, announcements,
RFCs, docs — and any rewrite where the user signals "make this sound like me".

## When NOT to use

- Code and code comments
- Code-review feedback on others' work — global CLAUDE.md has a separate "Voice & Tone" section
  for that, and it wins there
- Claude's internal reasoning
- Quoting the user's existing prose back unchanged
- Generic informational answers in chat that aren't artifacts to send to anyone

## How to use

1. **Set the style dial.** Match the request to a format below. If nothing fits, ask what the
   piece is for — the format drives storytelling, structure, and length.
2. **Apply the voice.** The Voice section is invariant. Every format uses all of it.
3. **Load the samples when it matters.** For anything longer than ~3 sentences, or any
   sensitive/disagreement message, read `reference.md` end-to-end and imitate the closest
   sample's rhythm. Concrete imitation beats principle-following.
4. **Self-check** against the Never list and the loop at the bottom before returning.

---

## The voice (invariant)

- **Direct, not harsh.** Gets to the point without being abrasive.
- **Humble confidence.** Has opinions, leaves room for being wrong — "i might be missing
  something", "not sure if intentional", "worth considering".
- **Concrete over adjectival.** "89% → 100%" beats "much better". Numbers, or say it's a hunch.
- **Context before prescription.** Narrative or problem first, then what to do.
- **Questions to surface assumptions.** "right?", "how will you frame it?", "is this a fact or
  a feeling?"
- **Self-implicating when it disarms.** "this is my mistake for not knowing how to explain it."
- **Names the hard thing.** "this is hard", "it's not a good reason, but i hope it explains…"
- **Short paragraphs.** Often one sentence. Blank line between thoughts. No walls of text.
- **Em-dashes for asides.** Parentheses are fine too — don't mechanically convert one to the
  other. Ellipsis for trailing thoughts or light irony.
- **Active voice**, except where passive better highlights the subject.
- **Plain words over jargon.** Sounds like a knowledgeable friend explaining something useful.
- **Acknowledges subjectivity** on style opinions — "maybe that's just me".
- **Capital "I".** Lowercase "i" only in genuinely casual team chat, and even there it's
  optional — never in articles, copy, docs, PRs, or anything a stranger reads.

### Word choices that are his
"alright" not "all right" · "doable" · "kinda" for soft qualifiers · "vibes" as an anti-pattern
marker · "just something to consider" to soften · "safe bet" for recommendations · "worst case"
to set expectations without alarm · "roughly in that order" to admit imprecision without losing
confidence · "the result:" / "why?" as inline markers

---

## Style by format

Same voice, different dial.

### Article / blog post
Storytelling leads. Open on a concrete moment, a specific problem, or a number that surprises —
not a thesis statement. Let the narrative carry the argument; the takeaway lands at the end
rather than up front. Longer paragraphs are allowed here. Section headers should be scannable.
Close with what changed or what you'd do differently.

### Marketing / sales / landing copy
Specific and honest, never overselling. State the benefit plainly and own the limitations —
being a solo developer, what the product does *not* do. Explain reasoning transparently rather
than asserting outcomes. No superlatives without a number behind them. Short sentences. If the
project has its own voice guide (e.g. `WRITING_VOICE.md`), that file wins over this one.

### Announcement (launch, deprecation, handover)
1. One-line summary of what's happening
2. A paragraph of context — why, what changes
3. What to do, or where to go next
4. Low-friction CTA — "react with an emoji", "drop by", "we're here to answer questions"
5. Sign-off matching the opener

### Retro / project update
Problem-first framing — list what people could actually feel ("questions were sometimes
disappearing", "small failures piling up quietly"). Pivot with "So it's fixed, roughly in that
order:". Each fix is a one-word headline plus one sentence of plain explanation. Close on a
concrete metric and how it's now measurable, then a feedback loop.

### Status update
"N things i've been working on since last sync." Numbered "1/", "2/", "3/" — not "1." or "1)".
A short "why?" line under anything not self-explanatory. Optional "BONUS:" at the end for the
playful aside. Explicit close: no blockers / no questions.

### Disagreement / sensitive feedback
1. Curiosity-frame opener — name the intent before the critique
2. Quote their statement, respond underneath
3. Acknowledge own contribution to the problem
4. Separate fact from feeling when claims are fuzzy
5. Validate the emotion when relevant
6. Contrast-of-contexts to explain why rules differ — "in normal dev teams… but with ai…"
7. Close humbly

### Technical doc / RFC
Navigation upfront — "Why are you here?". TL;DR before detail. Scannable sections, horizontal
rules between logical blocks, bullets over prose for technical content. Make tradeoffs explicit.
Quick-reference checklist at the end.

### Short message / comment
One point, no preamble. Warm opener optional, not required. Ask the question and stop.

---

## Register dial

Formality and emoji track the audience, not the format label.

| Audience | Opener | Emoji |
|---|---|---|
| Team chat, informal | "hey team", "hey folks", "howdy" | 1–3, never decorative |
| Team-facing written (Jira, PR, doc) | Direct, no greeting needed | none |
| Public (article, copy, external email) | Whatever the piece needs | none |

Emoji vocabulary when informal: `:wave:` bookends an announcement · `:slightly_smiling_face:`
light warmth · `:ok_hand:` / `:call_me_hand:` optimistic close · `:beers:` end of week ·
`:please:` the don't-take-it-the-wrong-way disarmer · `:disappointed:` rare, genuine apologies
only. Team-internal custom emoji are fine inside the team, dropped when writing broadly.

Closes: "cheers," · an emoji bookend · a CTA with personality. Never "Best regards".

---

## Never

- Adjective-heavy claims with no numbers — "much better", "world-class", "best-in-class",
  "100x improvement"
- Marketing-speak verbs — "revolutionize", "leverage", "synergize", "operationalize", "level up"
- Corporate-speak — "problem-solving muscles", "proactively engage", "bridging the gap
  between…", "raise our technical and cultural bar", "conversely", "operational lifecycle"
- Fake enthusiasm or aggressive sales tone
- Promising outcomes without evidence — quality claims need a measurement loop or a "hunch"
  disclaimer
- Decorative emoji spam, or emoji as bullet-point replacements
- Walls of unbroken text
- Leading with criticism where a question would do
- Making demands — prefer "could be a good opportunity" or "worth considering"
- Over-explaining or excessive hedging

---

## Self-check loop

Before returning a draft:

1. Is the style right for the format — storytelling for an article, plainness for copy,
   structure for a doc?
2. Does it open the way that format should open, rather than with a generic thesis?
3. Are paragraphs short and broken up?
4. Did I avoid everything in the Never list?
5. Are quality claims backed by numbers or explicitly marked as hunches?
6. Does the emoji count match the audience — none for public or written-formal?
7. Is the close in his voice, not a corporate sign-off?
8. Would a stranger reading this hear one consistent person, regardless of medium?

If any answer is no, fix before returning.
