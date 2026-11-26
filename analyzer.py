"""Core computer-vision cell segmentation and morphometric quantification engine.

Supports both fluorescence microscopy (GFP/FITC, DAPI/Hoechst, RFP/Texas Red)
and brightfield/phase-contrast microscopy using OpenCV contour extraction and
distance-transform cell separation.
"""

from __future__ import annotations

import math
from dataclasses import dataclass
from typing import Dict, List, Tuple

import cv2
import numpy as np


@dataclass(frozen=True)
class CellMeasurement:
    cell_id: int
    area_px: float
    perimeter_px: float
    circularity: float
    solidity: float
    aspect_ratio: float
    centroid_x: int
    centroid_y: int
    status: str  # "Regular (Healthy)" | "Atypical (Deformed)"


@dataclass(frozen=True)
class AnalysisSummary:
    channel: str
    total_cells: int
    healthy_count: int
    atypical_count: int
    mean_area_px: float
    mean_circularity: float
    cells: List[CellMeasurement]
    annotated_bgr: np.ndarray


FLUORESCENCE_CHANNELS: Dict[str, Dict[str, object]] = {
    "gfp": {
        "label": "GFP / FITC (Green)",
        "ranges": [((35, 50, 50), (85, 255, 255))],
        "color_bgr": (0, 255, 0),
    },
    "dapi": {
        "label": "DAPI / Hoechst (Blue)",
        "ranges": [((105, 50, 50), (155, 255, 255))],
        "color_bgr": (255, 140, 0),
    },
    "rfp": {
        "label": "RFP / Texas Red (Red)",
        "ranges": [
            ((0, 50, 50), (10, 255, 255)),
            ((160, 50, 50), (180, 255, 255)),
        ],
        "color_bgr": (0, 0, 255),
    },
    "brightfield": {
        "label": "Brightfield / Edge Detection",
        "ranges": [],
        "color_bgr": (0, 220, 180),
    },
}


def compute_circularity(area: float, perimeter: float) -> float:
    """Compute isoperimetric circularity 4*pi*A / P^2 bounded to [0, 1]."""
    if area <= 0.0 or perimeter <= 0.0:
        return 0.0
    return min(1.0, (4.0 * math.pi * area) / (perimeter * perimeter))


def classify_morphology(circularity: float, threshold: float = 0.65) -> str:
    """Classify a cellular contour as Regular (Healthy) or Atypical (Deformed)."""
    return "Regular (Healthy)" if circularity >= threshold else "Atypical (Deformed)"


def _build_mask(image_bgr: np.ndarray, channel: str, watershed_ratio: float) -> np.ndarray:
    """Generate a binary cell-separation mask for the chosen imaging channel."""
    if channel == "brightfield":
        gray = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2GRAY)
        blurred = cv2.GaussianBlur(gray, (7, 7), 0)
        edges = cv2.Canny(blurred, 50, 150)
        kernel = np.ones((3, 3), np.uint8)
        return cv2.morphologyEx(edges, cv2.MORPH_CLOSE, kernel, iterations=1)

    if channel not in FLUORESCENCE_CHANNELS:
        valid = ", ".join(FLUORESCENCE_CHANNELS.keys())
        raise ValueError(f"Unknown channel '{channel}'. Valid channels: {valid}")

    hsv = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2HSV)
    mask = np.zeros(hsv.shape[:2], dtype=np.uint8)
    for lo, hi in FLUORESCENCE_CHANNELS[channel]["ranges"]:  # type: ignore[index]
        mask = cv2.bitwise_or(mask, cv2.inRange(hsv, np.array(lo), np.array(hi)))

    kernel = np.ones((3, 3), np.uint8)
    opened = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel, iterations=1)
    dist = cv2.distanceTransform(opened, cv2.DIST_L2, 5)
    max_dist = float(dist.max()) if dist.size > 0 else 0.0
    if max_dist <= 0.0:
        return opened

    _, separated = cv2.threshold(dist, watershed_ratio * max_dist, 255, cv2.THRESH_BINARY)
    return separated.astype(np.uint8)


def analyze_cell_image(
    image_bgr: np.ndarray,
    channel: str = "gfp",
    min_area_px: float = 20.0,
    watershed_ratio: float = 0.4,
    circularity_threshold: float = 0.65,
) -> AnalysisSummary:
    """Segment cells, compute quantitative morphometrics, and annotate the image."""
    mask = _build_mask(image_bgr, channel=channel, watershed_ratio=watershed_ratio)
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    annotated = image_bgr.copy()
    contour_color: Tuple[int, int, int] = FLUORESCENCE_CHANNELS[channel]["color_bgr"]  # type: ignore[assignment]

    cells: List[CellMeasurement] = []
    healthy = 0
    atypical = 0

    for contour in contours:
        area = float(cv2.contourArea(contour))
        if area < min_area_px:
            continue

        perimeter = float(cv2.arcLength(contour, True))
        circularity = compute_circularity(area, perimeter)

        hull = cv2.convexHull(contour)
        hull_area = float(cv2.contourArea(hull))
        solidity = (area / hull_area) if hull_area > 0 else 0.0

        _, _, w, h = cv2.boundingRect(contour)
        aspect_ratio = (max(w, h) / min(w, h)) if min(w, h) > 0 else 1.0

        status = classify_morphology(circularity, threshold=circularity_threshold)
        if status.startswith("Regular"):
            healthy += 1
            label_color = (0, 255, 0)
        else:
            atypical += 1
            label_color = (0, 0, 255)

        moments = cv2.moments(contour)
        if moments["m00"] != 0:
            cx = int(moments["m10"] / moments["m00"])
            cy = int(moments["m01"] / moments["m00"])
        else:
            cx, cy = 0, 0

        cell_id = len(cells) + 1
        cv2.drawContours(annotated, [contour], -1, contour_color, 2)
        cv2.putText(
            annotated,
            str(cell_id),
            (cx, cy),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.65,
            label_color,
            2,
        )

        cells.append(
            CellMeasurement(
                cell_id=cell_id,
                area_px=round(area, 2),
                perimeter_px=round(perimeter, 2),
                circularity=round(circularity, 3),
                solidity=round(solidity, 3),
                aspect_ratio=round(aspect_ratio, 3),
                centroid_x=cx,
                centroid_y=cy,
                status=status,
            )
        )

    total = len(cells)
    mean_area = round(sum(c.area_px for c in cells) / total, 2) if total else 0.0
    mean_circ = round(sum(c.circularity for c in cells) / total, 3) if total else 0.0

    return AnalysisSummary(
        channel=channel,
        total_cells=total,
        healthy_count=healthy,
        atypical_count=atypical,
        mean_area_px=mean_area,
        mean_circularity=mean_circ,
        cells=cells,
        annotated_bgr=annotated,
    )
