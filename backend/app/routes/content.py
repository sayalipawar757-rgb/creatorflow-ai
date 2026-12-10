from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from google.adk.runners import Runner
from google.adk.sessions import InMemorySessionService
from google.genai import types

from app.agent.agent import root_agent

router = APIRouter()

session_service = InMemorySessionService()

runner = Runner(
    agent=root_agent,
    app_name="creatorflow_ai",
    session_service=session_service
)


class ContentRequest(BaseModel):
    topic: str
    platform: str
    audience: str
    count: int = Field(default=5, ge=1, le=10)


@router.post("/generate-ideas")
async def generate_ideas(request: ContentRequest):

    try:
        session = await session_service.create_session(
            app_name="creatorflow_ai",
            user_id="creator"
        )

        message = types.Content(
            role="user",
            parts=[
                types.Part.from_text(
                    text=f"""
                    Generate {request.count} creative content ideas.

                    Topic: {request.topic}
                    Platform: {request.platform}
                    Audience: {request.audience}

                    Use your content generation tool.
                    Return clear, actionable ideas.
                    """
                )
            ]
        )

        response = []

        async for event in runner.run_async(
            user_id="creator",
            session_id=session.id,
            new_message=message
        ):
            if event.is_final_response() and event.content:
                for part in event.content.parts:
                    if part.text:
                        response.append(part.text)

        return {
            "success": True,
            "ideas": response
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
