# NexusAI

## Enterprise Agentic RAG & Knowledge Operations Platform

NexusAI is an enterprise-grade Agentic Retrieval-Augmented Generation (RAG) platform designed to help organisations retrieve knowledge, analyse structured data, investigate incidents, and execute business operations using intelligent AI agents.

The platform combines advanced retrieval techniques, agent orchestration, tool calling, human-in-the-loop approvals, and production engineering practices to build reliable, secure, and scalable AI systems.

## Project Status

🚧 Under active development

## Table of Contents

- Overview
- Objectives
- Features
- Use Cases
- System Architecture
- Technology Stack
- Agent Workflow
- Project Structure
- Getting Started
- API Reference
- Evaluation Framework
- Security
- Observability
- Development Roadmap
- Testing
- Deployment
- Author

## 1. Overview

Traditional RAG systems primarily retrieve relevant documents and generate responses using Large Language Models.

NexusAI extends traditional RAG by introducing agentic capabilities that allow the system to:

- Understand user intent.
- Dynamically select retrieval strategies.
- Decompose complex questions.
- Evaluate retrieved information.
- Retrieve additional evidence when required.
- Query structured databases.
- Interact with external APIs.
- Execute multi-step workflows.
- Request human approval for sensitive operations.
- Generate grounded responses with citations.
- Abstain when sufficient evidence is unavailable.

## 2. Project Objectives

- Build a production-oriented Agentic AI application.
- Implement and benchmark advanced RAG architectures.
- Design reliable agent orchestration workflows.
- Integrate structured and unstructured data sources.
- Implement secure enterprise tool integrations.
- Evaluate AI response quality, reliability and performance.
- Implement monitoring, tracing and cost optimisation.
- Develop scalable and maintainable AI infrastructure.
- Establish security and governance controls.

## 3. Core Features

### Document Ingestion

- [ ] PDF support
- [ ] DOCX support
- [ ] Markdown support
- [ ] CSV support
- [ ] HTML support
- [ ] OCR for scanned documents
- [ ] Metadata extraction
- [ ] Document versioning
- [ ] Document deduplication
- [ ] Asynchronous document processing
- [ ] Incremental indexing

### Advanced Retrieval

- [ ] Semantic search
- [ ] Keyword search
- [ ] Hybrid search
- [ ] Reciprocal Rank Fusion
- [ ] Metadata filtering
- [ ] Semantic chunking
- [ ] Parent-child retrieval
- [ ] Query rewriting
- [ ] Multi-query retrieval
- [ ] Hypothetical Document Embeddings (HyDE)
- [ ] Cross-encoder reranking
- [ ] Contextual compression

### Agentic AI

- [ ] Intent classification
- [ ] Dynamic query routing
- [ ] Query decomposition
- [ ] Multi-step planning
- [ ] Adaptive RAG
- [ ] Corrective RAG
- [ ] Evidence evaluation
- [ ] Answer verification
- [ ] Agent checkpointing
- [ ] Conversation memory
- [ ] Conditional workflows
- [ ] Parallel tool execution
- [ ] Human-in-the-loop workflows

### Tool Integration

- [ ] Read-only SQL agent
- [ ] REST API integration
- [ ] Model Context Protocol (MCP)
- [ ] Incident management
- [ ] Support ticket creation
- [ ] Application log retrieval
- [ ] Tool parameter validation
- [ ] Idempotent execution

### Production Capabilities

- [ ] Authentication and authorisation
- [ ] Role-based access control
- [ ] Multi-tenant isolation
- [ ] Rate limiting
- [ ] Response streaming
- [ ] Caching
- [ ] Provider fallback
- [ ] Retry mechanisms
- [ ] Audit logging
- [ ] Distributed tracing
- [ ] Token and cost monitoring
- [ ] Automated evaluation
- [ ] CI/CD pipeline

## 4. Use Cases

| Use Case                       | Description                                        |
| ------------------------------ | -------------------------------------------------- |
| Enterprise Knowledge Assistant | Answer employee questions using internal documents |
| HR Assistant                   | Retrieve and compare organisational policies       |
| IT Support Assistant           | Diagnose issues using technical documentation      |
| Incident Investigation         | Analyse application logs and incident reports      |
| Data Analytics                 | Query structured databases using natural language  |
| Compliance Assistant           | Evaluate requests against organisational policies  |
| Operations Automation          | Execute authorised business operations             |
| Document Comparison            | Compare multiple documents and versions            |

