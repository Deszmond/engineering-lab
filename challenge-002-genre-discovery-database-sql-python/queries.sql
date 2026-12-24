-- Run setup.sql first on the same SQLite connection.
-- Original confirmed query for Nigeria.
SELECT Genre.genre_name
FROM Genre
JOIN CountryGenre
    ON Genre.genre_id = CountryGenre.genre_id
WHERE country_id = 'NG'
ORDER BY genre_name;
