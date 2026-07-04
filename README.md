# TaskFlow API - RESTful Backend Service

TaskFlow API is a secure RESTful API service built with Node.js and Express to manage tasks. It serves as a server-side storage replacement for localStorage.

It features standard security protections, request logging, input schema validation, and a dynamic backend landing status page built using the **Elegant Lavender Theme** (with Light and Dark Mode support).

## Backend Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Security**: Helmet (sets secure HTTP headers)
- **CORS**: Enables cross-origin request compatibility
- **Logger**: Morgan (dev environment console logger)
- **Database**: Thread-safe in-memory task array (initialized with sample tasks)

## API Endpoints

| Method | Endpoint | Purpose | Body Payload (JSON) | HTTP Status Codes |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/tasks` | Get all tasks | *None* | `200 OK` |
| **GET** | `/api/tasks/:id` | Get single task by ID | *None* | `200 OK` / `404 Not Found` |
| **POST** | `/api/tasks` | Create a new task | `{"text": string}` | `201 Created` / `400 Bad Request` |
| **PUT** | `/api/tasks/:id` | Update text and/or status | `{"text": string, "completed": boolean}` | `200 OK` / `400 Bad Request` / `404 Not Found` |
| **DELETE** | `/api/tasks/:id` | Remove task by ID | *None* | `204 No Content` / `404 Not Found` |

## Validation & Error Handling

- Request parameters are validated using custom middleware:
  - Tasks must have a non-empty `text` property, not exceeding 100 characters.
  - Updates validate that `completed` is a proper boolean type.
- Mismatched paths or unexpected server failures are safely caught and returned as clean JSON messages: `{"error": "Status Description", "message": "Details"}`.

## API Landing Page

Opening the server root path (`/`) in a web browser renders a matching Lavender theme status page, indicating whether the API is active (`Running`), listing available endpoints, version metadata, and providing a toggle to switch between light and dark visual modes.

## Folder Structure

```
taskflow-api/
├── package.json              # Script shortcuts and project dependencies
├── server.js                 # Express initializer, middleware mounting, and landing page route
├── routes/
│   └── tasks.js              # Endpoint router mappings
├── controllers/
│   └── tasks.js              # CRUD logical handlers and in-memory store
├── middleware/
│   ├── validation.js         # Input body field assertions
│   └── errorHandler.js       # Central centralized error formatter
└── TaskFlow_API.postman_collection.json  # Complete Postman automated test collection
```

## Setup & Running

1. Open your terminal in the `taskflow-api` directory.
2. Install node dependencies:
   ```bash
   npm install
   ```
3. Run the development server (runs with nodemon):
   ```bash
   npm run dev
   ```
   Or run standard start:
   ```bash
   npm start
   ```
4. Access the API landing status page at **`http://localhost:3000`**.
5. Import `TaskFlow_API.postman_collection.json` in Postman to test all routes automatically.