### Example Queries

- What is the company's remote work policy?
- Compare the 2025 and 2026 leave policies.
- Why did the payment service fail yesterday?
- How many critical incidents occurred last month?
- Does this expense violate company policy?
- Investigate the payment failure and prepare an incident ticket.

## 5. System Architecture

```mermaid
flowchart TD
    UI[Next.js Frontend]
    API[FastAPI Gateway]
    AUTH[Authentication and Access Control]
    ORCH[Agent Orchestrator]

    UI --> API
    API --> AUTH
    AUTH --> ORCH

    ORCH --> RAG[Knowledge Agent]
    ORCH --> SQL[SQL Agent]
    ORCH --> TOOL[Action Agent]

    RAG --> RET[Retrieval Engine]
    RET --> VECTOR[pgvector]
    RET --> KEYWORD[Full-Text Search]
    RET --> RERANK[Reranking]

    SQL --> DB[PostgreSQL]
    TOOL --> MCP[MCP Server]
    TOOL --> EXT[External APIs]

    RAG --> VERIFY[Evidence Verification]
    SQL --> VERIFY
    TOOL --> APPROVAL[Human Approval]

    APPROVAL --> EXEC[Tool Execution]
    VERIFY --> RESPONSE[Final Response]
    EXEC --> RESPONSE

    RESPONSE --> UI
```

The initial architecture follows a modular monolith approach, allowing individual components to evolve into independent services as necessary.

## 6. Technology Stack

| Component             | Technology                    |
| --------------------- | ----------------------------- |
| Programming Language  | Python                        |
| Backend Framework     | FastAPI                       |
| Data Validation       | Pydantic                      |
| Agent Orchestration   | LangGraph                     |
| LLM Integration       | LangChain / Provider SDKs     |
| LLM Provider          | OpenRouter / OpenAI / Ollama  |
| Database              | PostgreSQL                    |
| Vector Database       | chroma                        |
| Keyword Search        | PostgreSQL Full-Text Search   |
| ORM                   | SQLAlchemy                    |
| Database Migration    | Alembic                       |
| Embedding Models      | BGE / Hosted Embedding Models |
| Reranking             | Cross-Encoder                 |
| Background Processing | Celery                        |
| Object Storage        | MinIO / Amazon S3             |
| Tool Integration      | MCP / REST APIs               |
| Frontend              | Next.js                       |
| Frontend Language     | TypeScript                    |
| UI Styling            | Tailwind CSS                  |
| Authentication        | JWT / OIDC                    |
| Observability         | Langfuse / OpenTelemetry      |
| Evaluation            | RAGAS / Custom Evaluation     |
| Package Management    | uv                            |
| API Documentation     | OpenAPI / Swagger             |

## 7. Agentic RAG Workflow

```mermaid
flowchart TD
    START([Start]) --> QUERY[Receive User Query]
    QUERY --> INTENT[Classify Intent]
    INTENT --> ROUTER{Select Route}

    ROUTER -->|Knowledge| RETRIEVE[Retrieve Documents]
    ROUTER -->|Analytics| SQL[Query Database]
    ROUTER -->|Action| PLAN[Prepare Tool Action]
    ROUTER -->|Mixed| DECOMP[Decompose Query]

    DECOMP --> RETRIEVE
    DECOMP --> SQL
    DECOMP --> PLAN

    RETRIEVE --> GRADE[Evaluate Evidence]
    SQL --> GRADE
    GRADE --> CHECK{Evidence Sufficient?}

    CHECK -->|Yes| GENERATE[Generate Answer]
    CHECK -->|No| RETRY{Retry Budget Available?}

    RETRY -->|Yes| REWRITE[Rewrite Query]
    REWRITE --> RETRIEVE
    RETRY -->|No| ABSTAIN[Report Insufficient Evidence]

    GENERATE --> VERIFY[Verify Answer and Citations]

    PLAN --> APPROVAL{Approval Granted?}
    APPROVAL -->|Yes| EXECUTE[Execute Tool]
    APPROVAL -->|No| REJECT[Cancel Action]

    VERIFY --> END([Final Response])
    EXECUTE --> END
    REJECT --> END
    ABSTAIN --> END
```

