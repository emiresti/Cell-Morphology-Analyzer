"""CSV, batch-CSV, and in-memory PDF report generation for microscopy analyses."""

from __future__ import annotations

import csv
import datetime
import io
from typing import Iterable, Sequence, Tuple


def build_csv_bytes(cells: Iterable[object]) -> bytes:
    """Serialize CellMeasurement objects for a single image to UTF-8 CSV bytes."""
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(
        [
            "Cell ID",
            "Area (px)",
            "Perimeter (px)",
            "Circularity",
            "Solidity",
            "Aspect Ratio",
            "Centroid X",
            "Centroid Y",
            "Status",
        ]
    )
    for c in cells:
        writer.writerow(
            [
                c.cell_id,
                c.area_px,
                c.perimeter_px,
                c.circularity,
                c.solidity,
                c.aspect_ratio,
                c.centroid_x,
                c.centroid_y,
                c.status,
            ]
        )
    return buf.getvalue().encode("utf-8")


def build_batch_summary_csv_bytes(rows: Sequence[dict]) -> bytes:
    """Serialize per-image batch summary dictionaries to UTF-8 CSV bytes."""
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(
        [
            "Filename",
            "Channel",
            "Total Cells",
            "Regular (Healthy)",
            "Atypical (Deformed)",
            "Healthy %",
            "Mean Area (px)",
            "Mean Circularity",
        ]
    )
    for r in rows:
        total = int(r["total_cells"])
        healthy = int(r["healthy_count"])
        pct = round((healthy / total) * 100.0, 1) if total > 0 else 0.0
        writer.writerow(
            [
                r["filename"],
                r["channel"],
                total,
                healthy,
                int(r["atypical_count"]),
                pct,
                r["mean_area_px"],
                r["mean_circularity"],
            ]
        )
    return buf.getvalue().encode("utf-8")


def build_batch_cells_csv_bytes(image_cells: Sequence[Tuple[str, Iterable[object]]]) -> bytes:
    """Serialize all detected cells across a batch of images to one UTF-8 CSV."""
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(
        [
            "Filename",
            "Cell ID",
            "Area (px)",
            "Perimeter (px)",
            "Circularity",
            "Solidity",
            "Aspect Ratio",
            "Centroid X",
            "Centroid Y",
            "Status",
        ]
    )
    for filename, cells in image_cells:
        for c in cells:
            writer.writerow(
                [
                    filename,
                    c.cell_id,
                    c.area_px,
                    c.perimeter_px,
                    c.circularity,
                    c.solidity,
                    c.aspect_ratio,
                    c.centroid_x,
                    c.centroid_y,
                    c.status,
                ]
            )
    return buf.getvalue().encode("utf-8")


def build_pdf_bytes(
    channel_label: str,
    total_cells: int,
    healthy_count: int,
    atypical_count: int,
    mean_circularity: float,
    cells: list,
) -> bytes:
    """Generate an ASCII-safe laboratory PDF summary report in memory."""
    from fpdf import FPDF

    pdf = FPDF()
    pdf.add_page()

    pdf.set_font("Helvetica", "B", 16)
    pdf.cell(0, 10, "Cell Morphology & Fluorescence Analysis Report", ln=True, align="C")
    pdf.ln(6)

    pdf.set_font("Helvetica", size=11)
    pdf.cell(0, 8, f"Date: {datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}", ln=True)
    pdf.cell(0, 8, f"Imaging Channel: {channel_label}", ln=True)
    pdf.cell(0, 8, f"Total Cells Detected: {total_cells}", ln=True)
    pdf.cell(0, 8, f"Regular (Healthy): {healthy_count}", ln=True)
    pdf.cell(0, 8, f"Atypical (Deformed): {atypical_count}", ln=True)
    pdf.cell(0, 8, f"Mean Circularity: {mean_circularity:.3f}", ln=True)
    pdf.ln(6)

    pdf.set_font("Helvetica", "B", 11)
    pdf.cell(0, 8, "Detected Cells (first 25):", ln=True)
    pdf.set_font("Helvetica", size=9)

    for c in cells[:25]:
        pdf.cell(
            0,
            6,
            (
                f"#{c.cell_id:03d} | Area: {c.area_px:7.1f} px | "
                f"Circ: {c.circularity:.3f} | Solidity: {c.solidity:.3f} | {c.status}"
            ),
            ln=True,
        )

    if len(cells) > 25:
        pdf.cell(0, 7, f"... {len(cells) - 25} additional cells exported in CSV.", ln=True)

    output = pdf.output(dest="S")
    if isinstance(output, str):
        return output.encode("latin-1")
    return bytes(output)
