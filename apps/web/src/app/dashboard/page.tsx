'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import type { AnalyticsOverview, PaginatedCampaigns, Campaign } from '@/lib/types';
import {
  Send, Users, Eye, MousePointerClick,ArrowUpRight, Mail, Clock,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const { token } = useAuth();
  const [overview, setOverview] = useState<AnalyticsOverview | null>(null);
  const [campaigns, setCampaigns] = useState<PaginatedCampaigns | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    Promise.all([
      api.getAnalyticsOverview(token).catch(() => null),
      api.getCampaigns(token, 'limit=5&sortBy=createdAt&sortOrder=desc').catch(() => null),
    ]).then(([ov, camp]) => {
      setOverview(ov);
      setCampaigns(camp);
      setLoading(false);
    });
  }, [token]);

  const stats = overview
    ? [
        { label: 'Total Campaigns', value: overview.totalCampaigns, icon: Send, color: 'from-primary-500 to-primary-600' },
        { label: 'Total Contacts', value: overview.totalContacts?.toLocaleString(), icon: Users, color: 'from-emerald-500 to-emerald-600' },
        { label: 'Avg Open Rate', value: `${overview.avgOpenRate?.toFixed(1)}%`, icon: Eye, color: 'from-amber-500 to-amber-600' },
        { label: 'Avg Click Rate', value: `${overview.avgClickRate?.toFixed(1)}%`, icon: MousePointerClick, color: 'from-violet-500 to-violet-600' },
      ]
    : [
        { label: 'Total Campaigns', value: '—', icon: Send, color: 'from-primary-500 to-primary-600' },
        { label: 'Total Contacts', value: '—', icon: Users, color: 'from-emerald-500 to-emerald-600' },
        { label: 'Avg Open Rate', value: '—', icon: Eye, color: 'from-amber-500 to-amber-600' },
        { label: 'Avg Click Rate', value: '—', icon: MousePointerClick, color: 'from-violet-500 to-violet-600' },
      ];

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
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-surface-900">Dashboard</h1>
        <p className="text-surface-500 mt-1">Welcome back! Here&apos;s your campaign overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label} className="group hover:shadow-lg transition-all duration-300">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${stat.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-surface-300" />
              </div>
              <p className="text-2xl font-bold text-surface-900">{loading ? '...' : stat.value}</p>
              <p className="text-sm text-surface-500 mt-0.5">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Campaigns */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Campaigns</CardTitle>
          <a href="/dashboard/campaigns" className="text-sm text-primary-600 font-medium hover:text-primary-700 flex items-center gap-1">
            View all <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </CardHeader>
        <CardContent className="p-0 pb-2">
        {loading ? (
          <div className="p-8 text-center text-surface-400">Loading campaigns...</div>
        ) : campaigns && campaigns.data && campaigns.data.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-6">Campaign</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.data.map((c: Campaign) => (
                <TableRow key={c.id}>
                  <TableCell className="px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
                        <Mail className="w-4 h-4 text-primary-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-surface-900">{c.name}</p>
                        <p className="text-xs text-surface-400">{c.subject}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={statusColors[c.status] || ''}>
                      {c.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-surface-500">{c.type}</TableCell>
                  <TableCell className="text-surface-400">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(c.createdAt).toLocaleDateString()}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="p-12 text-center">
            <div className="w-14 h-14 rounded-2xl bg-surface-100 flex items-center justify-center mx-auto mb-4">
              <Send className="w-7 h-7 text-surface-400" />
            </div>
            <p className="text-surface-500 font-medium">No campaigns yet</p>
            <p className="text-surface-400 text-sm mt-1">Create your first campaign to get started</p>
          </div>
        )}
        </CardContent>
      </Card>
    </div>
  );
}
