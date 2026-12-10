from fastapi import APIRouter

from .routes import approvals, documents, health, monitoring, workflows


api_router = APIRouter()
api_router.include_router(documents.router, prefix="/api/v1/documents", tags=["documents"])
api_router.include_router(workflows.router, prefix="/api/v1", tags=["workflows"])
api_router.include_router(approvals.router, prefix="/api/v1/approvals", tags=["approvals"])
api_router.include_router(monitoring.router, prefix="/api/v1", tags=["monitoring"])
api_router.include_router(health.router, prefix="/health", tags=["health"])
