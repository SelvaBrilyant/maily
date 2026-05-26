import type {
  AuthResponse,
  PaginatedCampaigns,
  Campaign,
  CampaignMetrics,
  AnalyticsOverview,
  Template,
  ContactList,
  Workspace,
  Member,
  AdminStats,
  AdminTenant,
  CreateCampaignData,
  UpdateCampaignData,
  CreateTemplateData,
  UpdateTemplateData,
  CreateListData,
  CreateContactData,
  CreateTenantData,
  UserResponseDto,
} from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

interface FetchOptions extends RequestInit {
  token?: string;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
    const { token, headers: customHeaders, ...rest } = options;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((customHeaders as Record<string, string>) || {}),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${this.baseUrl}${endpoint}`, {
      headers,
      ...rest,
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: res.statusText }));
      throw new Error(error.message || 'API request failed');
    }

    if (res.status === 204) return null as T;
    return res.json();
  }

  // Auth
  register(data: { name: string; email: string; password: string; workspaceName: string }) {
    return this.request<AuthResponse>('/auth/register', { method: 'POST', body: JSON.stringify(data) });
  }

  login(data: { email: string; password: string }) {
    return this.request<AuthResponse>(
      '/auth/login', { method: 'POST', body: JSON.stringify(data) }
    );
  }

  getProfile(token: string) {
    return this.request('/auth/me', { token });
  }

  // Campaigns
  getCampaigns(token: string, params?: string) {
    return this.request<PaginatedCampaigns>(`/campaigns${params ? `?${params}` : ''}`, { token });
  }

  getCampaign(token: string, id: string) {
    return this.request<Campaign>(`/campaigns/${id}`, { token });
  }

  createCampaign(token: string, data: CreateCampaignData) {
    return this.request<Campaign>('/campaigns', { method: 'POST', token, body: JSON.stringify(data) });
  }

  updateCampaign(token: string, id: string, data: UpdateCampaignData) {
    return this.request<Campaign>(`/campaigns/${id}`, { method: 'PATCH', token, body: JSON.stringify(data) });
  }

  deleteCampaign(token: string, id: string) {
    return this.request(`/campaigns/${id}`, { method: 'DELETE', token });
  }

  scheduleCampaign(token: string, id: string, scheduledAt: string) {
    return this.request(`/campaigns/${id}/schedule`, { method: 'POST', token, body: JSON.stringify({ scheduledAt }) });
  }

  sendCampaignNow(token: string, id: string) {
    return this.request(`/campaigns/${id}/send-now`, { method: 'POST', token });
  }

  getCampaignMetrics(token: string, id: string) {
    return this.request<CampaignMetrics>(`/campaigns/${id}/metrics`, { token });
  }

  // Templates
  getTemplates(token: string) {
    return this.request<Template[]>('/templates', { token });
  }

  createTemplate(token: string, data: CreateTemplateData) {
    return this.request<Template>('/templates', { method: 'POST', token, body: JSON.stringify(data) });
  }

  updateTemplate(token: string, id: string, data: UpdateTemplateData) {
    return this.request<Template>(`/templates/${id}`, { method: 'PATCH', token, body: JSON.stringify(data) });
  }

  deleteTemplate(token: string, id: string) {
    return this.request(`/templates/${id}`, { method: 'DELETE', token });
  }

  // Contact Lists
  getLists(token: string) {
    return this.request<ContactList[]>('/lists', { token });
  }

  createList(token: string, data: CreateListData) {
    return this.request<ContactList>('/lists', { method: 'POST', token, body: JSON.stringify(data) });
  }

  getListContacts(token: string, listId: string, params?: string) {
    return this.request(`/lists/${listId}/contacts${params ? `?${params}` : ''}`, { token });
  }

  // Contacts
  createContact(token: string, data: CreateContactData) {
    return this.request('/contacts', { method: 'POST', token, body: JSON.stringify(data) });
  }

  deleteContact(token: string, id: string) {
    return this.request(`/contacts/${id}`, { method: 'DELETE', token });
  }

  // Analytics
  getAnalyticsOverview(token: string) {
    return this.request<AnalyticsOverview>('/analytics/overview', { token });
  }

  getCampaignComparison(token: string) {
    return this.request<Campaign[]>('/analytics/campaigns', { token });
  }

  // Workspace
  getWorkspace(token: string) {
    return this.request<Workspace>('/workspaces/me', { token });
  }

  getMembers(token: string) {
    return this.request<Member[]>('/workspaces/me/members', { token });
  }

  // --- Admin ---
  getAdminStats(token: string) {
    return this.request<AdminStats>('/admin/stats', { token });
  }

  getAdminTenants(token: string) {
    return this.request<AdminTenant[]>('/admin/tenants', { token });
  }

  createAdminTenant(token: string, data: CreateTenantData) {
    return this.request('/admin/tenants', { method: 'POST', token, body: JSON.stringify(data) });
  }

  deleteAdminTenant(token: string, id: string) {
    return this.request(`/admin/tenants/${id}`, { method: 'DELETE', token });
  }

  // Admin User Management
  getAdminUsers(token: string) {
    return this.request<UserResponseDto[]>('/admin/users', { token });
  }

  updateAdminUserRole(token: string, userId: string, isSuperAdmin: boolean) {
    return this.request(`/admin/users/${userId}/role`, {
      method: 'PATCH',
      token,
      body: JSON.stringify({ isSuperAdmin })
    });
  }

  deleteAdminUser(token: string, userId: string) {
    return this.request(`/admin/users/${userId}`, { method: 'DELETE', token });
  }
}

export const api = new ApiClient(API_URL);
