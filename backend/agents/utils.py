def extract_content(response) -> str:
    """Safely extract string content from any LLM response object."""
    raw = response.content if hasattr(response, 'content') else str(response)
    if isinstance(raw, str):
        return raw
    if isinstance(raw, list):
        parts = []
        for item in raw:
            if isinstance(item, str):
                parts.append(item)
            elif isinstance(item, dict):
                parts.append(item.get('text', str(item)))
            else:
                parts.append(str(item))
        return "\n".join(parts)
    return str(raw)
