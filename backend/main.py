from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

try:
    from .app.api.router import api_router
except ImportError:
    from app.api.router import api_router


app = FastAPI(
    title="Nexus AI API",
    description="FastAPI service for Nexus AI",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)


@app.get("/")
def read_root() -> dict[str, str]:
    return {"message": "Nexus AI API"}


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}