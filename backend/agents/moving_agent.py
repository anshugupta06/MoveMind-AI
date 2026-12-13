"""
Moving Agent — creates relocation checklist, timeline, and cost estimate.
"""


from agents.utils import extract_content


def run_moving_agent(state: dict, llm) -> dict:
    user = state["user_input"]
    current_city = user["current_city"]
    destination_city = user["destination_city"]
    move_in_time = user.get("move_in_time", "1 month")
    household_size = user.get("household_size", "single person")

    prompt = f"""You are a Moving Agent for relocation from {current_city} to {destination_city}.
Timeline: {move_in_time}, Household: {household_size}

Provide:
1. Pre-move checklist (6 tasks with deadlines)
2. Moving week checklist (4 tasks)
3. Post-move checklist (5 tasks)
4. Moving cost estimate (packers/movers, travel, setup) — total range ₹X-₹Y
5. Top 5 documents to carry
6. 3 key local registrations needed in {destination_city}"""

    response = llm.invoke(prompt)
    return {"moving_result": extract_content(response)}
