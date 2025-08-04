# TalentRix Modular Architecture

TalentRix is structured as a modular HRIS/ATS system with clear separation of concerns and reusable components.

## Module Overview

### 🔐 Authentication Module (`/modules/auth`)
Handles all user authentication, authorization, and session management.

**Features:**
- JWT-based authentication with secure token storage
- Role-based access control (Candidate, Employee, Admin)
- Protected route components and guards
- Login/logout functionality

**Key Components:**
- `AuthService` - Core authentication logic
- `ProtectedRoute` - Route protection wrapper
- `RoleGuard` - Component-level role checking
- `useAuth()` - Authentication state hook

### 🎯 Recruitment Module (`/modules/recruitment`)
Comprehensive candidate and job management system.

**Features:**
- Job posting creation and management
- Application tracking and filtering
- Candidate pipeline management
- Resume upload and storage
- Bulk operations for applications

**Key Components:**
- `RecruitmentService` - API interactions
- `ApplicationCard` - Candidate display component
- `JobCard` - Job listing component
- `useApplications()` - Application data management

### 📅 Interview Module (`/modules/interviews`)
Interview scheduling and management system.

**Features:**
- Interview scheduling with calendar integration
- Video/phone/in-person interview support
- Interview feedback and scoring
- Automated reminders and notifications

### 👥 Employee Module (`/modules/employees`)
Employee portal and HR management functions.

**Features:**
- Employee profile management
- Leave application system
- Document management
- Company announcements
- Employee directory

### 📊 Analytics Module (`/modules/analytics`)
Dashboard, reporting, and business intelligence.

**Features:**
- Real-time recruitment dashboard
- Comprehensive reporting system
- Performance metrics and KPIs
- Data visualization components
- Export functionality

### 🤖 AI Module (`/modules/ai`)
AI-powered candidate analysis and recommendations.

**Features:**
- Resume parsing and analysis
- Candidate scoring (0-100 scale)
- Job-candidate fit assessment
- Skills matching and gap analysis
- Automated recommendations

### 📧 Communication Module (`/modules/communication`)
Multi-channel communication system.

**Features:**
- Email template management
- WhatsApp integration
- Automated notifications
- Communication logging
- Bulk messaging capabilities

## Module Structure

Each module follows a consistent structure:

```
/modules/{module-name}/
├── index.ts          # Public API exports
├── types.ts          # TypeScript interfaces
├── services.ts       # API and business logic
├── hooks.ts          # React hooks
└── components.tsx    # React components
```

## Usage Examples

### Authentication
```typescript
import { useAuth, ProtectedRoute } from '@/modules/auth';

const { user, isAuthenticated, logout } = useAuth();
```

### Recruitment
```typescript
import { useApplications, ApplicationCard } from '@/modules/recruitment';

const { data: applications } = useApplications();
```

### AI Analysis
```typescript
import { useAIAnalysis } from '@/modules/ai';

const { mutate: analyzeCandidate } = useAIAnalysis();
```

## Benefits of Modular Architecture

1. **Separation of Concerns** - Each module has a single responsibility
2. **Reusability** - Components can be easily reused across the application
3. **Maintainability** - Changes are isolated to specific modules
4. **Scalability** - New features can be added as separate modules
5. **Testing** - Each module can be tested independently
6. **Team Collaboration** - Different teams can work on different modules

## Integration with Existing Code

The modular architecture is designed to work alongside existing code:
- Legacy imports are maintained through compatibility layers
- Existing components can gradually migrate to the new structure
- No breaking changes to current functionality

## Future Enhancements

- Module-specific configuration
- Plugin system for custom modules
- Dynamic module loading
- Module marketplace