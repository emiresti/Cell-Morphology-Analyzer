"""Streamlit dashboard for single-image and batch fluorescence/brightfield cell analysis."""

from __future__ import annotations

import io
import zipfile
from pathlib import Path

import cv2
import numpy as np
import pandas as pd
import streamlit as st
from PIL import Image

from analyzer import FLUORESCENCE_CHANNELS, analyze_cell_image
from report import (
    build_batch_cells_csv_bytes,
    build_batch_summary_csv_bytes,
    build_csv_bytes,
    build_pdf_bytes,
)
from storage import fetch_history, init_db, save_record

SAMPLES_DIR = Path(__file__).parent / "samples"

st.set_page_config(page_title="Cell Morphology Analyzer", page_icon="🔬", layout="wide")
init_db()

with st.sidebar:
    st.header("🗄️ Lab History (SQLite)")
    history = fetch_history()
    if history:
        st.dataframe(pd.DataFrame(history), use_container_width=True)
        st.caption(f"{len(history)} saved analyses in database.")
    else:
        st.info("No analyses recorded yet.")

st.title("🔬 Cell Morphology & Fluorescence Analyzer")
st.markdown(
    "Automated OpenCV microscopy pipeline for **fluorescence (GFP, DAPI, RFP)** and "
    "**brightfield** cell counting, circularity/solidity quantification, **batch folder processing**, "
    "SQLite logging, and CSV/PDF/ZIP reporting."
)

with st.expander("⚙️ Segmentation & Calibration Parameters"):
    c1, c2, c3 = st.columns(3)
    min_area = c1.slider("Min Cell Area (px²)", 5, 300, 20, 5)
    watershed = c2.slider("Distance Separation Threshold", 0.1, 0.9, 0.4, 0.05)
    circ_thresh = c3.slider("Healthy Circularity Cutoff", 0.30, 0.95, 0.65, 0.05)

col_src, col_chan = st.columns([2.2, 1])
with col_src:
    source_mode = st.radio(
        "Image Source",
        [
            "Sample Microscopy Image",
            "Upload Single Image",
            "Batch Upload (Multiple Images)",
            "Live Microscope / Webcam",
        ],
        horizontal=True,
    )
with col_chan:
    channel_key = st.selectbox(
        "Imaging Channel",
        options=list(FLUORESCENCE_CHANNELS.keys()),
        format_func=lambda k: str(FLUORESCENCE_CHANNELS[k]["label"]),
    )

