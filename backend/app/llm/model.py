import os
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain.agents import create_agent

load_dotenv()

REQUIRED_KEYS = ["OPENROUTER_SITE_URL", "OPENROUTER_MODEL", "OPENROUTER_API_KEY"]

def validate_env(keys: list[str]) -> None:
    missing = [key for key in keys if not os.getenv(key, "").strip()]
    if missing:
        raise RuntimeError(f"Missing required environment variables: {', '.join(missing)}")
try:
    validate_env(REQUIRED_KEYS)
except Exception as e:
    print(f".env file need to be present and need keys {REQUIRED_KEYS}")
    raise

model = ChatOpenAI(
    base_url=os.getenv("OPENROUTER_SITE_URL", ""),
    model=os.getenv("OPENROUTER_MODEL", ""),
    api_key=os.getenv("OPENROUTER_API_KEY", ""),
    max_retries=2
)

def get_assistant_message(message):
    message = model.invoke(message)
    return message

if __name__=="__main__":
    print(
        get_assistant_message(
            message="What is LLM in agentic AI in 20 words"
            )
        )