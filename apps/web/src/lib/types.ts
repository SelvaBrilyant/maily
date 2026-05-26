// ─── Auth ────────────────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  name: string;
  isSuperAdmin?: boolean;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
  tenant: Tenant;
}

// ─── Campaigns ───────────────────────────────────────────────────────
export interface Campaign {
  id: string;
  name: string;
  subject: string;
  status: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  scheduledAt?: string;
  metrics?: CampaignMetrics;
}

export interface CampaignMetrics {
  totalSent: number;
  delivered: number;
  opened: number;
  clicked: number;
  bounced: number;
}

export interface PaginatedCampaigns {
  data: Campaign[];
  total: number;
  page: number;
  limit: number;
}

// ─── Analytics ───────────────────────────────────────────────────────
export interface AnalyticsOverview {
  totalCampaigns: number;
  totalContacts: number;
  totalSent: number;
  totalDelivered: number;
  totalOpened: number;
  totalClicked: number;
  totalBounced: number;
  avgOpenRate: number;
  avgClickRate: number;
}

// ─── Templates ───────────────────────────────────────────────────────
export interface Template {
  id: string;
  name: string;
  subject?: string;
  html?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Contacts & Lists ────────────────────────────────────────────────
export interface ContactList {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  _count?: {
    contacts: number;
  };
}

// ─── Workspace & Members ─────────────────────────────────────────────
export interface Workspace {
  id: string;
  name: string;
  slug: string;
  plan: string;
  createdAt: string;
}

export interface Member {
  id: string;
  role: string;
  user?: {
    name: string;
    email: string;
  };
}

// ─── Admin ───────────────────────────────────────────────────────────
export interface AdminStats {
  totalTenants: number;
  totalUsers: number;
  activeCampaigns: number;
  totalEvents: number;
}

export interface AdminTenant {
  id: string;
  name: string;
  slug: string;
  plan: string;
  createdAt: string;
  _count?: {
    members: number;
    campaigns: number;
  };
}

export interface UserResponseDto {
  id: string;
  email: string;
  name: string;
  isSuperAdmin: boolean;
  createdAt: string;
  tenantName?: string;
  memberRole?: string;
}

export interface CreateTenantData {
  name: string;
  slug: string;
  ownerEmail: string;
  ownerName: string;
  plan: string;
}

// ─── API Payloads ────────────────────────────────────────────────────
export interface CreateCampaignData {
  name: string;
  subject: string;
  type?: string;
  templateId?: string;
  listIds?: string[];
}

export interface UpdateCampaignData {
  name?: string;
  subject?: string;
  status?: string;
}

export interface CreateTemplateData {
  name: string;
  subject?: string;
  html?: string;
}

export interface UpdateTemplateData {
  name?: string;
  subject?: string;
  html?: string;
}

export interface CreateListData {
  name: string;
  description?: string;
}

export interface CreateContactData {
  email: string;
  firstName?: string;
  lastName?: string;
  listIds?: string[];
}
