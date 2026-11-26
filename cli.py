"""Command-line single-image and batch-folder runner for Cell Morphology Analyzer."""

from __future__ import annotations

import argparse
from pathlib import Path
from typing import List, Tuple

import cv2

from analyzer import FLUORESCENCE_CHANNELS, analyze_cell_image
from report import (
    build_batch_cells_csv_bytes,
    build_batch_summary_csv_bytes,
    build_csv_bytes,
)

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".bmp"}


def collect_images(target: Path) -> List[Path]:
    """Return a sorted list of image paths from a single file or directory."""
    if target.is_file():
        return [target]
    if target.is_dir():
        return sorted(
            p for p in target.iterdir() if p.is_file() and p.suffix.lower() in IMAGE_EXTENSIONS
        )
    raise FileNotFoundError(f"Input path does not exist: {target}")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Analyze a single microscopy image or an entire folder in batch mode."
    )
    parser.add_argument(
        "input_path",
        help="Path to a single microscopy image OR a folder containing multiple images.",
    )
    parser.add_argument(
        "-c",
        "--channel",
        choices=sorted(FLUORESCENCE_CHANNELS.keys()),
        default="gfp",
        help="Imaging channel (default: gfp).",
    )
    parser.add_argument("--min-area", type=float, default=20.0)
    parser.add_argument("--watershed", type=float, default=0.4)
    parser.add_argument("--circ-threshold", type=float, default=0.65)
    parser.add_argument("--out-image", default=None, help="Annotated output image path (single-file mode).")
    parser.add_argument("--out-csv", default=None, help="CSV output path (single-file mode).")
    parser.add_argument(
        "--out-dir",
        default=None,
        help="Output directory for batch mode (saves summary CSV, all-cells CSV, and annotated images).",
    )
    args = parser.parse_args()

    target = Path(args.input_path)
    images = collect_images(target)
    if not images:
        raise SystemExit(f"No supported images found in '{target}'.")

    # Single-image mode
    if target.is_file() and not args.out_dir:
        img = cv2.imread(str(images[0]))
        if img is None:
            raise SystemExit(f"Error: Could not read image '{images[0]}'.")

        res = analyze_cell_image(
            img,
            channel=args.channel,
            min_area_px=args.min_area,
            watershed_ratio=args.watershed,
            circularity_threshold=args.circ_threshold,
        )
        print(f"Channel          : {FLUORESCENCE_CHANNELS[args.channel]['label']}")
        print(f"Total Cells      : {res.total_cells}")
        print(f"Regular (Healthy): {res.healthy_count}")
        print(f"Atypical         : {res.atypical_count}")
        print(f"Mean Area (px²)  : {res.mean_area_px:.2f}")
        print(f"Mean Circularity : {res.mean_circularity:.3f}")

        if args.out_image:
            cv2.imwrite(args.out_image, res.annotated_bgr)
            print(f"Saved annotated image to {args.out_image}")
        if args.out_csv:
            Path(args.out_csv).write_bytes(build_csv_bytes(res.cells))
            print(f"Saved morphometrics CSV to {args.out_csv}")
        return 0

    # Batch folder mode
    out_dir = Path(args.out_dir) if args.out_dir else (target / "batch_results")
    ann_dir = out_dir / "annotated"
    ann_dir.mkdir(parents=True, exist_ok=True)

    summary_rows: List[dict] = []
    all_image_cells: List[Tuple[str, list]] = []

    print(f"\nBatch Processing {len(images)} image(s) — Channel: {args.channel.upper()}")
    print("=" * 74)
    print(f"{'Filename':<30} {'Total':>7} {'Healthy':>9} {'Atypical':>9} {'Mean Circ':>11}")
    print("-" * 74)

    for img_path in images:
        img = cv2.imread(str(img_path))
        if img is None:
            print(f"{img_path.name:<30} [SKIPPED: unreadable]")
            continue

        res = analyze_cell_image(
            img,
            channel=args.channel,
            min_area_px=args.min_area,
            watershed_ratio=args.watershed,
            circularity_threshold=args.circ_threshold,
        )
        cv2.imwrite(str(ann_dir / f"annotated_{img_path.name}"), res.annotated_bgr)

        summary_rows.append(
            {
                "filename": img_path.name,
                "channel": args.channel.upper(),
                "total_cells": res.total_cells,
                "healthy_count": res.healthy_count,
                "atypical_count": res.atypical_count,
                "mean_area_px": res.mean_area_px,
                "mean_circularity": res.mean_circularity,
            }
        )
        all_image_cells.append((img_path.name, res.cells))
        print(
            f"{img_path.name:<30} {res.total_cells:>7} {res.healthy_count:>9} "
            f"{res.atypical_count:>9} {res.mean_circularity:>11.3f}"
        )

    summary_path = out_dir / "summary_per_image.csv"
    details_path = out_dir / "all_cells_detailed.csv"
    summary_path.write_bytes(build_batch_summary_csv_bytes(summary_rows))
    details_path.write_bytes(build_batch_cells_csv_bytes(all_image_cells))

    print("=" * 74)
    print(f"Summary CSV     : {summary_path}")
    print(f"All-Cells CSV   : {details_path}")
    print(f"Annotated Dir   : {ann_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
