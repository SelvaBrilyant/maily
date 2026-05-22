'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import type { AnalyticsOverview, Campaign } from '@/lib/types';
import { Send, Users, Eye, MousePointerClick, TrendingUp, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function AnalyticsPage() {
  const { token } = useAuth();
  const [overview, setOverview] = useState<AnalyticsOverview | null>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    Promise.all([
      api.getAnalyticsOverview(token).catch(() => null),
      api.getCampaignComparison(token).catch(() => []),
    ]).then(([ov, camp]) => {
      setOverview(ov);
      setCampaigns(Array.isArray(camp) ? camp : []);
      setLoading(false);
    });
  }, [token]);

  const metricCards = overview
    ? [
        { label: 'Total Sent', value: overview.totalSent?.toLocaleString() || '0', icon: Send, gradient: 'from-primary-500 to-primary-600' },
        { label: 'Delivered', value: overview.totalDelivered?.toLocaleString() || '0', icon: TrendingUp, gradient: 'from-emerald-500 to-emerald-600' },
        { label: 'Opened', value: overview.totalOpened?.toLocaleString() || '0', icon: Eye, gradient: 'from-amber-500 to-amber-600' },
        { label: 'Clicked', value: overview.totalClicked?.toLocaleString() || '0', icon: MousePointerClick, gradient: 'from-violet-500 to-violet-600' },
        { label: 'Bounced', value: overview.totalBounced?.toLocaleString() || '0', icon: AlertTriangle, gradient: 'from-red-500 to-red-600' },
        { label: 'Contacts', value: overview.totalContacts?.toLocaleString() || '0', icon: Users, gradient: 'from-cyan-500 to-cyan-600' },
      ]
    : [];

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-surface-900">Analytics</h1>
        <p className="text-surface-500 mt-1">Track your email performance and engagement metrics</p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-surface-400">Loading analytics...</div>
      ) : (
        <>
          {/* Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {metricCards.map((m) => (
              <Card key={m.label} className="text-center hover:shadow-lg transition-all group">
                <CardContent className="pt-6">
                  <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${m.gradient} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                    <m.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xl font-bold text-surface-900">{m.value}</p>
                  <p className="text-xs text-surface-400 mt-0.5">{m.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Rate Cards */}
          {overview && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-surface-400">Average Open Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <span className="text-4xl font-bold gradient-text">{overview.avgOpenRate?.toFixed(1)}%</span>
                  <div className="mt-4 h-3 rounded-full bg-surface-100 overflow-hidden">
                    <div className="h-full rounded-full bg-linear-to-r from-primary-500 to-accent-500 transition-all duration-1000" style={{ width: `${Math.min(overview.avgOpenRate || 0, 100)}%` }} />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-surface-400">Average Click Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <span className="text-4xl font-bold gradient-text">{overview.avgClickRate?.toFixed(1)}%</span>
                  <div className="mt-4 h-3 rounded-full bg-surface-100 overflow-hidden">
                    <div className="h-full rounded-full bg-linear-to-r from-emerald-500 to-cyan-500 transition-all duration-1000" style={{ width: `${Math.min(overview.avgClickRate || 0, 100)}%` }} />
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Campaign Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Campaign Comparison</CardTitle>
            </CardHeader>
            <CardContent className="p-0 pb-2">
              {campaigns.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="px-6">Campaign</TableHead>
                      <TableHead className="text-right">Sent</TableHead>
                      <TableHead className="text-right">Delivered</TableHead>
                      <TableHead className="text-right">Opened</TableHead>
                      <TableHead className="text-right">Clicked</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {campaigns.map((c: Campaign) => (
                      <TableRow key={c.id}>
                        <TableCell className="px-6 font-medium text-surface-900">{c.name}</TableCell>
                        <TableCell className="text-right text-surface-600">{c.metrics?.totalSent || 0}</TableCell>
                        <TableCell className="text-right text-surface-600">{c.metrics?.delivered || 0}</TableCell>
                        <TableCell className="text-right text-surface-600">{c.metrics?.opened || 0}</TableCell>
                        <TableCell className="text-right text-surface-600">{c.metrics?.clicked || 0}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="p-12 text-center text-surface-400">No sent campaigns to compare yet</div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

