-- Challenge 002 — Genre Discovery Database [SQL & Python]
-- Accepted learner schema and sample data, extracted from the notebook.
-- Enable foreign keys for this connection before creating and populating tables.
PRAGMA foreign_keys = ON;

-- Store each country once. Country IDs are letters, not integers.
CREATE TABLE Country (
    country_id TEXT PRIMARY KEY NOT NULL,
    country_name TEXT NOT NULL
);

-- Store each genre once.
CREATE TABLE Genre (
    genre_id INTEGER PRIMARY KEY NOT NULL,
    genre_name TEXT NOT NULL
);

-- Resolve the many-to-many relationship between country and genre.
CREATE TABLE CountryGenre (
    country_id TEXT NOT NULL,
    genre_id INTEGER NOT NULL,
    -- Both IDs must reference existing records in the parent tables.
    FOREIGN KEY (country_id) REFERENCES Country(country_id),
    FOREIGN KEY (genre_id) REFERENCES Genre(genre_id),
    -- A country-genre pair must be unique.
    PRIMARY KEY (country_id, genre_id)
);

-- Insert parent rows before junction-table associations.
INSERT INTO Country (country_id, country_name)
VALUES
    ('NG', 'Nigeria'),
    ('GH', 'Ghana'),
    ('GB', 'United Kingdom'),
    ('ZA', 'South Africa'),
    ('KE', 'Kenya');

INSERT INTO Genre (genre_id, genre_name)
VALUES
    (1, 'Afrobeats'),
    (2, 'Afro Gospel'),
    (3, 'Amapiano');

-- Only IDs are stored here, not repeated names.
INSERT INTO CountryGenre (country_id, genre_id)
VALUES
    ('NG', 1),
    ('GH', 1),
    ('NG', 2),
    ('GB', 2),
    ('ZA', 3);
