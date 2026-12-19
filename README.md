# OpsPulse – Service Monitoring Platform

## About the Project

OpsPulse is a web application that I developed to monitor websites and APIs.

Sometimes websites or services may stop working, and it can be difficult to keep track of when they go down and when they start working again. This project helps solve that problem by checking websites at regular intervals and showing their current status.

Users can register, log in and add websites or APIs that they want to monitor. The application shows whether each website is UP or DOWN. If a website stops responding, an incident is created automatically. Once the website starts working again, the incident is marked as resolved.

I developed this project to learn how frontend and backend applications work together and how monitoring and incident tracking can be implemented.

## Features

The main features included in OpsPulse are:

- User registration and login.
- Passwords are protected using bcrypt hashing.
- JWT authentication for secure access.
- Add new websites or APIs for monitoring.
- Edit or delete existing monitors.
- Set how often a website should be checked.
- Automatically check whether a website is available.
- Display the current status as UP or DOWN.
- Create an incident when a website goes down.
- Automatically resolve the incident when the website starts working again.
- View previous incidents and their downtime.
- Each user can access their own monitors and incident records.
- Validate monitor URLs before making health-check requests.
- Reject localhost and private or reserved IP addresses.

## Technologies Used

I used the following technologies to develop this project.

### Frontend

- **React** – Used to create the pages and user interface.
- **Vite** – Used to set up and run the frontend.
- **JavaScript** – Used to add functionality to the application.
- **CSS** – Used for styling the pages and making the application responsive.
- **Axios** – Used to send requests from the frontend to the backend.
- **React Router** – Used for navigation between pages.

### Backend

- **Node.js** – Used to run the backend.
- **Express.js** – Used to create the backend APIs.
- **MongoDB Atlas** – Used to store user, monitor and incident information.
- **Mongoose** – Used to connect the application with MongoDB.
- **JWT** – Used for user authentication.
- **bcrypt** – Used to hash passwords before storing them.
- **ipaddr.js** – Used to identify and reject private or reserved IP addresses.

## How the Application Works

The application has a frontend, a backend and a database.

The frontend is built using React, where users can register, log in and manage their monitors.

When a user performs an action, Axios sends a request to the backend. The backend is built using Node.js and Express.js. It processes the request and uses Mongoose to communicate with MongoDB Atlas.

The backend also has a scheduler that checks the websites added by users. Based on the response, it updates the monitor status and manages the related incidents.

**Basic application flow:**

React Frontend → Axios → Express Backend → Mongoose → MongoDB Atlas

## AI-Assisted Development (Code0)

During the development of OpsPulse, I used the Code0 VS Code extension to understand the project and get help analysing different parts of the code.

Some of the things I explored using Code0 were:

1. **Understanding the project structure:** I used Code0 to understand how the frontend and backend folders were organised and which technologies were used.

2. **Understanding backend startup:** I explored how the backend starts when running `npm run dev` and learned the difference between `app.js` and `server.js`.

3. **Understanding the health API:** I used Code0 to trace the `GET /api/health` request and understand how the backend handles it.

4. **Understanding website monitoring:** I reviewed how the scheduler checks websites and how their status is updated.

5. **Understanding incident management:** I explored how the application creates an incident when a website goes down and resolves it when the website starts working again.

6. **Understanding URL security:** I reviewed the risks of allowing users to submit arbitrary URLs and implemented validation to reject localhost and private or reserved IP addresses before health-check requests.

I checked the suggestions and explanations by looking at the actual project files. Code0 was mainly helpful for understanding the code and the flow of the application. The application features were developed and verified separately.

## Project Structure

The project is organised into two main folders: `client` and `server`.

```text
opspulse-service-monitoring/
├── client/                 # React frontend
├── server/                 # Node.js and Express backend
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── utils/
│           └── urlSecurity.js
├── postman/                # API testing collection
├── docs/
│   └── Screenshots/        # Application screenshots
├── .gitignore
├── README.md
└── CODE0_LOG.md
```

## Requirements

To run this project on your computer, you need:

- Node.js
- npm
- Git
- A MongoDB Atlas account or a MongoDB database

## How to Run the Project

Follow these steps to run OpsPulse locally.

### Step 1: Clone the repository

Open a terminal and run:

```bash
git clone https://github.com/manjubhavya2210/opspulse-service-monitoring.git

cd opspulse-service-monitoring
```

### Step 2: Set up the backend

Go inside the server folder:

```bash
cd server
npm install
```

After installing the packages, create your environment file using the example file:

```powershell
Copy-Item .env.example .env
```

Open the `.env` file and enter your own MongoDB connection string and a secure JWT secret.

Do not share this file or upload it to GitHub because it contains private configuration details.

### Step 3: Start the backend

Run this command inside the server folder:

```bash
npm run dev
```

The backend will start at:

`http://localhost:5000`

### Step 4: Start the frontend

Open a second terminal and go to the project folder. Then enter the client folder:

```bash
cd client
npm install
npm run dev
```

Vite will show a local address in the terminal. Usually, it is:

