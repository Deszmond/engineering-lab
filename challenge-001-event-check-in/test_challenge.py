# Original coached acceptance assertions; AI-assisted unittest organisation.
import unittest

from challenge import count_attendees


class TestCountAttendees(unittest.TestCase):

    def test_original_example(self):
        # Test 1: Original example
        check_ins = [
            ("Event A", "Desmond"),
            ("Event A", "James"),
            ("Event A", "Desmond"),
            ("Event B", "Sarah"),
            ("Event B", "Desmond"),
            ("Event B", "Sarah"),
            ("Event A", "Michael")
        ]
        assert count_attendees(check_ins) == {"Event A": 3, "Event B": 2}

    def test_empty_input(self):
        # Test 2: Empty input
        assert count_attendees([]) == {}

    def test_repeated_scan(self):
        # Test 3: Same attendee scans 100 times
        check_ins = [("Event A", "Desmond")] * 100
        assert count_attendees(check_ins) == {"Event A": 1}

    def test_attends_multiple_events(self):
        # Test 4: Same attendee attends different events
        check_ins = [
            ("Event A", "Desmond"),
            ("Event B", "Desmond"),
            ("Event C", "Desmond")
        ]
        assert count_attendees(check_ins) == {
            "Event A": 1,
            "Event B": 1,
            "Event C": 1
        }

    def test_distinct_attendees(self):
        # Test 5: Different attendees attend the same event
        check_ins = [
            ("Event A", "Desmond"),
            ("Event A", "James"),
            ("Event A", "Sarah")
        ]
        assert count_attendees(check_ins) == {"Event A": 3}


if __name__ == "__main__":
    unittest.main()
