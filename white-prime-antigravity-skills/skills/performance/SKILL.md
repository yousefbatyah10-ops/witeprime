---
name: performance
description: Performance guardrails for premium animation-heavy websites.
---

# PERFORMANCE

## Principles
Visual richness must not come at the expense of usability.

## Images
- use responsive image sizes
- lazy-load below-the-fold images
- use modern formats when available
- avoid unnecessarily huge source files
- reserve image dimensions to prevent layout shift

## Animation
- prefer transform and opacity
- avoid layout thrashing
- use requestAnimationFrame for custom loops
- pause unnecessary effects when offscreen
- respect prefers-reduced-motion

## Code
- keep dependencies purposeful
- avoid libraries for effects that can be implemented simply
- split heavy functionality when appropriate
- remove unused code

## Quality Target
The final experience should feel smooth on a modern desktop and remain usable on mid-range mobile devices.
