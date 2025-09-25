tRPC Todo (No-DB) — Learning Project

# Overview
A minimal Todo application built to learn tRPC. It uses hardcoded user authentication, stores an opaque token in an HTTP-only cookie, validates inputs with Zod on the backend, and intentionally avoids any database for simplicity.

# Features
- Login with hardcoded credentials

- Protected Todo routes (you must be logged in to access the list)

- Add a new todo

- Toggle a todo’s completed state

# Tech Stack
- tRPC for type-safe API procedures

- Zod for backend input validation

- HTTP-only cookies for session tokens

- In-memory stores for session and todos (no database)

# How Auth Works
Credentials are checked against hardcoded values on login.

On successful login, the server generates an opaque token and sets it in an HTTP-only cookie.

A simple in-memory session map associates token → user.

A tRPC middleware checks for a valid token and attaches the user to the context for protected procedures.


# Limitations
- No database; todos and sessions are in memory and reset on restart.

- Not production-ready (no CSRF protection, no password hashing, no refresh/expiry handling, no proper error management).

- Single-user demo by design.
  

# RUN

To run this project you need to have node v18+,fellow those steps to run the website:
1. Clone the repository:
```bash
   git clone https://github.com/achrafOuk/hello-world-trpc/
```
2. Install frontend dependencies and run it:
``` bash
cd frontend
npm install
npm run dev
```

3. Install backend dependencies and run it:
``` bash
cd backend
npm install
npm run dev
```
4.Serve the application:

visit the link http://localhost:3000 to see the project.






