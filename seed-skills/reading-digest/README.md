# Reading Digest (AgntSpace skill)

A community skill that teaches AgntSpace to condense a long read into a real digest — takeaway, key claims, evidence, gaps — without editorialising or fabricating content.

## What it does

Given an article, chapter, paper, or long blog post, produces a structured digest in five sections:

1. One-line takeaway
2. Key claims (3–7 bullets)
3. Evidence & reasoning
4. What's missing or underargued
5. Who should read this

## Why

Most "summaries" produced by LLMs either over-generalise (*"The article discusses important topics in X"*) or hallucinate claims the author didn't make. This skill enforces both grounding (every claim present in the source) and specificity (no generic bullets).

## Install

From the AgntSpace Skills Library once merged:

```
Settings → Skills → Install "Reading Digest"
```

Or manually:

```bash
cd <your-vault>/agntspace/system/skills/creative
git clone https://github.com/<your-fork>/reading-digest.git
```

## Triggers

- "summarise this article" / "summarize this article"
- "digest this"
- "key takeaways from"
- "what's the main argument in"
- "tldr of this"
- "reading digest"

## Language

Output matches the source language. Proper nouns stay in their original form.

## Licence

MIT.

## Bugs / feedback

Open an issue in this repo.
