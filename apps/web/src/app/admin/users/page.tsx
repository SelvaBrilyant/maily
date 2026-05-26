'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import type { UserResponseDto } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trash2, Users, Shield } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  isSuperAdmin: boolean;
  createdAt: string;
  tenantName?: string;
  memberRole?: string;
}

export default function AdminUsersPage() {
  const { token, user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isUpdateRoleOpen, setIsUpdateRoleOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [newRole, setNewRole] = useState<boolean>(false);

  const loadUsers = () => {
    if (!token) return;
    setLoading(true);
    api.getAdminUsers(token)
      .then((data) => setUsers(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!token) return;
    let active = true;

    api.getAdminUsers(token)
      .then((data) => {
        if (active) setUsers(Array.isArray(data) ? data : []);
      })
      .catch(console.error)
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const isCurrentUser = (userId: string) => currentUser?.id === userId;

  const handleUpdateRole = (userId: string, currentRole: boolean) => {
    if (isCurrentUser(userId)) return; // Prevent self-modification
    setSelectedUserId(userId);
    setNewRole(!currentRole); // Toggle the role
    setIsUpdateRoleOpen(true);
  };

  const handleConfirmUpdateRole = async () => {
    if (!token || !selectedUserId) return;
    try {
      await api.updateAdminUserRole(token, selectedUserId, newRole);
      setIsUpdateRoleOpen(false);
      loadUsers(); // Refresh the list
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update user role';
      alert(message);
    }
  };

  const handleDelete = (userId: string) => {
    if (isCurrentUser(userId)) return; // Prevent self-deletion
    setSelectedUserId(userId);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!token || !selectedUserId) return;
    try {
      await api.deleteAdminUser(token, selectedUserId);
      setIsDeleteOpen(false);
      loadUsers(); // Refresh the list
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete user';
      alert(message);
    }
  };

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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tight text-white leading-tight">
            User <span className="gradient-text bg-linear-to-r from-primary-400 via-primary-500 to-accent-500">Management</span>
          </h1>
          <p className="text-surface-400 text-sm leading-relaxed">
            Manage platform users, roles, and permissions across all tenants.
          </p>
        </div>

        <Dialog open={isUpdateRoleOpen} onOpenChange={setIsUpdateRoleOpen}>
          <DialogTrigger render={
            <Button variant="outline" className="mr-2 hidden">Hidden trigger</Button>
          } />
          <DialogContent className="rounded-3xl border border-white/10 bg-surface-950 text-white shadow-2xl p-6">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary-400" />
                {selectedUserId ? 'Update User Role' : 'Confirm Action'}
              </DialogTitle>
            </DialogHeader>
            <form className="space-y-4 mt-4 text-left">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-surface-400">Update Super Admin Status</Label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={newRole}
                    onClick={() => setNewRole(!newRole)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-surface-950 ${newRole ? 'bg-primary-600' : 'bg-white/20'}`}
                  >
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${newRole ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                  <span className="text-surface-300 text-sm">
                    {newRole ? 'Grant full platform access' : 'Remove super admin privileges'}
                  </span>
                </div>
                <p className="text-[10px] text-surface-500">
                  Super admins can manage all tenants, users, and platform settings.
                </p>
              </div>
              <Button type="button" onClick={handleConfirmUpdateRole} className="w-full bg-linear-to-r from-primary-600 to-accent-500 text-white font-bold py-3.5 hover:shadow-lg rounded-xl transition-all cursor-pointer">
                Update Role
              </Button>
              <Button type="button" onClick={() => setIsUpdateRoleOpen(false)} className="w-full mt-2 text-surface-400 hover:text-white">
                Cancel
              </Button>
            </form>
          </DialogContent>
        </Dialog>

        <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <DialogTrigger render={
            <Button variant="outline" className="hidden">Hidden trigger</Button>
          } />
          <DialogContent className="rounded-3xl border border-white/10 bg-surface-950 text-white shadow-2xl p-6">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
                <Trash2 className="w-5 h-5 text-red-400" />
                Delete User
              </DialogTitle>
            </DialogHeader>
            <DialogContent className="space-y-4 mt-4">
              <p className="text-surface-400">
                Are you sure you want to delete this user? This action cannot be undone.
              </p>
              <p className="text-[10px] text-surface-500">
                This will remove the user from all tenants and delete their associated data.
              </p>
            </DialogContent>
            <DialogContent className="mt-4">
              <Button type="button" onClick={handleConfirmDelete} className="w-full bg-red-500 text-white font-bold py-3.5 hover:bg-red-600 rounded-xl transition-all cursor-pointer">
                Delete User
              </Button>
              <Button type="button" onClick={() => setIsDeleteOpen(false)} className="w-full mt-2 text-surface-400 hover:text-white border border-white/10">
                Cancel
              </Button>
            </DialogContent>
          </DialogContent>
        </Dialog>
      </div>

      {/* Main Table Card wrapper */}
      <div className="rounded-3xl border border-white/5 bg-surface-900/40 p-6 shadow-2xl backdrop-blur-md hover:border-primary-500/20 transition-all duration-300">
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-surface-950/40">
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow className="hover:bg-transparent border-white/5">
                <TableHead className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Name</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Email</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Role</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Tenant</TableHead>
                <TableHead className="text-right px-6 text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Created At</TableHead>
                <TableHead className="text-right px-6 text-xs font-bold uppercase tracking-wider text-surface-400 border-none">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12">
                    <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-surface-500 font-medium bg-white/5">
                    No users found. Invite team members to get started.
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow key={user.id} className="hover:bg-white/5 transition-colors border-white/5">
                    <TableCell className="px-6 font-semibold text-white py-4">{user.name}</TableCell>
                    <TableCell className="px-6 text-white">{user.email}</TableCell>
                    <TableCell>
                      <span className={`flex items-center gap-2 text-[10px] font-semibold ${user.isSuperAdmin ? 'text-red-400' : 'text-emerald-400'}`}>
                        {user.isSuperAdmin ? <Shield className="w-3 h-3" /> : <Users className="w-3 h-3" />}
                        <span>{user.isSuperAdmin ? 'Super Admin' : 'User'}</span>
                      </span>
                    </TableCell>
                    <TableCell className="px-6 text-surface-300 text-sm">
                      {user.tenantName || 'No tenant'}
                      {user.memberRole && (
                        <div className="text-[10px] text-surface-400">
                          ({user.memberRole})
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-right px-6 text-surface-400 text-xs font-semibold">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right px-6 space-x-2">
                      {/* Update Role Button */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleUpdateRole(user.id, user.isSuperAdmin)}
                        className="text-primary-400 hover:text-primary-500 hover:bg-primary-950/20 p-2 rounded-xl transition-all cursor-pointer"
                        disabled={isCurrentUser(user.id) || (user.isSuperAdmin && users.filter(u => u.isSuperAdmin).length <= 1)}
                        title={isCurrentUser(user.id) ? 'Cannot modify your own role' : undefined}
                      >
                        {user.isSuperAdmin ? 'Remove' : 'Grant'}
                        <Shield className="w-3 h-3 mr-1" />
                      </Button>

                      {/* Delete Button */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(user.id)}
                        className="text-red-400 hover:text-red-500 hover:bg-red-950/20 p-2 rounded-xl transition-all cursor-pointer"
                        disabled={isCurrentUser(user.id) || (user.isSuperAdmin && users.filter(u => u.isSuperAdmin).length <= 1)}
                        title={isCurrentUser(user.id) ? 'Cannot delete your own account' : undefined}
                      >
                        <Trash2 className="w-3 h-3" />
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