"""Command-line batch runner for Cell Morphology & Fluorescence Analyzer."""

from __future__ import annotations

import argparse
from pathlib import Path

import cv2

from analyzer import FLUORESCENCE_CHANNELS, analyze_cell_image
from report import build_csv_bytes


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Analyze fluorescence or brightfield microscopy cell images from the terminal."
    )
    parser.add_argument("image", help="Path to input microscopy image (JPG/PNG/TIFF).")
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
    parser.add_argument("--out-image", default=None, help="Optional annotated output image path.")
    parser.add_argument("--out-csv", default=None, help="Optional CSV output path.")
    args = parser.parse_args()

    img = cv2.imread(args.image)
    if img is None:
        raise SystemExit(f"Error: Could not read image '{args.image}'.")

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


if __name__ == "__main__":
    raise SystemExit(main())
