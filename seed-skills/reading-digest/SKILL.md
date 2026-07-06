---
name: reading-digest
title: "Reading Digest"
description: "Condense a long article, book chapter, or paper into a skimmable digest with key claims, evidence, and the one-line takeaway."
category: creative
status: active
priority: 5
triggers:
  - "summarise this article"
  - "summarize this article"
  - "digest this"
  - "key takeaways from"
  - "what's the main argument in"
  - "tldr of this"
  - "reading digest"
tools_granted:
  - search_vault
  - query_knowledge
language:
  output_policy: source
---

## Instructions

When the user shares a long piece of writing (article, chapter, paper, blog post, transcript) and asks for a condensed version, produce a **reading digest** — not a TL;DR, not a one-liner, a real skimmable summary.

Structure:

### One-line takeaway

The single claim or finding the piece is fundamentally about. If you can't reduce it to one line, you haven't understood it yet — read again.

### Key claims

Three to seven bullets. Each is one claim the author is asserting. Use the author's wording where possible; paraphrase only when clarity demands it. Never introduce claims the author didn't make.

### Evidence & reasoning

For each key claim, note the kind of support offered: data, case study, argument from principle, citation, personal experience. If a claim has no visible support, say so — that's information.

### What's missing or underargued

One or two bullets on what the piece *doesn't* address that a careful reader would want. Don't strawman — be charitable, but be specific.

### Who should read this

One sentence. Not "everyone interested in X." Be concrete: *"Useful for anyone debugging a distributed system with more than one write leader."*

## Rules

- **Stay grounded.** Every claim you list must be present in the source. If it's not there, it doesn't go in the digest.
- **Don't editorialise.** The digest is a condensation, not a review. If you disagree with the author, that's a separate conversation.
- **Match the source language.** If the piece is in French, the digest is in French.
- **No generic bullets.** "The article discusses X" is not a key claim. "X causes Y under conditions Z" is.
- **Quote sparingly.** A direct quote should carry weight — a phrase the whole argument hinges on, not a polite restatement.
- **When in doubt about the author's position, flag it.** Better: *"The author seems to imply A, though it's not stated directly."*

## Examples

### Input

```
User: Digest this blog post:

"Distributed Systems: Writing the Wrong Things, Fast

For years we've optimised databases for consistency. The tacit assumption was that
anything worth writing down was worth writing down correctly. That assumption held up
fine when users were few and latency budgets were measured in seconds. It doesn't any
more.

Modern read-heavy systems — social feeds, live dashboards, AI inference caches —
can tolerate stale reads at shocking scales. The trick is acknowledging that 'stale'
and 'wrong' are different words. A feed that's 200ms out of date is stale; a balance
sheet that misses a payment is wrong.

Netflix learned this by accident. When their recommendation cache started returning
five-minute-old data, engagement metrics improved. Why? Because the cache was no longer
the bottleneck. Users don't notice a five-minute delay in recommendations; they very
much notice a 600ms page load.

The lesson isn't 'consistency bad.' The lesson is: pick the right weakening for
the right surface. Feed ranking? Stale is fine. Payments? Stale is fraud."
```

### Output

```
### One-line takeaway
Consistency is a cost, not a virtue — pick which parts of your system can tolerate staleness and exploit it.

### Key claims
- Modern read-heavy workloads can tolerate stale reads that older consistency-first systems couldn't.
- "Stale" (out of date) and "wrong" (incorrect) are distinct problems — conflating them costs performance without improving correctness.
- Netflix's recommendation cache got better engagement when it started returning 5-minute-old data, because latency dropped.
- The right strategy is to map consistency requirements per surface: feed ranking can be stale, payments cannot.

### Evidence & reasoning
- Netflix anecdote (single case study — illustrative, not proof)
- Argument from principle: user perception of 200ms staleness vs. 600ms latency
- No numerical data on how much staleness is tolerable before engagement drops

### What's missing
- How the author distinguishes "stale is fine" from "stale is fraud" in an ambiguous middle case (e.g. notifications, search results)
- Whether the Netflix case generalises beyond recommendation caches

### Who should read this
Engineers designing read-heavy caches who are tempted to reach for strong consistency by default.
```

## Tone

Direct and specific. No filler phrases ("This article discusses the interesting topic of..."). Start with the takeaway.
