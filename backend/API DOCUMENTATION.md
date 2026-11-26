
# TechBridge Task Management API

## Overview

The TechBridge Task Management API provides task information and allows interns to update their task statuses.

The API is built using Node.js and Express.js. Task data is stored in a JSON file.

Base URL: `http://localhost:3002`



## 1. Get All Tasks

Endpoint: `GET /api/tasks`

Description: Retrieves all eight TechBridge internship tasks.

Request:
``http
GET /api/tasks
``

Response: Returns an array of task objects containing their ID, title, description, scheduled day, status, difficulty, and modal description.



## 2. Get a Single Task

Endpoint: `GET /api/tasks/:id`

Description: Retrieves an individual task using its ID.

Example request:
```http
GET /api/tasks/1
```

Success response: Returns the requested task object.

Error response: Returns HTTP `404` if the task does not exist.



## 3. Update Task Status

Endpoint: `PUT /api/tasks/:id`

Description: Updates the status of an existing task.

Example request:
```http
PUT /api/tasks/1
```

Request body:
```json
{
  "status": "completed"
}
```

Success response:
```json
{
  "message": "Task status updated successfully",
  "task": {
    "id": 1,
    "status": "completed"
  }
}
```

The actual response includes the complete updated task object.

Error response: Returns HTTP `404` if the task does not exist.


## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON
- Fetch API
