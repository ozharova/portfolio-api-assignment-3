# Assignment 3 — Portfolio API

## Project Overview

This project is a REST API for managing professional profiles.

In Assignment 2, profiles were stored in a JavaScript array.
In Assignment 3, profiles are stored in a PostgreSQL database.

The API supports CRUD operations and filtering by professional title.

## Technologies

- Node.js
- Express.js
- PostgreSQL
- pg
- dotenv
- Postman

## Project Structure

```text
portfolio-api-assignment-3/
├── config/
│   └── db.js
├── controllers/
│   └── profileController.js
├── middleware/
│   ├── validateProfile.js
│   └── errors.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── app.js
├── schema.sql
├── seed.sql
├── package.json
└── .env
```

## File Responsibilities

- app.js — starts the Express server and connects routes.
- db.js — creates the PostgreSQL connection pool.
- profileModel.js — executes SQL queries.
- profileController.js — handles requests and sends responses.
- profileRoutes.js — defines HTTP routes.
- validateProfile.js — checks input data.
- errors.js — handles errors and unknown routes.
- schema.sql — creates the profiles table.
- seed.sql — inserts sample profiles.

## Database

The database name is `portfolio_db`.

The `profiles` table contains:

| Column | Type | Description |
|---|---|---|
| id | SERIAL | Profile ID |
| name | VARCHAR(100) | Profile name |
| email | VARCHAR(150) | Unique email |
| professional_title | VARCHAR(100) | Job title |
| bio | TEXT | Profile description |
| created_at | TIMESTAMP | Creation time |

## Installation

Install dependencies:

```bash
npm install
```

Create a PostgreSQL database named `portfolio_db`.

Create a `.env` file:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=mak
DB_NAME=portfolio_db
```

Use your own PostgreSQL username if it is different.

Run the SQL files with psql:

```bash
psql -U mak -d portfolio_db -f schema.sql
psql -U mak -d portfolio_db -f seed.sql
```

Run these SQL files once for a new database.

Start the server:

```bash
node app.js
```

The API runs at:

http://localhost:3000/api/profiles

## API Endpoints

| Method | URL | Description |
|---|---|---|
| GET | /api/profiles | Get all profiles |
| GET | /api/profiles/:id | Get one profile |
| POST | /api/profiles | Create a profile |
| PUT | /api/profiles/:id | Update a profile |
| DELETE | /api/profiles/:id | Delete a profile |

## Filtering

Example

```text
GET /api/profiles?title=Developer
```

This returns profiles with Developer in their professional title.

## Example JSON

```json
{
  "name": "Test Student",
  "email": "test@example.com",
  "professional_title": "Backend Developer",
  "bio": "I am a student."
}
```

## Status Codes

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Profile created |
| 204 | Profile deleted |
| 400 | Invalid request data or ID |
| 404 | Profile or route not found |
| 409 | Email already exists |
| 500 | Internal server error |

## Testing

I used Postman to test the API.

I tested:

- Getting all profiles
- Filtering profiles by title
- Creating a profile
- Updating a profile
- Deleting a profile
- Getting a missing profile
- Missing required fields
- Duplicate email
- Invalid ID
- Unknown route
- Data persistence after server restart
- Getting one profile by ID

The API returned the expected responses during these tests.

## Data Persistence

PostgreSQL stores the profiles.

After restarting the Node.js server, the profiles were still available.

This shows that the data is persistent.

## Reflection

In this assignment, I learned how to connect Express to PostgreSQL.

I used the pg package to run SQL queries.

I used async and await to work with database results.

I also learned how to create, read, update and delete database records.

The main difference from Assignment 2 is that the data is now stored in PostgreSQL.

## Conclusion

In Assignment 3, I connected the Portfolio API to PostgreSQL using the pg package. The API can create, read, update and delete profiles stored in the database. It also supports filtering by professional title.

I tested the endpoints with Postman. The API returned the expected status codes for successful requests, missing fields, duplicate emails and missing profiles. After restarting the Node.js server, the saved profiles were still available.

This assignment helped me understand how Express, SQL and PostgreSQL work together in a backend application.


## Screenshots

### Get All Profiles
![Get All Profiles](screenshots/01-get-all.png)

### Filter by Title
![Filter](screenshots/02-filter.png)

### Create Profile
![Create](screenshots/03-create.png)

### Update Profile
![Update](screenshots/04-update.png)

### Delete Profile
![Delete](screenshots/05-delete.png)

### Profile Not Found
![Profile Not Found](screenshots/06-profile-not-found.png)

### Validation
![Validation](screenshots/07-validation.png)

### Duplicate Email
![Duplicate Email](screenshots/08-duplicate-email.png)

### Server Restart
![Server Restart](screenshots/09-server-restart.png)

### Data Persistence
![Data Persistence](screenshots/10-data-persistence.png)

### Get by ID
![Get by ID](screenshots/11-get-by-id.png)

### Invalid ID
![Invalid ID](screenshots/12-invalid-id.png)

### Route Not Found
![Route Not Found](screenshots/13-route-not-found.png)

## Setup Screenshots

### Server start
![Server start](screenshots/14-server-start.png)

### Insert sample profiles
![Insert sample profiles](screenshots/15-seed.png)

### Create table
![Create table](screenshots/16-schema.png)

### Project setup
![Project setup](screenshots/17-project-setup.png)

### PostgreSQL running
![PostgreSQL running](screenshots/18-postgres-running.png)

### PostgreSQL initialization
![PostgreSQL initialization](screenshots/19-postgres-initialize.png)

### Initial project folder
![Initial project folder](screenshots/20-project-folder.png)

