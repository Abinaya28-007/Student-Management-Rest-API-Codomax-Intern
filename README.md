# Student Management REST API

A RESTful Student Management API developed using Node.js, Express.js, and MySQL. This project supports student registration, retrieval, updating, and deletion with database connectivity and error handling.

## Features

- Register new students
- Retrieve all students
- Retrieve student details by ID
- Update student information
- Delete student records
- MySQL database integration
- Input validation
- Duplicate email handling
- Centralized error handling
- REST API testing using Postman

## Technologies Used

- Node.js
- Express.js
- MySQL 8.0
- MySQL2
- Postman
- JavaScript

## Project Structure

```text
Student-Management-REST-API/
│
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── routes/
│   └── studentRoutes.js
├── middleware/
│   └── errorMiddleware.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd Student-Management-REST-API
```

3. Install dependencies:

```bash
npm install
```

4. Create a MySQL database:

```sql
CREATE DATABASE student_management;
USE student_management;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    course VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

5. Create a `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=student_management
```

6. Start the development server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API status |
| GET | /api/db-test | Test database connection |
| POST | /api/students | Register student |
| GET | /api/students | Retrieve all students |
| GET | /api/students/:id | Retrieve student by ID |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## Sample Request

POST `/api/students`

```json
{
  "name": "Abi",
  "email": "abi.student@gmail.com",
  "phone": "9876543210",
  "course": "Information Technology"
}
```

## Testing

All REST API endpoints were tested using Postman, including:

- Successful student registration
- Retrieving student records
- Updating student information
- Deleting student records
- Invalid route handling
- Missing required fields
- Student not found handling

## Learning Outcomes

- Understanding REST API architecture
- Working with Express.js routing and controllers
- Connecting Node.js applications with MySQL
- Performing SQL CRUD operations
- Testing APIs using Postman
- Implementing error handling and validation

## Internship Project

**Module:** Week 3 – Student Management REST API

**Technologies:** Node.js, Express.js, MySQL and Postman

Developed as part of the internship learning program.