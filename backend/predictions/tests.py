from django.test import TestCase

# Create your tests here.

from rest_framework.test import APITestCase
from rest_framework import status
from predictions.models import PredictionHistory


class ChurnWiseAPITests(APITestCase):

    def setUp(self):
        self.valid_customer_data = {
            "SeniorCitizen": 0,
            "tenure": 12,
            "MonthlyCharges": 75.5,
            "TotalCharges": 906.0,
            "gender": "Female",
            "Partner": "Yes",
            "Dependents": "No",
            "PhoneService": "Yes",
            "MultipleLines": "No",
            "InternetService": "Fiber optic",
            "OnlineSecurity": "No",
            "OnlineBackup": "Yes",
            "DeviceProtection": "No",
            "TechSupport": "No",
            "StreamingTV": "Yes",
            "StreamingMovies": "Yes",
            "Contract": "Month-to-month",
            "PaperlessBilling": "Yes",
            "PaymentMethod": "Electronic check",
        }

    def test_health_check(self):
        response = self.client.get("/api/health/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["status"], "healthy")

    def test_successful_churn_prediction(self):
        response = self.client.post(
            "/api/predict/",
            self.valid_customer_data,
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data["success"])
        self.assertIn("churn_prediction", response.data)
        self.assertIn("churn_probability", response.data)
        self.assertIn("risk_level", response.data)
        self.assertIn("recommendations", response.data)
        self.assertEqual(PredictionHistory.objects.count(), 1)

    def test_invalid_customer_data(self):
        invalid_data = self.valid_customer_data.copy()
        invalid_data["Contract"] = "Lifetime"

        response = self.client.post(
            "/api/predict/",
            invalid_data,
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        self.assertEqual(PredictionHistory.objects.count(), 0)

    def test_prediction_history(self):
        self.client.post(
            "/api/predict/",
            self.valid_customer_data,
            format="json",
        )

        response = self.client.get("/api/history/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(len(response.data["history"]), 1)
