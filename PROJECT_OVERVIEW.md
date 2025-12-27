# 📋 GearGuard Project Overview

## 🎯 Project Summary

**GearGuard** is a production-ready, enterprise-grade Maintenance Management System built with Spring Boot 3.2.1 and PostgreSQL. Inspired by Odoo's Maintenance module, it implements sophisticated business workflows for managing company assets, maintenance teams, and maintenance requests.

---

## 📊 Project Statistics

| Metric                 | Count                                |
| ---------------------- | ------------------------------------ |
| **Total Files**        | 40+                                  |
| **Lines of Code**      | ~3,000+                              |
| **Entities**           | 4 core entities                      |
| **REST Endpoints**     | 20+                                  |
| **Business Rules**     | 5+ automated                         |
| **DTOs**               | 10+                                  |
| **Service Classes**    | 4 interfaces + 4 implementations     |
| **Exception Handlers** | 1 global handler (5 exception types) |

---

## 🏗️ Architecture Overview

### Technology Stack

| Layer          | Technology                      | Version    |
| -------------- | ------------------------------- | ---------- |
| **Framework**  | Spring Boot                     | 3.2.1      |
| **Language**   | Java                            | 17+        |
| **Database**   | PostgreSQL                      | Any stable |
| **ORM**        | Hibernate (via Spring Data JPA) | Latest     |
| **Security**   | Spring Security + JWT           | Latest     |
| **Build Tool** | Maven                           | 3.8+       |
| **Validation** | Jakarta Bean Validation         | Latest     |
| **Utilities**  | Lombok                          | Latest     |

### Design Patterns

1. **Layered Architecture**

   - Controller → Service → Repository
   - Clear separation of concerns

2. **DTO Pattern**

   - Separate request/response objects
   - Entity-to-DTO mapping in services

3. **Repository Pattern**

   - Spring Data JPA abstractions
   - Custom query methods

4. **Builder Pattern**

   - Lombok @Builder for entity construction

5. **Facade Pattern**

   - Service interfaces hide implementation details

6. **Strategy Pattern**
   - Different handling for CORRECTIVE vs PREVENTIVE maintenance

---

## 🗂️ Project Structure

```
gearguard/
│
├── 📁 src/main/java/com/gearguard/
│   │
│   ├── 📁 controller/                    # REST API Layer
│   │   ├── AuthController.java           # Authentication endpoints
│   │   ├── EquipmentController.java      # Equipment CRUD + Smart button
│   │   ├── MaintenanceRequestController.java  # Request workflows
│   │   ├── MaintenanceTeamController.java     # Team management
│   │   └── UserController.java           # User management
│   │
│   ├── 📁 service/                       # Business Logic Layer
│   │   ├── EquipmentService.java         # Interface
│   │   ├── MaintenanceRequestService.java
│   │   ├── MaintenanceTeamService.java
│   │   ├── UserService.java
│   │   │
│   │   └── 📁 impl/                      # Implementations
│   │       ├── EquipmentServiceImpl.java
│   │       ├── MaintenanceRequestServiceImpl.java  # Core workflow logic
│   │       ├── MaintenanceTeamServiceImpl.java
│   │       └── UserServiceImpl.java
│   │
│   ├── 📁 repository/                    # Data Access Layer
│   │   ├── EquipmentRepository.java
│   │   ├── MaintenanceRequestRepository.java
│   │   ├── MaintenanceTeamRepository.java
│   │   └── UserRepository.java
│   │
│   ├── 📁 entity/                        # Domain Models
│   │   ├── Equipment.java                # Asset entity
│   │   ├── MaintenanceRequest.java       # Request entity
│   │   ├── MaintenanceTeam.java          # Team entity
│   │   └── User.java                     # User entity (UserDetails)
│   │
│   ├── 📁 dto/                           # Data Transfer Objects
│   │   ├── AssignTechnicianDTO.java
│   │   ├── AuthRequestDTO.java
│   │   ├── AuthResponseDTO.java
│   │   ├── CreateMaintenanceRequestDTO.java
│   │   ├── EquipmentDTO.java
│   │   ├── KanbanBoardDTO.java
│   │   ├── MaintenanceRequestDTO.java
│   │   ├── MaintenanceTeamDTO.java
│   │   ├── UpdateRequestStageDTO.java
│   │   └── UserDTO.java
│   │
│   ├── 📁 enums/                         # Type Enumerations
│   │   ├── RequestStage.java             # NEW, IN_PROGRESS, REPAIRED, SCRAP
│   │   ├── RequestType.java              # CORRECTIVE, PREVENTIVE
│   │   └── UserRole.java                 # ADMIN, MANAGER, TECHNICIAN
│   │
│   ├── 📁 security/                      # Security Configuration
│   │   ├── CustomUserDetailsService.java
│   │   ├── JwtAuthenticationFilter.java
│   │   ├── JwtTokenProvider.java
│   │   └── SecurityConfig.java
│   │
│   ├── 📁 exception/                     # Error Handling
│   │   ├── BusinessException.java
│   │   ├── ErrorResponse.java
│   │   ├── GlobalExceptionHandler.java
│   │   └── ResourceNotFoundException.java
│   │
│   └── GearGuardApplication.java         # Main application class
│
├── 📁 src/main/resources/
│   ├── application.properties            # Configuration
│   └── data.sql                          # Sample data
│
├── 📄 Documentation Files
│   ├── README.md                         # Main documentation
│   ├── API_DOCUMENTATION.md             # Complete API reference
│   ├── QUICK_START.md                   # Setup guide
│   ├── HACKATHON_GUIDE.md              # Presentation guide
│   └── PROJECT_OVERVIEW.md             # This file
│
├── 📄 Configuration Files
│   ├── pom.xml                          # Maven dependencies
│   ├── .gitignore                       # Git ignore rules
│   └── GearGuard_Postman_Collection.json # API testing
│
└── 📁 target/                           # Build output (ignored)
```

