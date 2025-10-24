# Task Management API

## Overview

This is a **Task Management REST API** built using **Express.js**, with a clean **service-controller-router architecture**.  
The API provides full CRUD functionality for tasks, as well as a **mock authentication system** with **encrypted token-based auth**.

The project is designed to be **production-ready** with:

- Proper status codes and consistent JSON responses.
- Centralized **error handling** using `AppError` and `errorMiddleware`.
- Input validation using **Joi**.
- Unit testing for controllers and services.
- MongoDB as the database, with indexes for query performance.

---

## Features

### Authentication (Mock)

- `POST /api/login` returns a **mock token** containing user information.
- Token is **encrypted end-to-end** using **AES with a single private key**, ensuring payload confidentiality.
- `authMiddleware` verifies and decrypts token for protected routes.

### Task Module

- `GET /api/tasks` — supports filter (`status`), pagination (`page`, `limit`), and sort (`sort`, `order`).
- `POST /api/tasks` — create a task (validated input).
- `PUT /api/tasks/:id` — update a task.
- `DELETE /api/tasks/:id` — delete a task.
- **All routes** are protected and require valid token.

---

## Design Decisions

### 1. Service Pattern

- **Controllers** handle HTTP request/response and call services.
- **Services** handle business logic and database operations.
- **Middleware** handles validation, authentication, and error handling.
- This separation ensures **clean code**, **testability**, and **scalability**.

### 2. Input Validation

- Used **Joi** at the **route level** to keep controllers clean.
- All inputs are validated before reaching the service layer.
- Errors are thrown as `AppError` with proper status codes.

### 3. Token Encryption

- Decided to **encrypt the mock token payload** using **AES with a private key**
- This ensures that **sensitive information in the token cannot be read** on the client side.
- Middleware decrypts and verifies token for each request.

### 4. Error Handling

- Centralized **error middleware** catches all errors.
- `AppError` standardizes error messages and status codes.
- All endpoints return consistent response format:

```json
{
  "status": "success|error",
  "message": "Informative message",
  "data": {...}
}
```

## Database Design and Indexes

### Task Schema

- Fields: title, description, status, userId, createdAt, updatedAt.
- Indexes
- db/indexes.js contains:
- db.tasks.createIndex({ status: 1 });
- db.tasks.createIndex({ createdAt: -1 });
- db.tasks.createIndex({ userId: 1 });

### Reasons:

- status index → improves filter queries (e.g., GET /tasks?status=pending).
- createdAt index → improves sorting by creation date.
- userId index → efficient queries for tasks assigned to a specific user.
- Strength: These indexes are simple but effective, optimized for the API queries implemented, and provide fast filtering, sorting, and pagination.
