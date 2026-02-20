# Task Management Project

A full-stack task management application built with microservices architecture, featuring user authentication, task CRUD operations, and a modern web interface.

## Architecture

### Backend (task-management-api)

The backend follows a microservices architecture with three main components:

- **API Gateway** (Port 8080): The entry point for all client requests. Express Gateway handles:
  - **CORS**: Manages cross-origin requests from the frontend
  - **Rate Limiting**: Protects services from abuse (10 req/min for auth, 30 req/min for tasks)
  - **JWT Authentication**: Validates access tokens before routing to Task Service
  - **Request Routing**: Forwards authenticated requests to appropriate backend services

- **Auth Service** (Port 5000): Handles user authentication, registration, and JWT token management. Accessible via gateway at `/auth/*` endpoints.

- **Task Service** (Port 5001): Manages task CRUD operations with user-specific task isolation. Protected by JWT validation at gateway level, accessible via `/tasks/*` endpoints.

**Infrastructure:**

- **PostgreSQL**: Two separate databases (auth_service_db, task_service_db) for service isolation
- **Mailpit**: Email testing service for auth flows (SMTP: 1025, Web UI: 8025)
- **Docker Compose**: Orchestrates all backend services with health checks

### Frontend (task-management-web)

- Built with **React 19** and **TypeScript**
- **Vite** for fast development and bundling
- **TanStack Query** for server state management
- **shadcn/ui** components with Tailwind CSS
- **React Hook Form** with Zod validation

### Technology Stack

- **Backend**: Node.js 22, Express, TypeScript, Postgres (pg), Umzug (migrations)
- **Frontend**: React 19, Vite, Axios, TanStack Query, React Router
- **Infrastructure**: Docker, Docker Compose, PostgreSQL 18

## Setup and Run Instructions

### Prerequisites

- Docker and Docker Compose
- Node.js 22+ (for local development)
- pnpm/npm (for frontend)

### Backend Setup

1. **Navigate to the API directory:**

   ```bash
   cd task-management-api
   ```

2. **Configure environment variables:**

   ```bash
   # Copy example env files for both services
   cp services/auth-service/.env.example services/auth-service/.env
   cp services/task-service/.env.example services/task-service/.env
   ```

3. **Edit the .env files with appropriate values:**
   - Set database credentials matching docker-compose.yaml
   - Configure JWT secrets
   - Set email service credentials (for Mailpit, use localhost:1025)

4. **Start all backend services:**

   ```bash
   docker-compose up -d
   ```

5. **Run migrations:**

   ```bash
   # Auth service migrations
   docker exec -it auth-service npm run migrate:prod

   # Task service migrations
   docker exec -it task-service npm run migrate:prod
   ```

6. **Start the API Gateway:**
   ```bash
   cd task-management-gateway
   npm install
   npm start
   ```

### Frontend Setup

1. **Navigate to the web directory:**

   ```bash
   cd task-management-web
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

### Accessing the Application

- **Frontend**: http://localhost:5173 (default Vite port)
- **API Gateway**: http://localhost:8080
- **Auth Service**: http://localhost:5000 (direct access)
- **Task Service**: http://localhost:5001 (direct access)
- **Mailpit UI**: http://localhost:8025
- **PostgreSQL**: localhost:5432

## Development Workflow

### Running Services Individually

**Backend services (without Docker):**

```bash
# Auth service
cd services/auth-service
npm run dev

# Task service
cd services/task-service
npm run dev
```

**Database Migrations:**

```bash
# Create new migration
npm run migration:create

# Run migrations
npm run migrate

# Rollback migration
npm run migrate:rollback
```

### Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run coverage
```

## Trade-offs and Assumptions

### Architectural Trade-offs

1. **Microservices vs Monolith**
   - **Chosen**: Microservices with separate databases
   - **Trade-off**: Increased complexity and DevOps overhead for better scalability and service isolation
   - **Assumption**: The application will grow and benefit from independent service scaling

2. **API Gateway Pattern**
   - **Chosen**: Express Gateway as a centralized entry point
   - **Trade-off**: Single point of failure, but simplifies client-side routing and cross-cutting concerns
   - **Benefit**: Centralized rate limiting, CORS, and authentication validation

3. **Database per Service**
   - **Chosen**: Separate PostgreSQL databases for auth and task services
   - **Trade-off**: No foreign key relationships between services, potential data consistency challenges
   - **Benefit**: True service independence and easier horizontal scaling

### Technical Assumptions

1. **Authentication**
   - JWT-based authentication is sufficient for security requirements
   - Access and refresh token pattern provides adequate session management
   - Users don't need social login or SSO initially

2. **Email Service**
   - Mailpit is used for development/testing email functionality
   - Production would require integration with a real email service (SendGrid, AWS SES, etc.)

3. **Deployment**
   - Docker Compose is suitable for development and small-scale deployments
   - Production deployment would benefit from Kubernetes or cloud-native services

4. **Data Management**
   - Soft deletes or audit trails are not immediately required
   - Task relationships (subtasks, dependencies) can be added later
   - File attachments are not part of the initial scope

5. **Frontend State**
   - TanStack Query handles most server state caching needs
   - Local storage is acceptable for auth token persistence
   - No need for global state management library (Redux, Zustand) initially

6. **Security**
   - Rate limiting at the gateway level is sufficient
   - CORS is properly configured for known origins
   - HTTPS termination handled by reverse proxy in production

### Known Limitations

- No real-time updates (WebSocket/SSE could be added later)
- No task collaboration features (comments, assignments)
- No task scheduling or reminders
- Limited search and filtering capabilities
- No file upload support for tasks
- No internationalization (i18n) support

## Project Structure

```
task_management_project/
├── task-management-api/
│   ├── docker-compose.yaml          # Orchestrates backend services
│   ├── configs/
│   │   └── init/databases.sh        # PostgreSQL initialization
│   ├── services/
│   │   ├── auth-service/            # Authentication microservice
│   │   └── task-service/            # Task management microservice
│   └── task-management-gateway/     # API Gateway
└── task-management-web/             # React frontend application
```
