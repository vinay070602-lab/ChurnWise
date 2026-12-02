def generate_recommendations(customer_data, risk_level):

    recommendations = []

    # Contract recommendation
    if customer_data["Contract"] == "Month-to-month":
        recommendations.append(
            "Offer a discounted annual contract to encourage longer-term commitment."
        )

    # Customer support recommendation
    if customer_data["TechSupport"] == "No":
        recommendations.append(
            "Offer technical support assistance or a suitable support package."
        )

    # Online security recommendation
    if customer_data["OnlineSecurity"] == "No":
        recommendations.append(
            "Introduce available online security options to the customer."
        )

    # Payment recommendation
    if customer_data["PaymentMethod"] == "Electronic check":
        recommendations.append(
            "Offer automatic payment options for a more convenient billing experience."
        )

    # New customer recommendation
    if customer_data["tenure"] <= 12:
        recommendations.append(
            "Provide additional onboarding support and check in regularly."
        )

    # General high-risk recommendation
    if risk_level == "High":
        recommendations.append(
            "Prioritize a personal retention conversation to understand customer concerns."
        )

    if not recommendations:
        recommendations.append(
            "Maintain regular customer engagement and monitor satisfaction."
        )

    return recommendations[:4]