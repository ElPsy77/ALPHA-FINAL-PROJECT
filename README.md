# TaskTracker Teams Backend

Backend API for the final full-stack project.

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT auth + bcrypt
- express-validator
- Multer (avatar upload)

## Project Structure
- `config/` - DB config
- `models/` - Mongoose models
- `controllers/` - route logic
- `routes/` - API routes
- `middlewares/` - auth, validation, errors
- `utils/` - helper functions
- `docs/` - API documentation

## Setup
1. Install dependencies:
```bash
npm install
```
2. Create `.env` from `.env.example`.
3. Run in dev mode:
```bash
npm run dev
```

Server default URL: `http://localhost:5000`

## API docs
Full endpoint documentation: `docs/API.md`
