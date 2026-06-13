'use client';

import { usePathname } from 'next/navigation';
import { Bell, Menu, User, LogOut, Settings } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Button, buttonVariants } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import Sidebar from './Sidebar';

const routeMap: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/records': 'Transactions',
  '/categories': 'Categories',
  '/users': 'User Management',
  '/ai/anomalies': 'Anomaly Detection',
  '/ai/forecast': 'Spending Forecast',
  '/ai/suggest': 'Category Suggestion',
  '/ai/health-score': 'Financial Health Score',
};

export default function Header() {
  const pathname = usePathname();
  const { user, clearAuth } = useAuthStore();
  const pageTitle = routeMap[pathname] || 'Overview';

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-border bg-surface px-4 md:px-8">
      <div className="flex items-center gap-4">
        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger
            render={
              <button className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}>
                <Menu className="h-5 w-5" />
              </button>
            }
          />
          <SheetContent side="left" className="p-0 w-60">
            <Sidebar />
          </SheetContent>
        </Sheet>

        <h1 className="text-xl font-bold text-text-primary">{pageTitle}</h1>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative text-text-secondary">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-danger"></span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button className={cn(buttonVariants({ variant: "ghost" }), "relative h-9 w-9 rounded-full")}>
                <Avatar className="h-9 w-9 border border-border">
                  <AvatarImage src="" alt={user?.name || ''} />
                  <AvatarFallback className="bg-accent-light text-primary font-bold">
                    {user?.name?.substring(0, 2).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
              </button>
            }
          />
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name}</p>
                <p className="text-xs leading-none text-text-muted">{user?.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="cursor-pointer text-danger focus:text-danger focus:bg-danger-light"
              onClick={() => {
                clearAuth();
                window.location.href = '/signin';
              }}
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Sign Out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
