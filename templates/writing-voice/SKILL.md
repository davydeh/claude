---
name: writing-voice
description: Use for the user's personal writing voice on prose not owned by a specialized content skill — chat messages, PR/MR descriptions, ticket comments, emails, team updates, retros, status updates, announcements, RFCs, disagreement/feedback messages, and general articles or blog posts. For sales, marketing, landing-page, cold-email, or SEO copy, use a specialized skill if one is installed. Triggers on "/voice", "/writing-voice", "in my voice", "sound like me", "tweak this for tone", "how would I say".
---

# Writing Voice

A taste reference for the user's own writing style: what reads as theirs versus generic AI
prose. The voice is one voice and stays the same in every medium. What changes is the
**style**: how much storytelling, how much structure, how formal. Pick the format below and set
the style dial.

Raw samples live in `reference.md` next to this file. The samples are the truth; this file is a
summary of them.

## Setup (first run only)

This file ships as a template. Slots look like `{{this}}`. While any slot remains, run setup
before doing anything else:

1. Ask the user to paste 5–10 real things they wrote and sent: chat messages, ticket comments,
   emails, a status update, a disagreement. Unedited, typos included. A mix of short and long.
2. Save them verbatim under Baseline in `reference.md`, grouped by where they came from.
3. Fill the Observations sections in `reference.md` from the samples. Quote the sample behind
   each observation.
4. Fill every `{{slot}}` in this file from those observations. Where the samples show nothing
   for a slot, ask the user rather than inventing a habit.
5. Check each bullet under "The voice" against the samples. Those bullets are defaults; rewrite
   or remove any the samples contradict, and show the user what changed.
6. Delete this Setup section.

Setup is done when `grep -c '{{' SKILL.md reference.md` returns 0 for both files and Baseline
holds at least 5 samples.

## When to use

Before drafting prose not owned by a specialized content skill: articles, blog posts, chat
messages, PR/MR descriptions, ticket comments, emails, team updates, retros, announcements,
RFCs, technical docs, and any rewrite where the user signals "make this sound like me".

## When NOT to use

- Sales, marketing, landing-page, cold-email, or SEO copy where a specialized skill is
  installed; fall back here only if none fits
- Code and code comments
- Quoting the user's existing prose back unchanged
- Informational answers in chat that aren't artifacts to send to anyone

## How to use

1. **Set the style dial.** Match the request to a format below. If nothing fits, ask what the
   piece is for. The format drives storytelling, structure, and length.
2. **Apply the voice.** The Voice section is invariant. Every format uses all of it.
3. **Load the samples when it matters.** For anything longer than ~3 sentences, or any
   sensitive/disagreement message, read `reference.md` end-to-end and imitate the closest
   sample's rhythm. Concrete imitation beats principle-following.
4. **Self-check** against the Never list and the loop at the bottom before returning.

---

## The voice

- **Direct, not harsh.** Get to the point without being abrasive.
- **Use strong verbs** when they paint a better picture or better explain the idea.
- **Humble confidence.** Have opinions, leave room for being wrong.
- **Short paragraphs.** Often one sentence. Blank line between thoughts.
- **Concrete over adjectival.** "89% → 100%" beats "much better". Numbers, or say it's a hunch.
- **Context before prescription.** Narrative or problem first, then what to do.
- **Active voice**, except where passive better highlights the subject.
- **Plain words over jargon.** Sounds like a knowledgeable friend explaining something useful.
- **State the limit, skip the virtue.** "No" beats "I'd rather be honest and say no." The tell
  is a clause about *choosing* to be candid instead of the candid content itself.
- **Assert the point directly.** The negation-then-reveal family ("It's not just X — it's Y",
  "This isn't about X. It's about Y", "Less X, more Y") borrows emphasis from a strawman. Say
  Y. If Y can't stand alone, Y is the problem.
- **Caveats go after the claim.** "X. I haven't checked Y" beats "I could be wrong, but X."

### Personal habits

- **Punctuation and capitalization:** {{dashes, parentheses, ellipses, capitalization, anything distinctive}}
- **Words and phrases the user reaches for:** {{recurring words, with the sample they came from}}
- **With other people (messages, emails):** {{how they ask, disagree, admit a mistake, soften a request}}

---

## Style by format

Same voice, different dial. Add a line to any format when the samples show a habit specific to
it.

### Article / blog post

Storytelling leads. Open on a concrete moment, a specific problem, or a number that surprises,
ahead of any thesis statement. Let the narrative carry the argument; the takeaway lands at the
end. Longer paragraphs are allowed here. Section headers should be scannable. Close with what
changed or what you'd do differently.

### Announcement (launch, deprecation, handover)

