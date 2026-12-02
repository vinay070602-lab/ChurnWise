from django.shortcuts import render

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .recommendations import generate_recommendations
from .serializers import CustomerPredictionSerializer
from .models import PredictionHistory
from .ml_service import predict_customer_churn


@api_view(["GET"])
def health_check(request):
    return Response({
        "status": "healthy",
        "message": "ChurnWise API is running."
    })


@api_view(["POST"])
def predict_churn(request):

    serializer = CustomerPredictionSerializer(
        data=request.data
    )

    if not serializer.is_valid():
        return Response(
            {
                "success": False,
                "errors": serializer.errors
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    customer_data = serializer.validated_data

    try:
        result = predict_customer_churn(customer_data)
        
        recommendations = generate_recommendations(
            customer_data,
            result["risk_level"]
        )

        # Save prediction to database
        history = PredictionHistory.objects.create(
            customer_data=customer_data,
            churn_prediction=result["churn_prediction"],
            churn_probability=result["churn_probability"],
            risk_level=result["risk_level"]
        )

        return Response({
            "success": True,
            "prediction_id": history.id,
            "churn_prediction": result["churn_prediction"],
            "churn_probability": result["churn_probability"],
            "risk_level": result["risk_level"],
            "threshold": result["threshold"],
            "recommendations": recommendations,
        })

    except Exception:
        return Response(
            {
                "success": False,
                "message": "Prediction could not be completed."
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(["GET"])
def prediction_history(request):

    history = PredictionHistory.objects.all()[:50]

    data = []

    for item in history:
        data.append({
            "id": item.id,
            "customer_data": item.customer_data,
            "churn_prediction": item.churn_prediction,
            "churn_probability": item.churn_probability,
            "risk_level": item.risk_level,
            "created_at": item.created_at
        })

    return Response({
        "success": True,
        "count": len(data),
        "history": data
    })