# OpsPulse - Challenge Log

## Project Overview

OpsPulse is a website and API monitoring application.

Users can add websites or APIs to monitor. The application checks their availability, automatically creates incidents when services go down, and closes incidents when services recover.

## MVP Scope

- Add and manage website/API monitors.
- Periodically check monitor availability.
- Display UP and DOWN statuses.
- Automatically create incidents for outages.
- Automatically resolve incidents after recovery.
- Record outage duration.
- User authentication.

## Technology Stack

### Frontend
- React
- Vite
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

### Authentication
- JWT
- bcrypt

### Testing
- Postman for manual API testing.
- Frontend ESLint and production build verification.
- Automated test framework: Not yet configured.

## Project Structure

- client/ - Frontend application
- server/ - Backend application
- docs/ - Project documentation
- postman/ - API testing resources

## Environment Setup

- Node.js: v22.20.0
- npm: 10.9.3
- Git: 2.51.0.windows.2
- VS Code: 1.151.0
- Postman: Installed
- MongoDB Atlas: Existing free Cluster0

## Security Rules

- Never commit .env files.
- Never expose database credentials.
- Keep secrets outside source code.
- Use environment variables for sensitive configuration.

## Current Progress

- [x] Node.js verified
- [x] npm verified
- [x] Git initialized
- [x] VS Code verified
- [x] Postman installed
- [x] MongoDB Atlas account verified
- [x] Database user created
- [x] IP address added
- [x] Project folder structure created
- [x] Git ignore configured
- [x] Initial documentation created
- [x] Initial Git commit

## Development Status

Phase 0 - Environment and project preparation: Completed.

### Application Development
- [x] Backend implementation
- [x] Frontend implementation
- [x] User authentication
- [x] Website/API monitoring
- [x] Incident management
- [x] Initial functional verification
- [x] CODE0 repository analysis

### Remaining Tasks
- [ ] Final testing and validation
- [ ] Documentation completion
- [ ] GitHub push
- [ ] Deployment
- [ ] Live application verification

## CODE0 AI Development Activity

### Tool
- Code0 VS Code Extension by Frigga.
- GitHub Copilot CLI installed and authenticated.

### Activity Performed
- Analysed the OpsPulse repository structure.
- Identified frontend and backend technologies.
- Reviewed backend configuration, controllers, middleware, models, routes and services.
- Traced execution from npm run dev to server startup.
- Traced the GET /api/health request.
- Explained the separation of app.js and server.js.
- Reviewed monitoring and incident-management workflows.
- Identified potential architectural and security improvements.

### Key Findings
- Express application configuration is separated from server startup.
- MongoDB connection is established before the HTTP server starts.
- Monitoring services perform scheduled health checks.
- Incidents are created during downtime and resolved after recovery.
- Frontend API configuration needs improvement for deployment.
- Automated testing and further security hardening should be reviewed.

### Verification and Outcome
- CODE0 analysis completed successfully.
- Analysis was performed without intentionally modifying application source files.
- Findings recorded for final review.
- Suggested improvements will be individually verified before implementation.