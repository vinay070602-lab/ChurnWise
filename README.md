
# ChurnWise — AI-Powered Customer Churn Prediction

ChurnWise is a machine learning-powered customer churn prediction application that helps businesses identify customers who are likely to discontinue their services.

The application combines a trained machine learning model with a Django REST API and a React dashboard to generate churn predictions, assess customer risk, and provide actionable customer retention recommendations.

## Features

- Customer churn prediction using Machine Learning.
- Churn probability estimation.
- Low, Medium, and High customer risk classification.
- Personalized retention recommendations.
- Interactive analytics dashboard.
- Prediction history tracking.
- REST API integration.
- Responsive React frontend.

## Technology Stack

### Machine Learning
- Python
- Pandas
- NumPy
- Scikit-learn
- Matplotlib
- Seaborn
- Joblib

### Backend
- Django
- Django REST Framework
- SQLite
- Python

### Frontend
- React
- Vite
- JavaScript
- Axios
- Recharts
- Lucide React
- CSS

## Machine Learning

### Dataset

The project uses the IBM Telco Customer Churn dataset.

- Original records: 7,043
- Records after cleaning: 7,032
- Features: 19 input features
- Target: Churn (Yes/No)

### Data Processing

- Missing value handling.
- Data type conversion.
- Duplicate investigation.
- Categorical feature encoding.
- Numerical feature scaling.
- Stratified train-test splitting.

### Models

The following models were evaluated:

- Dummy Classifier
- Logistic Regression
- Random Forest Classifier

Logistic Regression was selected as the final model based on the evaluation and threshold-tuning results.

### Model Evaluation

The selected model achieved the following results on the held-out test set using the tuned classification threshold:

| Metric    |  Score |
| --------- | -----: |
| Accuracy  | 75.48% |
| Precision | 52.79% |
| Recall    | 73.26% |
| F1-score  | 61.37% |
| ROC-AUC   | 83.59% |

The classification threshold was tuned using out-of-fold predictions on the training data.

## Project Structure

```text
ChurnWise/
│
├── backend/
│   ├── config/
│   ├── predictions/
│   ├── ml/
│   │   └── artifacts/
│   ├── tests/
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   └── services/
│   ├── package.json
│   └── index.html
│
├── notebooks/
├── data/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/vinay070602-lab/ChurnWise
cd ChurnWise
```

### 2. Backend Setup

Create and activate a virtual environment:

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
cd backend
pip install -r requirements.txt
```

Apply migrations:

```bash
python manage.py migrate
```

Start the backend:

```bash
python manage.py runserver
```

Backend API:

`http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:

`http://localhost:5173/`

## API Endpoints

| Method | Endpoint        | Description                 |
| ------ | --------------- | --------------------------- |
| GET    | `/api/health/`  | API health check            |
| POST   | `/api/predict/` | Generate churn prediction   |
| GET    | `/api/history/` | Retrieve prediction history |

## Testing

Backend automated tests:

```bash
python manage.py test predictions
```

Frontend production build:

```bash
npm run build
```

## Future Improvements

- Cloud deployment.
- Advanced model explainability.
- More machine learning models.
- Improved customer segmentation.
- Authentication and user management.
- Real-time business analytics.

## Disclaimer

Churn predictions are probabilistic estimates based on historical customer data. They should support, not replace, business judgment.

## Author

**Vinay**

AI / Machine Learning Project
