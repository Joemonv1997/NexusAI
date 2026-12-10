from datetime import datetime, timezone
from threading import Lock
from uuid import uuid4

from fastapi import APIRouter, HTTPException, UploadFile, status

from ...schemas.documents import DocumentResponse, DocumentStatus


router = APIRouter()

_documents: dict[str, dict[str, object]] = {}
_lock = Lock()


def document_count() -> int:
    with _lock:
        return len(_documents)


@router.post("", response_model=DocumentResponse, status_code=status.HTTP_201_CREATED)
async def upload_document(file: UploadFile) -> DocumentResponse:
    content = await file.read()
    document_id = f"doc_{uuid4().hex}"
    document = {
        "id": document_id,
        "filename": file.filename or "unnamed",
        "content_type": file.content_type,
        "size_bytes": len(content),
        "status": DocumentStatus.UPLOADED,
        "created_at": datetime.now(timezone.utc),
    }
    with _lock:
        _documents[document_id] = document
    return DocumentResponse.model_validate(document)


@router.get("", response_model=list[DocumentResponse])
def list_documents() -> list[DocumentResponse]:
    with _lock:
        documents = list(_documents.values())
    documents.sort(key=lambda document: str(document["created_at"]), reverse=True)
    return [DocumentResponse.model_validate(document) for document in documents]


@router.get("/{document_id}", response_model=DocumentResponse)
def get_document(document_id: str) -> DocumentResponse:
    with _lock:
        document = _documents.get(document_id)
    if document is None:
        raise HTTPException(status_code=404, detail="Document not found")
    return DocumentResponse.model_validate(document)


@router.get("/{document_id}/status", response_model=DocumentResponse)
def get_document_status(document_id: str) -> DocumentResponse:
    return get_document(document_id)


@router.delete("/{document_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_document(document_id: str) -> None:
    with _lock:
        document = _documents.pop(document_id, None)
    if document is None:
        raise HTTPException(status_code=404, detail="Document not found")
