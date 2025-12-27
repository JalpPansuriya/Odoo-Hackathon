# 🚀 GearGuard Quick Start Guide

## Prerequisites

- ✅ Java 17 or higher
- ✅ PostgreSQL 12 or higher
- ✅ Maven 3.8 or higher
- ✅ Postman (optional, for API testing)

---

## Step 1: Database Setup (2 minutes)

### Install PostgreSQL

If not installed, download from: https://www.postgresql.org/download/

### Create Database

```sql
-- Open PostgreSQL command line (psql) or pgAdmin
CREATE DATABASE gearguard;

-- Verify
\l  -- List all databases, you should see 'gearguard'
```

---

## Step 2: Configure Application (1 minute)

### Edit Database Credentials

Open `src/main/resources/application.properties` and update:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/gearguard
spring.datasource.username=YOUR_POSTGRES_USERNAME
spring.datasource.password=YOUR_POSTGRES_PASSWORD
```

**Default PostgreSQL credentials are often:**

- Username: `postgres`
- Password: `postgres` (or whatever you set during installation)

---

## Step 3: Build and Run (2 minutes)

### Option A: Using Maven Wrapper (Recommended)

```bash
# Windows
.\mvnw clean install
.\mvnw spring-boot:run

# Linux/Mac
./mvnw clean install
./mvnw spring-boot:run
```

### Option B: Using Installed Maven

```bash
mvn clean install
mvn spring-boot:run
```

### Expected Output

```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::               (v3.2.1)

2024-12-27 INFO GearGuardApplication - Started GearGuardApplication in 5.234 seconds
```

**Server is now running at:** `http://localhost:8080`

---

## Step 4: Load Sample Data (1 minute)

### Option 1: Using SQL Script

```bash
# In PostgreSQL command line (psql)
\c gearguard
\i src/main/resources/data.sql
```

### Option 2: Using pgAdmin

1. Open pgAdmin
2. Navigate to your database
3. Tools → Query Tool
4. Open and execute `src/main/resources/data.sql`

### Verify Data Loaded

```sql
SELECT COUNT(*) FROM maintenance_teams;  -- Should return 4
SELECT COUNT(*) FROM users;              -- Should return 6
SELECT COUNT(*) FROM equipments;         -- Should return 6
SELECT COUNT(*) FROM maintenance_requests; -- Should return 6
```

---

## Step 5: Test the API (3 minutes)

### Using cURL

**1. Login to get JWT token:**

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@gearguard.com",
    "password": "password123"
  }'
```

**Copy the token from the response!**

**2. Get all equipment (replace TOKEN with your actual token):**

```bash
curl -X GET http://localhost:8080/api/equipments \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**3. Get Kanban board:**

```bash
curl -X GET http://localhost:8080/api/maintenance-requests/kanban \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

**1. Import the collection:**

- Open Postman
- Import → File → Select `GearGuard_Postman_Collection.json`

**2. Login:**

- Open "Authentication" → "Login"
- Click "Send"
- Token automatically saved to collection variables

**3. Test other endpoints:**

- All requests now automatically use the saved token

---

## Step 6: Explore the Application

### Test Users

| Email                 | Password    | Role       | Team       |
| --------------------- | ----------- | ---------- | ---------- |
| admin@gearguard.com   | password123 | ADMIN      | IT Support |
| manager@gearguard.com | password123 | MANAGER    | IT Support |
| mike@gearguard.com    | password123 | TECHNICIAN | IT Support |
| sarah@gearguard.com   | password123 | TECHNICIAN | Mechanical |

### Try These Workflows:

**1. Create a Maintenance Request:**

```json
POST /api/maintenance-requests
{
  "subject": "Test printer issue",
  "type": "CORRECTIVE",
  "equipmentId": 1,
  "description": "Testing the system"
}
```

**2. Assign a Technician:**

```json
PATCH /api/maintenance-requests/{id}/assign
{
  "technicianId": 3
}
```

Notice the stage automatically changes to IN_PROGRESS!

**3. View Kanban Board:**

```
GET /api/maintenance-requests/kanban
```

**4. Create Preventive Maintenance:**

```json
POST /api/maintenance-requests
{
  "subject": "Monthly server check",
  "type": "PREVENTIVE",
  "equipmentId": 2,
  "scheduledDate": "2025-01-15T10:00:00"
}
```

**5. View Calendar:**

```
GET /api/maintenance-requests/calendar
```

---

## Common Issues & Solutions

### Issue 1: "Port 8080 already in use"

**Solution:** Change port in `application.properties`:

```properties
server.port=8081
```

### Issue 2: "Connection refused to PostgreSQL"

**Solution:**

1. Check PostgreSQL is running: `sudo service postgresql status` (Linux) or check Services (Windows)
2. Verify connection details in `application.properties`
3. Check PostgreSQL is listening on port 5432

### Issue 3: "Table does not exist"

**Solution:**

1. The application should auto-create tables (DDL: update)
2. If not, check `spring.jpa.hibernate.ddl-auto=update` in properties
3. Manually run data.sql for sample data

### Issue 4: "JWT token expired"

**Solution:** Login again to get a new token (expires after 24 hours)

### Issue 5: "Access Denied"

**Solution:**

1. Make sure you're logged in with correct role
2. Check endpoint permissions in API documentation
3. ADMIN has full access, try admin@gearguard.com

---

## Verify Everything Works

Run this checklist:

- [ ] Application starts without errors
- [ ] Can login and receive JWT token
- [ ] Can fetch all equipment
- [ ] Can create maintenance request
- [ ] Can assign technician (stage auto-changes)
- [ ] Can view Kanban board
- [ ] Can view calendar
- [ ] Database has sample data

---

## Next Steps

1. **Read the API Documentation:** `API_DOCUMENTATION.md`
2. **Explore the Code:** Start with controllers, then services
3. **Try Advanced Features:** Scrap automation, stage transitions
4. **Customize:** Add your own equipment and teams

---

## Getting Help

### Check Logs

Application logs show detailed information:

```
logging.level.com.gearguard=DEBUG
```

### Database Issues

Connect to PostgreSQL and check:

```sql
\c gearguard
\dt  -- List all tables
SELECT * FROM users LIMIT 5;
```

### API Issues

Check the response error messages - they're detailed and helpful!

---

## Project Structure Overview

```
gearguard/
├── src/main/java/com/gearguard/
│   ├── controller/          # REST endpoints
│   ├── service/            # Business logic
│   │   └── impl/
│   ├── repository/         # Database access
│   ├── entity/            # JPA entities
│   ├── dto/               # Data transfer objects
│   ├── enums/             # Type enumerations
│   ├── security/          # JWT & authentication
│   └── exception/         # Error handling
├── src/main/resources/
│   ├── application.properties
│   └── data.sql           # Sample data
├── README.md              # Main documentation
├── API_DOCUMENTATION.md   # API reference
├── HACKATHON_GUIDE.md    # Presentation guide
└── pom.xml               # Maven dependencies
```

---

## 🎉 You're All Set!

Your GearGuard Maintenance Management System is now running!

**Test it:** http://localhost:8080/api/maintenance-requests/kanban

**Need more help?** Check `README.md` and `API_DOCUMENTATION.md`

---

## Quick Commands Reference

```bash
# Build
mvn clean install

# Run
mvn spring-boot:run

# Run tests (if any)
mvn test

# Package as JAR
mvn package
# Run JAR
java -jar target/gearguard-1.0.0.jar
```

---

**Happy Hacking! 🛠️**