---

## 🔑 Core Components

### Entities & Relationships

```
┌─────────────────┐
│ MaintenanceTeam │
└────────┬────────┘
         │ 1
         │
         ├──────────┐
         │ N        │ N
    ┌────▼────┐ ┌──▼─────┐
    │  User   │ │Equipment│
    └────┬────┘ └──┬──────┘
         │ N       │ 1
         │         │
         │    ┌────▼────────────────┐
         └────► MaintenanceRequest  │
              └─────────────────────┘
```

### Business Workflows

#### Corrective Maintenance Flow

```
User Creates Request
       ↓
Stage = NEW
       ↓
Technician Self-Assigns
       ↓
Stage = IN_PROGRESS (Auto)
       ↓
Technician Enters Duration
       ↓
Stage = REPAIRED
```

#### Preventive Maintenance Flow

```
Manager Creates Request
       ↓
Sets Scheduled Date (Required)
       ↓
Stage = NEW
       ↓
Visible in Calendar View
       ↓
Execute on Schedule
```

#### Scrap Flow

```
Request Created
       ↓
Issues Identified
       ↓
Stage = SCRAP
       ↓
Equipment.isScrapped = true (Auto)
       ↓
Future Requests Blocked
```

---

## 🎯 Key Features

### 1. Smart Automation

- ✅ Auto-fill maintenance team from equipment
- ✅ Auto-transition NEW → IN_PROGRESS on assignment
- ✅ Auto-scrap equipment when request reaches SCRAP
- ✅ Prevent requests for scrapped equipment

### 2. Business Rule Enforcement

- ✅ Serial numbers must be unique
- ✅ Technicians only assigned to their team's requests
- ✅ Preventive maintenance requires scheduled date
- ✅ Stage transitions validated
- ✅ Equipment must have a maintenance team

### 3. Visual Management

- ✅ **Kanban Board**: Requests grouped by stage
- ✅ **Calendar View**: Scheduled preventive maintenance
- ✅ **Smart Button**: Equipment maintenance history

### 4. Security Features

- ✅ JWT token-based authentication
- ✅ BCrypt password hashing
- ✅ Role-based access control
- ✅ Method-level security
- ✅ Stateless session management

### 5. API Features

- ✅ RESTful design
- ✅ Comprehensive validation
- ✅ Detailed error messages
- ✅ Pagination-ready structure
- ✅ Consistent response format

---

## 📡 API Endpoints Summary

### Authentication (Public)

- `POST /api/auth/login` - Login and get JWT token

### Users (ADMIN only for write)

- `POST /api/users` - Create user
- `GET /api/users` - List all users
- `GET /api/users/{id}` - Get user details
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Maintenance Teams (ADMIN only for write)

- `POST /api/maintenance-teams` - Create team
- `GET /api/maintenance-teams` - List all teams
- `GET /api/maintenance-teams/{id}` - Get team details
- `PUT /api/maintenance-teams/{id}` - Update team
- `DELETE /api/maintenance-teams/{id}` - Delete team

### Equipment (ADMIN/MANAGER for write)

- `POST /api/equipments` - Create equipment
- `GET /api/equipments` - List all equipment
- `GET /api/equipments/{id}` - Get equipment details
- `GET /api/equipments/{id}/maintenance-requests` - Smart button
- `PUT /api/equipments/{id}` - Update equipment
- `DELETE /api/equipments/{id}` - Delete equipment

### Maintenance Requests (Various permissions)

- `POST /api/maintenance-requests` - Create request
- `GET /api/maintenance-requests` - List all requests
- `GET /api/maintenance-requests/{id}` - Get request details
- `GET /api/maintenance-requests/kanban` - Kanban board view
- `GET /api/maintenance-requests/calendar` - Calendar view
- `PATCH /api/maintenance-requests/{id}/assign` - Assign technician
- `PATCH /api/maintenance-requests/{id}/stage` - Update stage
- `DELETE /api/maintenance-requests/{id}` - Delete request

---

## 🔒 Security Model

### Roles & Permissions

| Role           | Permissions                                                     |
| -------------- | --------------------------------------------------------------- |
| **ADMIN**      | Full system access, user management, all endpoints              |
| **MANAGER**    | Create/manage equipment, create/assign requests, view all data  |
| **TECHNICIAN** | Create requests, self-assign, update stages, view assigned work |