`http://localhost:5173`

Open that address in your browser to use the application.

## API Endpoints

These are the main API endpoints available in the project.

The local backend base URL is:

`http://localhost:5000/api`

### Authentication

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/auth/register` | Creates a new user account |
| POST | `/auth/login` | Logs in an existing user |

### Monitors

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/monitors` | Gets the user's monitors |
| POST | `/monitors` | Adds a new monitor |
| GET | `/monitors/:id` | Gets a particular monitor |
| PUT | `/monitors/:id` | Updates a monitor |
| DELETE | `/monitors/:id` | Deletes a monitor |

### Incidents

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/incidents` | Gets all incidents |
| GET | `/incidents/open` | Gets incidents that are still open |
| GET | `/incidents/resolved` | Gets resolved incidents |
| GET | `/incidents/:id` | Gets a particular incident |

A valid JWT token is required to access protected endpoints.

## How Website Monitoring Works

The monitoring process is simple:

1. The user registers and logs in.
2. The user adds a website or API to the dashboard.
3. The scheduler checks the active monitors automatically.
4. The application checks the website's response and updates its status.
5. If the website is unavailable, its status changes to DOWN and an incident is created.
6. When the website starts responding successfully again, its status changes to UP and the incident is resolved.
7. The application keeps a record of the incident and the time the service was unavailable.

This helps users see which websites are working and keep track of previous downtime.

## API Testing

I used Postman to test the backend APIs.

The Postman collection is available in the `postman/collections/` folder.

Using Postman, API requests can be sent to check the different backend operations. For protected APIs, the user first needs to log in and use the JWT token returned by the login API.

## Project Validation and Testing

I checked the frontend using ESLint and the production build command.

To perform these checks, open the client folder and run:

```bash
npm run lint
npm run build
```

Both commands completed successfully during development.

I also performed manual testing of the main application features, including:

- User login and registration.
- Adding, editing and deleting monitors.
- Checking public website availability.
- Viewing incident information.
- Verifying incident creation and resolution.
- Testing URL security validation.

### URL Security Validation Tests

I tested the URL security utility with the following examples:

| Test URL | Expected result | Actual result |
|---|---|---|
| `https://www.google.com` | Allowed | Passed |
| `http://127.0.0.1` | Blocked | Passed |
| `http://192.168.1.1` | Blocked | Passed |
| `http://localhost` | Blocked | Passed |

I also tested the validation on the deployed application. The backend rejected `http://127.0.0.1` with a URL validation error instead of saving it as a monitor.

The backend JavaScript files were checked using Node.js syntax checks, and `git diff --check` completed without errors.

An automated backend testing framework has not been set up yet. The backend security checks described above were performed manually.

## Known Limitations

There are a few things that can be improved in the future:

- An automated backend testing framework has not been set up yet.
- Monitoring depends on the backend server running properly.
- The current deployment uses a free Render instance, which may spin down after inactivity and cause delays when the service starts again.
- The current version does not include email or SMS notifications when a website goes down.
- Advanced monitoring reports and analytics are not included.
- The current URL security validation reduces SSRF risks by checking IP addresses and DNS results before making health-check requests. However, DNS rebinding is still a possible limitation because the fetch request performs its own DNS lookup. This implementation should not be considered complete SSRF protection.

These features and improvements can be considered for future development.

## Security

I included the following security measures in the application:

- Passwords are hashed using bcrypt before being stored.
- JWT authentication is used for protected pages and API requests.
- Users can access only their own monitors and incident records.
- Environment variables are used for private configuration.
- Private credentials and `.env` files are not included in the GitHub repository.
- Only HTTP and HTTPS monitor URLs are accepted.
- Localhost and local domain names are rejected.
- Private and reserved IP addresses are rejected.
- Domain names are resolved before health-check requests, and requests are rejected if they resolve to non-public IP addresses.

**Security limitation:** The URL validation provides an additional layer of protection against Server-Side Request Forgery (SSRF), but it does not completely eliminate DNS rebinding risks. Further improvements, such as pinning the validated IP address to the outgoing request and validating redirect destinations, would be needed for stronger protection.

## Project Status

The main features of OpsPulse have been developed, and the application has been deployed.

You can access the application and source code using the links below.

**Live Application:**  
https://opspulse-service-monitoring.vercel.app

**Backend Health Check:**  
https://opspulse-service-monitoring.onrender.com/api/health

**GitHub Repository:**  
https://github.com/manjubhavya2210/opspulse-service-monitoring

## Application Screenshots

Here are a few screenshots showing how the application looks.

### Login Page

This is the login page where users can enter their account details to access OpsPulse.

![Login Page](docs/Screenshots/login.png)

### Dashboard

The dashboard shows the user's monitors and provides an option to add new websites for monitoring.

![Dashboard](docs/Screenshots/dashboard.png)

### Monitors and Incident History

This section shows the monitored websites along with the incident history.

![Monitors and Incident History](docs/Screenshots/monitor-incidents.png)

## License

This project was developed for educational purposes.
