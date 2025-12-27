# GearGuard API Documentation

## 🔐 Authentication

### Login

**Endpoint:** `POST /api/auth/login`

**Request Body:**

```json
{
  "email": "admin@gearguard.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@gearguard.com",
    "role": "ADMIN",
    "maintenanceTeamId": 1,
    "maintenanceTeamName": "IT Support"
  }
}
```

**Usage:** Include token in subsequent requests:

```
Authorization: Bearer <your_token>
```

---

## 👥 Users API

### Create User

**Endpoint:** `POST /api/users`  
**Access:** ADMIN only

**Request:**

```json
{
  "name": "John Technician",
  "email": "john@gearguard.com",
  "role": "TECHNICIAN",
  "maintenanceTeamId": 1
}
```

**Response:** 201 Created

```json
{
  "id": 7,
  "name": "John Technician",
  "email": "john@gearguard.com",
  "role": "TECHNICIAN",
  "maintenanceTeamId": 1,
  "maintenanceTeamName": "IT Support"
}
```

### Get All Users

**Endpoint:** `GET /api/users`  
**Access:** All authenticated users

**Response:**

```json
[
  {
    "id": 1,
    "name": "Admin User",
    "email": "admin@gearguard.com",
    "role": "ADMIN",
    "maintenanceTeamId": 1,
    "maintenanceTeamName": "IT Support"
  }
]
```

---

## 👨‍🔧 Maintenance Teams API

### Create Team

**Endpoint:** `POST /api/maintenance-teams`  
**Access:** ADMIN only

**Request:**

```json
{
  "name": "Electrical Team"
}
```

**Response:** 201 Created

```json
{
  "id": 5,
  "name": "Electrical Team",
  "technicianCount": 0
}
```

### Get All Teams

**Endpoint:** `GET /api/maintenance-teams`  
**Access:** All authenticated users

**Response:**

```json
[
  {
    "id": 1,
    "name": "IT Support",
    "technicianCount": 3
  }
]
```

---

## 🛠️ Equipment API

### Create Equipment

**Endpoint:** `POST /api/equipments`  
**Access:** ADMIN, MANAGER

**Request:**

```json
{
  "name": "HP LaserJet Pro 400",
  "serialNumber": "HPLJ-2024-001",
  "department": "Administration",
  "location": "Building A - Floor 2",
  "purchaseDate": "2024-01-15",
  "warrantyEndDate": "2027-01-15",
  "maintenanceTeamId": 1,
  "defaultTechnicianId": 3
}
```

**Business Rules:**

- ✅ Serial number must be unique
- ✅ Maintenance team is required
- ✅ Default technician must belong to the maintenance team

**Response:** 201 Created

```json
{
  "id": 7,
  "name": "HP LaserJet Pro 400",
  "serialNumber": "HPLJ-2024-001",
  "department": "Administration",
  "location": "Building A - Floor 2",
  "purchaseDate": "2024-01-15",
  "warrantyEndDate": "2027-01-15",
  "maintenanceTeamId": 1,
  "maintenanceTeamName": "IT Support",
  "defaultTechnicianId": 3,
  "defaultTechnicianName": "Mike Technician",
  "isScrapped": false
}
```

### Get All Equipment

**Endpoint:** `GET /api/equipments`  
**Access:** All authenticated users

### Get Equipment by ID

**Endpoint:** `GET /api/equipments/{id}`  
**Access:** All authenticated users

### Get Equipment Maintenance Requests (Smart Button)

**Endpoint:** `GET /api/equipments/{id}/maintenance-requests`  
**Access:** All authenticated users

**Purpose:** Fetch all maintenance requests associated with a specific equipment

**Example:** `GET /api/equipments/1/maintenance-requests`

**Response:**

```json
[
  {
    "id": 1,
    "subject": "Printer paper jam issue",
    "type": "CORRECTIVE",
    "equipmentId": 1,
    "equipmentName": "HP LaserJet Pro 400",
    "stage": "REPAIRED",
    "assignedTechnicianName": "Mike Technician",
    "durationHours": 1.5,
    "createdAt": "2024-12-20T10:30:00"
  }
]
```

---

## 🔧 Maintenance Requests API

### Create Corrective Request

**Endpoint:** `POST /api/maintenance-requests`  
**Access:** All authenticated users

**Request:**

```json
{
  "subject": "Printer malfunction - urgent",
  "type": "CORRECTIVE",
  "equipmentId": 1,
  "description": "Printer not responding to print commands"
}
```

**Business Logic:**

- ✅ Maintenance team auto-filled from equipment
- ✅ Stage automatically set to "NEW"
- ✅ Prevents requests for scrapped equipment

