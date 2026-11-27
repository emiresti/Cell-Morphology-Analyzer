"""Unit tests for morphometry engine, SQLite history, and single/batch CSV builders."""

from __future__ import annotations

import math
import tempfile
import unittest
from dataclasses import dataclass
from pathlib import Path

from report import build_batch_cells_csv_bytes, build_batch_summary_csv_bytes, build_csv_bytes
from storage import fetch_history, init_db, save_record

try:
    import cv2
    import numpy as np
    from analyzer import analyze_cell_image, classify_morphology, compute_circularity

    HAS_CV2 = True
except ImportError:
    HAS_CV2 = False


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

    def test_single_and_batch_csv_builders(self) -> None:
        single_csv = build_csv_bytes(
            [_DummyCell(1, 120.0, 40.0, 0.94, 0.98, 1.05, 50, 60, "Regular (Healthy)")]
        ).decode("utf-8")
        self.assertIn("Cell ID,Area (px),Perimeter (px)", single_csv)
        self.assertIn("1,120.0,40.0,0.94,0.98,1.05,50,60,Regular (Healthy)", single_csv)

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


@unittest.skipUnless(HAS_CV2, "OpenCV not installed in local environment")
class TestOpenCVSegmentation(unittest.TestCase):
    def test_synthetic_gfp_fluorescence_segmentation(self) -> None:
        img = np.zeros((240, 240, 3), dtype=np.uint8)
        # Draw two bright green circular GFP cells and one elongated deformed cell
        cv2.circle(img, (60, 70), 22, (0, 255, 0), -1)
        cv2.circle(img, (170, 75), 24, (0, 240, 0), -1)
        cv2.ellipse(img, (115, 185), (58, 11), 0, 0, 360, (0, 255, 0), -1)

        summary = analyze_cell_image(img, channel="gfp", min_area_px=30.0, watershed_ratio=0.2)
        self.assertEqual(summary.total_cells, 3)
        self.assertGreaterEqual(summary.healthy_count, 2)
        self.assertGreaterEqual(summary.atypical_count, 1)
        self.assertEqual(summary.annotated_bgr.shape, img.shape)

    def test_sample_gfp_microscopy_image_detects_cells(self) -> None:
        sample = Path(__file__).resolve().parent.parent / "samples" / "hucre.jpg"
        img = cv2.imread(str(sample))
        self.assertIsNotNone(img)
        res = analyze_cell_image(img, channel="gfp", min_area_px=15.0, watershed_ratio=0.25)
        self.assertGreaterEqual(res.total_cells, 3)
        self.assertGreater(res.mean_circularity, 0.0)

    def test_invalid_channel_raises_value_error(self) -> None:
        blank = np.zeros((64, 64, 3), dtype=np.uint8)
        with self.assertRaises(ValueError):
            analyze_cell_image(blank, channel="infrared")
        self.assertAlmostEqual(compute_circularity(0, 10), 0.0)
        self.assertEqual(classify_morphology(0.9, 0.65), "Regular (Healthy)")
        self.assertEqual(classify_morphology(0.4, 0.65), "Atypical (Deformed)")


if __name__ == "__main__":
    unittest.main()
