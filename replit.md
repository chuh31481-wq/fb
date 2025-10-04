# Manus-X

## Overview

Manus-X is an AI-powered SaaS platform for business automation that enables users to create and manage workflow automations through natural language prompts. The platform uses Google Gemini AI to analyze user requirements, generate execution plans, and create automated workflows. It features a multi-tenant architecture with comprehensive API key management, task tracking, and a customizable tool library.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool for fast development and optimized production builds
- **Wouter** for lightweight client-side routing
- **TanStack Query** for server state management with automatic caching and refetching

**UI Design System**
- **shadcn/ui** components built on Radix UI primitives for accessible, composable interfaces
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Design Philosophy**: Combines Linear's spatial clarity with Vercel's developer aesthetics, emphasizing functional clarity and progressive complexity disclosure
- **Theme Support**: Dark mode primary with light mode conditional support using CSS custom properties

**State Management**
- Server state managed through TanStack Query with centralized query client
- WebSocket integration for real-time agent updates and task progress
- Local state managed with React hooks for UI interactions

### Backend Architecture

**Server Framework**
- **Express.js** as the HTTP server with custom middleware for logging and error handling
- **WebSocket** server for real-time bidirectional communication during agent execution
- **Vite middleware** integration for seamless development experience with HMR

**Authentication & Authorization**
- **Replit Auth** integration using OpenID Connect (OIDC) for user authentication
- **Passport.js** strategy for OAuth flow management
- **Express session** middleware with PostgreSQL session store for persistent sessions
- Session encryption using AES-256-GCM for sensitive data protection

**AI Integration**
- **Google Gemini API** (`@google/genai`) as the core AI engine for:
  - Analyzing user automation prompts
  - Creating detailed execution plans with step breakdowns
  - Generating automation code
  - Providing real-time agent updates during execution
- Structured output using JSON schemas for predictable AI responses
- Multi-step agent workflow: thinking → planning → executing → testing → completed

### Data Storage

**Database**
- **PostgreSQL** via Neon serverless with connection pooling
- **Drizzle ORM** for type-safe database queries and schema management
- **Multi-tenant data model** with client isolation:
  - `users` - User profiles linked to clients
  - `clients` - Tenant organizations with unique slugs
  - `apiKeys` - Encrypted third-party service credentials per client
  - `tasks` - Automation task records with status tracking
  - `agentLogs` - Detailed execution logs for debugging
  - `tools` - Reusable automation components (global and client-specific)
  - `sessions` - Encrypted session storage for authentication

**Data Security**
- API keys encrypted at rest using AES-256-GCM cipher
- Encryption key derived from SESSION_SECRET environment variable
- Automatic encryption/decryption on write/read operations

### External Dependencies

**AI Services**
- **Google Gemini API** - Primary AI model for natural language understanding, execution planning, and code generation
  - Requires `GEMINI_API_KEY` environment variable
  - Used for CEO agent (planning) and worker agents (execution)

**Authentication**
- **Replit Auth (OIDC)** - OAuth provider for user authentication
  - Requires `REPL_ID`, `ISSUER_URL`, and `REPLIT_DOMAINS` environment variables
  - Provides user identity claims (sub, email, profile)

**Database**
- **Neon PostgreSQL** - Serverless PostgreSQL database
  - Requires `DATABASE_URL` environment variable
  - WebSocket connection support via `@neondatabase/serverless`

**Session Management**
- **PostgreSQL Session Store** - Persistent session storage using `connect-pg-simple`
  - Sessions table managed automatically
  - 7-day TTL for session expiration

**Development Tools**
- **Replit Vite Plugins** (development only):
  - Runtime error overlay for debugging
  - Cartographer for code navigation
  - Dev banner for environment awareness

**UI Component Libraries**
- **Radix UI** - Headless component primitives for accessibility
- **React Icons** - Icon library (specifically `react-icons/si` for service logos)
- **Lucide React** - Icon system for UI elements

**Styling Dependencies**
- **Tailwind CSS** with PostCSS and Autoprefixer
- **class-variance-authority** for component variant management
- **clsx** and **tailwind-merge** for conditional className composition

