"""Unit tests for morphometry utilities, SQLite storage, and batch CSV export."""

from __future__ import annotations

import math
import tempfile
import unittest
from dataclasses import dataclass
from pathlib import Path

from report import build_batch_cells_csv_bytes, build_batch_summary_csv_bytes
from storage import fetch_history, init_db, save_record


@dataclass(frozen=True)
class _DummyCell:
    cell_id: int
    area_px: float
    perimeter_px: float
    circularity: float
    solidity: float
    aspect_ratio: float
    centroid_x: int
    centroid_y: int
    status: str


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

    def test_batch_csv_builders(self) -> None:
        summary_csv = build_batch_summary_csv_bytes(
            [
                {
                    "filename": "img1.jpg",
                    "channel": "GFP",
                    "total_cells": 20,
                    "healthy_count": 15,
                    "atypical_count": 5,
                    "mean_area_px": 140.5,
                    "mean_circularity": 0.78,
                }
            ]
        ).decode("utf-8")
        self.assertIn("img1.jpg,GFP,20,15,5,75.0,140.5,0.78", summary_csv)

        cells_csv = build_batch_cells_csv_bytes(
            [
                (
                    "img1.jpg",
                    [_DummyCell(1, 120.0, 40.0, 0.94, 0.98, 1.05, 50, 60, "Regular (Healthy)")],
                )
            ]
        ).decode("utf-8")
        self.assertIn("img1.jpg,1,120.0,40.0,0.94", cells_csv)


if __name__ == "__main__":
    unittest.main()
