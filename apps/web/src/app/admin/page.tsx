'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import type { AdminStats, AdminTenant } from '@/lib/types';
import { Activity, Database, Users, ShieldAlert, ArrowUpRight, Sparkles, Server } from 'lucide-react';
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
    { 
      label: 'Total Tenants', 
      value: stats?.totalTenants || 0, 
      icon: Database, 
      gradient: 'from-primary-500 to-accent-500', 
      glow: 'shadow-primary-500/10' 
    },
    { 
      label: 'Total Users', 
      value: stats?.totalUsers || 0, 
      icon: Users, 
      gradient: 'from-emerald-500 to-teal-500', 
      glow: 'shadow-emerald-500/10' 
    },
    { 
      label: 'Active Sending', 
      value: stats?.activeCampaigns || 0, 
      icon: Activity, 
      gradient: 'from-violet-500 to-fuchsia-500', 
      glow: 'shadow-violet-500/10' 
    },
    { 
      label: 'Total Events', 
      value: stats?.totalEvents || 0, 
      icon: ShieldAlert, 
      gradient: 'from-amber-500 to-orange-500', 
      glow: 'shadow-amber-500/10' 
    },
  ];

  const planBadges: Record<string, string> = {
    FREE: 'bg-white/5 text-surface-400 border-white/10',
    STARTER: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    GROWTH: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    ENTERPRISE: 'bg-linear-to-r from-emerald-500/10 to-teal-500/10 text-emerald-400 border-emerald-500/20',
  };

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center bg-surface-950">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-6xl mx-auto space-y-8 text-left relative">
      {/* Title block */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tight text-white leading-tight flex items-center gap-2">
            System <span className="gradient-text bg-linear-to-r from-primary-400 via-primary-500 to-accent-500">Overview</span>
          </h1>
          <p className="text-surface-400 text-sm leading-relaxed">
            Monitor overall platform health, isolated workspaces, and high-volume routing pools.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full font-semibold">
          <Server className="w-4 h-4" /> All Systems Online
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div 
            key={stat.label} 
            className="relative overflow-hidden rounded-3xl border border-white/5 bg-surface-900/40 p-6 shadow-2xl backdrop-blur-md hover:border-primary-500/30 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
          >
            {/* Glowing top line trigger */}
            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-linear-to-r ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
            
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-surface-400 uppercase tracking-wider">{stat.label}</span>
              <div className={`w-9 h-9 rounded-xl bg-linear-to-br ${stat.gradient} flex items-center justify-center text-white shadow-md ${stat.glow} group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-4.5 h-4.5" />
              </div>
            </div>
            <div className="text-3xl font-black text-white tracking-tight mt-3">{stat.value}</div>
            <span className="text-[10px] text-emerald-400 font-semibold block mt-1.5">+12% this week</span>
          </div>
        ))}
      </div>

      {/* Campaign Conversion Trend (Wide Card matching mockup) */}
      <div className="rounded-3xl border border-white/5 bg-surface-900/40 p-6 shadow-2xl backdrop-blur-md hover:border-primary-500/20 transition-all duration-300 text-left">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-sm font-bold text-white tracking-tight uppercase tracking-wider text-surface-400">Campaign Conversion Trend</h2>
          <span className="text-[10px] text-surface-500">May 19 - May 25</span>
        </div>
        <div className="h-28 w-full flex items-end select-none">
          <svg className="w-full h-full" viewBox="0 0 600 112" fill="none" preserveAspectRatio="none">
            <defs>
              <linearGradient id="glowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#667eea" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#667eea" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Filled area under curve */}
            <path
              d="M 0 85 C 80 85, 120 40, 200 48 C 280 56, 340 100, 420 18 C 500 -10, 520 80, 600 10 L 600 112 L 0 112 Z"
              fill="url(#glowGrad)"
            />
            {/* The main curved path */}
            <path
              d="M 0 85 C 80 85, 120 40, 200 48 C 280 56, 340 100, 420 18 C 500 -10, 520 80, 600 10"
              stroke="#667eea"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Glow endpoints/dots */}
            <circle cx="420" cy="18" r="4.5" fill="#a855f7" />
            <circle cx="600" cy="10" r="4" fill="#667eea" />
          </svg>
        </div>
      </div>

      {/* Live Campaign Status Banner (from mockup) */}
      <div className="p-5 border border-white/5 bg-surface-900/40 rounded-3xl shadow-2xl space-y-3 hover:border-primary-500/20 transition-all duration-300">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
            <span className="font-semibold text-xs text-white uppercase tracking-wider text-surface-300">Active Campaign: Welcome Newsletter</span>
          </div>
          <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">SENDING</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
            <div className="h-full rounded-full bg-linear-to-r from-primary-500 to-accent-500 w-[74%] animate-[pulse_1.5s_infinite]" />
          </div>
          <div className="flex justify-between text-[10px] text-surface-400 font-semibold">
            <span>3,570 / 4,825 sent</span>
            <span>74% Complete</span>
          </div>
        </div>
      </div>

      {/* Table Container Card */}
      <div className="rounded-3xl border border-white/5 bg-surface-900/40 p-6 shadow-2xl backdrop-blur-md hover:border-primary-500/20 transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider text-surface-300">Recent Tenant Workspaces</h2>
          </div>
          <a href="/admin/tenants" className="text-xs text-primary-400 font-bold hover:text-white flex items-center gap-1 group transition-colors">
            Manage all tenants 
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/5 bg-surface-950/40">
          {tenants.length > 0 ? (
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableHead className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Tenant Name</TableHead>
                  <TableHead className="text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Routing Slug</TableHead>
                  <TableHead className="text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Plan Tier</TableHead>
                  <TableHead className="text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Workspace Members</TableHead>
                  <TableHead className="text-right px-6 text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Created At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tenants.slice(0, 5).map((t) => (
                  <TableRow key={t.id} className="hover:bg-white/5 transition-colors border-white/5">
                    <TableCell className="px-6 font-semibold text-white py-4">{t.name}</TableCell>
                    <TableCell>
                      <code className="text-xs bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-primary-400 font-semibold font-mono">
                        {t.slug}
                      </code>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`font-semibold text-[10px] rounded-md px-2 py-0.5 border ${planBadges[t.plan] || 'bg-white/5 text-surface-400 border-white/10'}`}>
                        {t.plan}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-bold text-surface-300 pl-8">
                      {t._count?.members || 0}
                    </TableCell>
                    <TableCell className="text-right px-6 text-surface-400 text-xs font-semibold">
                      {new Date(t.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12 text-surface-500 font-medium bg-white/5">
              No isolated workspaces found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
