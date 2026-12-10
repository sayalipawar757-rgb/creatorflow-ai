def generate_content_ideas(
    topic: str,
    platform: str,
    audience: str,
    count: int = 5
):
    """Generate content ideas for social media creators."""

    return {
        "topic": topic,
        "platform": platform,
        "audience": audience,
        "ideas": [
            f"5 surprising facts about {topic}",
            f"Common mistakes beginners make in {topic}",
            f"How to master {topic} step by step",
            f"The future of {topic}",
            f"Things nobody tells you about {topic}"
        ][:count]
    }
