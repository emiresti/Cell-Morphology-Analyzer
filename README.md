# 🔬 Cell Morphology & Fluorescence Analyzer

An automated OpenCV & Python microscopy pipeline for **fluorescence (GFP/FITC, DAPI/Hoechst, RFP/Texas Red)** and **brightfield** cellular image analysis—providing watershed cell separation, quantitative morphometrics, SQLite experiment history, and CSV/PDF lab reports.

<div align="center">

| Fluorescence Segmentation (GFP) | Brightfield Morphometric Overlay |
|---|---|
| ![Fluorescence Analysis](samples/florasan_analiz.jpg) | ![Morphology Analysis](samples/pro_analiz.jpg) |

</div>

---

## ✨ Features

- **Multi-Channel Microscopy Support:** Dedicated HSV thresholding for **GFP/FITC (Green)**, **DAPI/Hoechst (Blue)**, and **RFP/Texas Red (Red)** fluorescence dyes plus **Brightfield** Canny edge segmentation.
- **Distance-Transform Cell Separation:** Separates clustered/touching cells using `cv2.distanceTransform` with interactive sensitivity calibration.
- **Quantitative Morphometrics:** Computes per-cell **Area (px²)**, **Perimeter (px)**, **Circularity** ($4\pi A / P^2$), **Solidity**, and **Aspect Ratio** to classify **Regular (Healthy)** vs. **Atypical (Deformed)** cells.
- **Laboratory Experiment History:** Persists every run automatically to a local **SQLite** database (`storage.py`).
- **Batch Folder & Multi-Image Processing:** Process entire folders of 100+ microscopy images in one command (CLI) or drag-and-drop multiple files in Streamlit to export `summary_per_image.csv`, `all_cells_detailed.csv`, and annotated images packaged in a single ZIP archive.
- **One-Click Exports:** Generates downloadable **CSV** datasets, **ZIP** batch bundles, and clean in-memory **PDF** laboratory reports (`report.py`).
- **Both Interactive Dashboard & CLI:** Explore visually with Streamlit (`app.py`) or automate batch pipelines from the terminal (`cli.py`).

---

## 🗂️ Project Structure

```text
Cell-Morphology-Analyzer/
├── analyzer.py        # OpenCV segmentation & quantitative morphometry engine
├── app.py             # Interactive Streamlit microscopy dashboard
├── cli.py             # Batch command-line analyzer
├── storage.py         # SQLite experiment history manager
├── report.py          # CSV & in-memory PDF report generator
├── samples/           # Sample brightfield & GFP fluorescence microscopy images
├── tests/             # Unit tests for morphometrics & storage
└── requirements.txt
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
