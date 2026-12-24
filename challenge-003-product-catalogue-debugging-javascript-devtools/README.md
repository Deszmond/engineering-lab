# Challenge 003 — Product Catalogue Debugging [JavaScript & DevTools]

**Status:** Complete  
**Language:** JavaScript

## Problem

Investigate a faulty product catalogue function that excludes valid free products and displays available products in the wrong price order. Correct the behaviour without mutating the input array.

## Approach

Reproduce the incorrect results in browser DevTools, inspect JavaScript truthiness and type coercion, then correct the filter predicate and numeric sorting comparator. Filtering creates a new array, so sorting that array does not reorder the original input.

## Validation

Six acceptance assertions passed, covering free products, missing prices, zero stock, ascending order, empty input and original array price-order preservation. The completed source was also independently verified using Node.js with throwing assertions.

## Complexity

For n input products and k matching products, filtering takes O(n) time and produces an O(k) array. Assuming a comparison sort taking O(k log k) time, the combined time is O(n + k log k), or O(n log n) in the worst case when k = n. The exact auxiliary space and time required by Array.sort depend on the JavaScript engine. The filtered output itself takes O(k) space, at most O(n).

## Engineering lessons

- Distinguish the business meaning of zero from a missing value.
- Use explicit checks rather than relying on truthiness.
- Understand comparator return values relative to argument positions.
- Recognise callbacks, arrow functions, method chaining and array mutation.
- Design edge-case tests that can reveal regression bugs.

I reproduced the bugs, reasoned about the comparator, iteratively corrected the function, wrote the remaining assertions after guidance on JavaScript testing, and explained the engineering trade-offs. The first assertion, syntax explanations, retrieval notes, code comments and packaging were AI-assisted. My final corrected function is preserved.

## Run

Open [challenge.js](challenge.js) in VS Code and run it with Node.js, or copy it into a browser DevTools Console you have opened on a page intended for your own testing. The notebook is a Colab-compatible documentation notebook; the JavaScript itself runs in the browser or Node.js, not the standard Colab Python kernel.

[Open the challenge notebook](challenge.ipynb).
