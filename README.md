# Auth Service API

A backend authentication and user management service built with Node.js, Express, and MongoDB. It implements JWT-based access/refresh token authentication, email verification, and a forgot/reset password flow with hashed temporary tokens.

This is the auth module of a larger project management API I'm building. The project, task, and team-membership modules are still in development and not included in this repo yet — see [Roadmap](#roadmap) below.

## Features

- User registration and login with hashed passwords (bcrypt)
- JWT access tokens + refresh tokens, with refresh token rotation
- HTTP-only cookie based session handling
- Email verification via signed, hashed, time-limited tokens
- Forgot password / reset password flow
- Change password for authenticated users
- Centralized error handling and consistent JSON API response shape
- Request validation with express-validator

## Tech Stack

Node.js, Express 5, MongoDB with Mongoose, JWT, bcrypt, express-validator, Nodemailer + Mailgen (for transactional emails).

## Getting Started

### Prerequisites

- Node.js 18+
- A MongoDB instance (local or Atlas)
- An SMTP provider for sending email (e.g. [Mailtrap](https://mailtrap.io) for local testing)

### Installation

```bash
git clone <your-repo-url>
cd auth-service-api
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and fill in your own values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `PORT` | Port the server listens on |
| `CORS_ORIGIN` | Allowed origin(s) for CORS, comma-separated |
| `ACCESS_TOKEN_SECRET` / `ACCESS_TOKEN_EXPIRY` | JWT access token secret and expiry (e.g. `1d`) |
| `REFRESH_TOKEN_SECRET` / `REFRESH_TOKEN_EXPIRY` | JWT refresh token secret and expiry (e.g. `10d`) |
| `MAILTRAP_SMTP_HOST` / `_PORT` / `_USER` / `_PASS` | SMTP credentials for sending verification/reset emails |
| `FORGOT_PASSWORD_REDIRECT_URL` | Frontend URL the password reset email links to |
| `NODE_ENV` | Set to `production` to enable secure cookies |

### Running

```bash
npm run dev   # development, with nodemon
npm start     # production
```

The API will be available at `http://localhost:<PORT>`.

## API Endpoints

All routes are prefixed with `/api/v1/auth`.

| Method | Endpoint | Auth required | Description |
|---|---|---|---|
| POST | `/register` | No | Register a new user, sends verification email |
| POST | `/login` | No | Log in, returns access/refresh tokens as cookies |
| GET | `/verify-email/:verificationToken` | No | Verify a user's email address |
| POST | `/refresh-token` | No | Exchange a valid refresh token for a new access token |
| POST | `/forgot-password` | No | Request a password reset email |
| POST | `/reset-password/:resetToken` | No | Reset password using a reset token |
| POST | `/logout` | Yes | Log out and clear auth cookies |
| GET | `/current-user` | Yes | Get the currently authenticated user |
| POST | `/change-password` | Yes | Change password while logged in |
| POST | `/resend-email-verification` | Yes | Resend the email verification link |

Health check is available at `GET /api/v1/healthcheck`.

## Project Structure

```
src/
├── controllers/   # Request handlers (business logic)
├── db/            # MongoDB connection
├── middlewares/   # Auth (JWT) and request validation middleware
├── models/        # Mongoose schemas
├── routes/        # Express route definitions
├── utils/         # ApiError, ApiResponse, asyncHandler, mail
└── validators/     # express-validator rule sets
```

## Roadmap

This is an in-progress project. Planned next:

- Project, task, subtask, and note CRUD endpoints
- Role-based project membership (admin / project admin / member)
- File attachments on tasks

## License

ISC
