# OpsPulse - Challenge Log

## Project Overview

OpsPulse is a website and API monitoring application.

Users can add websites or APIs to the application and monitor whether they are working properly. The application checks them regularly, shows their status as UP or DOWN, and creates incidents when a service goes down. When the service starts working again, the incident is automatically resolved.

## MVP Scope

- Add, edit and delete website/API monitors.
- Check monitor availability at regular intervals.
- Display UP and DOWN statuses.
- Automatically create incidents when a service goes down.
- Resolve incidents when a service recovers.
- Calculate and store downtime duration.
- Provide user registration and login.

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
- ESLint for frontend code checking.
- Vite production build for frontend verification.
- Automated backend testing is not configured yet.

## Project Structure

- `client/` - Contains the frontend application.
- `server/` - Contains the backend application.
- `docs/` - Contains project documentation and screenshots.
- `postman/` - Contains API testing resources.

## Environment Setup

- Node.js: v22.20.0
- npm: 10.9.3
- Git: 2.51.0.windows.2
- VS Code: 1.151.0
- Postman: Installed
- MongoDB Atlas: Existing free Cluster0

## Security Rules

During development, I followed these basic security practices:

- Never commit `.env` files to GitHub.
- Keep database credentials and other secrets outside the source code.
- Use environment variables for sensitive information.
- Validate monitor URLs before making health-check requests.

## Current Progress

- [x] Node.js installed and verified.
- [x] npm installed and verified.
- [x] Git initialized.
- [x] VS Code installed and verified.
- [x] Postman installed.
- [x] MongoDB Atlas account set up.
- [x] Database user created.
- [x] IP address added to MongoDB Atlas.
- [x] Project folder structure created.
- [x] Git ignore configured.
- [x] Initial documentation created.
- [x] Initial Git commit completed.

## Development Status

Phase 0 - Environment and project preparation: Completed.

### Application Development

- [x] Backend implementation.
- [x] Frontend implementation.
- [x] User authentication.
- [x] Website and API monitoring.
- [x] Incident creation and resolution.
- [x] Initial application testing.
- [x] Code0 repository analysis.
- [x] Code0 security review.
- [x] Incident service refactoring using Code0.
- [x] Backend syntax verification.
- [x] Frontend ESLint verification.
- [x] Frontend production build verification.

### Remaining Tasks

- [ ] Set up automated backend tests.
- [ ] Complete final incident workflow verification after refactoring.

## CODE0 AI Development Activity

### Tool Used

- Code0 VS Code Extension by Frigga.
- GitHub Copilot CLI installed and authenticated.

### Activity 1 - Understanding the Project Structure

**Objective:** Understand how the existing OpsPulse application is organised and how its different parts work together.

**What I did using Code0:**

- Asked Code0 to analyse the existing project structure.
- Identified the frontend and backend technologies.
- Reviewed the backend folders, including config, controllers, middleware, models, routes and services.
- Traced how the application starts when running `npm run dev`.
- Checked how the `/api/health` endpoint works.
- Understood the difference between `app.js` and `server.js`.
- Reviewed the monitoring and incident-management flow.
- Asked Code0 to identify possible improvements in the existing application.

**What I understood:**

- `app.js` handles Express application configuration, while `server.js` starts the server.
- The application connects to MongoDB before starting the HTTP server.
- The scheduler runs health checks for the registered monitors.
- Incidents are created when monitors go DOWN and resolved when they return UP.
- There were some areas where security, error handling and testing could be improved.

**Result:**

I got a better understanding of the existing codebase and identified areas that needed further attention. No application source files were intentionally modified during this activity.

### Activity 2 - Reviewing Application Security

**File reviewed:** `server/src/services/healthCheckService.js`

**Objective:** Check how the application handles monitor URLs and identify possible security problems.

**What I did using Code0:**

- Asked Code0 to review the health-check service.
- Checked how URLs are fetched during monitoring.
- Asked it to identify possible SSRF vulnerabilities.
- Reviewed the handling of localhost, private IP addresses and internal network addresses.
- Checked timeout and redirect handling.
- Discussed the possibility of DNS rebinding attacks.
- Reviewed the suggested improvements.

**What I found:**

- The original URL validation needed stronger checks for private and reserved IP addresses.
- Hostnames needed to be checked through DNS resolution.
- DNS rebinding could still be a possible security risk.
- Redirect handling needed to be restricted.

**What was done afterward:**

Based on the review, URL security improvements were implemented during project development.

- Added checks for private and reserved IP addresses.
- Added DNS resolution checks for hostnames.
- Restricted monitor URLs to HTTP and HTTPS.
- Disabled automatic redirect following during health checks.

**Result:**

The URL validation improvements were tested with public, private and local addresses. DNS rebinding remains a known limitation because the validation lookup and the actual fetch can use separate DNS lookups.

### Activity 3 - Improving Incident Service Code

**File reviewed:** `server/src/services/incidentService.js`

**Objective:** Make the incident-management code easier to understand and maintain without changing its existing functionality.

**What I did using Code0:**

- Asked Code0 to explain how incidents are created and resolved.
- Reviewed how duplicate open incidents are prevented.
- Checked how incident duration is calculated.
- Asked it to identify unnecessary complexity and possible improvements.
- Reviewed the suggested refactoring before allowing the changes.

**Changes made using Code0:**

- Added `openIncidentFilter()` to keep the open-incident search conditions in one place.
- Added `createIncident()` to handle incident creation.
- Added `resolveIncident()` to handle incident resolution and duration calculation.
- Simplified `updateIncident()` by using these helper functions.
- Kept the existing duplicate-key error handling (`11000`).
- Preserved the existing UP and DOWN behaviour.
- Kept the handling of unexpected status values unchanged.

**Verification:**

- Ran `node --check src/services/incidentService.js`.
- Ran `git diff --check`.
- Reviewed the changes using `git diff`.
- Confirmed that only the intended incident service file was modified for this refactoring.
- Committed and pushed the changes to GitHub.

**Git commit:** `76fc85d`

**Result:**

The incident service was refactored successfully. The existing incident creation, duplicate prevention and resolution logic were preserved.

## Verification and Outcome

The following checks were completed during project development:

- Frontend ESLint check passed.
- Frontend production build completed successfully.
- Backend syntax checks passed for the checked files.
- URL validation was tested with public and private IP addresses and localhost.
- The deployed backend rejected a localhost URL during monitor creation.
- README documentation was updated with security validation details.
- Incident service refactoring was committed and pushed to GitHub.

### Testing Limitations

Postman was used for manual API testing. An automated backend testing framework such as Jest or Supertest has not been configured yet.

### Known Security Limitation

DNS rebinding protection is not complete. Stronger protection using IP pinning and additional redirect validation may be considered in future improvements.