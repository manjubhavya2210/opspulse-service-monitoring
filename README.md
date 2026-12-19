# OpsPulse – Website and API Monitoring Platform

## About the Project

OpsPulse is a full-stack web application designed to monitor websites and APIs and track their availability.

A website or service can become unavailable without its users or administrators immediately noticing. OpsPulse helps address this by checking registered websites at regular intervals and displaying their current availability.

Users can create an account, log in, and add websites or APIs they want to monitor. The application automatically checks each service and displays its status as **UP** or **DOWN**. When a monitored service becomes unavailable, OpsPulse creates an incident. Once the service becomes available again, the incident is automatically marked as resolved, with its downtime duration recorded.

I developed OpsPulse to gain practical experience with full-stack development, including frontend and backend communication, database integration, authentication, background monitoring, API development, and incident management.

## Features

The main features of OpsPulse include:

- User registration and login.
- Secure password storage using bcrypt hashing.
- JWT-based authentication.
- Add, edit, and delete website or API monitors.
- Configure monitoring intervals.
- Automatically check website availability.
- Display monitor status as UP or DOWN.
- Automatically create incidents when a monitored service goes down.
- Prevent duplicate open incidents for the same monitor.
- Automatically resolve incidents when a service recovers.
- View incident history and downtime duration.
- Maintain separate monitors and incident records for each user.
- Validate monitor URLs before making health-check requests.
- Reject localhost and private or reserved IP addresses.

## Technologies Used

### Frontend

- **React.js** – Builds the user interface and application pages.
- **Vite** – Provides the frontend development environment and production build.
- **JavaScript** – Implements application functionality.
- **CSS** – Handles styling and responsive layouts.
- **Axios** – Connects the frontend to the backend APIs.
- **React Router** – Manages navigation between application pages.

### Backend

- **Node.js** – Runs the backend application.
- **Express.js** – Handles HTTP requests and provides REST API endpoints.
- **MongoDB Atlas** – Stores user, monitor, and incident information.
- **Mongoose** – Handles database models and MongoDB operations.
- **JWT** – Provides authentication and protected API access.
- **bcrypt** – Hashes user passwords.
- **ipaddr.js** – Helps identify and reject private or reserved IP addresses during URL validation.

## Application Architecture

OpsPulse follows a client-server architecture, with MongoDB Atlas used for data storage.

The React frontend provides the interface for users to register, log in, and manage their monitors. Axios sends requests to the Express backend, which processes the requests and communicates with the database through Mongoose.

The backend also includes a monitoring scheduler that periodically checks registered websites, updates their availability status, and manages related incidents.

### Basic Application Flow

React Frontend → Axios → Express.js Backend → Mongoose → MongoDB Atlas

### Monitoring Workflow

1. A user registers and logs in.
2. The user adds a website or API to the dashboard.
3. The monitoring scheduler checks active monitors at their configured intervals.
4. The application checks the website's availability and updates its status.
5. If the website becomes unavailable, its status changes to DOWN and an incident is created.
6. If the website becomes available again, its status changes to UP and the existing incident is resolved.
7. The application records the incident details, resolution time, and downtime duration.

## AI-Assisted Development – Code0

During the development of OpsPulse, I used the Code0 VS Code extension to understand the existing codebase, review implementation details, identify possible improvements, and improve the structure of the backend.

The following are three activities where I used Code0.

### 1. Understanding the Project Structure

I started by using Code0 to understand how the project was organised and how its frontend and backend components worked together.

The activity included:

- Exploring the project folders and important backend files.
- Understanding how the backend starts using `npm run dev`.
- Learning the responsibilities of `app.js` and `server.js`.
- Tracing how the `GET /api/health` endpoint works.
- Exploring how the monitoring scheduler checks websites and updates their status.
- Reviewing the incident creation and resolution workflow.

**Independent verification:** I reviewed the actual source files and checked the explanations provided by Code0 against the implementation.

**Outcome:** This helped me understand the overall project structure and how the different components communicate with one another.

### 2. Reviewing Application Security

I used Code0 to review the health-check service and understand potential security risks when users submit URLs for monitoring.

The review covered:

- How monitor URLs are handled.
- Potential Server-Side Request Forgery (SSRF) vulnerabilities.
- Risks involving localhost and private IP addresses.
- DNS resolution and DNS rebinding.
- Request timeout and redirect handling.

