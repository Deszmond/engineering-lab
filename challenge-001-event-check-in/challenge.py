# Challenge 001 — Duplicate-proof event check-in
# Learner's original implementation; explanatory comments and demo entry point assisted by AI.

def count_attendees(check_ins):
    # Store each unique (event, attendee) pair for fast membership checks.
    seen = set()
    # Store a unique-attendee count for each event.
    res = {}

    # Check each entry
    for entry in check_ins:
        if entry not in seen:
            # entry[0] is the event; get() defaults to zero for a new event.
            res[entry[0]] = res.get(entry[0], 0) + 1
            # Record this pair so repeated scans cannot increase the count.
            seen.add(entry)

    return res


# Run the example only when executing this file directly, not when importing it for tests.
if __name__ == "__main__":
    check_ins = [
        ("Event A", "Desmond"),
        ("Event A", "James"),
        ("Event A", "Desmond"),
        ("Event B", "Sarah"),
        ("Event B", "Desmond"),
        ("Event B", "Sarah"),
        ("Event A", "Michael")
    ]
    print(count_attendees(check_ins))
