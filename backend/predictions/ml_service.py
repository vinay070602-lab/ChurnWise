from pathlib import Path
from functools import lru_cache

import joblib
import pandas as pd

from django.conf import settings


@lru_cache(maxsize=1)
def load_model_artifacts():
    """
    Load the trained ML pipeline and classification threshold.
    Cache them so they are not loaded for every API request.
    """

    artifact_dir = (
        Path(settings.BASE_DIR) / "ml" / "artifacts"
    )

    model_path = artifact_dir / "churn_model.joblib"
    threshold_path = artifact_dir / "threshold.joblib"

    if not model_path.exists() or not threshold_path.exists():
        raise FileNotFoundError(
            "ML model artifacts are missing."
        )

    model = joblib.load(model_path)
    threshold = joblib.load(threshold_path)

    return model, threshold


def predict_customer_churn(customer_data):
    """
    Predict customer churn using the trained pipeline.
    """

    model, threshold = load_model_artifacts()

    # Convert customer input into a DataFrame
    customer_df = pd.DataFrame([customer_data])

    # Get churn probability
    churn_probability = float(
        model.predict_proba(customer_df)[0][1]
    )

    # Apply the selected classification threshold
    churn_prediction = churn_probability >= threshold

    # Assign a business-facing risk category
    if churn_probability < 0.30:
        risk_level = "Low"

    elif churn_probability < 0.60:
        risk_level = "Medium"

    else:
        risk_level = "High"

    return {
        "churn_prediction": bool(churn_prediction),
        "churn_probability": round(churn_probability, 4),
        "risk_level": risk_level,
        "threshold": round(float(threshold), 4)
    }