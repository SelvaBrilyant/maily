'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import type { PaginatedCampaigns, Campaign } from '@/lib/types';
import { Plus, Search, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function CampaignsPage() {
  const { token } = useAuth();
  const [campaigns, setCampaigns] = useState<PaginatedCampaigns | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    if (!token) return;
    const params = new URLSearchParams();
    params.set('limit', '20');
    if (search) params.set('search', search);
    if (statusFilter) params.set('status', statusFilter);

    api.getCampaigns(token, params.toString())
      .then((data) => setCampaigns(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [token, search, statusFilter]);

  const statusColors: Record<string, string> = {
    DRAFT: 'bg-surface-100 text-surface-600',
    SCHEDULED: 'bg-blue-50 text-blue-700',
    SENDING: 'bg-amber-50 text-amber-700',
    SENT: 'bg-emerald-50 text-emerald-700',
    PAUSED: 'bg-orange-50 text-orange-700',
    FAILED: 'bg-red-50 text-red-700',
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Campaigns</h1>
          <p className="text-surface-500 mt-1">Manage and track your email campaigns</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> New Campaign
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <Input
            type="text"
            placeholder="Search campaigns..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="w-[180px]">
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v || '')}>
            <SelectTrigger>
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Status</SelectItem>
              <SelectItem value="DRAFT">Draft</SelectItem>
              <SelectItem value="SCHEDULED">Scheduled</SelectItem>
              <SelectItem value="SENDING">Sending</SelectItem>
              <SelectItem value="SENT">Sent</SelectItem>
              <SelectItem value="PAUSED">Paused</SelectItem>
              <SelectItem value="FAILED">Failed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Campaign List */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-12 text-center text-surface-400">Loading...</div>
          ) : campaigns && campaigns.data && campaigns.data.length > 0 ? (
            <div className="divide-y divide-surface-100">
              {campaigns.data.map((c: Campaign) => (
                <div key={c.id} className="px-6 py-4 hover:bg-surface-50 transition-colors flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-surface-900">{c.name}</p>
                      <p className="text-xs text-surface-400 mt-0.5">{c.subject}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant="secondary" className={statusColors[c.status]}>
                      {c.status}
                    </Badge>
                    <span className="text-xs text-surface-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(c.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="w-14 h-14 rounded-2xl bg-surface-100 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-surface-400" />
              </div>
              <p className="text-surface-500 font-medium">No campaigns found</p>
              <p className="text-surface-400 text-sm mt-1">Create your first campaign to get started</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
