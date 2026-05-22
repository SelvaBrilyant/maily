# MailWave 🌊

> **Multi-tenant Email Campaign Platform** — Build, schedule, and track promotional email campaigns at scale. Designed for agencies and businesses managing multiple client accounts from a single workspace.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![NestJS](https://img.shields.io/badge/NestJS-10-red?logo=nestjs)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8?logo=tailwindcss)

---

## Table of Contents

1. [Overview](#overview)
2. [Key Features](#key-features)
3. [Tech Stack](#tech-stack)
4. [System Architecture](#system-architecture)
5. [Multi-Tenancy Design](#multi-tenancy-design)
6. [Database Schema (ERD)](#database-schema-erd)
7. [API Reference](#api-reference)
8. [Project Structure](#project-structure)
9. [Getting Started](#getting-started)
10. [Environment Variables](#environment-variables)
11. [Roadmap](#roadmap)

---

## Overview

MailWave is a full-stack SaaS platform that enables organizations to manage targeted email campaigns — from audience segmentation and template design to scheduling, delivery, and real-time analytics. Built with a **row-level multi-tenant architecture**, every tenant's data is logically isolated within a shared PostgreSQL database, making it secure, scalable, and cost-efficient.

### Who Is It For?
- **Marketing Agencies** managing campaigns across multiple clients
- **SaaS Businesses** sending onboarding, promotional, and lifecycle emails
- **Internal Teams** coordinating newsletters and product announcements

---

## Key Features

### 🏢 Multi-Tenant Workspace Management
- Every organization gets an isolated **workspace (tenant)**
- Role-based access control (RBAC) per workspace: `OWNER`, `ADMIN`, `EDITOR`, `VIEWER`
- Invite members via email with scoped permissions
- Tenant-aware middleware on all API routes — no cross-tenant data leakage

### 📧 Campaign Management
- Create campaigns with a name, subject line, sender identity, and target audience
- Support for campaign types: `PROMOTIONAL`, `NEWSLETTER`, `TRANSACTIONAL`, `ANNOUNCEMENT`
- Campaign status lifecycle: `DRAFT → SCHEDULED → SENDING → SENT | FAILED | PAUSED`
- Duplicate campaigns for A/B testing setups
- Campaign tagging and categorization

### 🎨 Email Template Builder
- Rich HTML email template editor (drag-and-drop blocks)
- Reusable templates per tenant
- Variable injection with Handlebars syntax: `{{first_name}}`, `{{unsubscribe_link}}`
- Preview in-browser before sending
- Import/export templates as JSON

### 👥 Contact & List Management
- Import contacts via CSV upload
- Segment contacts with dynamic filters (location, tags, last activity, etc.)
- Contact status tracking: `SUBSCRIBED`, `UNSUBSCRIBED`, `BOUNCED`, `COMPLAINED`
- Suppression list management to honor unsubscribes globally
- GDPR-compliant consent tracking with timestamps

### 📅 Scheduling & Queue
- Schedule campaigns to send at a specific date/time
- Timezone-aware scheduling per tenant
- Background job queue (Bull + Redis) for high-throughput delivery
- Rate-limited sending per SMTP/API provider
- Retry logic with exponential backoff on failures

### 📊 Analytics & Reporting
- Real-time delivery metrics: sent, delivered, bounced, failed
- Engagement metrics: open rate, click-through rate (CTR), unsubscribes
- Per-link click tracking with UTM parameter injection
- Campaign comparison dashboard
- Exportable CSV reports per campaign

### 🔌 Integrations
- SMTP provider support: SendGrid, Mailgun, AWS SES, Postmark
- Webhook events for external systems
- REST API for programmatic campaign triggers

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 15 (App Router) | SSR, RSC, routing |
| **UI Library** | shadcn/ui + Tailwind CSS | Component system & styling |
| **Language** | TypeScript (TSX) | Type safety across frontend |
| **Backend** | NestJS 10 | Modular REST API server |
| **ORM** | Prisma | Type-safe DB access |
| **Database** | PostgreSQL 16 | Primary data store |
| **Cache / Queue** | Redis + Bull | Job queues, rate limiting, caching |
| **Auth** | NextAuth.js + JWT | Session management |
| **Email Delivery** | Nodemailer / SendGrid SDK | SMTP abstraction layer |
| **File Storage** | AWS S3 / Cloudflare R2 | CSV uploads, template assets |
| **Deployment** | Docker + Docker Compose | Containerized local/prod setup |

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                          CLIENT BROWSER                             │
│                     Next.js 15 App Router (TSX)                     │
│              shadcn/ui  ·  Tailwind CSS  ·  React Query             │
└───────────────────────────────┬─────────────────────────────────────┘
                                │ HTTPS / REST
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        API GATEWAY LAYER                            │
│                    NestJS 10 Application Server                     │
│                                                                     │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────────────┐   │
│  │  Auth Guard │  │ Tenant Guard │  │   Rate Limit Guard       │   │
│  │  (JWT/API)  │  │ (tenantId    │  │   (per tenant/IP)        │   │
│  │             │  │  injection)  │  │                          │   │
│  └─────────────┘  └──────────────┘  └──────────────────────────┘   │
│                                                                     │
│  ┌──────────────┐  ┌────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │  Campaigns   │  │ Contacts   │  │  Templates   │  │Analytics│  │
│  │  Module      │  │ Module     │  │  Module      │  │ Module  │  │
│  └──────────────┘  └────────────┘  └──────────────┘  └─────────┘  │
│                                                                     │
│  ┌──────────────┐  ┌────────────┐  ┌──────────────┐               │
│  │   Members    │  │  Webhooks  │  │  Workspaces  │               │
│  │   Module     │  │  Module    │  │  Module      │               │
│  └──────────────┘  └────────────┘  └──────────────┘               │
└───────┬──────────────────────┬──────────────────────────────────────┘
        │                      │
        ▼                      ▼
┌───────────────┐    ┌──────────────────────────────────────────────┐
│  PostgreSQL   │    │               REDIS                          │
│  (Prisma ORM) │    │  ┌────────────────┐  ┌─────────────────────┐ │
│               │    │  │  Bull Queue    │  │  Cache / Sessions   │ │
│  Row-level    │    │  │  (campaign     │  │  (rate limits,      │ │
│  tenant       │    │  │   delivery     │  │   tenant config)    │ │
│  isolation    │    │  │   workers)     │  │                     │ │
│               │    │  └───────┬────────┘  └─────────────────────┘ │
└───────────────┘    └──────────┼───────────────────────────────────┘
                                │
                                ▼
                   ┌────────────────────────┐
                   │   Email Workers        │
                   │  (Bull Job Processors) │
                   │                        │
                   │  ┌──────────────────┐  │
                   │  │  SMTP Provider   │  │
                   │  │  Abstraction     │  │
                   │  │  (SendGrid /     │  │
                   │  │   Mailgun / SES) │  │
                   │  └──────────────────┘  │
                   └────────────────────────┘
```

### Request Lifecycle

```
Request → TenantGuard (extracts tenantId from JWT/subdomain)
       → Prisma middleware (auto-injects WHERE tenantId = ? on all queries)
       → Business logic
       → Response
```

---

## Multi-Tenancy Design

MailWave uses a **shared database, row-level isolation** strategy. Every table that holds tenant-specific data includes a `tenantId` foreign key.

### Tenant Isolation Middleware (Prisma)

```typescript
// prisma/middleware/tenant.middleware.ts
prisma.$use(async (params, next) => {
  const tenantId = AsyncLocalStorage.getStore()?.tenantId;
  if (!tenantId) throw new ForbiddenException('Tenant context missing');

  const tenantScoped = ['Campaign', 'Contact', 'ContactList', 'Template', 'Member'];

  if (tenantScoped.includes(params.model)) {
    if (params.action === 'findMany' || params.action === 'findFirst') {
      params.args.where = { ...params.args.where, tenantId };
    }
    if (params.action === 'create') {
      params.args.data = { ...params.args.data, tenantId };
    }
  }

  return next(params);
});
```

### Tenant Resolution Strategy

| Method | Use Case |
|--------|----------|
| **Subdomain** | `acme.mailwave.app` → resolves tenant `acme` |
| **JWT Claim** | `tenantId` embedded in access token |
| **API Key Header** | `X-Tenant-API-Key` for programmatic access |

### RBAC Permission Matrix

| Action | OWNER | ADMIN | EDITOR | VIEWER |
|--------|-------|-------|--------|--------|
| Manage workspace settings | ✅ | ❌ | ❌ | ❌ |
| Invite/remove members | ✅ | ✅ | ❌ | ❌ |
| Create/delete campaigns | ✅ | ✅ | ✅ | ❌ |
| Edit templates | ✅ | ✅ | ✅ | ❌ |
| Schedule campaigns | ✅ | ✅ | ✅ | ❌ |
| View analytics | ✅ | ✅ | ✅ | ✅ |
| Export reports | ✅ | ✅ | ❌ | ❌ |
| Manage contacts | ✅ | ✅ | ✅ | ❌ |

---

## Database Schema (ERD)

```
┌──────────────────────────┐
│         Tenant           │
├──────────────────────────┤
│ id           UUID  PK    │
│ name         String      │
│ slug         String  UQ  │
│ plan         PlanType    │◄────────────────────────────────────────┐
│ smtpConfig   Json?       │                                         │
│ createdAt    DateTime    │                                         │
│ updatedAt    DateTime    │                                         │
└────────────┬─────────────┘                                         │
             │ 1                                                      │
             │                                                        │
     ┌───────┴──────────────────────────────────────┐               │
     │                                              │               │
     ▼ N                                            ▼ N             │
┌────────────────────────┐        ┌─────────────────────────────┐   │
│         Member         │        │          Campaign            │   │
├────────────────────────┤        ├─────────────────────────────┤   │
│ id         UUID  PK    │        │ id           UUID  PK       │   │
│ tenantId   UUID  FK    │        │ tenantId     UUID  FK       │◄──┘
│ userId     UUID  FK    │        │ name         String         │
│ role       MemberRole  │        │ subject      String         │
│ createdAt  DateTime    │        │ previewText  String?        │
└────────────────────────┘        │ fromName     String         │
                                  │ fromEmail    String         │
┌────────────────────────┐        │ templateId   UUID  FK       │
│          User          │        │ listId       UUID  FK       │
├────────────────────────┤        │ type         CampaignType   │
│ id         UUID  PK    │        │ status       CampaignStatus │
│ email      String  UQ  │        │ scheduledAt  DateTime?      │
│ name       String      │        │ sentAt       DateTime?      │
│ password   String      │        │ createdAt    DateTime       │
│ createdAt  DateTime    │        └──────────┬──────────────────┘
└────────────────────────┘                   │ 1
                                             │
                                             ▼ 1
                                  ┌─────────────────────────────┐
                                  │       CampaignMetric        │
                                  ├─────────────────────────────┤
                                  │ id           UUID  PK       │
                                  │ campaignId   UUID  FK  UQ   │
                                  │ totalSent    Int            │
                                  │ delivered    Int            │
                                  │ bounced      Int            │
                                  │ opened       Int            │
                                  │ clicked      Int            │
                                  │ unsubscribed Int            │
                                  │ complained   Int            │
                                  │ updatedAt    DateTime       │
                                  └─────────────────────────────┘

┌─────────────────────────────┐        ┌─────────────────────────────┐
│         ContactList         │        │           Contact            │
├─────────────────────────────┤        ├─────────────────────────────┤
│ id         UUID  PK         │        │ id           UUID  PK       │
│ tenantId   UUID  FK         │        │ tenantId     UUID  FK       │
│ name       String           │◄───────┤ listId       UUID  FK       │
│ description String?         │  N     │ email        String         │
│ createdAt  DateTime         │        │ firstName    String?        │
└─────────────────────────────┘        │ lastName     String?        │
                                       │ metadata     Json?          │
                                       │ status       ContactStatus  │
                                       │ consentAt    DateTime?      │
                                       │ createdAt    DateTime       │
                                       └─────────────────────────────┘

┌─────────────────────────────┐        ┌─────────────────────────────┐
│          Template           │        │         EmailEvent           │
├─────────────────────────────┤        ├─────────────────────────────┤
│ id         UUID  PK         │        │ id           UUID  PK       │
│ tenantId   UUID  FK         │        │ campaignId   UUID  FK       │
│ name       String           │        │ contactId    UUID  FK       │
│ htmlContent String          │        │ type         EventType      │
│ jsonBlocks Json             │        │ metadata     Json?          │
│ createdAt  DateTime         │        │ occurredAt   DateTime       │
│ updatedAt  DateTime         │        └─────────────────────────────┘
└─────────────────────────────┘

┌─────────────────────────────┐
│          ApiKey             │
├─────────────────────────────┤
│ id         UUID  PK         │
│ tenantId   UUID  FK         │
│ name       String           │
│ keyHash    String           │
│ lastUsedAt DateTime?        │
│ expiresAt  DateTime?        │
│ createdAt  DateTime         │
└─────────────────────────────┘

── Enums ──────────────────────────────────────────────────────────────
PlanType:       FREE | STARTER | GROWTH | ENTERPRISE
MemberRole:     OWNER | ADMIN | EDITOR | VIEWER
CampaignType:   PROMOTIONAL | NEWSLETTER | TRANSACTIONAL | ANNOUNCEMENT
CampaignStatus: DRAFT | SCHEDULED | SENDING | SENT | PAUSED | FAILED
ContactStatus:  SUBSCRIBED | UNSUBSCRIBED | BOUNCED | COMPLAINED
EventType:      SENT | DELIVERED | OPENED | CLICKED | BOUNCED |
                UNSUBSCRIBED | COMPLAINED | FAILED
```

---

## API Reference

All API endpoints are prefixed with `/api/v1`. Authenticated routes require:
- `Authorization: Bearer <access_token>` header
- `X-Tenant-ID: <tenantId>` header (or resolved via subdomain)

---

### 🔐 Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/auth/register` | Register a new user + create workspace |
| `POST` | `/auth/login` | Login, returns JWT access + refresh tokens |
| `POST` | `/auth/refresh` | Refresh access token |
| `POST` | `/auth/logout` | Revoke refresh token |
| `GET` | `/auth/me` | Get authenticated user profile |

---

### 🏢 Workspaces

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/workspaces/me` | Get current tenant workspace info |
| `PATCH` | `/workspaces/me` | Update workspace name, SMTP config |
| `DELETE` | `/workspaces/me` | Delete workspace (OWNER only) |
| `GET` | `/workspaces/me/members` | List all members of tenant |
| `POST` | `/workspaces/me/members/invite` | Invite member by email with role |
| `PATCH` | `/workspaces/me/members/:memberId` | Update member role |
| `DELETE` | `/workspaces/me/members/:memberId` | Remove member from workspace |

---

### 📧 Campaigns

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/campaigns` | List all campaigns (paginated, filterable) |
| `POST` | `/campaigns` | Create a new campaign |
| `GET` | `/campaigns/:id` | Get campaign details |
| `PATCH` | `/campaigns/:id` | Update campaign (only if DRAFT) |
| `DELETE` | `/campaigns/:id` | Delete campaign |
| `POST` | `/campaigns/:id/schedule` | Schedule campaign for delivery |
| `POST` | `/campaigns/:id/send-now` | Send campaign immediately |
| `POST` | `/campaigns/:id/pause` | Pause a sending campaign |
| `POST` | `/campaigns/:id/duplicate` | Clone campaign as new DRAFT |
| `GET` | `/campaigns/:id/metrics` | Get delivery & engagement metrics |
| `GET` | `/campaigns/:id/events` | List email events (opened, clicked, etc.) |

**Query Parameters for `GET /campaigns`:**

```
?status=DRAFT|SCHEDULED|SENT
&type=PROMOTIONAL|NEWSLETTER
&search=<keyword>
&page=1
&limit=20
&sortBy=createdAt
&sortOrder=desc
```

---

### 🎨 Templates

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/templates` | List all templates |
| `POST` | `/templates` | Create new template |
| `GET` | `/templates/:id` | Get template with HTML + JSON blocks |
| `PATCH` | `/templates/:id` | Update template content |
| `DELETE` | `/templates/:id` | Delete template |
| `POST` | `/templates/:id/preview` | Render preview with sample variables |

---

### 👥 Contacts & Lists

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/lists` | List all contact lists |
| `POST` | `/lists` | Create a contact list |
| `GET` | `/lists/:id` | Get list with contact count |
| `PATCH` | `/lists/:id` | Rename list |
| `DELETE` | `/lists/:id` | Delete list and detach contacts |
| `GET` | `/lists/:id/contacts` | List contacts in a list (paginated) |
| `POST` | `/contacts` | Add a single contact |
| `POST` | `/contacts/import` | Bulk import via CSV upload |
| `GET` | `/contacts/:id` | Get contact details + event history |
| `PATCH` | `/contacts/:id` | Update contact info |
| `DELETE` | `/contacts/:id` | Remove contact |
| `POST` | `/contacts/:id/unsubscribe` | Mark as unsubscribed |

---

### 📊 Analytics

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/analytics/overview` | Workspace-level aggregate stats |
| `GET` | `/analytics/campaigns` | Compare metrics across campaigns |
| `GET` | `/analytics/campaigns/:id` | Deep-dive metrics for one campaign |
| `GET` | `/analytics/campaigns/:id/export` | Download CSV report |

---

### 🔑 API Keys

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api-keys` | List API keys for workspace |
| `POST` | `/api-keys` | Generate new API key |
| `DELETE` | `/api-keys/:id` | Revoke API key |

---

### 🔔 Webhooks

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/webhooks` | List configured webhooks |
| `POST` | `/webhooks` | Register new webhook endpoint |
| `DELETE` | `/webhooks/:id` | Remove webhook |
| `POST` | `/webhooks/inbound/:provider` | SMTP provider event ingest (SendGrid, Mailgun) |

---

## Project Structure

```
mailwave/
├── apps/
│   ├── web/                         # Next.js 15 (App Router)
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── login/page.tsx
│   │   │   │   └── register/page.tsx
│   │   │   ├── (dashboard)/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── campaigns/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── [id]/page.tsx
│   │   │   │   │   └── new/page.tsx
│   │   │   │   ├── contacts/
│   │   │   │   ├── templates/
│   │   │   │   ├── analytics/
│   │   │   │   └── settings/
│   │   │   └── api/
│   │   │       └── auth/[...nextauth]/route.ts
│   │   ├── components/
│   │   │   ├── ui/                  # shadcn/ui components
│   │   │   ├── campaigns/
│   │   │   ├── contacts/
│   │   │   └── analytics/
│   │   ├── lib/
│   │   │   ├── api-client.ts
│   │   │   └── auth.ts
│   │   └── middleware.ts            # Tenant subdomain resolver
│   │
│   └── api/                         # NestJS Backend
│       ├── src/
│       │   ├── main.ts
│       │   ├── app.module.ts
│       │   ├── common/
│       │   │   ├── guards/
│       │   │   │   ├── jwt-auth.guard.ts
│       │   │   │   └── tenant.guard.ts
│       │   │   ├── decorators/
│       │   │   │   └── tenant.decorator.ts
│       │   │   └── middleware/
│       │   ├── prisma/
│       │   │   ├── prisma.service.ts
│       │   │   └── middleware/
│       │   │       └── tenant.middleware.ts
│       │   ├── auth/
│       │   ├── workspaces/
│       │   ├── campaigns/
│       │   │   ├── campaigns.module.ts
│       │   │   ├── campaigns.controller.ts
│       │   │   ├── campaigns.service.ts
│       │   │   └── dto/
│       │   ├── contacts/
│       │   ├── templates/
│       │   ├── analytics/
│       │   ├── queue/
│       │   │   ├── queue.module.ts
│       │   │   ├── campaign.processor.ts   # Bull job processor
│       │   │   └── email.sender.ts
│       │   └── webhooks/
│       └── prisma/
│           ├── schema.prisma
│           └── migrations/
│
├── packages/
│   └── shared/                      # Shared types (DTOs, enums)
│       └── src/
│           ├── types/
│           └── enums/
│
├── docker-compose.yml
├── docker-compose.prod.yml
└── turbo.json                       # Turborepo monorepo config
```

---

## Getting Started

### Prerequisites

- Node.js >= 20
- Docker & Docker Compose
- pnpm >= 9

### 1. Clone & Install

```bash
git clone https://github.com/your-username/mailwave.git
cd mailwave
pnpm install
```

### 2. Start Infrastructure

```bash
# Spins up PostgreSQL + Redis
docker-compose up -d postgres redis
```

### 3. Configure Environment

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
# Fill in values (see Environment Variables section below)
```

### 4. Run Database Migrations

```bash
cd apps/api
pnpm prisma migrate dev --name init
pnpm prisma db seed
```

### 5. Start Development Servers

```bash
# From root (runs both web + api via Turborepo)
pnpm dev
```

| Service | URL |
|---------|-----|
| Web App | http://localhost:3000 |
| API | http://localhost:4000 |
| API Docs (Swagger) | http://localhost:4000/docs |
| Bull Queue Dashboard | http://localhost:4000/queues |

---

## Environment Variables

### `apps/api/.env`

```env
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/mailwave"

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Auth
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your_refresh_secret_here
JWT_REFRESH_EXPIRES_IN=7d

# Email (default SMTP fallback)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your_sendgrid_api_key

# App
APP_URL=http://localhost:3000
API_URL=http://localhost:4000
NODE_ENV=development
```

### `apps/web/.env`

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
```

---

## Roadmap

- [x] Multi-tenant workspace foundation
- [x] Campaign CRUD + status lifecycle
- [x] Contact list management + CSV import
- [x] Template editor with variable injection
- [x] Bull queue-based email delivery
- [x] Open/click tracking with pixel + redirect
- [x] Basic analytics dashboard
- [ ] A/B split testing (subject line / content variants)
- [ ] AI-powered subject line suggestions
- [ ] Advanced segmentation with filter builder
- [ ] Drip campaign sequences (automation flows)
- [ ] White-label subdomain support
- [ ] Stripe billing integration per plan tier
- [ ] Mobile app (React Native)

---

## License

MIT © 2025 MailWave. Built by [Lokesh Goalla](https://linkedin.com/in/lokeshgoalla).
```
