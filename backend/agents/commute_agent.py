"""
Commute Agent — analyzes transport options and commute feasibility.
"""

from rag.retriever import retrieve_transport
from agents.utils import extract_content


def run_commute_agent(state: dict, llm) -> dict:
    user = state["user_input"]
    city = user["destination_city"]
    workplace = user.get("workplace_or_college", "city center")
    transport_pref = user.get("transport_preference", "any")
    housing_result = state.get("housing_result", "")

    # RAG retrieval
    docs = retrieve_transport(city, workplace)
    context = "\n\n".join(docs) if docs else "No specific transport data available."

    prompt = f"""You are a Commute Agent for {city}.
Workplace: {workplace}, Transport pref: {transport_pref}

Housing localities: {housing_result[:200] if housing_result else "TBD"}
Transport data: {context[:1000]}

For each locality give: best transport mode, commute time (peak), monthly cost, Easy/Moderate/Difficult rating. 
Then recommend the best locality for commute."""

    response = llm.invoke(prompt)
    return {"commute_result": extract_content(response)}