**Independent verification:** During development, I implemented additional URL validation and tested public URLs, localhost addresses, and private IP addresses. I also verified that the deployed backend rejected a localhost URL instead of saving it as a monitor.

**Outcome:** Additional URL validation and security checks were implemented. DNS rebinding remains a known limitation because URL validation and the actual fetch request can perform separate DNS lookups.

### 3. Improving the Incident Service

I used Code0 to review `server/src/services/incidentService.js` because I wanted to make the incident-management logic easier to understand and maintain.

The activity included:

- Understanding how incidents are created when a monitor goes DOWN.
- Reviewing how existing open incidents are identified.
- Understanding how incidents are resolved when a monitor returns UP.
- Exploring ways to organise the existing logic into smaller helper functions.
- Reviewing the suggested changes before allowing Code0 to modify the incident service file.

**Changes made:**

- Added `openIncidentFilter()` to organise the conditions used to find an open incident.
- Added `createIncident()` to handle incident creation.
- Added `resolveIncident()` to handle incident resolution and downtime calculation.
- Simplified `updateIncident()` by using these helper functions.
- Preserved duplicate-key error handling to prevent duplicate incidents during simultaneous requests.

**Independent verification:** I reviewed the updated code, ran `node --check` and `git diff --check`, and inspected the changes using Git.

I also manually verified the incident workflow through the deployed application:

- An incident was created when a monitor went DOWN.
- Repeated DOWN checks did not create duplicate open incidents.
- The incident was resolved when the monitor recovered.
- The resolution time and downtime duration were recorded.

**Outcome:** The incident service became more organised and readable while retaining its intended functionality. The changes were committed and pushed to GitHub.

### My Experience Using Code0

Using Code0 helped me approach unfamiliar parts of the project more confidently. It was useful for understanding the existing implementation, reviewing security concerns, and exploring ways to improve the backend code.

I treated its suggestions as guidance rather than accepting every change automatically. I reviewed the relevant source files, checked the modifications, and tested the important application workflows independently.

This experience helped me improve my understanding of the codebase and learn how AI-assisted development can support software development when combined with independent verification.

## Project Structure

The project is organised into two main folders: `client` and `server`.

```text
opspulse-service-monitoring/
├── client/                  # React frontend
├── server/                  # Node.js and Express backend
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── utils/
│           └── urlSecurity.js
├── postman/                 # API testing resources
├── docs/
│   └── Screenshots/         # Application screenshots
├── .gitignore
├── README.md
└── CODE0_LOG.md
```

## Requirements

To run OpsPulse locally, you need:

- Node.js
- npm
- Git
- A MongoDB Atlas account or another MongoDB database
- A code editor such as Visual Studio Code

## Installation and Setup

Follow these steps to run the application locally.

### Step 1: Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/manjubhavya2210/opspulse-service-monitoring.git

cd opspulse-service-monitoring
```

### Step 2: Set Up the Backend

Navigate to the server folder:

```bash
cd server
npm install
```

Create your environment file from the example:

```powershell
Copy-Item .env.example .env
```

Open the `.env` file and provide your MongoDB connection string and a secure JWT secret.

Keep your environment file private. Do not upload or share it because it contains sensitive configuration details.

### Step 3: Start the Backend

Run the following command inside the `server` folder:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Step 4: Set Up and Start the Frontend

Open a second terminal in the project root folder and navigate to the client folder:

```bash
cd client
npm install
npm run dev
```

Vite will display the frontend development URL in the terminal. The default address is usually:

`http://localhost:5173`

Open the displayed address in your browser to access OpsPulse.

## API Endpoints

The main backend API endpoints are listed below.

**Base URL:**

`http://localhost:5000/api`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Creates a new user account |
| POST | `/auth/login` | Authenticates an existing user |

### Monitors

| Method | Endpoint | Description |
|---|---|---|
| GET | `/monitors` | Retrieves the user's monitors |
| POST | `/monitors` | Adds a new monitor |
| GET | `/monitors/:id` | Retrieves a particular monitor |
| PUT | `/monitors/:id` | Updates an existing monitor |
| DELETE | `/monitors/:id` | Deletes a monitor |

### Incidents

