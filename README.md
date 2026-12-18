# OpsPulse – Service Monitoring Platform

## About the Project

OpsPulse is a web application developed to monitor websites and APIs. It helps users check whether their services are working properly and keeps track of any downtime.

Users can create monitors for different websites, check their current status, and view incidents whenever a service becomes unavailable. When the service starts working again, the application automatically updates the incident as resolved.

The main idea behind this project is to make website monitoring and incident tracking simple and easy to manage.

## Features

- User registration and login
- Secure login using JWT authentication
- Password protection using bcrypt hashing
- Add, edit and delete website or API monitors
- Set monitoring intervals for websites
- Automatically check whether a website is available
- Display UP and DOWN status
- Create an incident when a monitored service goes down
- Automatically resolve an incident when the service recovers
- View previous incidents and outage duration
- Keep each user's monitors and incident records separate

## Technologies Used

### Frontend
- React – To build the user interface
- Vite – For the frontend development setup
- JavaScript – For application functionality
- CSS – For styling and responsive design
- Axios – To communicate with the backend
- React Router – To navigate between pages

### Backend
- Node.js – To run the backend
- Express.js – To create API routes and handle requests
- MongoDB – To store application data
- Mongoose – To work with MongoDB
- JWT – To manage user authentication
- bcrypt – To hash user passwords

## Project Structure

```text
opspulse-service-monitoring/
├── client/                 # Frontend application
├── server/                 # Backend application
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── services/
├── postman/                # API testing collection
├── docs/
├── .gitignore
├── README.md
└── CODE0_LOG.md
```

## Requirements

Before running the project, make sure you have:

- Node.js installed
- npm installed
- A MongoDB Atlas account or a MongoDB database
- Git installed

## How to Run the Project Locally

### Step 1: Clone the repository

```bash
git clone https://github.com/manjubhavya2210/opspulse-service-monitoring.git

cd opspulse-service-monitoring
```

### ### Step 2: Set up the backend

Open the server folder:

```bash
cd server
npm install
```

Create a `.env` file using the example file:

```bash
cp .env.example .env
```

Open the `.env` file and replace the sample values with your own MongoDB connection string and a secure JWT secret.

Keep your `.env` file private. Do not upload it to GitHub.

### Step 3: Start the backend

Run:

```bash
npm run dev
```

The backend will run at:

http://localhost:5000

### Step 4: Start the frontend

Open another terminal and navigate to the client folder:

```bash
cd client
npm install
npm run dev
```

Open the local frontend address shown in the terminal. It is usually:

http://localhost:5173

## API Endpoints

The backend API uses the following base URL:

`http://localhost:5000/api`

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in to the application |

### Monitors

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/monitors` | View all monitors |
| POST | `/monitors` | Add a new monitor |
| GET | `/monitors/:id` | View a particular monitor |
| PUT | `/monitors/:id` | Update a monitor |
| DELETE | `/monitors/:id` | Delete a monitor |

### Incidents

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/incidents` | View all incidents |
| GET | `/incidents/open` | View ongoing incidents |
| GET | `/incidents/resolved` | View resolved incidents |
| GET | `/incidents/:id` | View a particular incident |

Protected API endpoints require a valid JWT token.

## How Monitoring Works

The monitoring process works in a few simple steps:

1. A user creates an account and logs in.
2. The user adds a website or API that needs to be monitored.
3. The application checks active monitors automatically using its scheduler.
4. The website's response is checked and its status is updated.
5. If the website becomes unavailable, an incident is created.
6. When the website starts responding successfully again, the incident is marked as resolved.
7. The application also records how long the service was unavailable.

## API Testing

Postman was used to test the backend APIs.

The Postman collection is available inside the `postman/collections/` folder. Users can log in through the authentication API and use the returned token to test protected endpoints.

## Project Validation

The frontend was checked using ESLint and a production build.

Run the following commands inside the client folder:

```bash
npm run lint
npm run build
```

The application was also tested manually to check its main features, including login, monitor management, status updates and incident history.

## Security

Some basic security measures have been included in the application:

- Passwords are stored as bcrypt hashes.
- JWT authentication is used for protected routes.
- Users can access only their own monitor and incident records.
- Environment variables are used for sensitive configuration.
- Credentials and private configuration files are excluded from Git.

## Project Status

The main features of OpsPulse have been implemented and tested.

The application is deployed, and its frontend and backend are available online.

**Live Application:** https://opspulse-service-monitoring.vercel.app

**GitHub Repository:** https://github.com/manjubhavya2210/opspulse-service-monitoring

## License

This project was developed for educational purposes.

## Application Screenshots

Here are some screenshots of the OpsPulse application.

### Login Page

Users can log in to their account to access the application.

![Login Page](docs/Screenshots/login.png)



![Monitors and Incident History](docs/Screenshots/monitor-incidents.png)

### Dashboard

The dashboard displays the user's monitors and provides an option to add new websites for monitoring.

![Dashboard](docs/Screenshots/dashboard.png)

### Monitors and Incident History

Users can view their monitored websites and check the incidents recorded when a service becomes unavailable.

![Monitors and Incident History](docs/Screenshots/monitor-incidents.png)
