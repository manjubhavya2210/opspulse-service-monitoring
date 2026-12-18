
# OpsPulse – Service Monitoring Platform

OpsPulse is a full-stack service monitoring application that allows users to monitor websites and APIs, track their availability, and manage incidents when services become unavailable.

## Features

- User registration and login
- JWT-based authentication
- Secure password hashing using bcrypt
- Create and manage website/API monitors
- Configure monitoring intervals
- Automatic health checks
- Track UP and DOWN service statuses
- Automatically create incidents when a service goes down
- Automatically resolve incidents when a service recovers
- View incident history and outage duration
- User-specific monitor and incident data

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## Project Structure

```text
opspulse-service-monitoring/
├── client/                 # React frontend
├── server/                 # Express backend
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── services/
├── postman/                # API collection
├── docs/
├── .gitignore
├── README.md
└── CODE0_LOG.md
```

## Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account or accessible MongoDB database
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd opspulse-service-monitoring
```

### 2. Configure the backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure these variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Use your own MongoDB connection string and a securely generated JWT secret. Never commit your `.env` file.

### 3. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend runs on:

http://localhost:5000

### 4. Configure and start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the frontend at:

http://localhost:5173

## API Overview

Base URL:

`http://localhost:5000/api`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Log in a user |

### Monitors

| Method | Endpoint | Description |
|---|---|---|
| GET | `/monitors` | Get user monitors |
| POST | `/monitors` | Create a monitor |
| GET | `/monitors/:id` | Get a monitor |
| PUT | `/monitors/:id` | Update a monitor |
| DELETE | `/monitors/:id` | Delete a monitor |

### Incidents

| Method | Endpoint | Description |
|---|---|---|
| GET | `/incidents` | Get all incidents |
| GET | `/incidents/open` | Get open incidents |
| GET | `/incidents/resolved` | Get resolved incidents |
| GET | `/incidents/:id` | Get an incident by ID |

Protected endpoints require a valid JWT Bearer token.

## Monitoring Workflow

1. A user registers and logs in.
2. The user creates a website or API monitor.
3. The monitoring scheduler checks active monitors.
4. The application updates the monitor status.
5. If a monitor goes DOWN, an incident is created.
6. When the monitor recovers, the incident is resolved and its duration is recorded.

## API Testing

The Postman collection is available in the `postman/collections/` directory.

Use the login request to authenticate and save the returned token in the collection variable.

## Validation

Frontend validation commands:

```bash
cd client
npm run lint
npm run build
```

Postman is used for manual API testing.

Automated backend tests are not yet configured.

## Security

- Passwords are hashed using bcrypt.
- Protected API routes use JWT authentication.
- User data is scoped to the authenticated user.
- Environment files containing credentials are excluded from Git.
- Never publish database connection strings, JWT secrets, or real passwords.

## Project Status

OpsPulse currently includes the core authentication, monitoring, incident management, and frontend dashboard functionality.

Deployment and final production validation are pending.

## License

This project is currently provided for educational and development purposes.
