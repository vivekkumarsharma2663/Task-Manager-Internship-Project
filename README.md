#TASK MANAGER WEB APPLICATION

This is a simple full-stack Task Management web application developed as part of a Full Stack Internship practical assessment.

The application allows users to create, view, edit, delete, and update the status of daily tasks.  
It demonstrates basic frontend, backend, API communication, and database usage.

---

## Features

- Add a task with title and description
- View all created tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as Completed or Pending

---

## Tech Stack Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- SQLite

---

## Project Folder Structure

task-manager/
├── backend/
│ ├── server.js
│ ├── package.json
│ ├── database.db
├── frontend/
│ ├── index.html
│ ├── style.css
│ └── script.js
├──screenshots/
│ ├── Screenshot 2026-01-21 115032.png
│ ├── Screenshot 2026-01-21 115112.png
│ └── Screenshot 2026-01-21 115134.png
│ └── Screenshot 2026-01-21 115154.png
├── README.md

---

## How to Run the Project

### Step 1: Clone the Repository

---

### Step 2: Run the Backend Server

1. Open terminal
2. Go to backend folder:

3. Install dependencies:

4. Start the server:


Server will start on:


---

### Step 3: Open the Application

Open your browser and visit:


The frontend will load and connect to the backend APIs automatically.

---

## REST API Endpoints

| Method | Endpoint | Description |
|------|---------|------------|
| GET | /tasks | Fetch all tasks |
| POST | /tasks | Add a new task |
| PUT | /tasks/:id | Update task details |
| DELETE | /tasks/:id | Delete a task |
| PUT | /tasks/status/:id | Update task status |

---

## Validation and Error Handling

- Task title and description are mandatory
- Basic frontend validation is implemented
- Backend handles invalid requests gracefully

---

## Notes

- This project is developed for internship evaluation purposes
- Focus is on simplicity, clarity, and correct functionality
- Advanced features are intentionally avoided

---

## Author

**Vivek Kumar**
