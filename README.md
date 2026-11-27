# 🔬 Cell Morphology & Fluorescence Analyzer

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-emiresti.github.io/Cell--Morphology--Analyzer-10b981?style=for-the-badge&labelColor=0b1022)](https://emiresti.github.io/Cell-Morphology-Analyzer/) [![CI](https://github.com/emiresti/Cell-Morphology-Analyzer/actions/workflows/ci.yml/badge.svg)](https://github.com/emiresti/Cell-Morphology-Analyzer/actions/workflows/ci.yml)

An automated computer-vision microscopy suite for **fluorescence (GFP/FITC, DAPI/Hoechst, RFP/Texas Red)** and **brightfield/phase-contrast** cellular image analysis—available both as an **instant zero-install browser microscopy studio** (`docs/`) and a **Python / OpenCV / Streamlit / CLI batch pipeline**.

<div align="center">

| Fluorescence Segmentation (GFP) | Brightfield Morphometric Overlay |
|---|---|
| ![Fluorescence Analysis](samples/florasan_analiz.jpg) | ![Morphology Analysis](samples/pro_analiz.jpg) |

</div>

---

## ✨ Key Capabilities

- **Live Browser Microscopy Studio (No Install Needed):** Open [emiresti.github.io/Cell-Morphology-Analyzer](https://emiresti.github.io/Cell-Morphology-Analyzer/) to run real-time pixel-level HSV fluorescence & Sobel brightfield segmentation, **Euclidean Distance-Transform Watershed cell separation**, **Heatmap / Binary Mask / Overlay** switching, **click-to-inspect single-cell morphometrics**, **Area vs. Circularity scatter plots**, and **multi-image batch CSV + printable lab PDF reports** right inside your browser (TR / EN interface).
- **Multi-Channel Microscopy Support:** Dedicated HSV thresholding for **GFP/FITC (Green)**, **DAPI/Hoechst (Blue)**, and **RFP/Texas Red (Red)** fluorescence dyes plus **Brightfield** edge & adaptive luminance segmentation.
- **Distance-Transform Cell Separation:** Separates clustered/touching cells using `distanceTransform` with interactive sensitivity calibration.
- **Quantitative Morphometrics:** Computes per-cell **Area (px²)**, **Perimeter (px)**, **Circularity** ($4\pi A / P^2$), **Solidity** (convex hull ratio), **Aspect Ratio**, and **Mean Fluorescence Intensity (RFU)** to classify **Regular (Healthy)** vs. **Atypical (Deformed)** cells.
- **Batch Folder & Multi-Image Processing:** Process entire folders of 100+ microscopy images in one command (`cli.py`), drag-and-drop multiple files in the browser studio or Streamlit (`app.py`), and export `summary_per_image.csv`, `all_cells_detailed.csv`, and annotated images.
- **Experiment History & Exports:** Local **SQLite** database (`storage.py`) in Python + browser experiment history, **CSV**, **PNG**, and **PDF** lab reports.

---

## 🗂️ Project Structure

```text
Cell-Morphology-Analyzer/
├── docs/              # Live zero-install GitHub Pages Interactive Microscopy Web Lab
├── analyzer.py        # OpenCV segmentation & quantitative morphometry engine
├── app.py             # Interactive Streamlit microscopy dashboard
├── cli.py             # Single-image & batch-folder command-line analyzer
├── storage.py         # SQLite experiment history manager
├── report.py          # CSV & in-memory PDF report generator
├── samples/           # Real brightfield & GFP fluorescence microscopy slides
├── tests/             # Unit tests for OpenCV segmentation, morphometrics & storage
└── .github/workflows/ # Automated GitHub Actions CI
```

---

## 🚀 Quick Start

```bash
git clone https://github.com/emiresti/Cell-Morphology-Analyzer.git
cd Cell-Morphology-Analyzer
pip install -r requirements.txt

# Launch the interactive Streamlit lab dashboard
streamlit run app.py
```

### Single-Image & Batch Folder CLI Usage

```bash
# Single microscopy image
python cli.py samples/issue12gfp.jpg --channel gfp --out-csv gfp_cells.csv --out-image annotated.jpg

# Entire folder of microscopy images -> summary CSV + all-cells CSV + annotated images
python cli.py samples/ --channel gfp --out-dir batch_output/
```

---

## 👤 Author
**Muhammed Emir Esti** — Molecular Biology & Genetics + Computer Programming
