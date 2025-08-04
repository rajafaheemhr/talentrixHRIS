# Overview

TalentRix is a comprehensive Human Resources Management System (HRMS) built as a full-stack web application with a modern modular architecture, designed to compete directly with BambooHR and other enterprise HR platforms. The system provides complete HR lifecycle management including recruitment, employee onboarding, performance management, time tracking, payroll processing, benefits administration, and advanced analytics. It serves HR teams, managers, and employees with intuitive BambooHR-style interfaces and enterprise-grade functionality at competitive pricing.

## Recent Changes (January 2025)

### ✅ BambooHR-Style Implementation
- Restructured application into 12 distinct modules mirroring BambooHR functionality
- Created professional enterprise-grade UI with modern navigation
- Implemented comprehensive HR lifecycle management
- Added BambooHR-style dashboard with real-time metrics
- Created modular architecture for better maintainability and scalability
- Each module follows consistent patterns: types, services, hooks, components
- Maintains backward compatibility with existing code

### ✅ BambooHR-Style Module Structure
1. **Authentication Module** - User auth, roles, session management
2. **Recruitment/Hiring Module** - Jobs, applications, candidate pipeline, ATS
3. **Interview Module** - Scheduling, feedback, video calls
4. **Employee Module** - Directory, portal, leave management, documents
5. **Onboarding Module** - New hire workflows, document collection
6. **Performance Module** - Reviews, goals, 360 feedback, development plans
7. **Time Tracking Module** - Timesheets, attendance, PTO tracking
8. **Payroll Module** - Pay processing, tax calculations, pay stubs
9. **Benefits Module** - Enrollment, administration, provider management
10. **Analytics Module** - Dashboard, reporting, workforce insights
11. **AI Module** - Candidate scoring, resume analysis, predictive analytics
12. **Communication Module** - Email templates, notifications, messaging

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client-side is built with React and TypeScript, utilizing a modern modular architecture:

- **Framework**: React 18+ with TypeScript for type safety
- **Architecture**: Modular design with 7 independent feature modules
- **UI Components**: Radix UI primitives with shadcn/ui components for consistent design
- **Styling**: Tailwind CSS with CSS variables for theming support
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing with protected routes
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Module Structure**: Each module contains types, services, hooks, and components
- **File Organization**: `/modules/{feature}/` pattern with public API exports

## Backend Architecture

The server-side follows a REST API pattern with Express.js:

- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **File Handling**: Multer for resume uploads with file type validation
- **API Structure**: RESTful endpoints organized by feature modules
- **Error Handling**: Centralized error handling middleware

## Database Design

PostgreSQL database with Drizzle ORM providing:

- **User Management**: Role-based system (candidate, employee, admin)
- **Job Management**: Job postings with requirements and status tracking
- **Application Pipeline**: Complete recruitment workflow from application to hire
- **Interview Scheduling**: Interview management linked to applications
- **Employee Features**: Leave applications and announcements
- **Document Storage**: Resume and file attachment handling

## Authentication & Authorization

Multi-layered security approach:

- **JWT Tokens**: Stateless authentication with 24-hour expiration
- **Password Security**: bcrypt hashing with salt rounds
- **Role-Based Access**: Three-tier system (candidate/employee/admin)
- **Route Protection**: Client and server-side route guards
- **Token Verification**: Middleware-based request authentication

## AI Integration

OpenAI GPT-4 integration for candidate analysis:

- **Resume Analysis**: Automated parsing and skill extraction
- **Candidate Scoring**: AI-powered fit assessment (0-100 scale)
- **Recommendation Engine**: Strengths, concerns, and hiring recommendations
- **Skills Matching**: Job requirement alignment analysis

# External Dependencies

## Core Technologies
- **Database**: PostgreSQL via Neon Database (serverless)
- **AI Services**: OpenAI GPT-4 API for candidate analysis
- **Authentication**: JSON Web Tokens (JWT)
- **File Storage**: Local file system with Multer (configurable for cloud storage)

## Development Tools
- **Build System**: Vite for fast development and optimized builds
- **Type Checking**: TypeScript compiler with strict configuration
- **Package Management**: npm with lockfile for dependency consistency
- **Development Server**: Vite dev server with HMR support

## UI/UX Libraries
- **Component Library**: Radix UI primitives for accessibility
- **Styling Framework**: Tailwind CSS with custom design system
- **Icons**: Lucide React icon library
- **Form Handling**: React Hook Form with Zod schema validation
- **Data Fetching**: TanStack Query for API state management

## Cloud Infrastructure
- **Database Hosting**: Neon Database (PostgreSQL-compatible)
- **Environment**: Replit-optimized with development tooling
- **File Uploads**: Local storage with validation (PDF, DOC, DOCX)
- **API Integration**: RESTful architecture with Express.js