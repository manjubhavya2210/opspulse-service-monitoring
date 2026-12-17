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
- Jest
- Supertest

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
- [ ] Git ignore configured
- [ ] Initial documentation created
- [ ] Initial Git commit

## Development Status

Phase 0 - Environment and project preparation.
Application development has not started.
