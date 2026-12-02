from django.db import models


class PredictionHistory(models.Model):

    RISK_CHOICES = [
        ("Low", "Low"),
        ("Medium", "Medium"),
        ("High", "High"),
    ]

    customer_data = models.JSONField()

    churn_prediction = models.BooleanField()

    churn_probability = models.FloatField()

    risk_level = models.CharField(
        max_length=10,
        choices=RISK_CHOICES
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Prediction History"
        verbose_name_plural = "Prediction Histories"

    def __str__(self):
        result = "Churn" if self.churn_prediction else "No Churn"
        return f"{result} - {self.risk_level} Risk"