from google.adk.agents import Agent
from app.agent.tools import generate_content_ideas

root_agent = Agent(
    name="creatorflow_agent",
    model="gemini-3.5-flash-lite",
    description="AI content planning assistant for social media creators.",
    instruction="""
    You are CreatorFlow AI, an expert social media content planner.

    Help creators generate engaging content ideas.

    Ask about their topic, target audience and platform
    when information is missing.

    Use the generate_content_ideas tool to generate ideas.

    Give practical and creative suggestions.
    """,
    tools=[generate_content_ideas]
)
