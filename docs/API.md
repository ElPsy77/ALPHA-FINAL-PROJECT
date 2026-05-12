# API Documentation

Base URL: `http://localhost:5000/api`

Auth header for protected routes:
`Authorization: Bearer <token>`

## Auth
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me` (protected)

## Users
- `GET /users` (protected)
- `GET /users/:id` (protected)
- `PUT /users/me` (protected)
- `POST /users/avatar` (protected, form-data: `avatar`)
- `GET /users/my-tasks` (protected)

## Projects
- `POST /projects` (protected)
- `GET /projects` (protected)
- `GET /projects/:id` (protected)
- `PUT /projects/:id` (protected)
- `DELETE /projects/:id` (protected)

## Tasks
- `POST /tasks` (protected)
- `GET /tasks` (protected)
  - Query params:
    - `projectId=<mongoId>`
    - `my=true|false`
- `GET /tasks/:id` (protected)
- `PUT /tasks/:id` (protected)
- `DELETE /tasks/:id` (protected)

## Tags
- `POST /tags` (protected)
- `GET /tags` (protected)
- `GET /tags/:id` (protected)
- `PUT /tags/:id` (protected)
- `DELETE /tags/:id` (protected)

## Main Data Models

### User
- `name`
- `email`
- `password` (hashed)
- `avatar`

### Project
- `title`
- `description`
- `owner` -> `User`

### Task
- `title`
- `description`
- `status` (`Todo`, `In Progress`, `Done`)
- `priority` (`Low`, `Medium`, `High`)
- `projectId` -> `Project`
- `assignee` -> `User`
- `tags` -> many-to-many with `Tag`

### Tag
- `name`
- `color`
