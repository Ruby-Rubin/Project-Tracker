# Mini Project Tracker

A full-stack CRUD application built using React, Flask, and SQLite.

## Features

- Create Projects
- View Projects
- Update Projects
- Delete Projects
- Search Projects
- GitHub Repository Tracking
- Project Notes
- Status Indicators

## Tech Stack

### Frontend
- React
- Vite
- Axios

### Backend
- Flask

### Database
- SQLite

## Project Structure

```text
Project_Tracker/
├── backend/
│   ├── api.py
│   ├── database.py
│   └── init_db.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── README.md
└── .gitignore
```

## Backend Setup

```bash
cd backend
python init_db.py
python api.py
```

Backend runs on:

```text
http://127.0.0.1:5000
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## CRUD Operations

- Create Project
- Read Project
- Update Project
- Delete Project
## Screenshot

![Mini Project Tracker](screenshot.png)

## Author

Rubin Kanna S
