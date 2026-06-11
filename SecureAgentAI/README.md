# SecureAgent AI 🛡️

**Agentic AI-Powered Cybersecurity Threat Detection and Response Platform**

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Material UI, React Router, Axios |
| Backend | Spring Boot 3, Java 21, Maven |
| Security | Spring Security, JWT, BCrypt |
| Database | PostgreSQL 16 |
| ORM | Spring Data JPA / Hibernate |
| Container | Docker, Docker Compose |

---

## Project Structure

```
SecureAgentAI/
├── backend/
│   ├── src/main/java/com/secureagent/
│   │   ├── agent/          # 5 AI Agents
│   │   ├── config/         # Security configuration
│   │   ├── controller/     # REST controllers
│   │   ├── dto/            # Data transfer objects
│   │   ├── entity/         # JPA entities
│   │   ├── exception/      # Global exception handler
│   │   ├── repository/     # Spring Data repositories
│   │   ├── security/       # JWT + UserDetails
│   │   └── service/        # Business logic
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/     # Layout, StatCard
│   │   ├── context/        # AuthContext
│   │   ├── pages/          # All page components
│   │   ├── services/       # API services
│   │   ├── theme/          # MUI dark theme
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
└── docker-compose.yml
```

---

## Prerequisites

- Java 21
- Maven 3.8+
- Node.js 18+
- PostgreSQL 16 (or Docker)

---

## Local Setup

### 1. Database Setup

Option A — Install PostgreSQL locally and create the database:
```sql
CREATE DATABASE secureagent_db;
```

Option B — Use Docker for only the database:
```bash
docker run -d --name secureagent-db \
  -e POSTGRES_DB=secureagent_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 postgres:16-alpine
```

### 2. Backend

```bash
cd SecureAgentAI/backend
mvn spring-boot:run
```

Backend runs at: `http://localhost:8080`

### 3. Frontend

```bash
cd SecureAgentAI/frontend
npm install && npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## Docker Setup (Full Stack)

```bash
cd SecureAgentAI
docker-compose up --build
```

- Frontend: http://localhost:80
- Backend: http://localhost:8080

---

## API Reference

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login and get JWT |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/dashboard/stats | Get security statistics |

### Threats
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/threats | List all threats |
| GET | /api/threats/active | List active threats |
| GET | /api/threats/logs | Recent security logs |
| POST | /api/threats/simulate | Generate simulated logs |
| POST | /api/threats/analyze | Analyze and detect threat |

### AI Agents
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/agent/monitor | Run Monitoring Agent |
| POST | /api/agent/investigate | Run Investigation Agent |
| POST | /api/agent/risk | Run Risk Assessment Agent |
| POST | /api/agent/respond | Run Response Agent |
| POST | /api/agent/report | Run Reporting Agent |

### Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/reports | Get all incident reports |
| GET | /api/reports/{id} | Get report by ID |

### Users (Admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | List all users |
| DELETE | /api/users/{id} | Delete user |

---

## AI Agents

| Agent | Role |
|-------|------|
| **Monitoring Agent** | Analyzes incoming logs, detects anomalies, flags suspicious IPs |
| **Investigation Agent** | Correlates events, identifies attack patterns (brute force, APT, etc.) |
| **Risk Assessment Agent** | Scores threats: Low / Medium / High / Critical with recommendations |
| **Response Agent** | Blocks IPs, mitigates active threats, triggers security alerts |
| **Reporting Agent** | Generates incident reports stored in DB, exportable as PDF |

---

## Default Credentials

Register via UI or API. First ADMIN account can be created by passing `"role": "ADMIN"` in the register request.

### Example Register Request
```json
POST /api/auth/register
{
  "username": "admin",
  "email": "admin@secureagent.ai",
  "password": "Admin@123",
  "role": "ADMIN"
}
```

### Example Agent Request
```json
POST /api/agent/monitor
Authorization: Bearer <jwt_token>
{
  "sourceIp": "192.168.1.100",
  "eventType": "BRUTE_FORCE",
  "failedAttempts": 10,
  "details": "Multiple failed SSH logins"
}
```

---

## Security Features

- JWT authentication with configurable expiration (24h default)
- BCrypt password hashing (strength 10)
- Role-based access control (ADMIN / ANALYST)
- CORS restricted to frontend origins
- Input validation on all endpoints
- Global exception handling (no stack traces in responses)
- Stateless session management

---

## Database Schema

```sql
users              -- id, username, email, password (bcrypt), role
security_logs      -- id, timestamp, source_ip, event_type, severity, details
threats            -- id, threat_name, risk_score, risk_level, status, source_ip, attack_type, mitigation_action, created_at
incident_reports   -- id, report_title, description, severity, affected_systems, threat_id, generated_at
```
