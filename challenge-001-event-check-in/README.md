# Challenge 001 — Duplicate-proof event check-in

**Status:** Complete  
**Language:** Python

## Problem

Count unique attendees for every event, without counting repeated ticket scans. The same attendee may attend multiple events.

## Approach

Track each unique (event, attendee) pair using a set. Store the attendance count for each event in a dictionary.

- Average time complexity: O(n)
- Worst-case auxiliary space: O(n)

## Validation

The notebook contains five acceptance tests covering general correctness, empty input, repeated scans, attendance across events, and distinct attendees at one event.

## Engineering lessons

In-memory deduplication solves a batch-processing problem. A relational database can additionally enforce persistent uniqueness using a composite key comprising event and attendee IDs. Keeping attendee and event details in separate relations avoids partial dependencies.

The implementation and initial complexity and composite-key reasoning were provided by me. Test-writing guidance, feedback on complexity terminology and the normalisation improvement were assisted by AI.

## Run locally

Requirements: Python 3 (standard library only). Open a terminal in this challenge folder.

```bash
python challenge.py
python -m unittest -v
```

The first command prints the sample attendance counts; the second runs the five original acceptance tests. No third-party dependencies are required.

| File | Purpose |
| --- | --- |
| [challenge.py](challenge.py) | Original submitted function and a runnable example |
| [test_challenge.py](test_challenge.py) | Five original acceptance cases, organised as named tests |
| [challenge.ipynb](challenge.ipynb) | Original problem, implementation, tests and engineering reflection |

**Standalone packaging:** AI added explanatory comments, a main guard for the demonstration, and test-runner organisation. The function's executable logic and the five test inputs and expected outputs are unchanged. All five standalone tests were verified by the assistant.

[Open the challenge notebook](challenge.ipynb).
