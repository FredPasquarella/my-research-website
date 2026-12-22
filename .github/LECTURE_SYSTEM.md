# Reusable presentation system

## Source and review

- The approved browser preview is at https://fredpasquarella.github.io/teaching-preview/central-tendency-full.html . Its 39 slides (36 instructional + 3 dividers) are the content/design reference for the native deck.
- Author lectures in `courses/elementary-statistics/lectures/`. Directory metadata defines native reveal.js, navigation, dimensions, and shared styling.
- Shared CSS and browser components live in `assets/lectures/`; lecture-specific code belongs in separate files there. Add new resources to `_quarto.yml` when needed.
- The first native deck preserves the approved preview's slide content, notes, and SVGs as raw HTML blocks. New decks should favor Markdown and LaTeX for editable instructional text and formulas, using HTML for interactive controls and graphics.
- Render using the repository's pinned Quarto version (1.11.9). Run `node --test tests/*.test.mjs`, `quarto render`, and the existing browser test with Chrome/Playwright. PR checks do not deploy. Never merge or publish without instructor approval. For phone review, use native scroll view or the standalone teaching preview.
- Native rendering is a separate validation gate; the standalone preview remains the fallback, not a second source of truth for future lectures.

## Instructional conventions

Start with learning goals and a motivating problem. Explain concepts, calculations and interpretation, then everyday applications and professional, clinical and research practice where meaningful. Pair practical application with common errors and their consequences. Connect to previous/later methods, and close with opportunities to calculate, interpret, evaluate and communicate. Preserve depth while letting classroom pacing vary. Use recurring fictional behavioral-health, clinical, treatment-study and student-wellbeing cases; never include confidential records.

## Visual conventions

16:9; navy (#183247), teal (#176b70), neutral white, muted slate. Natural descriptive titles, dark section dividers, selective fragments for worked examples and predictions, subtle branding. Avoid repetitive taglines, oversized slogans, decorative icons, and card-heavy templates. Use layout appropriate to the content. Notes include teaching purpose, suggested time, expected reasoning and misconceptions as useful; public speaker notes are not confidential.

## Components and accessibility

Use data attributes to bind controls. Scope controls to their component root and provide labels, keyboard access, reset, visible focus, text/numerical alternatives to plots, and explanatory feedback. The quiz and panel-switch patterns can be reused; the central tendency explorer and cohort chart are topic-specific and can be generalized when a second lecture needs them. No analytics or submission of student responses. Validate numeric results, no broken assets, layout including revealed states, mobile scroll mode, focus and contrast, and speaker notes. Manual assistive technology review remains required.

### Recurring cases and transfer
Revisit fictional cases only when a new method answers a materially different analytical question. Balance continuity with novel contexts, particularly in formative and applied assessments, so students practice transferring reasoning rather than memorizing a familiar example.
