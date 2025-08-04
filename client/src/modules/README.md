# TalentRix Modules

This directory contains the modular architecture for TalentRix HRIS/ATS system.

## Quick Start

```typescript
// Import from specific modules
import { useAuth } from '@/modules/auth';
import { useApplications } from '@/modules/recruitment';
import { useAnalytics } from '@/modules/analytics';

// Or import from main index
import { useAuth, useApplications, useAnalytics } from '@/modules';
```

## Available Modules

| Module | Purpose | Key Features |
|--------|---------|--------------|
| `auth` | Authentication & Authorization | JWT tokens, role-based access, protected routes |
| `recruitment` | Job & Application Management | Job postings, candidate pipeline, resume uploads |
| `interviews` | Interview Management | Scheduling, feedback, video call integration |
| `employees` | Employee Portal | Leave management, documents, announcements |
| `analytics` | Dashboard & Reporting | Real-time stats, charts, export functionality |
| `ai` | AI-Powered Analysis | Resume parsing, candidate scoring, recommendations |
| `communication` | Multi-Channel Messaging | Email templates, WhatsApp, notifications |

## Module Structure

```
/modules/{module}/
├── index.ts          # Public exports
├── types.ts          # TypeScript definitions
├── services.ts       # API calls & business logic
├── hooks.ts          # React hooks
└── components.tsx    # UI components
```

## Benefits

✅ **Modular** - Independent feature modules
✅ **Scalable** - Easy to add new modules
✅ **Maintainable** - Clear separation of concerns
✅ **Testable** - Isolated testing per module
✅ **Reusable** - Components work across modules