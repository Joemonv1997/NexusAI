from fastapi import APIRouter, HTTPException
from pydantic import BaseModel


router = APIRouter()


class SearchRequest(BaseModel):
    query: str
    top_k: int | None = None


class ChatRequest(BaseModel):
    query: str


@router.post("/search", status_code=501)
def search(_request: SearchRequest) -> None:
    raise HTTPException(
        status_code=501,
        detail="Retrieval is not implemented",
    )


@router.post("/chat", status_code=501)
def chat(_request: ChatRequest) -> None:
    raise HTTPException(
        status_code=501,
        detail="Agent execution is not implemented",
    )


@router.get("/conversations", response_model=list[dict[str, object]])
def list_conversations() -> list[dict[str, object]]:
    return []


@router.get("/runs/{run_id}")
def get_run(run_id: str) -> None:
    raise HTTPException(
        status_code=501,
        detail=f"Agent run '{run_id}' is not implemented",
    )


@router.get("/runs/{run_id}/events")
def stream_run_events(run_id: str) -> None:
    raise HTTPException(
        status_code=501,
        detail=f"Agent run events for '{run_id}' are not implemented",
    )
