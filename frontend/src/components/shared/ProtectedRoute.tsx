'use client';

import { useAuthStore } from "@/store/authStore";
import { RoleCode } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect, ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: RoleCode[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/signin');
      return;
    }

    if (allowedRoles && user && !user.roles.some(role => allowedRoles.includes(role.code))) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, user, allowedRoles, router]);

  if (!isAuthenticated) return null;
  if (allowedRoles && user && !user.roles.some(role => allowedRoles.includes(role.code))) return null;

  return <>{children}</>;
}
