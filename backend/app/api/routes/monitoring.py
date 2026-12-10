from datetime import datetime, timezone
from threading import Lock

from fastapi import APIRouter
from pydantic import BaseModel, Field

from .documents import document_count


router = APIRouter()

_feedback: list[dict[str, object]] = []
_feedback_lock = Lock()


class FeedbackRequest(BaseModel):
    run_id: str | None = None
    rating: int = Field(ge=1, le=5)
    comment: str | None = None


@router.get("/analytics")
def analytics() -> dict[str, int]:
    with _feedback_lock:
        feedback_count = len(_feedback)
    return {
        "feedback_count": feedback_count,
        "document_count": document_count(),
    }


@router.post("/feedback", status_code=201)
def submit_feedback(request: FeedbackRequest) -> dict[str, object]:
    feedback = {
        "run_id": request.run_id,
        "rating": request.rating,
        "comment": request.comment,
        "created_at": datetime.now(timezone.utc),
    }
    with _feedback_lock:
        _feedback.append(feedback)
    return feedback