**Response:** 201 Created

```json
{
  "id": 10,
  "subject": "Printer malfunction - urgent",
  "type": "CORRECTIVE",
  "equipmentId": 1,
  "equipmentName": "HP LaserJet Pro 400",
  "maintenanceTeamId": 1,
  "maintenanceTeamName": "IT Support",
  "stage": "NEW",
  "createdAt": "2024-12-27T14:30:00"
}
```

### Create Preventive Request

**Endpoint:** `POST /api/maintenance-requests`  
**Access:** MANAGER, ADMIN

**Request:**

```json
{
  "subject": "Quarterly server maintenance",
  "type": "PREVENTIVE",
  "equipmentId": 2,
  "scheduledDate": "2025-01-15T10:00:00",
  "description": "Scheduled quarterly inspection"
}
```

**Business Rule:**

- ✅ Scheduled date is MANDATORY for preventive maintenance

**Error Example:**

```json
{
  "timestamp": "2024-12-27T14:30:00",
  "status": 400,
  "error": "Business Rule Violation",
  "message": "Scheduled date is mandatory for preventive maintenance"
}
```

### Assign Technician

**Endpoint:** `PATCH /api/maintenance-requests/{id}/assign`  
**Access:** MANAGER, TECHNICIAN

**Request:**

```json
{
  "technicianId": 3
}
```

**Business Logic:**

- ✅ Technician must belong to request's maintenance team
- ✅ Auto-transitions from NEW → IN_PROGRESS

**Response:**

```json
{
  "id": 10,
  "subject": "Printer malfunction - urgent",
  "stage": "IN_PROGRESS",
  "assignedTechnicianId": 3,
  "assignedTechnicianName": "Mike Technician"
}
```

### Update Request Stage

**Endpoint:** `PATCH /api/maintenance-requests/{id}/stage`  
**Access:** MANAGER, TECHNICIAN

**Valid Stage Transitions:**

- NEW → IN_PROGRESS
- NEW → SCRAP
- IN_PROGRESS → REPAIRED
- IN_PROGRESS → SCRAP
- REPAIRED → SCRAP

**Request (Move to REPAIRED):**

```json
{
  "stage": "REPAIRED",
  "durationHours": 2.5
}
```

**Request (Move to SCRAP):**

```json
{
  "stage": "SCRAP"
}
```

**Business Logic:**

- ✅ When stage becomes SCRAP → equipment.isScrapped = true
- ✅ Duration can be set when moving to REPAIRED

**Response:**

```json
{
  "id": 10,
  "stage": "REPAIRED",
  "durationHours": 2.5
}
```

**Scrap Automation:**
When request reaches SCRAP stage:

1. Equipment is automatically marked as scrapped
2. No new requests can be created for that equipment
3. Response shows updated equipment status

### Get Kanban Board

**Endpoint:** `GET /api/maintenance-requests/kanban`  
**Access:** All authenticated users

**Purpose:** Visualize all requests grouped by stage

**Response:**

```json
{
  "board": {
    "NEW": [
      {
        "id": 3,
        "subject": "Forklift hydraulic leak",
        "type": "CORRECTIVE",
        "stage": "NEW"
      }
    ],
    "IN_PROGRESS": [
      {
        "id": 2,
        "subject": "Server monthly backup check",
        "type": "PREVENTIVE",
        "stage": "IN_PROGRESS"
      }
    ],
    "REPAIRED": [
      {
        "id": 1,
        "subject": "Printer paper jam issue",
        "type": "CORRECTIVE",
        "stage": "REPAIRED",
        "durationHours": 1.5
      }
    ],
    "SCRAP": []
  }
}
```

### Get Calendar View

**Endpoint:** `GET /api/maintenance-requests/calendar`  
**Access:** All authenticated users

**Purpose:** View scheduled preventive maintenance

**Response:**

```json
[
  {
    "id": 4,
    "subject": "Motor quarterly inspection",
    "type": "PREVENTIVE",
    "scheduledDate": "2025-01-15T09:00:00",
    "equipmentName": "Siemens Motor 3-Phase"
  },
  {
    "id": 5,
    "subject": "AC annual servicing",
    "type": "PREVENTIVE",
    "scheduledDate": "2025-01-05T14:00:00",
    "equipmentName": "Carrier AC Unit 5-Ton"
  }
]
```

**Note:** Only returns preventive requests with scheduled dates, ordered by date

---

## ❌ Error Responses

### 404 Not Found

```json
{
  "timestamp": "2024-12-27T14:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "Equipment not found with ID: 999",
  "path": "/api/equipments/999"
}
```

### 400 Business Rule Violation