| Method | Endpoint | Description |
|---|---|---|
| GET | `/incidents` | Retrieves all incidents |
| GET | `/incidents/open` | Retrieves currently open incidents |
| GET | `/incidents/resolved` | Retrieves resolved incidents |
| GET | `/incidents/:id` | Retrieves a particular incident |

Protected endpoints require a valid JWT token.

## API Testing

I used Postman to test the backend APIs and inspect the responses from different operations.

The Postman collection is available in the `postman/collections/` folder.

For protected endpoints, users must first log in and use the JWT token returned by the login API.

## Testing and Validation

During development, I performed manual testing and checked the frontend and backend implementation.

### Frontend Verification

I used ESLint to check the frontend code and Vite to create a production build.

From the `client` folder, run:

```bash
npm run lint
npm run build
```

Both commands completed successfully during development.

### Application Testing

The main application features were manually tested, including:

- User registration and login.
- Adding, editing, and deleting monitors.
- Checking public website availability.
- Viewing monitor status and incident information.

### Incident Workflow Testing

I manually verified the following scenarios through the deployed application:

- An incident is automatically created when a monitor goes DOWN.
- Repeated DOWN checks do not create duplicate open incidents.
- An existing incident is automatically resolved when the monitor recovers.
- The incident records its resolution time and downtime duration.

### URL Security Validation

I tested the URL security utility with the following examples:

| Test URL | Expected Result | Actual Result |
|---|---|---|
| `https://www.google.com` | Allowed | Passed |
| `http://127.0.0.1` | Blocked | Passed |
| `http://192.168.1.1` | Blocked | Passed |
| `http://localhost` | Blocked | Passed |

I also tested URL validation on the deployed application. The backend rejected `http://127.0.0.1` with a URL validation error instead of saving it as a monitor.

Backend JavaScript syntax checks were also performed using Node.js. `git diff --check` completed without errors during development checks.

**Testing limitation:** Postman was used for manual API testing. An automated backend testing framework such as Jest or Supertest has not been configured yet.

## Known Limitations and Future Improvements

There are a few areas that can be improved in future versions of OpsPulse:

- Add an automated backend testing framework.
- Introduce email or SMS notifications when a monitored website goes down.
- Add more detailed monitoring reports and analytics.
- Improve monitoring reliability and background scheduling.
- Strengthen SSRF protection by pinning validated IP addresses to outgoing requests and validating redirect destinations.

The current URL validation checks DNS results and rejects private or reserved IP addresses. However, DNS rebinding remains a possible limitation because the actual fetch request performs its own DNS lookup. Therefore, the current implementation should not be considered complete SSRF protection.

The application is deployed using a free Render instance, which may spin down after inactivity and cause a delay when the backend starts again.

## Security Measures

The following security measures are included in OpsPulse:

- Passwords are hashed using bcrypt before being stored.
- JWT authentication is used for protected API access.
- Users can access only their own monitors and incident records.
- Environment variables are used for private configuration.
- Private credentials and `.env` files are excluded from the GitHub repository.
- Only HTTP and HTTPS monitor URLs are accepted.
- Localhost and local domain names are rejected.
- Private and reserved IP addresses are rejected.
- Domain names are resolved before health-check requests, and requests are rejected if they resolve to non-public IP addresses.

**Security note:** These checks provide additional protection against SSRF attacks but do not completely eliminate DNS rebinding risks. Further improvements are needed for stronger protection.

## Project Status and Links

The main features of OpsPulse have been developed, manually tested, and deployed.

**Live Application:**

https://opspulse-service-monitoring.vercel.app

**Backend Health Check:**

https://opspulse-service-monitoring.onrender.com/api/health

**GitHub Repository:**

https://github.com/manjubhavya2210/opspulse-service-monitoring

## Application Screenshots

The following screenshots show the main pages of OpsPulse.

### Login Page

The login page allows registered users to access their OpsPulse account.

![Login Page](docs/Screenshots/login.png)

### Dashboard

The dashboard displays the user's monitors and provides options to add and manage websites.

![Dashboard](docs/Screenshots/dashboard.png)

### Monitors and Incident History

This section displays monitored websites, their current status, and the related incident history.

![Monitors and Incident History](docs/Screenshots/monitor-incidents.png)

## License

This project was developed for educational purposes.