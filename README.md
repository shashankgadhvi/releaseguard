# ReleaseGuard

> **API Reliability Platform** — Register your APIs, track their health, detect failures before they reach production.

---

## What is ReleaseGuard?

ReleaseGuard is a backend-first API reliability monitoring platform. The core idea is simple: developers register their APIs, ReleaseGuard runs automated checks against them, detects failures, creates incidents, and gives a clear release-readiness signal before anything ships to production.

It is intentionally built as a learning-driven engineering project — starting with a solid full-stack foundation and progressively introducing production-grade backend technologies as the product evolves.

---

## Current Status — v0.1.0

### ✅ What's working right now

| Layer | Technology | Status |
|---|---|---|
| Frontend | React + Vite | ✅ Live |
| Backend API | Java 21 + Spring Boot 4 | ✅ Live |
| Database | PostgreSQL + JPA/Hibernate | ✅ Connected |
| ORM | Hibernate 7 | ✅ Auto-schema |
| Validation | Spring Bean Validation | ✅ Active |
| CORS | Configured | ✅ Active |

### Current Features
- **Project Registration** — register an API project with name, base URL, and optional OpenAPI spec URL
- **Project Dashboard** — live view of all registered projects loaded from the database
- **Persistent Storage** — data survives page refreshes (PostgreSQL, not localStorage)
- **Input Validation** — both client-side (React) and server-side (Spring `@Valid`, `@NotBlank`, `@Size`)
- **REST API** — full CRUD endpoints for projects (`GET`, `POST`, `GET /{id}`, `DELETE /{id}`)
- **Proper HTTP semantics** — `201 Created`, `200 OK`, `404 Not Found`, `204 No Content`

---

## Architecture

```
React Frontend (Vite)
        │
        │  HTTP / JSON
        ▼
Spring Boot REST API  (port 8080)
        │
   ┌────┴────┐
   │         │
Controller  @CrossOrigin
   │
Service  (business logic)
   │
Repository  (Spring Data JPA)
   │
Hibernate ORM
   │
PostgreSQL
```

### Backend Package Structure

```
com.releaseguard/
├── controller/
│   └── projectcontroller.java     # HTTP layer — REST endpoints
├── services/
│   └── ProjectService.java        # Business logic layer
├── repository/
│   └── ProjectRepository.java     # Data access layer (Spring Data JPA)
├── model/
│   └── Project.java               # JPA Entity — maps to 'projects' table
├── dto/
│   └── ProjectRequest.java        # DTO — incoming request shape
└── ReleaseguardApplication.java   # Spring Boot entry point
```

---

## REST API Reference

Base URL: `http://localhost:8080/api`

| Method | Endpoint | Description | Request Body | Response |
|---|---|---|---|---|
| `POST` | `/projects` | Register a new project | `ProjectRequest` JSON | `201` + saved project |
| `GET` | `/projects` | Get all projects | — | `200` + array |
| `GET` | `/projects/{id}` | Get project by ID | — | `200` or `404` |
| `DELETE` | `/projects/{id}` | Delete a project | — | `204` or `404` |

**Sample POST body:**
```json
{
  "name": "Payment API",
  "baseUrl": "https://api.stripe.com",
  "apiSpecUrl": "https://api.stripe.com/openapi.json"
}
```

---

## Running Locally

### Prerequisites
- Java 21
- Maven (or use the included `./mvnw`)
- PostgreSQL running locally (pgAdmin or CLI)
- Node.js 18+

### Backend

```bash
# 1. Clone the repo
git clone https://github.com/your-username/releaseguard.git
cd releaseguard

# 2. Copy the properties template and fill in your DB credentials
cp src/main/resources/application.properties.example \
   src/main/resources/application.properties

# 3. Create the database in PostgreSQL
# (pgAdmin → right-click Databases → Create → "Releaseguard")

# 4. Start the backend
./mvnw spring-boot:run
# → Running on http://localhost:8080
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# → Running on http://localhost:3000
```

---

## Tech Stack

| Category | Technology |
|---|---|
| Language | Java 21 |
| Framework | Spring Boot 4.1 |
| ORM | JPA / Hibernate 7 |
| Database | PostgreSQL 17 |
| Validation | Spring Bean Validation |
| Frontend | React 18 + Vite 6 |
| Icons | Lucide React |
| Build Tool | Maven |

---

## Roadmap — Where This Is Going

ReleaseGuard is not a demo project. It is a progressive engineering platform designed to introduce production-grade backend concepts as the product evolves. Here is what's coming.

### Phase 1 — Complete REST Foundation
- Full CRUD for projects
- Proper DTO/response separation
- Global exception handling with `@ControllerAdvice`
- Structured error responses

### Phase 2 — Real Product Core
- API specification ingestion (OpenAPI/Swagger parsing)
- Automated endpoint discovery from spec
- Test run scheduling and execution
- Test result storage and history

### Phase 3 — Spring Security + Auth
- JWT-based authentication
- User accounts and project ownership
- Role-based access control
- Secure endpoint protection

### Phase 4 — Redis Caching
- Cache frequently requested project metadata
- Cache dashboard aggregations
- TTL-based invalidation strategy
- Cache-aside pattern implementation

### Phase 5 — Kafka + Async Processing
The core problem: running API test suites can take seconds or minutes. Blocking an HTTP request thread for that long is wrong.

```
POST /test-run
      ↓
Create job record
      ↓
Publish event → Kafka topic
      ↓
Return job ID immediately (202 Accepted)
      ↓
Kafka Consumer (Test Worker)
      ↓
Execute API tests
      ↓
Store results
      ↓
Publish completion event
```

This introduces event-driven architecture, producer/consumer patterns, at-least-once delivery, dead-letter topics, and horizontal worker scaling.

### Phase 6 — Docker + Containerisation
```
docker-compose up
```
Full local stack: Spring Boot + PostgreSQL + Redis + Kafka — all in containers. No local install required.

### Phase 7 — Cloud Deployment (Azure)
- Azure Container Apps for the backend
- Azure Database for PostgreSQL
- Azure Cache for Redis
- Managed Kafka (Azure Event Hubs)
- CI/CD via GitHub Actions

### Phase 8 — Observability
- Structured JSON logging
- Distributed tracing with OpenTelemetry
- Metrics with Micrometer
- Health checks and dashboards
- Correlation IDs across service boundaries

### Phase 9 — Spring AI Integration
Using real test failure data and incident history to power AI-driven analysis:

```
Test failure data + Incident history
              ↓
         Spring AI
              ↓
   Root cause hypothesis
              ↓
   Evidence-backed explanation
              ↓
   Suggested remediation
              ↓
   Release readiness report
```

---

## Why This Is Not "Just CRUD"

Every production system starts with CRUD. What makes ReleaseGuard different:

- **Layered architecture** — strict separation of Controller, Service, Repository, Entity, DTO from day one
- **Domain-driven design** — the data model reflects a real product domain (projects, specs, test runs, incidents) not a tutorial
- **Progressive complexity** — each phase introduces a technology because it solves a real problem in the system, not because it looks impressive on a CV
- **Production patterns** — async job processing, event-driven architecture, caching strategies, distributed tracing — all applied to a real use case
- **Engineering discipline** — the roadmap follows how real backend systems are actually built and scaled

The gap between a CRUD app and a production system is not what you use — it's how you think about consistency, failure, scale, and observability. ReleaseGuard is built to develop exactly that thinking.

---

## Contributing

This is a personal learning project but PRs and feedback are welcome. If you're learning Spring Boot and want to follow along, the commit history reflects the progressive build — each phase is a checkpoint.

---

## License

MIT