**Form Management**
- **React Hook Form** for form state management
- **Zod** for schema validation
- **@hookform/resolvers** for validation integration

**Date Utilities**
- **date-fns** for date formatting and manipulation in task history and timestamps

## Deployment & CI/CD

### Production Deployment (Updated October 4, 2025)

The application uses a **split deployment architecture** for production:

**Frontend Deployment (Vercel)**
- Configured via `vercel.json` in root directory
- Build command: `cd frontend && npm run build`
- Output directory: `frontend/dist`
- Framework: Vite (React + TypeScript)
- See `DEPLOYMENT_GUIDE_URDU.md` for Urdu/Hindi instructions

**Backend Deployment (GitHub Actions)**
- Task execution via GitHub Actions workflows
- Triggered by repository_dispatch events from frontend
- Workflow file: `.github/workflows/backend-automation.yml`
- Supports up to 10 Gemini API keys with automatic rotation
- Serverless execution with timeout: 30 minutes

**Replit Deployment (Development)**
- Deployment type: `autoscale` (serverless, scales based on traffic)
- Build command: `npm run build`
- Run command: `npm run start`
- Used for development and testing only

### CI/CD Pipelines

**GitHub Actions Workflows**

1. **Continuous Integration** (`.github/workflows/ci.yml`)
   - Runs on push/PR to main/develop branches
   - Type checks with TypeScript
   - Builds application
   - Uploads build artifacts

2. **Vercel Deployment** (`.github/workflows/deploy-vercel.yml`)
   - Automatic deployment on push to main
   - Requires `VERCEL_TOKEN` secret
   - Production environment configuration

3. **Database Backup** (`.github/workflows/database-backup.yml`)
   - Daily backups at 2 AM UTC
   - Manual trigger available
   - 30-day retention

### Environment Variables

Required for production (see `.env.example`):
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Secure session encryption key (min 32 chars)
- `REPL_ID` - Replit authentication ID
- `REPLIT_DOMAINS` - Allowed authentication domains
- `GEMINI_API_KEY` - Google Gemini API key for AI features
- `PORT` - Server port (default: 5000)

### Security Configuration

- API keys encrypted at rest using AES-256-GCM
- Session encryption with secure cookies
- HTTPS enforced in production
- Multi-tenant data isolation at database level

## Recent Changes

### October 4, 2025 - Production Deployment Configuration

**Deployment Structure Finalized:**
- ✅ Created vercel.json for frontend deployment on Vercel
- ✅ Created .vercelignore to exclude backend files from frontend deployment
- ✅ Fixed GitHub Actions workflow (backend-automation.yml):
  - Added build step before execution
  - Updated file paths to backend/dist structure
  - Replaced Supabase secrets with Replit Auth (SESSION_SECRET)
  - Fixed TypeScript compilation paths
- ✅ Created comprehensive deployment guide in Urdu/Hindi (DEPLOYMENT_GUIDE_URDU.md)

**Deployment Architecture:**
- Frontend → Vercel (static hosting, CDN)
- Backend → GitHub Actions (serverless execution)
- Database → Neon PostgreSQL (shared)

**How It Works:**
1. User creates task in frontend (Vercel)
2. Frontend calls backend API endpoint
3. Backend triggers GitHub Actions workflow via repository_dispatch
4. GitHub Actions workflow executes task using Gemini AI
5. Results saved to database
6. Frontend displays results

### October 4, 2025 - Complete Replit Environment Setup & AI Agent Configuration

**Successfully configured GitHub import to run in Replit environment:**

**Dependencies & Build Setup**
- ✅ Installed Node.js 20 and all dependencies for frontend and backend
- ✅ Fixed @types/node version conflict (updated to ^20.19.0 for Vite 7 compatibility)
- ✅ Added @types/node to frontend tsconfig for proper type support
- ✅ Enhanced .gitignore with comprehensive Node.js patterns

**Authentication System**
- ✅ Fixed authentication to use Replit Auth (was incorrectly importing from supabaseAuth)
- ✅ Updated frontend to use Replit Auth button instead of Supabase UI
- ✅ Created `/api/user` endpoint for session-based authentication
- ✅ Updated useAuth hook to work with Replit Auth sessions
- ✅ All required Replit Auth secrets configured (REPL_ID, REPLIT_DOMAINS, SESSION_SECRET)