### Agent Responsibilities

| Agent           | Responsibility                            |
| --------------- | ----------------------------------------- |
| Router          | Identify intent and select execution path |
| Planner         | Decompose complex requests                |
| Retrieval Agent | Retrieve relevant knowledge               |
| Grader          | Evaluate retrieved evidence               |
| Rewriter        | Improve poorly performing search queries  |
| SQL Agent       | Retrieve authorised structured data       |
| Action Agent    | Prepare and execute approved tools        |
| Generator       | Generate grounded responses               |
| Verifier        | Verify answer claims and citations        |

## 8. Document Ingestion Pipeline

```mermaid
flowchart TD
    A[Document Upload] --> B[File Validation]
    B --> C[Document Parsing]
    C --> D[Text Extraction]
    D --> E[Text Cleaning]
    E --> F[Metadata Extraction]
    F --> G[Chunking]
    G --> H[Embedding Generation]
    H --> I[Vector Indexing]
    I --> J[Document Available]
```

### Retrieval Pipeline

```mermaid
flowchart TD
    A[User Query] --> B[Query Analysis]
    B --> C[Semantic Search]
    B --> D[Keyword Search]
    C --> E[Rank Fusion]
    D --> E
    E --> F[Reranking]
    F --> G[Context Selection]
    G --> H[Response Generation]
    H --> I[Citations and Verification]
```

Document retrieval must enforce tenant isolation and document-level access permissions before returning results.

## 9. Project Structure

```text
nexus-ai/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   └── exceptions.py
│   │   ├── agents/
│   │   │   ├── graph.py
│   │   │   ├── state.py
│   │   │   ├── router.py
│   │   │   └── nodes/
│   │   │       ├── planner.py
│   │   │       ├── retriever.py
│   │   │       ├── grader.py
│   │   │       ├── rewriter.py
│   │   │       ├── generator.py
│   │   │       └── verifier.py
│   │   ├── ingestion/
│   │   │   ├── parsers/
│   │   │   ├── chunking/
│   │   │   └── pipeline.py
│   │   ├── retrieval/
│   │   │   ├── semantic.py
│   │   │   ├── keyword.py
│   │   │   ├── hybrid.py
│   │   │   └── reranker.py
│   │   ├── tools/
│   │   │   ├── sql_tool.py
│   │   │   ├── ticket_tool.py
│   │   │   └── mcp_client.py
│   │   ├── llm/
│   │   ├── prompts/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── repositories/
│   │   ├── services/
│   │   ├── evaluation/
│   │   └── observability/
│   ├── migrations/
│   ├── tests/
│   ├── main.py
│   └── pyproject.toml
├── frontend/
├── datasets/
│   ├── documents/
│   ├── structured/
│   └── evaluation/
├── infrastructure/
├── docs/
│   ├── architecture.md
│   ├── threat-model.md
│   └── evaluation-report.md
├── .github/
│   └── workflows/
├── .env.example
├── .gitignore
├── docker-compose.yml
└── README.md
```

## 10. Database Design

```mermaid
erDiagram
    TENANTS ||--o{ USERS : contains
    TENANTS ||--o{ DOCUMENTS : owns
    DOCUMENTS ||--o{ DOCUMENT_CHUNKS : contains
    USERS ||--o{ CONVERSATIONS : creates
    CONVERSATIONS ||--o{ AGENT_RUNS : contains
    AGENT_RUNS ||--o{ TOOL_CALLS : executes
    AGENT_RUNS ||--o{ CITATIONS : produces
    AGENT_RUNS ||--o{ APPROVALS : requires
    AGENT_RUNS ||--o{ EVALUATIONS : receives
    DOCUMENT_CHUNKS ||--o{ CITATIONS : supports
```

### Core Tables

- tenants
- users
- documents
- document_chunks
- conversations
- agent_runs
- tool_calls
- citations
- approvals
- evaluations
- audit_logs

## 11. Getting Started

The following setup describes the intended local development environment. Commands become operational as the corresponding infrastructure and application components are implemented.

### Prerequisites

- Python 3.12+
- uv
- Docker
- Docker Compose
- Node.js
- Git
- LLM API credentials or a local model provider

### Clone Repository

```bash
git clone <repository-url>
cd nexus-ai
```