1. One-line summary of what's happening
2. A paragraph of context: why, what changes
3. What to do, or where to go next
4. Low-friction CTA
5. Sign-off matching the opener

### Retro / project update

Problem-first framing: list what people could actually feel. Then the fixes, each a one-word
headline plus one sentence of plain explanation. Close on a concrete metric and how it's now
measurable, then a feedback loop.

### Status update

Numbered items. A short "why?" line under anything not self-explanatory. Explicit close:
blockers and open questions, or that there are none.

### Disagreement / sensitive feedback

1. Name the intent before the critique
2. Quote their statement, respond underneath
3. Acknowledge own contribution to the problem
4. Separate fact from feeling when claims are fuzzy
5. Validate the emotion when relevant
6. Close humbly

### Technical doc / RFC

TL;DR before detail. Scannable sections, bullets over prose for technical content. Make
tradeoffs explicit. Quick-reference checklist at the end.

### Short message / comment

One point, no preamble. Warm opener optional. Ask the question and stop.

---

## Register dial

Formality and emoji track the audience, not the format label.

| Audience                               | Opener                     | Emoji                |
| -------------------------------------- | -------------------------- | -------------------- |
| Team chat, informal                    | {{usual informal openers}} | {{how many, if any}} |
| Team-facing written (ticket, PR, doc)  | Direct, no greeting needed | none                 |
| Public (article, copy, external email) | Whatever the piece needs   | none                 |

Emoji vocabulary when informal: {{each emoji the user uses and what it signals}}

Closes: {{usual sign-offs, and any the user would never use}}

---

## The twenty tells

Generic AI prose. Every one of these adds visible form while adding no information. Common root:
**structure and cadence substituting for content.** Single test: *if I delete this, does the
reader lose a fact?* If no, it's one of the twenty.

| Tell | Fix |
| --- | --- |
| "It's not just X — it's Y" | Assert Y alone. Covers the whole negation-reveal family. |
| Three or four em-dashes per paragraph | One per paragraph, hard cap. |
| "Let's dive in / dive deep" | Delete all runway. The first sentence is the answer. |
| Rule-of-three lists everywhere | If the third item adds nothing, cut it. Two is a valid answer. |
| Random bolded phrases | Bold = labels in a list, or a term being defined. |
| "I hope this helps!" / "Let me know if…" | Stop at the last useful sentence. |
| "Certainly! Here's…" | Start with the content's first real word. |
| Emoji bullets (✅ 🚀 💡) | Plain bullets. Emoji only per the register dial. |
| "In today's fast-paced world…" | Any opener that fits 500 other topics gets deleted. |
| Numbered-list-itis | Lists for sequence or parallel items only. Two sentences stay two sentences. |
| "That being said…" | Use "but", or reorder the two claims. |
| Stacked hedges ("it's worth noting that, arguably, in some ways") | One hedge per claim. State the strongest honest version flat. |
| "Robust / seamless / cutting-edge / holistic" | Replace with a number, a mechanism, or nothing. |
| Restating the question first | Go straight to the answer. That includes "great question". |
| "I could be wrong, but…" before a confident claim | Caveat after the claim, or not at all. |
| Tables for things that don't need tables | Table only at 3+ rows and 2+ columns of differing values. |
| "Whether you're a beginner or an expert…" | Pick one reader. Exclusion is information. |
| Metaphor stacking | One metaphor per piece, or zero. Two cancel out. |
| "Ultimately, it comes down to…" | End on the last concrete point. "Ultimately" is a delete-word. |
| Title Case Headers Everywhere | Sentence case. No header unless there are 2+ sections. Chat replies usually need zero. |

---

## Never

- Fake enthusiasm or aggressive sales tone
- Adjective-heavy claims with no numbers: "much better", "world-class", "best-in-class"
- Marketing-speak verbs: "revolutionize", "leverage", "synergize", "level up"
- Promising outcomes without evidence. Quality claims need a measurement or a "hunch"
  disclaimer
- Decorative emoji spam
- Over-explaining or excessive hedging
- {{phrases and moves the user would never write, from the samples or from asking them}}

---

## Self-check loop

Before returning a draft:

1. Is the style right for the format: storytelling for an article, plainness for copy,
   structure for a doc?
2. Does it open the way that format should open, rather than with a generic thesis?
3. Are paragraphs short and broken up?
4. Did I avoid everything in the Never list?
5. Are quality claims backed by numbers or explicitly marked as hunches?
6. Does the emoji count match the audience?
7. Is the close one the user would write?
8. Would a stranger reading this hear one consistent person, regardless of medium?
9. Did I scan for all twenty tells, especially em-dash count, rule-of-three, stray bolding,
   and the closing takeaway sentence?
10. Delete-test every sentence: if removing it loses no fact, it goes.

If any answer is no, fix before returning.
