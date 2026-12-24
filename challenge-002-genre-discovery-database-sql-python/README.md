# Challenge 002 — Genre Discovery Database [SQL & Python]

**Status:** Complete  
**Languages:** SQL, Python

## Problem

Design and implement a normalised relational database that stores countries, genres and their many-to-many associations. Retrieve associated genre names for any selected country in alphabetical order, while preserving database integrity.

The small dataset is illustrative, rather than an authoritative catalogue of genre origins.

## Approach

A three-table schema separates countries, genres and their associations. The junction table uses a composite primary key and two foreign keys. A parameterised SQL query joins the relevant tables, filters by country and sorts the genre names. Python converts the returned rows into a list of strings.

## Validation

Five acceptance tests passed: three retrieval assertions, rejection of a duplicate association, and rejection of an association with a nonexistent country. The notebook also includes an additional foreign-key check for a nonexistent genre.

## Engineering lessons

- Separate entity attributes from many-to-many relationships to avoid partial dependencies and update, insertion and deletion anomalies.
- Enforce uniqueness and referential integrity at the database level.
- Use parameterised queries rather than interpolating values into SQL.
- Let the database filter and sort data, reducing unnecessary transfer and application-side processing.
- Convert database results into the shape required by the application.

The relational design, final SQL and Python function, retrieval assertions, manual constraint-test attempts and initial engineering reasoning were provided by me. SQL and SQLite syntax guidance, query feedback, explanatory comments, an automated wrapper for the constraint tests, an additional constraint test and documentation were AI-assisted.

## Run locally

Requirements: Python 3 with its standard-library `sqlite3` module. No external database server or Python packages are required. Open a terminal in this challenge folder.

```bash
python challenge.py
python -m unittest -v
```

The first command creates a temporary SQLite database and prints the alphabetically ordered genres associated with Nigeria. The second runs the five original acceptance cases and the additional genre foreign-key test documented in the notebook.

The SQL files are also independently runnable with the optional SQLite command-line shell:

```bash
sqlite3 :memory:
```

Inside the SQLite shell, run:

```text
.read setup.sql
.read queries.sql
.quit
```

The expected query result is `Afro Gospel` followed by `Afrobeats`. The schema and sample data must be loaded before the query, on the same connection. Foreign-key enforcement is enabled by `setup.sql`.

| File | Purpose |
| --- | --- |
| [setup.sql](setup.sql) | Original three-table schema, constraints and sample data |
| [queries.sql](queries.sql) | Original example JOIN and alphabetical ordering query |
| [challenge.py](challenge.py) | Original parameterised Python retrieval function and standalone database setup |
| [test_challenge.py](test_challenge.py) | Retrieval and integrity tests |
| [challenge.ipynb](challenge.ipynb) | Original design, SQL experimentation, implementation and reflection |

**Standalone packaging:** AI extracted the existing SQL into two scripts, added a file-relative setup function and a runnable demonstration, and organised the tests with a fresh database per test. The learner's schema, inserted data, example query and executable `get_genres()` function are unchanged. The additional unknown-genre check remains explicitly attributed to AI-assisted packaging. All six standalone tests and the example SQL query were verified by the assistant.

[Open the challenge notebook](challenge.ipynb).
