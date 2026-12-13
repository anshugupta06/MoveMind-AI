"""
Essential Services Agent — evaluates nearby hospitals, schools, groceries, etc.
"""

from rag.retriever import retrieve_services, retrieve_city_profile
from agents.utils import extract_content


def run_services_agent(state: dict, llm) -> dict:
    user = state["user_input"]
    city = user["destination_city"]
    required_facilities = user.get("required_facilities", [])
    housing_result = state.get("housing_result", "")

    # Try to extract top locality from housing result for targeted retrieval
    # RAG retrieval — broad city-level
    docs = retrieve_services(city)
    city_docs = retrieve_city_profile(city)
    context = "\n\n".join(docs + city_docs) if (docs or city_docs) else "No specific services data available."

    facilities_str = ", ".join(required_facilities) if required_facilities else "hospitals, schools, grocery stores"

    prompt = f"""You are an Essential Services Agent for {city}.
Required: {facilities_str}

Data: {context[:1200]}

For top localities rate: hospitals (nearest, quality), groceries, schools, safety score/10, liveability score/10.
Recommend best locality for daily needs."""

    response = llm.invoke(prompt)
    return {"services_result": extract_content(response)}
