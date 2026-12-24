# The three retrieval assertions were submitted by the learner.
# The first two integrity tests were manually demonstrated by the learner.
# AI-assisted exception handling, fresh-database isolation and the additional
# nonexistent-genre case reflect documented packaging assistance.

import sqlite3
import unittest
import challenge


class TestGenreDiscovery(unittest.TestCase):
    def setUp(self):
        # Give every test a fresh database with the same sample data.
        # Rebind the connection used by the original get_genres() function.
        previous_connection = challenge.conn
        challenge.conn = challenge.create_database()
        self.addCleanup(setattr, challenge, "conn", previous_connection)
        self.addCleanup(challenge.conn.close)

    def test_nigeria_genres(self):
        assert challenge.get_genres("NG") == ['Afro Gospel', 'Afrobeats']

    def test_ghana_genres(self):
        assert challenge.get_genres("GH") == ["Afrobeats"]

    def test_kenya_no_genres(self):
        assert challenge.get_genres("KE") == []

    def test_duplicate_association_rejected(self):
        with self.assertRaisesRegex(sqlite3.IntegrityError, "UNIQUE constraint failed"):
            challenge.conn.execute("""
                INSERT INTO CountryGenre (country_id, genre_id)
                VALUES ('NG', 1);
            """)

    def test_unknown_country_rejected(self):
        with self.assertRaisesRegex(sqlite3.IntegrityError, "FOREIGN KEY constraint failed"):
            challenge.conn.execute("""
                INSERT INTO CountryGenre (country_id, genre_id)
                VALUES ('XX', 1);
            """)

    def test_unknown_genre_rejected(self):
        # Additional check originally added with AI assistance.
        with self.assertRaisesRegex(sqlite3.IntegrityError, "FOREIGN KEY constraint failed"):
            challenge.conn.execute("""
                INSERT INTO CountryGenre (country_id, genre_id)
                VALUES ('NG', 999);
            """)


if __name__ == "__main__":
    unittest.main()