**Database**
- ✅ Synced database schema using Drizzle (`npm run db:push`)
- ✅ Application uses external PostgreSQL via DATABASE_URL secret
- ✅ All tables created: users, clients, apiKeys, tasks, agentLogs, tools, sessions

**AI Agent System**
- ✅ Gemini API integrated and configured (GEMINI_API_KEY exists)
- ✅ CEO Agent: Creates execution plans from natural language prompts
- ✅ Executor Agent: Executes steps from generated plans
- ✅ WebSocket support for real-time progress updates

**Application Status**
- ✅ Frontend loading with Replit Auth button
- ✅ Backend serving on port 5000 (0.0.0.0)
- ✅ Database connected and schema synced
- ✅ Replit Auth configured and working
- ✅ AI agent ready (Gemini API key configured)
- ✅ WebSocket server running for real-time updates

**Workflow Configuration**
- Development workflow: `cd backend && npm run dev`
- Serves both frontend (Vite HMR) and backend (Express) on port 5000

## Testing the AI Agent

### Required Secrets (All Configured ✅)
- `DATABASE_URL` - PostgreSQL connection string ✅
- `SESSION_SECRET` - Session encryption key ✅
- `REPL_ID` - Replit Auth ID ✅
- `REPLIT_DOMAINS` - Allowed domains ✅
- `GEMINI_API_KEY` - Google Gemini API key ✅

### Optional Secrets (Not Required)
- `GITHUB_TOKEN` - For GitHub integration (optional)
- `GITHUB_REPOSITORY` - For GitHub integration (optional)

### How to Test the AI Agent

**Step 1: Login**
1. Click "Sign in with Replit" button on landing page
2. Complete Replit OAuth flow
3. You'll be redirected to dashboard

**Step 2: Create a Task via API**
```bash
curl -X POST https://your-repl-url/api/tasks \
  -H "Content-Type: application/json" \
  -H "Cookie: your-session-cookie" \
  -d '{"prompt": "Create a script to send email notifications when new orders arrive", "status": "pending"}'
```

**Step 3: Analyze Task (CEO Agent)**
```bash
curl -X POST https://your-repl-url/api/tasks/{task-id}/analyze \
  -H "Cookie: your-session-cookie"
```
This will:
- Use Gemini AI to analyze the prompt
- Create a detailed execution plan
- Break down into steps with dependencies
- Broadcast real-time updates via WebSocket

**Step 4: Execute Task (Executor Agent)**
```bash
curl -X POST https://your-repl-url/api/tasks/{task-id}/execute \
  -H "Cookie: your-session-cookie"
```
This will:
- Execute each step of the plan sequentially
- Generate code for automation
- Provide real-time progress via WebSocket
- Return results and generated code

### AI Agent Architecture

**CEO Agent (Planning)**
- Endpoint: `POST /api/tasks/:id/analyze`
- Function: `createExecutionPlan()` in `backend/server/gemini.ts`
- Uses: Gemini 2.5 Flash model
- Output: Structured execution plan with steps, dependencies, tools needed

**Executor Agent (Execution)**
- Endpoint: `POST /api/tasks/:id/execute`
- Function: `executeStep()` in `backend/server/gemini.ts`
- Uses: Gemini 2.5 Flash model
- Output: Generated code, test results, execution status

**Code Generator**
- Endpoint: `POST /api/generate-code`
- Function: `generateCode()` in `backend/server/gemini.ts`
- Direct code generation from specifications

### Frontend Notes
- Dashboard currently uses mock data for demonstration
- Real API integration requires connecting Dashboard to backend endpoints
- WebSocket client needs to be connected for real-time updates

The application is fully configured and ready for AI agent testing!

### October 2, 2025
- Fixed authentication system to use Replit Auth properly
- Updated useAuth hook to work with backend session management
- Added GitHub Actions workflows for CI/CD automation
- Created Vercel deployment configuration
- Added comprehensive deployment documentation (DEPLOYMENT.md)
- Configured production build and deployment settings