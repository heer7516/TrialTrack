# TrialTrack – Clinical Trial Management System

A full-stack web application designed to help clinical research teams manage research sites, track clinical documentation, monitor operational issues, and organize tasks through one centralized platform.

## Project Overview

Clinical research teams handle large amounts of documentation, site information, and study-related tasks. Managing these activities manually can make it difficult to identify missing documents, track unresolved issues, and maintain visibility across research sites.

TrialTrack provides a centralized solution to simplify these activities and improve research site management.

## Key Features

- **Dashboard:** View study information and site statistics.
- **Research Site Management:** Organize clinical research sites.
- **Document Tracking:** Monitor clinical documentation and its status.
- **Issue Management:** Report and track operational issues.
- **Task Management:** Assign tasks and monitor deadlines.
- **Activity History:** Track important system activities.
- **Authentication:** Secure user access with role-based permissions.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB

## Getting Started

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB instance

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TrialTrack
```

### 2. Start the Backend

```bash
cd backend
npm install
```

Configure your backend `.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend using its configured development script (for example, `npm run dev`).

### 3. Start the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

## Project Status
Currently in development.
Open the local URL provided by Vite, typically:

`http://localhost:5173`

## Future Improvements

- Advanced study analytics and reporting.
- Automated document expiry reminders.
- Enhanced reporting and data visualization.
- Document version control and approval workflows.

---
TrialTrack – Simplifying clinical trial site management through technology.
