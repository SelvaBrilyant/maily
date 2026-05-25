'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Plus, Users, Mail, Sparkles } from 'lucide-react';

interface Tenant {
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

export default function AdminTenantsPage() {
  const { token } = useAuth();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', slug: '', ownerEmail: '', ownerName: '', plan: 'FREE' });

  const loadTenants = () => {
    if (!token) return;
    setLoading(true);
    api.getAdminTenants(token)
      .then((data) => setTenants(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!token) return;
    let active = true;

    api.getAdminTenants(token)
      .then((data) => {
        if (active) setTenants(Array.isArray(data) ? data : []);
      })
      .catch(console.error)
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      await api.createAdminTenant(token, formData);
      setIsOpen(false);
      setFormData({ name: '', slug: '', ownerEmail: '', ownerName: '', plan: 'FREE' });
      loadTenants();
    } catch {
      alert('Failed to create tenant');
    }
  };

  const handleDelete = async (id: string) => {
    if (!token || !confirm('Are you sure you want to permanently delete this tenant and all its data?')) return;
    try {
      await api.deleteAdminTenant(token, id);
      loadTenants();
    } catch {
      alert('Failed to delete tenant');
    }
  };

  const planBadges: Record<string, string> = {
    FREE: 'bg-white/5 text-surface-400 border-white/10',
    STARTER: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    GROWTH: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    ENTERPRISE: 'bg-linear-to-r from-emerald-500/10 to-teal-500/10 text-emerald-400 border-emerald-500/20',
  };

  return (
    <div className="animate-fade-in max-w-6xl mx-auto space-y-8 text-left relative">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tight text-white leading-tight">
            Tenant <span className="gradient-text bg-linear-to-r from-primary-400 via-primary-500 to-accent-500">Management</span>
          </h1>
          <p className="text-surface-400 text-sm leading-relaxed">
            Configure and scale logically isolated workspace accounts on the platform.
          </p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger render={
            <Button className="bg-linear-to-r from-primary-600 to-accent-500 text-white font-bold hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5 transition-all duration-300 rounded-xl px-5 py-2.5 cursor-pointer">
              <Plus className="w-4 h-4 mr-1.5" />
              New Workspace
            </Button>
          } />
          <DialogContent className="rounded-3xl border border-white/10 bg-surface-950 text-white shadow-2xl p-6">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary-400" />
                Create New Tenant Workspace
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-4 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-surface-400">Workspace Name</Label>
                  <Input 
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({ ...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') })}
                    placeholder="Acme Corp"
                    className="rounded-xl bg-white/5 border-white/10 text-white placeholder-surface-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-surface-400">Slug (Subdomain)</Label>
                  <Input 
                    required 
                    value={formData.slug} 
                    onChange={e => setFormData({ ...formData, slug: e.target.value })} 
                    placeholder="acme"
                    className="rounded-xl bg-white/5 border-white/10 text-white placeholder-surface-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-surface-400">Owner Name</Label>
                  <Input 
                    required 
                    value={formData.ownerName} 
                    onChange={e => setFormData({ ...formData, ownerName: e.target.value })} 
                    placeholder="John Doe"
                    className="rounded-xl bg-white/5 border-white/10 text-white placeholder-surface-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-surface-400">Owner Email</Label>
                  <Input 
                    required 
                    type="email" 
                    value={formData.ownerEmail} 
                    onChange={e => setFormData({ ...formData, ownerEmail: e.target.value })} 
                    placeholder="john@acme.com"
                    className="rounded-xl bg-white/5 border-white/10 text-white placeholder-surface-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-surface-400">Subscription Plan</Label>
                <Select value={formData.plan} onValueChange={(v) => setFormData({ ...formData, plan: v || 'FREE' })}>
                  <SelectTrigger className="rounded-xl bg-white/5 border-white/10 text-white">
                    <SelectValue placeholder="Select plan" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl bg-surface-950 border border-white/10 text-white">
                    <SelectItem value="FREE">Free</SelectItem>
                    <SelectItem value="STARTER">Starter</SelectItem>
                    <SelectItem value="GROWTH">Growth</SelectItem>
                    <SelectItem value="ENTERPRISE">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full mt-4 bg-linear-to-r from-primary-600 to-accent-500 text-white font-bold py-3.5 hover:shadow-lg rounded-xl transition-all cursor-pointer">
                Create Tenant
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Main Table Card wrapper */}
      <div className="rounded-3xl border border-white/5 bg-surface-900/40 p-6 shadow-2xl backdrop-blur-md hover:border-primary-500/20 transition-all duration-300">
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-surface-950/40">
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow className="hover:bg-transparent border-white/5">
                <TableHead className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Tenant Name</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Slug / Routing</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Subscription Plan</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Workspace Statistics</TableHead>
                <TableHead className="text-right px-6 text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12">
                    <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  </TableCell>
                </TableRow>
              ) : tenants.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-surface-500 font-medium bg-white/5">
                    No active tenants found. Create one to get started.
                  </TableCell>
                </TableRow>
              ) : (
                tenants.map((t) => (
                  <TableRow key={t.id} className="hover:bg-white/5 transition-colors border-white/5">
                    <TableCell className="px-6 font-semibold py-4 text-white">
                      {t.name}
                      <div className="text-xs font-semibold text-surface-400 mt-1">
                        Registered {new Date(t.createdAt).toLocaleDateString()}
                      </div>
                    </TableCell>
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
                    <TableCell>
                      <div className="flex items-center gap-4 text-xs text-surface-400 font-semibold">
                        <span className="flex items-center gap-1.5" title="Workspace Members">
                          <Users className="w-3.5 h-3.5 text-primary-400" />
                          {t._count?.members || 0}
                        </span>
                        <span className="flex items-center gap-1.5" title="Sent Campaigns">
                          <Mail className="w-3.5 h-3.5 text-accent-400" />
                          {t._count?.campaigns || 0}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right px-6">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleDelete(t.id)} 
                        className="text-red-400 hover:text-red-500 hover:bg-red-950/20 p-2 rounded-xl transition-all cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
