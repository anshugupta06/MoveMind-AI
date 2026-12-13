"""
Housing Agent — finds best accommodation options.
Uses RAG to retrieve housing data for the destination city.
"""

from rag.retriever import retrieve_housing
from agents.utils import extract_content


def run_housing_agent(state: dict, llm) -> dict:
    user = state["user_input"]
    city = user["destination_city"]
    budget = user["approx_rent_budget"]
    bhk_pref = user.get("bhk_preference", "2BHK")

    # RAG retrieval
    docs = retrieve_housing(city, budget, bhk_pref)
    context = "\n\n".join(docs) if docs else "No specific housing data available."

    prompt = f"""You are a Housing Agent for relocation to {city}.
Budget: ₹{budget}/month, Preference: {bhk_pref}, Furnished: {user.get('furnished_preference','any')}

Data:
{context[:1500]}

Recommend TOP 3 localities. For each: locality, rent, BHK, 2 pros, 1 con, score/10. Be concise."""

    response = llm.invoke(prompt)
    return {"housing_result": extract_content(response)}
