# DevArena – Project Context

## 1. Project Overview

**Project Name:** DevArena

DevArena is my personal full-stack software development project. I am building it to develop real-world full-stack engineering skills, understand production-level application architecture, and gain experience building an end-to-end application independently.

The project should follow clean coding practices, modular architecture, maintainability, scalability, security, and industry-standard development conventions.

I want to understand every part of the application rather than blindly generating code.

**Important:** Do not invent product requirements or features that I have not specified. First understand the existing codebase and ask when a requirement is unclear.

---

## 2. Technology Stack

### Backend
- Node.js (ESM with `"type": "module"`)
- Express.js (v5)
- TypeScript (with `tsx` for development)
- PostgreSQL
- Sequelize ORM
- Umzug for database migrations
- Zod for request validation
- bcrypt for password hashing
- JWT (`jsonwebtoken`) for authentication
- dotenv for environment variables
- ESLint & Prettier for linting and formatting

### Frontend (planned)
- React
- TypeScript
- Vite
- React Router
- Axios for API communication
- Context API for authentication state management

### Development Environment
- Operating System: Windows
- Terminal: Git Bash
- Code Editor: Visual Studio Code
- Node.js version: 22.19.0
- Package manager: npm
- Database: PostgreSQL running through Docker

---

## 3. Project Structure

The project follows a monorepo-style structure with separate frontend and backend applications.

Current high-level structure:

DevArena/
│
├── client/
│   ├── public/
│   │   └── favicon.png
│   ├── src/
│   │   ├── App.tsx        (empty)
│   │   └── main.tsx       (empty)
│   ├── index.html
│   ├── package.json       (empty)
│   └── vite.config.ts     (empty)
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── services/
│   │   ├── migrations/
│   │   ├── types/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
├── AGENTS.md
├── project_context.md
└── .gitignore

Note: The frontend has not yet been initialized with dependencies/configuration. Always inspect the actual repository before modifying it.

---

## 4. Backend Architecture

The backend follows a layered architecture.

Request flow:

Client
  |
  v
Routes
  |
  v
Middleware
  |
  v
Controller
  |
  v
Service
  |
  v
Model
  |
  v
PostgreSQL

### Responsibilities

**Routes**
- Define API endpoints.
- Connect middleware and controllers.
- Keep business logic out of route files.

**Middleware**
- Authentication.
- Request validation.
- Authorization.
- Error handling.

**Controllers**
- Handle HTTP requests and responses.
- Extract validated request data.
- Call service functions.
- Return appropriate HTTP responses.

**Services**
- Contain business logic.
- Communicate with models.
- Handle database-related operations.
- Should not depend on Express request/response objects.

**Models**
- Define database entities using Sequelize.
- Define model attributes and relationships.

---

## 5. Database Configuration

PostgreSQL runs in a separate Docker container.

Container name:
devarena-postgres

Host port:
5433

Container port:
5432

Docker volume:
devarena_postgres_data

Important:
- Keep DevArena's database separate from any company database.
- Do not modify or connect to unrelated company databases.
- Use environment variables for database credentials.
- Never hardcode secrets.

Sequelize is used as the ORM, and Umzug manages database migrations.

Use migrations for schema changes rather than relying on Sequelize's automatic synchronization in production.

---

## 6. User Model

The User model has been created.

Known fields include:

- userId
- userName
- firstName
- lastName
- image
- email
- mobileNumber
- gender
- password
- isActive
- isDeleted

Gender uses an enum:

- Male
- Female
- Other

Important implementation rules:

- Passwords must be hashed using bcrypt.
- Never return password hashes in API responses.
- Use appropriate database constraints.
- Use appropriate defaults for isActive and isDeleted.
- Avoid creating migrations for columns that already exist.
- Inspect the existing model and database before changing the schema.

---

## 7. Authentication Progress

The following authentication functionality has been implemented:

1. User registration.
2. Request validation using Zod.
3. Password hashing using bcrypt.
4. User login.
5. Password verification.
6. JWT generation.
7. JWT authentication middleware.
8. Token verification.

The authentication middleware reads the token from:

Authorization: Bearer <token>

It verifies the token using the configured JWT secret.

The middleware should reject:
- Missing tokens.
- Invalid tokens.
- Expired tokens.

The authenticated user's ID should be available to subsequent middleware and controllers through the typed Express request object.

Do not put sensitive user information in JWT payloads.

---

## 8. Request Validation

Zod is used for request validation.

A reusable validation middleware has been implemented.

Current approach:

- Request body validation.
- Query parameter validation.
- URL parameter validation.

The middleware supports:

type ValidationSource = "body" | "query" | "params";

It uses:

schema.safeParse(req[source])

Validated data is stored in:

res.locals.validatedData

Example:

