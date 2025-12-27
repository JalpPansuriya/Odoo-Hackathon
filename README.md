# 🛠️ GearGuard - Enterprise Maintenance Management System

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.1-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Java](https://img.shields.io/badge/Java-17+-orange.svg)](https://www.oracle.com/java/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Latest-blue.svg)](https://www.postgresql.org/)

> **A production-ready, Odoo-inspired Maintenance Management System built with Spring Boot and PostgreSQL**

GearGuard is an enterprise-grade backend application that manages company assets, maintenance teams, and maintenance requests with intelligent workflow automation, Kanban stages, and calendar scheduling capabilities.

---

## 🎯 Features

### Core Modules

- **Equipment Management**: Track company assets with category, owner/department, warranty, location, team assignments, and open-request badge count
- **Maintenance Teams**: Organize technicians into teams with role-based access
- **Smart Workflows**: Automated stage transitions and business rule enforcement
- **Kanban Board**: Visual request management grouped by stages
- **Calendar View**: Scheduled preventive maintenance overview
- **JWT Authentication**: Secure role-based access control

### Business Logic Highlights

✅ **Auto-fill maintenance team** from equipment  
✅ **Track ownership & category** for every equipment  
✅ **Stage transition validation** (NEW → IN_PROGRESS → REPAIRED → SCRAP)  
✅ **Auto-scrap equipment** when request reaches SCRAP stage  
✅ **Preventive maintenance scheduling** with mandatory dates  
✅ **Team-based technician assignment** validation  
✅ **Smart button**: Fetch all maintenance requests per equipment  
✅ **Overdue flag** for scheduled work that is not completed on time

---

## 🏗️ Architecture

```
com.gearguard
├── controller         # REST API endpoints
├── service           # Business logic layer
│   └── impl          # Service implementations
├── repository        # JPA repositories
├── entity            # JPA entities
├── dto               # Data Transfer Objects
├── enums             # Type-safe enumerations
├── security          # JWT & Spring Security
└── exception         # Global exception handling
```

**Design Pattern**: Controller → Service → Repository  
**ORM**: Spring Data JPA (Hibernate)  
**Database**: PostgreSQL with optimized queries

---

## 🚀 Quick Start

### Prerequisites

- Java 17+
- PostgreSQL 12+
- Maven 3.8+

### 1. Database Setup

```sql
CREATE DATABASE gearguard;
```

### 2. Configure Database

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/gearguard
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 3. Backend: Build & Run (Spring Boot)

```bash
mvn clean install
mvn spring-boot:run
```

Server starts at: `http://localhost:8080`

### 4. Frontend: Run (Vite React)

```bash
cd frontend
npm install
npm run dev
```

App runs at: `http://localhost:5173`

---

## 📡 API Endpoints

### Authentication

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@gearguard.com",
  "password": "password123"
}
```

### Equipment APIs

| Method | Endpoint                                    | Description                              | Access         |
| ------ | ------------------------------------------- | ---------------------------------------- | -------------- |
| POST   | `/api/equipments`                           | Create equipment                         | ADMIN, MANAGER |
| GET    | `/api/equipments`                           | List all equipments                      | ALL            |
| GET    | `/api/equipments/{id}`                      | Get equipment details                    | ALL            |
| GET    | `/api/equipments/{id}/maintenance-requests` | **Smart Button**: Get equipment requests | ALL            |
| PUT    | `/api/equipments/{id}`                      | Update equipment                         | ADMIN, MANAGER |
| DELETE | `/api/equipments/{id}`                      | Delete equipment                         | ADMIN          |

### Maintenance Request APIs

| Method | Endpoint                                | Description                         | Access              |
| ------ | --------------------------------------- | ----------------------------------- | ------------------- |
| POST   | `/api/maintenance-requests`             | Create request                      | ALL                 |
| GET    | `/api/maintenance-requests`             | List all requests                   | ALL                 |
| GET    | `/api/maintenance-requests/kanban`      | **Kanban Board**                    | ALL                 |
| GET    | `/api/maintenance-requests/calendar`    | **Calendar View** (preventive only) | ALL                 |
| PATCH  | `/api/maintenance-requests/{id}/stage`  | Update request stage                | MANAGER, TECHNICIAN |
| PATCH  | `/api/maintenance-requests/{id}/assign` | Assign technician                   | MANAGER, TECHNICIAN |
| POST   | `/api/maintenance-requests/{id}/allocate` | Start if team is Free               | MANAGER, TECHNICIAN |

### Maintenance Team APIs

| Method | Endpoint                      | Description      | Access |
| ------ | ----------------------------- | ---------------- | ------ |
| POST   | `/api/maintenance-teams`      | Create team      | ADMIN  |
| GET    | `/api/maintenance-teams`      | List all teams   | ALL    |
| GET    | `/api/maintenance-teams/{id}` | Get team details | ALL    |
| GET    | `/api/maintenance-teams/{id}/details` | Full details (members, equipments, status) | ALL |
| POST   | `/api/maintenance-teams/{id}/members`  | Add member to team | ADMIN, MANAGER |

---

## 🔄 Workflow Examples

### 1️⃣ Corrective Maintenance Flow

```json
// Step 1: Create breakdown request
POST /api/maintenance-requests
{
  "subject": "Printer malfunction",
  "type": "CORRECTIVE",
  "equipmentId": 1,
  "description": "Paper jam error"
}
// Response: stage = "NEW", maintenanceTeam auto-filled

