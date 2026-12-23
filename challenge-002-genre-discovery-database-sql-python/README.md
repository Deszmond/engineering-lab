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

[Open the challenge notebook](challenge.ipynb).