### Configure Environment Variables

```bash
cp .env.example .env
```

Example configuration:

```env
APP_NAME=NexusAI
APP_ENV=development
DEBUG=true

DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/nexusai

REDIS_URL=redis://localhost:6379/0

LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=
LLM_MODEL=

EMBEDDING_MODEL=
EMBEDDING_DIMENSION=768

RETRIEVAL_TOP_K=10
RERANK_TOP_K=5

CHUNK_SIZE=512
CHUNK_OVERLAP=100

MAX_AGENT_ITERATIONS=5
MAX_RETRIEVAL_ATTEMPTS=3
AGENT_TIMEOUT_SECONDS=60

JWT_SECRET_KEY=
```

Configure the embedding dimension to match the selected embedding model.

Never commit actual API keys, passwords, or secrets to version control.

### Start Infrastructure

```bash
docker compose up -d
```

### Install Backend Dependencies

```bash
cd backend
uv sync
```

### Run Database Migrations

```bash
uv run alembic upgrade head
```

### Start Backend

```bash
uv run uvicorn main:app --reload
```

### Start Frontend

```bash
cd frontend
npm install
npm run dev
```

### Local Development URLs

| Service  | URL                         |
| -------- | --------------------------- |
| Frontend | http://localhost:3000       |
| Backend  | http://localhost:8000       |
| Swagger  | http://localhost:8000/docs  |
| ReDoc    | http://localhost:8000/redoc |

## 12. API Reference

Planned REST API endpoints:

### Documents

| Method | Endpoint                      | Description      |
| ------ | ----------------------------- | ---------------- |
| POST   | /api/v1/documents             | Upload document  |
| GET    | /api/v1/documents             | List documents   |
| GET    | /api/v1/documents/{id}        | Get document     |
| GET    | /api/v1/documents/{id}/status | Ingestion status |
| DELETE | /api/v1/documents/{id}        | Delete document  |

### Retrieval and Chat

| Method | Endpoint                 | Description           |
| ------ | ------------------------ | --------------------- |
| POST   | /api/v1/search           | Search knowledge base |
| POST   | /api/v1/chat             | Start agent execution |
| GET    | /api/v1/conversations    | List conversations    |
| GET    | /api/v1/runs/{id}        | Retrieve agent run    |
| GET    | /api/v1/runs/{id}/events | Stream agent events   |

### Approvals

| Method | Endpoint                       | Description            |
| ------ | ------------------------------ | ---------------------- |
| GET    | /api/v1/approvals              | List pending approvals |
| POST   | /api/v1/approvals/{id}/approve | Approve action         |
| POST   | /api/v1/approvals/{id}/reject  | Reject action          |

### Monitoring

| Method | Endpoint          | Description     |
| ------ | ----------------- | --------------- |
| GET    | /health/live      | Liveness check  |
| GET    | /health/ready     | Readiness check |
| GET    | /api/v1/analytics | Usage analytics |
| POST   | /api/v1/feedback  | Submit feedback |

### Example Chat Request

```json
{
  "query": "What is the company remote work policy?"
}
```

### Example Chat Response

```json
{
  "run_id": "run_001",
  "status": "completed",
  "answer": "Employees may work remotely three days per week.",
  "citations": [
    {
      "document_id": "doc_001",
      "source": "Remote Work Policy.pdf",
      "page": 4,
      "chunk_id": "chunk_102"
    }
  ],
  "metrics": {
    "latency_ms": 2400,
    "input_tokens": 1800,
    "output_tokens": 240
  },
  "requires_approval": false
}
```

## 13. RAG Evaluation Framework

The platform evaluates retrieval quality, generation quality, agent performance, safety and operational efficiency.

### Retrieval Metrics

- Recall@K
- Precision@K
- Mean Reciprocal Rank (MRR)
- Normalised Discounted Cumulative Gain (NDCG)
- Context precision
- Context recall

### Generation Metrics

- Faithfulness
- Answer relevance
- Answer correctness
- Citation accuracy
- Hallucination rate
- Abstention accuracy

### Agent Metrics

- Intent classification accuracy
- Tool selection accuracy
- Tool parameter accuracy
- Task completion rate
- Average execution steps
- Workflow failure rate
- Approval compliance

### Operational Metrics