// Step 2: Technician self-assigns
PATCH /api/maintenance-requests/1/assign
{
  "technicianId": 5
}
// Response: stage remains until allocation

// Step 2b: Start if team is Free
POST /api/maintenance-requests/1/allocate
// Response: stage moves to "IN_PROGRESS" only if team has 0 active requests

// Step 3: Mark as repaired
PATCH /api/maintenance-requests/1/stage
{
  "stage": "REPAIRED",
  "durationHours": 2.5
}
```

### 2️⃣ Preventive Maintenance Flow

```json
POST /api/maintenance-requests
{
  "subject": "Annual AC servicing",
  "type": "PREVENTIVE",
  "equipmentId": 2,
  "scheduledDate": "2024-12-31T10:00:00"
}
// Mandatory scheduledDate for preventive type
// Visible in calendar view
```

### 3️⃣ Equipment Scrapping

```json
PATCH /api/maintenance-requests/3/stage
{
  "stage": "SCRAP"
}
// Equipment automatically marked as isScrapped = true
// Future requests prevented
```

---

## 🗂️ Entity Relationships

```mermaid
erDiagram
    MaintenanceTeam ||--o{ User : has
    MaintenanceTeam ||--o{ Equipment : manages
    Equipment ||--o{ MaintenanceRequest : generates
    User ||--o{ MaintenanceRequest : assigned_to
    MaintenanceTeam ||--o{ MaintenanceRequest : handles
```

---

## 🔐 Security

### JWT Authentication

- **Token expiration**: 24 hours (configurable)
- **Algorithm**: HS512
- **Header**: `Authorization: Bearer <token>`

### Role-Based Access Control

| Role           | Permissions                                           |
| -------------- | ----------------------------------------------------- |
| **ADMIN**      | Full system access, user management                   |
| **MANAGER**    | Create requests, assign technicians, manage equipment |
| **TECHNICIAN** | Self-assign requests, update stages                   |

---

## 🧪 Sample Data

Create a test user:

```sql
INSERT INTO maintenance_teams (name) VALUES ('IT Support');

INSERT INTO users (name, email, password, role, maintenance_team_id)
VALUES ('Admin User', 'admin@gearguard.com',
  '$2a$10$ZLhnHxdpHETcxmtEStgpI.JdM.mPXbK7vQFx6.5z9Gxqr9.OlbEzC',
  'ADMIN', 1);
-- Password: password123
```

---

## 🧭 Frontend Overview

- React (Vite) app under `frontend/`
- Protected routes, JWT auth, axios interceptor (redirect only on 401)
- Screens: Login, Overview, Kanban, Calendar, Equipment, Teams, Create Request
- Teams: Busy/Free badge, Team Details modal, add member by email
- Requests: Stage transitions and "Start if Free" action

---

## 📦 Project Structure

```
root
├── src/main/java/com/gearguard    # Spring Boot backend
├── src/main/resources             # Config
├── frontend                       # React UI (Vite)
│   ├── src/components             # UI components
│   ├── src/pages                  # Screens
│   └── src/services/api.js        # API client with JWT
└── .gitignore                     # Excludes target/, node_modules/, dist/, envs
```

---

## 🔗 GitHub: Create & Push

1. Create a new repository on GitHub (no README, no .gitignore).
2. Initialize and push locally:

```bash
git init
git add .
git commit -m "Initial commit: GearGuard backend+frontend"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

If you previously built the backend, the `target/` folder will be ignored by `.gitignore`.

## 📊 Business Rules Enforced

✅ **Equipment must have exactly one maintenance team**  
✅ **Serial numbers must be unique**  
✅ **Technicians can only be assigned to their team's requests**  
✅ **Preventive maintenance requires scheduled date**  
✅ **Scrapped equipment cannot receive new requests**  
✅ **Stage transitions follow: NEW → IN_PROGRESS → REPAIRED → SCRAP**  
✅ **Auto-transition to IN_PROGRESS when technician assigns**

---

## 🛠️ Technology Stack

| Layer          | Technology                  |
| -------------- | --------------------------- |
| **Backend**    | Spring Boot 3.2.1           |
| **Language**   | Java 17                     |
| **Database**   | PostgreSQL                  |
| **ORM**        | Spring Data JPA (Hibernate) |
| **Security**   | Spring Security + JWT       |
| **Validation** | Bean Validation API         |
| **Build Tool** | Maven                       |

---

## 📝 API Response Format

### Success Response

```json
{
  "id": 1,
  "subject": "Printer repair",
  "type": "CORRECTIVE",
  "equipmentId": 1,
  "equipmentName": "HP LaserJet Pro",
  "stage": "IN_PROGRESS",
  "assignedTechnicianName": "John Doe"
}
```

### Error Response

```json
{
  "timestamp": "2024-12-27T10:30:00",
  "status": 400,
  "error": "Business Rule Violation",
  "message": "Cannot create maintenance request for scrapped equipment",
  "path": "/api/maintenance-requests"
}
```

---

## 🎯 Hackathon Highlights

### What Makes This Stand Out

1. **Real Business Logic**: Not just CRUD - implements Odoo-inspired workflows
2. **Production-Ready**: Global exception handling, validation, logging
3. **Smart Features**: Auto-fill, stage validation, scrap automation
4. **Clean Architecture**: Clear separation of concerns
5. **Enterprise Patterns**: DTOs, service layer, transactional boundaries
6. **Security First**: JWT authentication, role-based access
7. **Database Optimized**: Lazy loading, proper indexing strategies

---

## 📖 Code Quality

- ✅ **Lombok** for boilerplate reduction
- ✅ **SLF4J** logging throughout
- ✅ **Transactional boundaries** properly defined
- ✅ **DTO pattern** for API responses
- ✅ **Bean Validation** on all inputs
- ✅ **Meaningful method names**
- ✅ **PostgreSQL-optimized queries**

---

## 🚀 Future Enhancements

- [ ] File attachments for maintenance requests
- [ ] Email notifications for stage changes
- [ ] Equipment maintenance history reports
- [ ] Advanced calendar filtering (date range, team)
- [ ] Equipment downtime analytics
- [ ] Mobile app support

---

## 👨‍💻 Developer

Built with ❤️ for hackathon excellence

**Architecture Philosophy**: Think like an ERP engineer, code like a craftsman.

---

## 📄 License

This project is built for educational and hackathon purposes.

---

## 🙏 Acknowledgments

Inspired by **Odoo's Maintenance Module** - bringing enterprise-grade maintenance management to Spring Boot.