if source_mode == "Batch Upload (Multiple Images)":
    batch_files = st.file_uploader(
        "Drop multiple microscopy images (JPG/PNG/TIFF) for one-click batch analysis",
        type=["jpg", "jpeg", "png", "tif", "tiff", "bmp"],
        accept_multiple_files=True,
    )
    if batch_files and st.button(f"🚀 Run Batch Analysis ({len(batch_files)} images)", type="primary"):
        summary_rows = []
        all_cells = []
        zip_buf = io.BytesIO()

        progress = st.progress(0.0)
        with zipfile.ZipFile(zip_buf, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            for idx, up in enumerate(batch_files):
                pil_img = Image.open(up).convert("RGB")
                bgr = cv2.cvtColor(np.array(pil_img), cv2.COLOR_RGB2BGR)
                res = analyze_cell_image(
                    bgr,
                    channel=channel_key,
                    min_area_px=min_area,
                    watershed_ratio=watershed,
                    circularity_threshold=circ_thresh,
                )
                summary_rows.append(
                    {
                        "filename": up.name,
                        "channel": channel_key.upper(),
                        "total_cells": res.total_cells,
                        "healthy_count": res.healthy_count,
                        "atypical_count": res.atypical_count,
                        "mean_area_px": res.mean_area_px,
                        "mean_circularity": res.mean_circularity,
                    }
                )
                all_cells.append((up.name, res.cells))

                ok, encoded = cv2.imencode(".jpg", res.annotated_bgr)
                if ok:
                    zf.writestr(f"annotated/annotated_{up.name}", encoded.tobytes())
                progress.progress((idx + 1) / len(batch_files))

            summary_csv = build_batch_summary_csv_bytes(summary_rows)
            details_csv = build_batch_cells_csv_bytes(all_cells)
            zf.writestr("summary_per_image.csv", summary_csv)
            zf.writestr("all_cells_detailed.csv", details_csv)

        df_sum = pd.DataFrame(summary_rows)
        total_all = int(df_sum["total_cells"].sum())
        healthy_all = int(df_sum["healthy_count"].sum())
        atypical_all = int(df_sum["atypical_count"].sum())

        m1, m2, m3, m4 = st.columns(4)
        m1.metric("Images Processed", len(summary_rows))
        m2.metric("Total Cells", total_all)
        m3.metric("Regular (Healthy)", healthy_all)
        m4.metric("Atypical (Deformed)", atypical_all)

        st.dataframe(df_sum, use_container_width=True)
        st.bar_chart(df_sum.set_index("filename")[["healthy_count", "atypical_count"]])

        b1, b2, b3 = st.columns(3)
        b1.download_button(
            "📦 Download Full Batch Bundle (ZIP)",
            data=zip_buf.getvalue(),
            file_name="cell_morphology_batch_results.zip",
            mime="application/zip",
            use_container_width=True,
        )
        b2.download_button(
            "📥 Per-Image Summary CSV",
            data=summary_csv,
            file_name="summary_per_image.csv",
            mime="text/csv",
            use_container_width=True,
        )
        b3.download_button(
            "📥 All-Cells Detailed CSV",
            data=details_csv,
            file_name="all_cells_detailed.csv",
            mime="text/csv",
            use_container_width=True,
        )
else:
    pil_image = None
    if source_mode == "Sample Microscopy Image":
        available = sorted(SAMPLES_DIR.glob("*.jpg")) if SAMPLES_DIR.exists() else []
        if available:
            chosen = st.selectbox("Built-in Sample", available, format_func=lambda p: p.name)
            pil_image = Image.open(chosen).convert("RGB")
        else:
            st.warning("No built-in samples found in samples/.")
    elif source_mode == "Upload Single Image":
        uploaded = st.file_uploader("Upload microscopy image", type=["jpg", "jpeg", "png", "tif", "tiff"])
        if uploaded is not None:
            pil_image = Image.open(uploaded).convert("RGB")
    else:
        cam = st.camera_input("Capture image from camera or microscope feed")
        if cam is not None:
            pil_image = Image.open(cam).convert("RGB")

    if pil_image is not None and st.button("🚀 Run Morphometric Analysis", type="primary"):
        img_bgr = cv2.cvtColor(np.array(pil_image), cv2.COLOR_RGB2BGR)
        result = analyze_cell_image(
            img_bgr,
            channel=channel_key,
            min_area_px=min_area,
            watershed_ratio=watershed,
            circularity_threshold=circ_thresh,
        )

        if result.total_cells > 0:
            save_record(
                channel=channel_key.upper(),
                total_cells=result.total_cells,
                healthy_cells=result.healthy_count,
                atypical_cells=result.atypical_count,
                mean_circularity=result.mean_circularity,
            )

        m1, m2, m3, m4 = st.columns(4)
        m1.metric("Total Cells", result.total_cells)
        m2.metric("Regular (Healthy)", result.healthy_count)
        m3.metric("Atypical (Deformed)", result.atypical_count)
        m4.metric("Mean Circularity", f"{result.mean_circularity:.3f}")

        v1, v2 = st.columns(2)
        v1.image(pil_image, caption="Original Microscopy Image", use_container_width=True)
        v2.image(
            cv2.cvtColor(result.annotated_bgr, cv2.COLOR_BGR2RGB),
            caption="Segmented Cells (Green ID = Regular, Red ID = Atypical)",
            use_container_width=True,
        )

        if result.cells:
            df = pd.DataFrame([c.__dict__ for c in result.cells])
            t_col, g_col = st.columns([1.2, 1.5])
            with t_col:
                st.dataframe(df, use_container_width=True)
                b1, b2 = st.columns(2)
                b1.download_button(
                    "📥 Download CSV",
                    data=build_csv_bytes(result.cells),
                    file_name="cell_morphology_report.csv",
                    mime="text/csv",
                    use_container_width=True,
                )
                b2.download_button(
                    "📄 Download PDF",
                    data=build_pdf_bytes(
                        str(FLUORESCENCE_CHANNELS[channel_key]["label"]),
                        result.total_cells,
                        result.healthy_count,
                        result.atypical_count,
                        result.mean_circularity,
                        result.cells,
                    ),
                    file_name="cell_morphology_report.pdf",
                    mime="application/pdf",
                    use_container_width=True,
                )
            with g_col:
                st.bar_chart(df.set_index("cell_id")[["area_px"]])
