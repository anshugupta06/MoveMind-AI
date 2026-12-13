"""
Budget Agent — computes full monthly expense breakdown and checks feasibility.
"""

from rag.retriever import retrieve_city_profile
from agents.utils import extract_content


def run_budget_agent(state: dict, llm) -> dict:
    user = state["user_input"]
    city = user["destination_city"]
    total_monthly_budget = user["total_monthly_budget"]
    approx_rent = user["approx_rent_budget"]

    # RAG retrieval
    docs = retrieve_city_profile(city)
    context = "\n\n".join(docs) if docs else "No specific city cost data available."

    housing_result = state.get("housing_result", "")
    commute_result = state.get("commute_result", "")

    prompt = f"""You are a Budget Agent for relocation to {city}.
Total monthly budget: ₹{total_monthly_budget}, Rent budget: ₹{approx_rent}/month

City data: {context[:800]}

Create a monthly budget table (Rent, Groceries, Utilities, Commute, Food, Entertainment, Misc, TOTAL).
State: fits ₹{total_monthly_budget}? YES/NO. Budget score: X/10. Savings potential: ₹X/month."""

    response = llm.invoke(prompt)
    raw = response.content if hasattr(response, 'content') else str(response)
    content = raw if isinstance(raw, str) else " ".join(str(p) for p in raw)

    # Simple budget check flag
    fits_budget = "fits" in content.lower() or "within budget" in content.lower() or "yes" in content.lower()

    return {
        "budget_result": content,
        "budget_feasible": fits_budget
    }