### Authentication Flow

1. User sends credentials to `/api/auth/login`
2. Server validates credentials
3. Server generates JWT token (24h expiration)
4. Client includes token in `Authorization: Bearer <token>` header
5. Server validates token on each request
6. Server checks user role for endpoint access

---

## 💾 Database Schema

### Tables

1. **users** - System users (technicians, managers, admins)
2. **maintenance_teams** - Teams of technicians
3. **equipments** - Company assets
4. **maintenance_requests** - Maintenance work orders

### Key Indexes

- users.email (unique)
- equipments.serial_number (unique)
- maintenance_requests.stage (for Kanban)
- maintenance_requests.scheduled_date (for Calendar)

---

## 🧪 Testing Strategy

### Manual Testing

- Postman collection included
- Sample data provided
- Step-by-step test scenarios in docs

### Test Scenarios Covered

1. ✅ User authentication
2. ✅ Equipment creation with team linking
3. ✅ Corrective request workflow
4. ✅ Preventive request scheduling
5. ✅ Technician assignment validation
6. ✅ Stage transition rules
7. ✅ Scrap automation
8. ✅ Kanban board generation
9. ✅ Calendar view filtering
10. ✅ Error handling

---

## 📈 Performance Considerations

### Optimizations Implemented

- ✅ Lazy loading for entity relationships
- ✅ Index on frequently queried fields
- ✅ DTO pattern to avoid entity exposure
- ✅ @Transactional for proper transaction boundaries
- ✅ Connection pooling (HikariCP default)

### Scalability Features

- ✅ Stateless authentication (JWT)
- ✅ RESTful design (horizontal scaling ready)
- ✅ Database-backed persistence (not in-memory)
- ✅ Proper exception handling (no crashes)

---

## 🚀 Deployment Considerations

### Environment Variables

Configure these for production:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
jwt.secret=${JWT_SECRET}
jwt.expiration=${JWT_EXPIRATION}
```

### Production Checklist

- [ ] Change JWT secret
- [ ] Use strong database passwords
- [ ] Enable HTTPS
- [ ] Set appropriate CORS policies
- [ ] Configure logging levels
- [ ] Set up monitoring (e.g., Spring Boot Actuator)
- [ ] Database connection pooling tuned
- [ ] Change `ddl-auto` from `update` to `validate`

---

## 📚 Documentation Provided

1. **README.md** - Project overview, features, setup
2. **QUICK_START.md** - Step-by-step setup guide
3. **API_DOCUMENTATION.md** - Complete API reference with examples
4. **HACKATHON_GUIDE.md** - Presentation and demo guide
5. **PROJECT_OVERVIEW.md** - This comprehensive overview
6. **data.sql** - Sample data with comments
7. **GearGuard_Postman_Collection.json** - Ready-to-use API tests

---

## 🎓 Learning Outcomes

Building this project demonstrates:

- ✅ Spring Boot application structure
- ✅ RESTful API design
- ✅ JPA/Hibernate relationships
- ✅ Business logic implementation
- ✅ JWT authentication
- ✅ Role-based security
- ✅ Exception handling
- ✅ DTO pattern
- ✅ Service layer design
- ✅ PostgreSQL integration
- ✅ Clean code principles
- ✅ Enterprise architecture patterns

---

## 🔄 Future Enhancements

### Phase 2 Features

- [ ] File attachments for requests
- [ ] Email notifications
- [ ] Advanced search and filtering
- [ ] Equipment maintenance history reports
- [ ] Dashboard with statistics
- [ ] Audit logs

### Phase 3 Features

- [ ] Mobile app (React Native)
- [ ] Real-time notifications (WebSocket)
- [ ] Equipment QR code scanning
- [ ] Predictive maintenance (ML)
- [ ] Multi-tenant support
- [ ] Advanced analytics

### Technical Improvements

- [ ] Unit tests (JUnit 5)
- [ ] Integration tests
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Performance monitoring

---

## 🤝 Contributing

This is a hackathon project designed to showcase enterprise Spring Boot development. To extend it:

1. Follow the existing architecture patterns
2. Add tests for new features
3. Update documentation
4. Maintain clean code principles
5. Use meaningful commit messages

---

## 📝 License

Built for educational and demonstration purposes.

---

## 🙏 Acknowledgments

- **Inspired by:** Odoo ERP Maintenance Module
- **Built with:** Spring Boot ecosystem
- **Designed for:** Hackathon excellence and learning

---

## 📞 Support

For questions or issues:

1. Check the documentation files
2. Review the Postman collection examples
3. Examine the code comments
4. Test with the provided sample data

---

**Built with ❤️ and enterprise-grade best practices**

---

## 🎯 Project Goals Achieved

✅ Production-ready Spring Boot application  
✅ Clean architecture and code organization  
✅ Real business logic, not just CRUD  
✅ Comprehensive security implementation  
✅ Complete documentation suite  
✅ Working demo with sample data  
✅ API testing ready (Postman)  
✅ Database-backed persistence  
✅ Enterprise patterns demonstrated  
✅ Hackathon-winning potential

---

**GearGuard - Enterprise Maintenance Management Done Right** 🛠️
