'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Plus, Users } from 'lucide-react';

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

    // Fetch directly to avoid synchronous state updates in the effect setup body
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

  return (
    <div className="animate-fade-in max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Tenant Management</h1>
          <p className="text-surface-500 mt-1">Manage all isolated workspaces on the platform</p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger render={<Button className="gap-2" />}>
            <Plus className="w-4 h-4" />
            New Tenant
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Tenant Workspace</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Workspace Name</Label>
                  <Input 
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({ ...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') })}
                    placeholder="Acme Corp" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Slug (Subdomain)</Label>
                  <Input required value={formData.slug} onChange={e => setFormData({ ...formData, slug: e.target.value })} placeholder="acme" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Owner Name</Label>
                  <Input required value={formData.ownerName} onChange={e => setFormData({ ...formData, ownerName: e.target.value })} placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label>Owner Email</Label>
                  <Input required type="email" value={formData.ownerEmail} onChange={e => setFormData({ ...formData, ownerEmail: e.target.value })} placeholder="john@acme.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Subscription Plan</Label>
                <Select value={formData.plan} onValueChange={(v) => setFormData({ ...formData, plan: v || 'FREE' })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select plan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FREE">Free</SelectItem>
                    <SelectItem value="STARTER">Starter</SelectItem>
                    <SelectItem value="GROWTH">Growth</SelectItem>
                    <SelectItem value="ENTERPRISE">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full mt-4">Create Tenant</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-6 py-4">Tenant Name</TableHead>
                <TableHead>Slug / Routing</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Stats</TableHead>
                <TableHead className="text-right px-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-surface-500">Loading...</TableCell>
                </TableRow>
              ) : tenants.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-surface-500">No tenants found.</TableCell>
                </TableRow>
              ) : (
                tenants.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="px-6 font-medium">
                      {t.name}
                      <div className="text-xs font-normal text-surface-500 mt-0.5">Created {new Date(t.createdAt).toLocaleDateString()}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-mono">{t.slug}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{t.plan}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3 text-xs text-surface-500">
                        <span title="Members"><Users className="w-3 h-3 inline mr-1"/>{t._count?.members || 0}</span>
                        <span title="Campaigns">📧 {t._count?.campaigns || 0}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right px-6">
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(t.id)} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
