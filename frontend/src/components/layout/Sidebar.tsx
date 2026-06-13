'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  ReceiptText, 
  Tags, 
  Users, 
  Search, 
  LineChart, 
  Lightbulb, 
  HeartPulse,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/lib/utils';
import RoleBadge from '../shared/RoleBadge';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'USER'] },
  { label: 'Transactions', href: '/records', icon: ReceiptText, roles: ['ADMIN', 'USER'] },
  { label: 'Categories', href: '/categories', icon: Tags, roles: ['ADMIN', 'USER'] },
  { label: 'Users', href: '/users', icon: Users, roles: ['ADMIN'] },
];

const aiItems = [
  { label: 'Anomalies', href: '/ai/anomalies', icon: Search, roles: ['ADMIN', 'USER'] },
  { label: 'Forecast', href: '/ai/forecast', icon: LineChart, roles: ['ADMIN', 'USER'] },
  { label: 'Suggest', href: '/ai/suggest', icon: Lightbulb, roles: ['ADMIN', 'USER'] },
  { label: 'Health Score', href: '/ai/health-score', icon: HeartPulse, roles: ['ADMIN', 'USER'] },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, clearAuth } = useAuthStore();

  const handleSignOut = async () => {
    try {
      await api.delete('/auth/signout');
    } catch (err) {
      console.error('Sign out error', err);
    } finally {
      clearAuth();
      router.push('/signin');
    }
  };

  const isAllowed = (allowedRoles: string[]) => {
    if (!user) return false;
    return user.roles.some(role => allowedRoles.includes(role.code));
  };

  return (
    <div className="flex h-full flex-col bg-surface border-r border-border">
      {/* Logo Area */}
      <div className="px-6 py-8">
        <div className="flex items-center gap-2 mb-6">
          <span className="text-2xl">💰</span>
          <span className="text-xl font-bold text-primary">Monify</span>
        </div>
        
        {user && (
          <div className="rounded-lg bg-surface-muted p-4">
            <p className="text-sm font-semibold text-text-primary truncate">{user.name}</p>
            <div className="mt-1">
              <RoleBadge role={user.roles[0]?.code} className="text-[10px] h-5 px-2" />
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-8 px-3 overflow-y-auto">
        <div>
          <ul className="space-y-1">
            {navItems.filter(item => isAllowed(item.roles)).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                    pathname === item.href 
                      ? "bg-accent-light text-primary border-l-4 border-primary rounded-l-none" 
                      : "text-text-secondary hover:bg-surface-muted hover:text-text-primary"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-text-muted">
            AI Features
          </p>
          <ul className="space-y-1">
            {aiItems.filter(item => isAllowed(item.roles)).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                    pathname === item.href 
                      ? "bg-accent-light text-primary border-l-4 border-primary rounded-l-none" 
                      : "text-text-secondary hover:bg-surface-muted hover:text-text-primary"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Sign Out */}
      <div className="p-4 border-t border-border">
        <Button 
          variant="ghost" 
          className="w-full justify-start text-text-secondary hover:text-danger hover:bg-danger-light gap-3"
          onClick={handleSignOut}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}
