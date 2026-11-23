---
title: "Test article: Responsive grid"
summary: "A sample table and code block for checking Markdown rendering in the blog."
date: 2026-11-24
---

## A grid for cards

The grid adds columns when space allows. On a narrow screen, cards stack in one column.

| Screen | Layout |
| --- | --- |
| Narrow | One column |
| Wide | Multiple columns |

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
```
