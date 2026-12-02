from django.urls import path

from . import views


urlpatterns = [
    path("health/", views.health_check, name="health-check"),
    path("predict/", views.predict_churn, name="predict-churn"),
    path("history/", views.prediction_history, name="prediction-history"),
]