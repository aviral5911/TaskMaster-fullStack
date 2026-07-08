# Task Management Application

A full-stack task management app with secure, per-user task tracking — built end-to-end from database schema to deployed frontend.

## Features

- User registration and login secured with JWT-based authentication
- Full CRUD on tasks, scoped per-user (no cross-user data access)
- React frontend consuming the REST API
- Deployed and publicly accessible — backend on Render, frontend on Vercel

## Architecture

- **Backend:** Java, Spring Boot, Spring Security, Hibernate/JPA, MySQL
- **Auth:** Stateless JWT authentication via a custom `OncePerRequestFilter`; public routes (`/login`, `/register`) are explicitly excluded from the filter chain, all other endpoints are protected.
- **Data isolation:** Per-user access control enforced at the service layer — a user can only read/modify their own tasks.
- **Frontend:** React.js, consuming the backend REST API directly.

## Tech Stack

**Backend:** Java, Spring Boot, Spring Security, Hibernate/JPA, MySQL, JWT
**Frontend:** React.js, HTML, CSS
**Deployment:** Render (backend), Vercel (frontend)

## Live Demo

- deployed url (frontend) : [zippy-tapioca-e1f74e.netlify.app]



### Prerequisites
- Java 17+, Maven
- Node.js, npm
- MySQL running locally (or update `application.properties` with your DB credentials)

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/tasks` | Get all tasks for the authenticated user |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |

*(Adjust endpoints above to match your actual controller routes)*

## Project Structure

```
task-master/
├── backend/
│   ├── src/main/java/...
│   └── pom.xml
└── frontend/
    ├── src/
    └── package.json
```

## Author

**Aviral Choudhary**
[LinkedIn](https://www.linkedin.com/in/aviral-choudhary-68b7ba291/) · [GitHub](https://github.com/aviral5911)