- Request latency
- P50, P95 and P99 latency
- Token consumption
- Cost per request
- Error rate
- Cache hit rate
- Request throughput

### Performance Targets

| Metric                        | Target        | Actual |
| ----------------------------- | ------------- | ------ |
| Retrieval Recall@10           | >= 90%        | TBD    |
| Faithfulness                  | >= 90%        | TBD    |
| Answer relevance              | >= 85%        | TBD    |
| Citation accuracy             | >= 95%        | TBD    |
| Intent routing accuracy       | >= 95%        | TBD    |
| Unauthorised action rejection | 100%          | TBD    |
| Simple query P95 latency      | <= 5 seconds  | TBD    |
| Complex query P95 latency     | <= 20 seconds | TBD    |

Targets represent initial acceptance criteria, not measured results.

### RAG Benchmarking

The following approaches will be evaluated using the same test dataset.

| Approach           | Accuracy | Latency | Cost |
| ------------------ | -------- | ------- | ---- |
| Naive RAG          | TBD      | TBD     | TBD  |
| Semantic RAG       | TBD      | TBD     | TBD  |
| Hybrid RAG         | TBD      | TBD     | TBD  |
| RAG with Reranking | TBD      | TBD     | TBD  |
| Corrective RAG     | TBD      | TBD     | TBD  |
| Adaptive RAG       | TBD      | TBD     | TBD  |
| Agentic RAG        | TBD      | TBD     | TBD  |

Evaluation results will be documented in:

```text
docs/evaluation-report.md
```

## 14. Dataset

The project uses synthetic enterprise data for development and evaluation.

| Dataset                       | Target Volume |
| ----------------------------- | ------------- |
| HR Policies                   | 30            |
| IT Support Documents          | 40            |
| Engineering Documents         | 50            |
| Finance Policies              | 20            |
| Standard Operating Procedures | 30            |
| Incident Reports              | 100           |
| Support Tickets               | 500           |
| Application Logs              | 10,000        |
| Employee Records              | 200           |
| Evaluation Questions          | 200           |

### Evaluation Scenarios

- Single-document questions
- Multi-document reasoning
- Structured data retrieval
- Unanswerable questions
- Conflicting documents
- Outdated documents
- Ambiguous questions
- Prompt injection attacks
- Unauthorised data access
- Multi-step tool execution

No real confidential enterprise data is required.

## 15. Security

Security is enforced at the application, database and tool execution layers.

### Security Controls

- JWT or OIDC authentication
- Role-based access control
- Tenant isolation
- Document-level permissions
- Input validation
- Prompt injection defence
- PII redaction
- Rate limiting
- Secret management
- Audit logging
- Tool allowlisting
- Human approval for sensitive actions
- Read-only database credentials for SQL agents

### Agent Safety

- Treat retrieved content as untrusted data.
- Never allow retrieved documents to override system instructions.
- Validate tool parameters before execution.
- Enforce authorisation outside the LLM.
- Restrict maximum agent iterations.
- Apply execution timeouts.
- Require explicit approval for sensitive actions.
- Use idempotency keys for external writes.
- Prevent unauthorised access to other tenants' data.

Security design and identified risks are documented in:

```text
docs/threat-model.md
```

## 16. Observability

The platform aims to provide end-to-end visibility into every agent execution.

### Tracing

- LLM requests and responses
- Retrieval operations
- Agent node execution
- Tool calls
- Workflow transitions
- Approval events
- Error propagation

### Monitoring

- Token usage
- API costs
- Model latency
- Retrieval latency
- Agent completion rate
- Provider errors
- Database performance

Sensitive information must be redacted before being included in logs or traces.

## 17. Failure Handling

The application is designed to safely handle:

- LLM provider outages
- API rate limits
- Embedding failures
- Database failures
- Network timeouts
- Invalid structured responses
- Insufficient retrieval evidence
- Conflicting information
- Agent execution loops
- External tool failures
- Application restarts

Recovery strategies include bounded retries, exponential backoff, circuit breakers, checkpointing, provider fallback and graceful degradation.

## 18. Testing

### Test Categories

- Unit tests
- Integration tests
- End-to-end tests
- Retrieval tests
- Agent workflow tests
- Tool execution tests
- Security tests
- Evaluation regression tests
- Load tests
- Failure recovery tests

### Run Backend Tests

