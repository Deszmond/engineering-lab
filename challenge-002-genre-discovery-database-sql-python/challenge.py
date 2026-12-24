# Challenge 002 — Genre Discovery Database [SQL & Python]
# Original get_genres() function; AI-assisted standalone setup and comments.

import sqlite3
from pathlib import Path


# Create an in-memory SQLite database (temporary, not saved to disk).
# Resolve setup.sql relative to this file, so it works from any working directory.
def create_database():
    connection = sqlite3.connect(":memory:")
    setup_path = Path(__file__).with_name("setup.sql")

    # executescript() runs multiple statements: enable foreign keys, build tables,
    # and insert the sample data from the standalone SQL file.
    connection.executescript(setup_path.read_text(encoding="utf-8"))
    return connection


# Retain the original connection name used by the submitted function.
conn = create_database()


def get_genres(country_id):

    # The parameter placeholder (?) lets SQLite bind the country ID safely.
    # (country_id,) is a single-element tuple passed separately from the SQL.
    result = conn.execute("""
        SELECT genre_name
        FROM Genre
        JOIN CountryGenre
        ON Genre.genre_id = CountryGenre.genre_id
        WHERE country_id = ?
        ORDER BY genre_name""", (country_id,)
    ).fetchall()

    # SQLite returns a list of tuples, even when selecting just one column.
    result_list = []

    # Extract the first value in each tuple to create a list of strings.
    for genre in result:
        result_list.append(genre[0])

    return result_list

# Only run the example when executing this file directly.
if __name__ == "__main__":
    print(get_genres("NG"))
    conn.close()
