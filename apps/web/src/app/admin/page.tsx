'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import type { AdminStats, AdminTenant } from '@/lib/types';
import { Activity, Database, Users, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function AdminOverviewPage() {
  const { token } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [tenants, setTenants] = useState<AdminTenant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    Promise.all([
      api.getAdminStats(token).catch(() => null),
      api.getAdminTenants(token).catch(() => []),
    ]).then(([s, t]) => {
      setStats(s);
      setTenants(Array.isArray(t) ? t : []);
      setLoading(false);
    });
  }, [token]);

  const statCards = [
    { label: 'Total Tenants', value: stats?.totalTenants || 0, icon: Database, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Active Sending', value: stats?.activeCampaigns || 0, icon: Activity, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Total Events', value: stats?.totalEvents || 0, icon: ShieldAlert, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  if (loading) {
    return <div className="p-8 text-center text-surface-500">Loading system stats...</div>;
  }

  return (
    <div className="animate-fade-in max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-surface-900">System Overview</h1>
        <p className="text-surface-500 mt-1">Monitor platform health and tenant metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-surface-500">{stat.label}</CardTitle>
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-surface-900">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Tenants</CardTitle>
        </CardHeader>
        <CardContent>
          {tenants.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tenant Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Users</TableHead>
                  <TableHead className="text-right">Created At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tenants.slice(0, 5).map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium">{t.name}</TableCell>
                    <TableCell className="font-mono text-xs">{t.slug}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{t.plan}</Badge>
                    </TableCell>
                    <TableCell>{t._count?.members || 0}</TableCell>
                    <TableCell className="text-right text-surface-500 text-sm">
                      {new Date(t.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8 text-surface-500">No tenants found.</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