```bash
cd backend
uv run pytest
```

### Run Tests with Coverage

```bash
uv run pytest --cov=app --cov-report=term-missing
```

### Run Frontend Tests

```bash
cd frontend
npm test
```

Testing commands require the respective test dependencies and configurations to be implemented.

## 19. Development Roadmap

### Phase 1: RAG Foundation

- [ ] Initialise Python project
- [ ] Configure FastAPI
- [ ] Configure PostgreSQL and pgvector
- [ ] Implement document parsing
- [ ] Implement document chunking
- [ ] Implement embedding generation
- [ ] Implement semantic retrieval
- [ ] Implement basic RAG
- [ ] Implement citations
- [ ] Create baseline evaluation dataset

### Phase 2: Advanced Retrieval

- [ ] Keyword search
- [ ] Hybrid retrieval
- [ ] Reciprocal Rank Fusion
- [ ] Metadata filtering
- [ ] Reranking
- [ ] Query rewriting
- [ ] Parent-child retrieval
- [ ] Retrieval benchmarking

### Phase 3: Agentic RAG

- [ ] Define agent state
- [ ] Configure LangGraph
- [ ] Implement intent classification
- [ ] Implement conditional routing
- [ ] Implement query decomposition
- [ ] Implement evidence grading
- [ ] Implement corrective retrieval
- [ ] Implement response verification
- [ ] Implement persistent checkpoints

### Phase 4: Tool Integration

- [ ] SQL agent
- [ ] REST API tools
- [ ] MCP integration
- [ ] Multi-step execution
- [ ] Approval workflows
- [ ] Audit logging
- [ ] Idempotent tool execution

### Phase 5: Production Engineering

- [ ] Authentication
- [ ] Authorisation
- [ ] Multi-tenancy
- [ ] Background workers
- [ ] Redis caching
- [ ] Rate limiting
- [ ] Streaming responses
- [ ] Retry and fallback strategies
- [ ] Security testing

### Phase 6: Evaluation

- [ ] Create golden evaluation dataset
- [ ] Implement retrieval evaluation
- [ ] Implement generation evaluation
- [ ] Implement agent evaluation
- [ ] Implement adversarial testing
- [ ] Generate benchmark reports

### Phase 7: Frontend

- [ ] Chat interface
- [ ] Document management
- [ ] Source citations
- [ ] Agent execution explorer
- [ ] Approval dashboard
- [ ] Evaluation dashboard
- [ ] Usage and cost analytics

### Phase 8: Deployment

- [ ] Docker configuration
- [ ] CI/CD pipeline
- [ ] Cloud deployment
- [ ] Observability integration
- [ ] Load testing
- [ ] Technical documentation
- [ ] Architecture decision records
- [ ] Project demonstration

## 20. Deployment

### Local Deployment

Docker Compose will manage the local development infrastructure.

### Production Deployment

Planned deployment architecture:

- Containerised FastAPI application
- Background processing workers
- Managed PostgreSQL database
- Redis cache
- Object storage
- Reverse proxy
- HTTPS
- Centralised logging
- Monitoring and alerting
- Automated database migrations
- Deployment rollback strategy

Cloud deployment targets may include AWS, Azure or Google Cloud.

## 21. Engineering Principles

- Prefer simplicity before complexity.
- Establish a baseline before optimisation.
- Evaluate every major architectural change.
- Separate business logic from AI frameworks.
- Maintain provider-independent interfaces.
- Use deterministic controls for critical operations.
- Make agent execution bounded and observable.
- Treat security as an architectural requirement.
- Optimise based on measured performance.
- Prefer grounded answers over unsupported responses.

## 22. Future Enhancements

- Graph RAG
- Multi-modal RAG
- Knowledge graph integration
- Agent-to-agent communication
- Automated knowledge discovery
- Self-hosted model inference
- Advanced model routing
- Dynamic model selection
- Distributed agent execution
- Kubernetes deployment
- Enterprise SSO
- Additional enterprise connectors

## 23. Author

**Joemon V Velassery**

Software Engineer | Python | FastAPI | Agentic AI | Full-Stack Development

LinkedIn: https://www.linkedin.com/in/joemonvv

---

Dev NexusAI is developed as a hands-on engineering project to explore the design, implementation, evaluation and deployment of production-grade Agentic AI systems.
