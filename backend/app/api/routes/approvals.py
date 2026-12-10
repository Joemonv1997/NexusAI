from fastapi import APIRouter


router = APIRouter()


@router.get("")
def list_pending_approvals() -> list[dict[str, object]]:
    return []


@router.post("/{approval_id}/approve")
def approve_action(approval_id: str) -> dict[str, str]:
    return {"approval_id": approval_id, "status": "approved"}


@router.post("/{approval_id}/reject")
def reject_action(approval_id: str) -> dict[str, str]:
    return {"approval_id": approval_id, "status": "rejected"}
