# Odoo-Hackathon

# 🛠️ GearGuard – The Ultimate Maintenance Tracker

> **An Odoo-inspired Enterprise Maintenance Management System built with Spring Boot and PostgreSQL**

GearGuard is a production-ready maintenance management system designed to manage company equipment, maintenance teams, and maintenance requests using real-world ERP-style workflows inspired by **Odoo’s Maintenance Module**.

---

## 🚀 Hackathon Objective

To build a **scalable, business-oriented maintenance system** that:
- Manages the full lifecycle of equipment
- Automates maintenance workflows
- Enforces real business rules
- Provides Kanban and Calendar views
- Demonstrates clean backend architecture

---

## ✨ Key Features

### 🧩 Core Modules

- **Equipment Management**
  - Category, department/owner, warranty, location
  - Linked maintenance team
  - Auto badge for open maintenance requests

- **Maintenance Requests**
  - Corrective & Preventive maintenance
  - Stage-based workflow management

- **Maintenance Teams**
  - Team-based technician assignment
  - Busy / Free team status tracking

- **Kanban Board**
  - Visual request tracking by stages

- **Calendar View**
  - Preventive maintenance scheduling

- **Security**
  - JWT-based authentication
  - Role-based access control

---

## 🧠 Business Rules (Odoo-Inspired)

✅ Equipment must belong to exactly one maintenance team  
✅ Maintenance team auto-filled from equipment  
✅ Preventive maintenance requires a scheduled date  
✅ Technicians can work only on their team’s requests  
✅ Team must be free before starting a request  
✅ Stage flow enforced:  
`NEW → IN_PROGRESS → REPAIRED → SCRAP`  
✅ Equipment automatically scrapped when request reaches `SCRAP`  
✅ Scrapped equipment cannot receive new requests  
✅ Overdue maintenance flag for delayed work  

---

## 🏗️ Backend Architecture

com.gearguard
├── controller # REST API controllers
├── service
│ └── impl # Business logic implementations
├── repository # JPA repositories
├── entity # Database entities
├── dto # Data Transfer Objects
├── enums # Status & types
├── security # JWT & Spring Security
└── exception # Global exception handling

yaml
Copy code

**Architecture Pattern:** Controller → Service → Repository  
**ORM:** Spring Data JPA (Hibernate)

---

## 🛠️ Technology Stack

| Layer        | Technology                  |
|-------------|-----------------------------|
| Backend     | Spring Boot 3.x             |
| Language    | Java 17                     |
| Database    | PostgreSQL                  |
| ORM         | Hibernate (JPA)             |
| Security    | Spring Security + JWT       |
| Build Tool | Maven                       |
| Frontend   | React (Vite)                |

---

## ⚙️ Setup Instructions

### 1️⃣ Database Setup

```sql
CREATE DATABASE gearguard;
2️⃣ Configure Database
src/main/resources/application.properties

properties
Copy code
spring.datasource.url=jdbc:postgresql://localhost:5432/gearguard
spring.datasource.username=postgres
spring.datasource.password=your_password
3️⃣ Run Backend
bash
Copy code
mvn clean install
mvn spring-boot:run
Backend runs at:
http://localhost:8080

4️⃣ Run Frontend
bash
Copy code
cd frontend
npm install
npm run dev
Frontend runs at:
http://localhost:5173

🔐 Security & Roles
Role	Permissions
ADMIN	Full system access
MANAGER	Manage equipment, assign technicians
TECHNICIAN	Work on assigned maintenance requests

JWT token must be sent in every request:

makefile
Copy code
Authorization: Bearer <token>
🔄 Maintenance Workflow
Corrective Maintenance
Create request → NEW

Assign technician

Start request (team must be free) → IN_PROGRESS

Complete → REPAIRED or SCRAP

Preventive Maintenance
Scheduled date is mandatory

Appears in Calendar view

🗂️ Project Structure
bash
Copy code
root
├── src/main/java        # Spring Boot backend
├── src/main/resources
├── frontend             # React (Vite) frontend
├── .gitignore
└── README.md
🏆 Hackathon Strengths
✔ ERP-style business logic (not just CRUD)

✔ Odoo-inspired workflow design

✔ Clean layered backend architecture

✔ Secure JWT-based authentication

✔ Real-world maintenance use cases

👨‍💻 Team
Built for Odoo Hackathon

Design philosophy:

Think like an ERP engineer, build like a production system.

📜 License
This project is developed for educational and hackathon purposes only.