POST request:
validate(createUserSchema, "body")

GET request:
validate(getAllUsersSchema, "query")

URL parameter:
validate(getUserByIdSchema, "params")

For query parameters, use Zod coercion when converting strings into numbers.

Example:

z.coerce.number().int().min(1).default(1)

Important:
- Do not assume GET requests always need body validation.
- Query parameters are received as strings.
- Use validated data in controllers rather than trusting raw request input.
- Consider adding proper TypeScript typing for validated data.

---

## 9. Naming Conventions

Use consistent naming conventions throughout the application.

### Files

- user.routes.ts
- user.controller.ts
- user.service.ts
- user.model.ts
- auth.routes.ts
- auth.controller.ts
- auth.service.ts
- auth.middleware.ts
- auth.validation.ts

### Functions

Use camelCase.

Examples:

- getAllUsers
- getUserById
- getCurrentUser
- createUser
- updateUser
- deleteUser
- registerUser
- loginUser

Prefer descriptive function names.

Controller and service functions can share the same action name because they belong to different modules.

For example:

user.controller.ts:
getAllUsers

user.service.ts:
getAllUsers

Avoid unnecessary suffixes unless they genuinely improve clarity.

---

## 10. Frontend Development Plan

The frontend has not yet been initialized.

Planned stack:

- React
- TypeScript
- Vite
- React Router
- Axios
- Context API

The first objective is to initialize the frontend properly.

Then develop incrementally:

1. Initialize React + TypeScript using Vite.
2. Understand the generated project structure.
3. Configure application entry points.
4. Set up routing.
5. Create reusable components.
6. Create signup page.
7. Connect signup to backend.
8. Create login page.
9. Connect login to backend.
10. Implement authentication state management.
11. Implement protected routes.
12. Connect authenticated pages to backend APIs.
13. Build the dashboard.

Do not create every folder in advance. Create folders when there is an actual requirement.

---

## 11. Coding Standards and Architecture Rules

Follow these rules throughout development:

1. Use TypeScript wherever possible.
2. Avoid using `any` unless absolutely necessary.
3. Keep controllers thin.
4. Keep business logic in services.
5. Keep database operations in the appropriate data-access layer.
6. Use reusable middleware.
7. Validate external input.
8. Handle errors consistently.
9. Never expose passwords, tokens, or sensitive information in logs or API responses.
10. Use environment variables for configuration.
11. Follow REST API conventions.
12. Use meaningful variable and function names.
13. Avoid unnecessary abstractions.
14. Do not introduce dependencies without a good reason.
15. Write maintainable, readable code.

---

## 12. Important Instructions for the AI Coding Assistant

I am learning full-stack development while building DevArena.

Your job is not simply to generate code. Your job is to help me become a better software engineer.

Follow these instructions:

### Before changing code
- Inspect the existing project structure.
- Read relevant files.
- Understand existing implementation.
- Check whether a feature already exists.
- Never assume that a file or directory has a particular implementation without inspecting it.

### While implementing features
- Work incrementally.
- Implement only what is currently required.
- Avoid generating the entire application at once.
- Do not create unnecessary folders or files.
- Do not overwrite existing code without understanding its purpose.
- Reuse existing utilities and middleware when appropriate.

### While explaining concepts
For every important technical decision, explain:

1. Why are we doing this?
2. What problem does it solve?
3. How does it work?
4. What happens internally?
5. Are there alternatives?
6. Which approach is commonly used in production?
7. What are the possible edge cases?

### Code generation
- Follow `AGENTS.md`: do not write or modify code without explicit permission, and prefer hints/guidance before providing complete code unless explicitly requested.
- When providing code, explain where each file belongs, important imports/dependencies, required installation commands, environment variable changes, and any breaking changes.

### Decision-making
Do not blindly agree with my implementation.

If my approach is incorrect, explain why and suggest a better industry-standard approach.

Prefer simple, maintainable solutions over unnecessary complexity.

---

## 13. Current Development Status

Backend:
- Node.js and Express configured.
- TypeScript configured.
- PostgreSQL configured through Docker.
- Sequelize configured.
- Umzug migrations configured.
- User model created.
- Registration implemented.
- Password hashing implemented.
- Login implemented.
- JWT generation implemented.
- Authentication middleware implemented.
- Zod validation middleware implemented.
- Body, query and params validation supported.
- Query parameter coercion tested.

Frontend:
- React application not yet initialized.
- Client directory currently contains `index.html`, `public/favicon.png`, and empty starter files (`package.json`, `vite.config.ts`, `src/main.tsx`, `src/App.tsx`).
- Next task: initialize `package.json`, install Vite + React + TypeScript dependencies, and configure `tsconfig.json`, `vite.config.ts`, and `index.html`.

---