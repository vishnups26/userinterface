# 🚀 User Dashboard — Microservices App

A full-stack User Dashboard built with **Plain HTML/CSS/JS** (frontend) and **Spring Boot** (backend), served through an **Nginx API Gateway**, fully containerized with Docker.

---

## 📁 Project Structure

```
user-dashboard/
├── frontend-service/         # Nginx serving static HTML/CSS/JS
│   ├── src/
│   │   ├── index.html
│   │   ├── css/style.css
│   │   └── js/app.js
│   ├── nginx/default.conf
│   └── Dockerfile
│
├── backend-service/          # Spring Boot REST API
│   ├── src/main/java/com/dashboard/
│   │   ├── controller/DashboardController.java
│   │   ├── service/DashboardService.java
│   │   └── dto/DashboardDto.java
│   └── Dockerfile
│
├── gateway/                  # Nginx reverse proxy / API gateway
│   └── nginx.conf
│
├── .github/workflows/        # GitHub Actions CI/CD
│   └── ci-cd.yml
└── docker-compose.yml
```

---

## 🔌 API Endpoints

| Method | Endpoint                      | Description           |
|--------|-------------------------------|-----------------------|
| GET    | `/api/dashboard/profile`      | Get user profile      |
| PUT    | `/api/dashboard/profile`      | Update user profile   |
| GET    | `/api/dashboard/stats`        | Get dashboard stats   |
| GET    | `/api/dashboard/notifications`| Get notifications     |
| GET    | `/api/dashboard/activity`     | Get activity timeline |
| GET    | `/api/dashboard/orders`       | Get orders list       |
| GET    | `/api/dashboard/health`       | Backend health check  |

All API calls are proxied by the gateway — the frontend calls `/api/...` and never hits the backend directly.

---

## ⚡ Quick Start (Local)

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/user-dashboard.git
cd user-dashboard

# 2. Start everything
docker compose up --build

# 3. Open browser
open http://localhost
```

---

## 🐳 Push Images to Docker Hub

```bash
# Set your username
export DOCKER_USERNAME=yourdockerhubusername

# Build and push
docker compose build
docker compose push
```

---

## 🚀 Deploy to VPS

```bash
# On your VPS — first time setup
git clone https://github.com/YOUR_USERNAME/user-dashboard.git /opt/user-dashboard
cd /opt/user-dashboard
docker compose up -d
```

After that, every push to `main` automatically deploys via GitHub Actions.

---

## 🔑 GitHub Secrets Required

| Secret            | Description                        |
|-------------------|------------------------------------|
| `DOCKER_USERNAME` | Your Docker Hub username           |
| `DOCKER_PASSWORD` | Your Docker Hub password/token     |
| `VPS_HOST`        | Your VPS IP or hostname            |
| `VPS_USER`        | SSH user (e.g. `ubuntu`)           |
| `VPS_SSH_KEY`     | Your private SSH key               |

Set these at: `GitHub repo → Settings → Secrets → Actions`

---

## 🔧 Connecting a Real Database

The backend currently uses in-memory mock data. To connect a real DB:

1. Add `spring-boot-starter-data-jpa` and a DB driver to `pom.xml`
2. Add the DB service to `docker-compose.yml`
3. Replace `DashboardService` methods with JPA repository calls

---

## 🌐 Ports

| Service  | Internal Port | External (local) |
|----------|--------------|------------------|
| Gateway  | 80           | **80** (main entry) |
| Frontend | 80           | not exposed directly |
| Backend  | 8080         | not exposed directly |
