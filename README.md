# InternTrack

A lightweight backend REST API for managing internship applications, built with Node.js and Express.js. It helps students organize applications by company, role, location, stipend, dates, and application status.

## Features

- Create, list, retrieve, update, partially update, and delete internship records
- Filter applications by company, status, and location
- Request validation for company, role, stipend, and application status
- Unique numeric IDs and JSON responses
- Meaningful HTTP status codes (201, 400, 404, etc.)
- In-memory storage with sample records for testing

## Tech stack

- JavaScript (ES modules)
- Node.js
- Express.js
- Postman (manual API testing)
- Git and GitHub

## Getting started

Install Node.js 20+ and npm, clone the repository, and run:

```bash
npm ci
npm start
```

The API runs at `http://localhost:3000`. For automatic reload during development, use `npm run dev`.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | / | API welcome message |
| GET | /api/internships | List internships; supports company, status, and location filters |
| GET | /api/internships/:id | Retrieve an internship |
| POST | /api/internships | Create an internship |
| PUT | /api/internships/:id | Replace an internship record |
| PATCH | /api/internships/:id | Update selected fields |
| DELETE | /api/internships/:id | Delete an internship |

### Example: create an internship

Send a POST request to `/api/internships` with `Content-Type: application/json`:

```json
{
  "company": "Example Company",
  "role": "Backend Intern",
  "location": "Remote",
  "stipend": 5000,
  "status": "Saved",
  "appliedDate": "2027-01-01",
  "deadline": "2027-01-15"
}
```

Company and role are required. Other fields are optional. Supported statuses: Saved, Applied, Shortlisted, Interview, Selected, Rejected.

### Example: filter applications

```
GET /api/internships?company=google&status=Applied
GET /api/internships?location=remote
```

## Current scope

This is a completed basic backend MVP for learning REST API development. Records are stored in memory and reset when the server restarts. The project does not yet include a database, authentication, or a frontend.

Planned next steps: persistent database storage, stronger validation, automated tests, and a frontend interface.

## Author

Shikhar Mathur - B.Tech Computer Science and Engineering, Manipal University Jaipur.
