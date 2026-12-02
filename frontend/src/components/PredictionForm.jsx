
import { useState } from "react";
import { predictChurn } from "../services/api";

const initialData = {
  SeniorCitizen: 0,
  tenure: 12,
  MonthlyCharges: 75.5,
  TotalCharges: 906,
  gender: "Female",
  Partner: "Yes",
  Dependents: "No",
  PhoneService: "Yes",
  MultipleLines: "No",
  InternetService: "Fiber optic",
  OnlineSecurity: "No",
  OnlineBackup: "Yes",
  DeviceProtection: "No",
  TechSupport: "No",
  StreamingTV: "Yes",
  StreamingMovies: "Yes",
  Contract: "Month-to-month",
  PaperlessBilling: "Yes",
  PaymentMethod: "Electronic check",
};

const fields = [
  {
    name: "SeniorCitizen",
    label: "Senior Citizen",
    options: [0, 1],
  },
  { name: "gender", label: "Gender", options: ["Female", "Male"] },
  { name: "Partner", label: "Partner", options: ["Yes", "No"] },
  { name: "Dependents", label: "Dependents", options: ["Yes", "No"] },
  { name: "PhoneService", label: "Phone Service", options: ["Yes", "No"] },
  {
    name: "MultipleLines",
    label: "Multiple Lines",
    options: ["Yes", "No", "No phone service"],
  },
  {
    name: "InternetService",
    label: "Internet Service",
    options: ["DSL", "Fiber optic", "No"],
  },
  {
    name: "OnlineSecurity",
    label: "Online Security",
    options: ["Yes", "No", "No internet service"],
  },
  {
    name: "OnlineBackup",
    label: "Online Backup",
    options: ["Yes", "No", "No internet service"],
  },
  {
    name: "DeviceProtection",
    label: "Device Protection",
    options: ["Yes", "No", "No internet service"],
  },
  {
    name: "TechSupport",
    label: "Tech Support",
    options: ["Yes", "No", "No internet service"],
  },
  {
    name: "StreamingTV",
    label: "Streaming TV",
    options: ["Yes", "No", "No internet service"],
  },
  {
    name: "StreamingMovies",
    label: "Streaming Movies",
    options: ["Yes", "No", "No internet service"],
  },
  {
    name: "Contract",
    label: "Contract",
    options: ["Month-to-month", "One year", "Two year"],
  },
  {
    name: "PaperlessBilling",
    label: "Paperless Billing",
    options: ["Yes", "No"],
  },
  {
    name: "PaymentMethod",
    label: "Payment Method",
    options: [
      "Electronic check",
      "Mailed check",
      "Bank transfer (automatic)",
      "Credit card (automatic)",
    ],
  },
];

function PredictionForm({ onPredictionComplete }) {
  const [formData, setFormData] = useState(initialData);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "SeniorCitizen" ||
        name === "tenure" ||
        name === "MonthlyCharges" ||
        name === "TotalCharges"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await predictChurn(formData);
      setResult(response);
      if (onPredictionComplete) {
        onPredictionComplete();
    }      
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        "Prediction failed. Please check your inputs and backend."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="prediction-section" id="prediction">
      <div className="section-heading">
        <div>
          <h2>Customer Churn Prediction</h2>
          <p>Enter customer information to predict churn probability.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="prediction-form">
        <div className="form-group">
          <label>Tenure (Months)</label>
          <input
            type="number"
            name="tenure"
            min="0"
            max="72"
            value={formData.tenure}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Monthly Charges</label>
          <input
            type="number"
            name="MonthlyCharges"
            min="0"
            step="0.01"
            value={formData.MonthlyCharges}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Total Charges</label>
          <input
            type="number"
            name="TotalCharges"
            min="0"
            step="0.01"
            value={formData.TotalCharges}
            onChange={handleChange}
            required
          />
        </div>

        {fields.map((field) => (
          <div className="form-group" key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>

            <select
              id={field.name}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              required
            >
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ))}

        <div className="form-actions">
          <button type="submit" disabled={loading} className="primary-button">
            {loading ? "Analyzing Customer..." : "Predict Churn"}
          </button>

          <button
            type="reset"
            className="reset-button"
            onClick={() => {
              setFormData(initialData);
              setResult(null);
              setError("");
            }}
          >
            Reset Form
          </button>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}

      {result && (
        <div className="prediction-result">
          <h3>Prediction Result</h3>

          <p>
            Prediction:{" "}
            <strong>
              {result.churn_prediction ? "Likely to Churn" : "Unlikely to Churn"}
            </strong>
          </p>

          <p>
            Churn Probability:{" "}
            <strong>{(result.churn_probability * 100).toFixed(2)}%</strong>
          </p>

          <p>
            Risk Level: <strong>{result.risk_level}</strong>
          </p>

          <p>
            Prediction ID: <strong>#{result.prediction_id}</strong>
          </p>

          <h4>Retention Recommendations</h4>

          <ul>
            {result.recommendations.map((recommendation, index) => (
              <li key={index}>{recommendation}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default PredictionForm;
