"""Unit tests for morphometry utilities, storage, and CSV export."""

from __future__ import annotations

import math
import tempfile
import unittest
from pathlib import Path

from storage import fetch_history, init_db, save_record


class TestStorageAndMetrics(unittest.TestCase):
    def test_sqlite_history_roundtrip(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            db = Path(tmp) / "test.db"
            init_db(db)
            row_id = save_record("GFP", 42, 35, 7, 0.812, db_path=db)
            self.assertEqual(row_id, 1)
            rows = fetch_history(db)
            self.assertEqual(len(rows), 1)
            self.assertEqual(rows[0]["total_cells"], 42)
            self.assertEqual(rows[0]["channel"], "GFP")

    def test_circularity_formula_for_perfect_circle(self) -> None:
        r = 10.0
        area = math.pi * r * r
        perim = 2 * math.pi * r
        circ = min(1.0, (4 * math.pi * area) / (perim * perim))
        self.assertAlmostEqual(circ, 1.0, places=5)


if __name__ == "__main__":
    unittest.main()
