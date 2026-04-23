from pathlib import Path

import pandas as pd

ROOT_DIR = Path(__file__).resolve().parent
DATASET_DIR = ROOT_DIR / "dataset"


def _dataset_path(filename: str) -> Path:
    return DATASET_DIR / filename


def read_dataset(filename: str) -> pd.DataFrame:
    csv_path = _dataset_path(filename)
    if not csv_path.exists():
        raise FileNotFoundError(
            f"Dataset file not found: {csv_path}. Download the CSVs into the "
            f"'dataset' folder before running this script."
        )
    return pd.read_csv(csv_path)


def read_fake_and_true() -> tuple[pd.DataFrame, pd.DataFrame]:
    return read_dataset("Fake.csv"), read_dataset("True.csv")