```json
{
  "timestamp": "2024-12-27T14:30:00",
  "status": 400,
  "error": "Business Rule Violation",
  "message": "Technician must belong to the request's maintenance team",
  "path": "/api/maintenance-requests/1/assign"
}
```

### 400 Validation Error

```json
{
  "timestamp": "2024-12-27T14:30:00",
  "status": 400,
  "error": "Validation Failed",
  "message": "Input validation failed",
  "path": "/api/equipments",
  "validationErrors": {
    "serialNumber": "Serial number is required",
    "name": "Equipment name is required"
  }
}
```

### 401 Unauthorized

```json
{
  "timestamp": "2024-12-27T14:30:00",
  "status": 401,
  "error": "Unauthorized",
  "message": "Invalid email or password",
  "path": "/api/auth/login"
}
```

### 403 Forbidden

```json
{
  "timestamp": "2024-12-27T14:30:00",
  "status": 403,
  "error": "Forbidden",
  "message": "You don't have permission to access this resource",
  "path": "/api/equipments"
}
```

---

## 🎯 Business Workflow Examples

### Complete Corrective Maintenance Workflow

```bash
# 1. Create breakdown request
POST /api/maintenance-requests
{
  "subject": "Printer not working",
  "type": "CORRECTIVE",
  "equipmentId": 1
}
# ✅ Response: stage = "NEW", maintenanceTeam auto-filled

# 2. Technician self-assigns
PATCH /api/maintenance-requests/10/assign
{
  "technicianId": 3
}
# ✅ Response: stage automatically moves to "IN_PROGRESS"

# 3. Technician completes repair
PATCH /api/maintenance-requests/10/stage
{
  "stage": "REPAIRED",
  "durationHours": 2.0
}
# ✅ Response: stage = "REPAIRED" with duration

# 4. View in Kanban
GET /api/maintenance-requests/kanban
# ✅ Request appears in REPAIRED column
```

### Preventive Maintenance with Calendar

```bash
# 1. Manager schedules preventive maintenance
POST /api/maintenance-requests
{
  "subject": "Annual AC servicing",
  "type": "PREVENTIVE",
  "equipmentId": 5,
  "scheduledDate": "2025-01-15T10:00:00"
}

# 2. View in calendar
GET /api/maintenance-requests/calendar
# ✅ Shows all scheduled preventive maintenance ordered by date
```

### Equipment Scrapping Workflow

```bash
# 1. Create request for failing equipment
POST /api/maintenance-requests
{
  "subject": "Critical motor failure",
  "type": "CORRECTIVE",
  "equipmentId": 4
}

# 2. Assign technician
PATCH /api/maintenance-requests/11/assign
{"technicianId": 5}

# 3. Mark as SCRAP (beyond repair)
PATCH /api/maintenance-requests/11/stage
{"stage": "SCRAP"}
# ✅ Equipment automatically marked as isScrapped = true

# 4. Try to create new request for scrapped equipment
POST /api/maintenance-requests
{
  "equipmentId": 4,
  "subject": "New issue"
}
# ❌ Error: "Cannot create maintenance request for scrapped equipment"
```

---

## 🔑 Test Credentials

| Role       | Email                 | Password    | Team       |
| ---------- | --------------------- | ----------- | ---------- |
| ADMIN      | admin@gearguard.com   | password123 | IT Support |
| MANAGER    | manager@gearguard.com | password123 | IT Support |
| TECHNICIAN | mike@gearguard.com    | password123 | IT Support |
| TECHNICIAN | sarah@gearguard.com   | password123 | Mechanical |

---

## 📊 Data Relationships

```
MaintenanceTeam (1) ──────── (N) User
       │
       │ (1)
       │
       │ (N)
    Equipment ──────── (N) MaintenanceRequest
       │                          │
       │ (1)                      │ (N)
       │                          │
       └──────────────────────────┘
                User (assignedTechnician)
```

---

## 🎯 Key Features Demonstrated

1. **Auto-fill Logic**: Maintenance team from equipment
2. **Smart Transitions**: NEW → IN_PROGRESS on assignment
3. **Scrap Automation**: Auto-mark equipment as scrapped
4. **Validation**: Preventive maintenance requires scheduled date
5. **Team Restrictions**: Technicians only assigned to their team's requests
6. **Smart Button**: Equipment maintenance history
7. **Kanban View**: Visual request management
8. **Calendar View**: Scheduled maintenance overview

---

## 📝 Notes

- All timestamps are in UTC
- Date format: ISO 8601 (`2025-01-15T10:00:00`)
- Token expires after 24 hours
- All endpoints require authentication except `/api/auth/login`
