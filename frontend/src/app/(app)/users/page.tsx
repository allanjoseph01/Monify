'use client';

import { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import api from '@/lib/api';
import { User } from '@/types';
import UsersTable from '@/components/users/UsersTable';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import EmptyState from '@/components/shared/EmptyState';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { getErrorMessage } from '@/lib/utils';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (currentUser && !currentUser.roles.some(r => r.code === 'ADMIN')) {
      router.push('/dashboard');
      return;
    }

    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await api.get('/users');
        setUsers(res.data);
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [currentUser, router]);

  const handleEdit = (user: User) => {
    // Implement user edit dialog if needed
    toast.info(`Editing user ${user.name} - functionality coming soon`);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;
    
    try {
      await api.delete(`/users/${id}`);
      toast.success('User deleted successfully');
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (currentUser && !currentUser.roles.some(r => r.code === 'ADMIN')) {
    return null; // or a 403 component
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">User Management</h2>
        <p className="text-sm text-text-secondary">Manage application users and their roles</p>
      </div>

      {loading ? (
        <LoadingSkeleton type="table" />
      ) : users.length > 0 ? (
        <UsersTable 
          users={users} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
        />
      ) : (
        <EmptyState
          icon={Users}
          title="No users found"
          description="It seems there are no other users in the system."
        />
      )}
    </div>
  );
}
