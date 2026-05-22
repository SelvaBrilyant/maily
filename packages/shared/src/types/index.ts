import {
  PlanType,
  MemberRole,
  CampaignType,
  CampaignStatus,
  ContactStatus,
  EventType,
} from '../enums';

// ── Auth ────────────────────────────────────────────
export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
  workspaceName: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  tenantId: string;
  role: MemberRole;
}

// ── Tenant / Workspace ──────────────────────────────
export interface Tenant {
  id: string;
  name: string;
  slug: string;
  plan: PlanType;
  smtpConfig?: SmtpConfig | null;
  createdAt: string;
  updatedAt: string;
}

export interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  fromName?: string;
  fromEmail?: string;
}

// ── Members ─────────────────────────────────────────
export interface Member {
  id: string;
  tenantId: string;
  userId: string;
  role: MemberRole;
  user: Pick<AuthUser, 'id' | 'email' | 'name'>;
  createdAt: string;
}

export interface InviteMemberDto {
  email: string;
  role: MemberRole;
}

// ── Campaigns ───────────────────────────────────────
export interface Campaign {
  id: string;
  tenantId: string;
  name: string;
  subject: string;
  previewText?: string | null;
  fromName: string;
  fromEmail: string;
  templateId: string;
  listId: string;
  type: CampaignType;
  status: CampaignStatus;
  scheduledAt?: string | null;
  sentAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCampaignDto {
  name: string;
  subject: string;
  previewText?: string;
  fromName: string;
  fromEmail: string;
  templateId: string;
  listId: string;
  type: CampaignType;
}

export interface UpdateCampaignDto {
  name?: string;
  subject?: string;
  previewText?: string;
  fromName?: string;
  fromEmail?: string;
  templateId?: string;
  listId?: string;
  type?: CampaignType;
}

export interface ScheduleCampaignDto {
  scheduledAt: string;
}

// ── Campaign Metrics ────────────────────────────────
export interface CampaignMetric {
  id: string;
  campaignId: string;
  totalSent: number;
  delivered: number;
  bounced: number;
  opened: number;
  clicked: number;
  unsubscribed: number;
  complained: number;
  updatedAt: string;
}

// ── Templates ───────────────────────────────────────
export interface Template {
  id: string;
  tenantId: string;
  name: string;
  htmlContent: string;
  jsonBlocks: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTemplateDto {
  name: string;
  htmlContent: string;
  jsonBlocks?: Record<string, unknown>;
}

export interface UpdateTemplateDto {
  name?: string;
  htmlContent?: string;
  jsonBlocks?: Record<string, unknown>;
}

// ── Contact Lists ───────────────────────────────────
export interface ContactList {
  id: string;
  tenantId: string;
  name: string;
  description?: string | null;
  _count?: { contacts: number };
  createdAt: string;
}

export interface CreateContactListDto {
  name: string;
  description?: string;
}

// ── Contacts ────────────────────────────────────────
export interface Contact {
  id: string;
  tenantId: string;
  listId: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  metadata?: Record<string, unknown> | null;
  status: ContactStatus;
  consentAt?: string | null;
  createdAt: string;
}

export interface CreateContactDto {
  listId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  metadata?: Record<string, unknown>;
}

export interface UpdateContactDto {
  firstName?: string;
  lastName?: string;
  metadata?: Record<string, unknown>;
  status?: ContactStatus;
}

// ── Email Events ────────────────────────────────────
export interface EmailEvent {
  id: string;
  campaignId: string;
  contactId: string;
  type: EventType;
  metadata?: Record<string, unknown> | null;
  occurredAt: string;
}

// ── API Keys ────────────────────────────────────────
export interface ApiKey {
  id: string;
  tenantId: string;
  name: string;
  lastUsedAt?: string | null;
  expiresAt?: string | null;
  createdAt: string;
}

export interface CreateApiKeyDto {
  name: string;
  expiresAt?: string;
}

// ── Pagination ──────────────────────────────────────
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

// ── Analytics ───────────────────────────────────────
export interface AnalyticsOverview {
  totalCampaigns: number;
  totalContacts: number;
  totalSent: number;
  totalDelivered: number;
  totalOpened: number;
  totalClicked: number;
  avgOpenRate: number;
  avgClickRate: number;
}
