# MessTrack

A full-stack hostel mess management platform for daily menus, announcements, and student meal polls with role-based access control.

##Demo Access

- **Live Demo:** [https://messtrack-three.vercel.app/login](https://messtrack-three.vercel.app/login)
- **Username / Email:** `admin`
- **Password:** `admin`
- **Role:** `SUPER_ADMIN` (full access to menus, announcements, polls, and user promotion)

> **Time to Wake Up:** The backend is hosted on Render's free tier and takes **1–2 minutes** to wake up after inactivity. If login initially hangs, wait a moment and retry.

---

## Table of Contents

- [Recruiter / Demo Access](#recruiter--demo-access)
- [Demo Video](#demo-video)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Functionalities](#functionalities)
- [How Components Work & Reduce Time](#how-components-work--reduce-time)
- [`.env` File for Keys](#env-file-for-keys)
- [Local Clean Installation](#local-clean-installation)

---

## Demo Video

- **Walkthrough Video:** _Coming soon (placeholder)_
- **Sample Clip Download:** _To be added later_

---

## Architecture

```text
React 19 + Vite (Vercel) ──[HTTPS + Bearer JWT]──> Spring Boot 4 API (Render) ──[JPA]──> PostgreSQL
```

- **Frontend:** `AuthContext`, `ProtectedRoute`, and Axios interceptor (`frontend/src/services/api.js`) attaching JWTs to protected requests.
- **Backend (`com.aditya.messtrack`):** `CorsFilter` → `JwtAuthenticationFilter` → `@PreAuthorize` controllers → services → JPA repositories.

---

## Tech Stack

- **Frontend:** React 19, Vite, React Router, Axios, React Hot Toast, React Icons, CSS
- **Backend:** Java 21, Spring Boot 4, Spring Security, JWT (`jjwt`), BCrypt, Spring Data JPA / Hibernate, Bean Validation, Lombok
- **Database & Deploy:** PostgreSQL, Docker, Vercel (frontend), Render (backend)

---

## Functionalities

| Role | Access |
|---|---|
| `STUDENT` | View weekly/today/tomorrow menus, announcements, and vote once per active poll |
| `HOSTEL_ADMIN` | Create, edit, and delete menus, announcements, and polls |
| `SUPER_ADMIN` | All admin permissions + promote students to `HOSTEL_ADMIN` (`PUT /admin/promote/{email}`) |

---

## How Components Work & Reduce Time

| Component | How It Works | Time Saved |
|---|---|---|
| **Auth & Seeding** (`DataInitializer`, `JwtUtil`) | Seeds 15 colleges, hostels, and `admin` / `admin` on boot; authenticates via BCrypt + 24h HS256 JWTs | Zero manual DB setup; instant role-based access from one login |
| **Menu Manager** (`MenuService`) | Resolves today's/tomorrow's meals from `LocalDate.now()` per college & hostel | Students see daily meals immediately without digging through PDFs |
| **Announcements** (`AnnouncementService`) | Publishes hostel-scoped notices and fetches the latest 5 for the dashboard | Replaces cluttered group chats with instant, pinned updates |
| **Polls & Voting** (`PollService`) | Validates future expiry dates and enforces one vote per user via `VoteRepository` | Eliminates manual vote counting and duplicate entries |

---

## `.env` File for Keys

Backend configuration ([`application.properties`](src/main/resources/application.properties)) uses:

```env
PORT=8080
DB_URL=jdbc:postgresql://localhost:5432/messtrack
DB_USERNAME=postgres
DB_PASSWORD=your_postgres_password
```

---

## Local Clean Installation

**Prerequisites:** Java 21, Node.js 18+, PostgreSQL.

1. **Clone & create database:**
   ```bash
   git clone https://github.com/your-username/messtrack.git && cd messtrack
   createdb messtrack
   ```
2. **Run backend** (seeds colleges, hostels, and `admin` / `admin` automatically):
   ```bash
   export PORT=8080 DB_URL=jdbc:postgresql://localhost:5432/messtrack DB_USERNAME=postgres DB_PASSWORD=your_postgres_password
   ./mvnw spring-boot:run
   ```
3. **Run frontend:**
   Update `baseURL` in [`frontend/src/services/api.js`](frontend/src/services/api.js) to `http://localhost:8080` for local API calls, then:
   ```bash
   cd frontend && npm install && npm run dev
   ```
4. **Docker option (backend):**
   ```bash
   docker build -t messtrack-backend .
   docker run -p 8080:8080 -e PORT=8080 -e DB_URL=jdbc:postgresql://host.docker.internal:5432/messtrack -e DB_USERNAME=postgres -e DB_PASSWORD=your_postgres_password messtrack-backend
   ```
