"""SQLite persistence layer for cell morphology laboratory history."""

from __future__ import annotations

import datetime
import sqlite3
from contextlib import closing
from pathlib import Path
from typing import Dict, List, Union

DEFAULT_DB_PATH = Path("lab_history.db")


def init_db(db_path: Union[str, Path] = DEFAULT_DB_PATH) -> None:
    with closing(sqlite3.connect(db_path)) as conn:
        with conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS analysis_records (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    timestamp TEXT NOT NULL,
                    channel TEXT NOT NULL,
                    total_cells INTEGER NOT NULL,
                    healthy_cells INTEGER NOT NULL,
                    atypical_cells INTEGER NOT NULL,
                    mean_circularity REAL NOT NULL
                )
                """
            )


def save_record(
    channel: str,
    total_cells: int,
    healthy_cells: int,
    atypical_cells: int,
    mean_circularity: float,
    db_path: Union[str, Path] = DEFAULT_DB_PATH,
) -> int:
    init_db(db_path)
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    with closing(sqlite3.connect(db_path)) as conn:
        with conn:
            cur = conn.execute(
                """
                INSERT INTO analysis_records
                    (timestamp, channel, total_cells, healthy_cells, atypical_cells, mean_circularity)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (ts, channel, total_cells, healthy_cells, atypical_cells, mean_circularity),
            )
            return int(cur.lastrowid)


def fetch_history(db_path: Union[str, Path] = DEFAULT_DB_PATH) -> List[Dict[str, object]]:
    init_db(db_path)
    with closing(sqlite3.connect(db_path)) as conn:
        conn.row_factory = sqlite3.Row
        rows = conn.execute(
            "SELECT * FROM analysis_records ORDER BY id DESC"
        ).fetchall()
        return [dict(r) for r in rows]
