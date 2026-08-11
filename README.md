# MessTrack

A full-stack hostel mess management system for managing daily menus, announcements, polls, and student voting.

## Live Demo

[https://messtrack-three.vercel.app/login](https://messtrack-three.vercel.app/)

> **Note:** The backend is hosted on Render and may take 1–2 minutes to wake up after a period of inactivity. If the website initially appears unresponsive, wait a moment and refresh the page.

## Features

### Authentication & Authorization
- JWT-based authentication
- BCrypt password hashing
- Role-based access control
- Student, Hostel Admin, and Super Admin roles
- Protected API endpoints

### Menu Management
- Create, update, view, and delete hostel menus
- Separate meals for breakfast, lunch, snacks, and dinner
- Menus organized by college, hostel, and day
- Today's and tomorrow's menu

### Announcements
- Create and manage hostel announcements
- View announcements for users
- Admin-protected management operations

### Polls & Voting
- Create polls for hostel residents
- Vote on active polls
- One vote per user
- Poll expiry validation
- View poll results

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Axios
- Plain CSS

### Backend
- Java
- Spring Boot
- Spring Security
- JWT
- BCrypt
- JPA / Hibernate
- Maven

### Database
- PostgreSQL

### Tools
- Git
- GitHub
- Postman

## User Roles

| Role | Capabilities |
|------|--------------|
| Student | View menus, announcements, polls and vote |
| Hostel Admin | Manage menus, announcements and polls |
| Super Admin | Manage users and promote students to Hostel Admin |

## Project Structure

```text
messtrack/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   └── layouts/
│   └── package.json
│
├── src/
│   └── main/
│       ├── java/
│       │   └── ...
│       └── resources/
│
├── pom.xml
└── README.md
