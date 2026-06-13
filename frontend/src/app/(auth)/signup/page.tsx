'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, Mail, Lock, User, UserRound, Landmark, ArrowRight, CheckCircle2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';
import { getErrorMessage, cn } from '@/lib/utils';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  role: z.enum(['USER', 'ADMIN']),
  adminCode: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
}).refine((data) => {
  if (data.role === 'ADMIN') {
    return !!data.adminCode && data.adminCode === process.env.NEXT_PUBLIC_ADMIN_CODE;
  }
  return true;
}, {
  message: "Invalid administrator code",
  path: ["adminCode"],
});

type FormData = z.infer<typeof schema>;

export default function SignUpPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      role: 'USER',
    },
  });

  const selectedRole = watch('role');

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/auth/signup', {
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
      });
      const { user, tokens } = response.data;
      setAuth(user, tokens.accessToken, tokens.refreshToken);
      router.push('/dashboard');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-none shadow-none bg-transparent max-w-md mx-auto">
      <CardHeader className="pb-8 space-y-4">
        <div className="w-fit rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
          New Account
        </div>
        <div className="space-y-2">
          <CardTitle className="text-4xl font-extrabold tracking-tight text-text-primary leading-tight">
            Join Monify
          </CardTitle>
          <CardDescription className="text-base text-text-secondary">
            Experience AI-driven financial clarity today.
          </CardDescription>
        </div>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="space-y-3">
            <Label htmlFor="name" className="text-xs font-bold uppercase tracking-[0.1em] text-text-secondary/60 ml-1">Full Name</Label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                <UserRound className="h-4 w-4" />
              </div>
              <Input
                id="name"
                placeholder="John Doe"
                {...register('name')}
                className={cn(
                  "pl-11 h-12 bg-surface-muted/30 border-border/40 focus:bg-surface focus:ring-primary/10 rounded-2xl transition-all text-sm",
                  errors.name && 'border-danger focus:ring-danger/10'
                )}
                disabled={loading}
              />
            </div>
            {errors.name && (
              <p className="text-[11px] font-semibold text-danger ml-2">{errors.name.message}</p>
            )}
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="email" className="text-xs font-bold uppercase tracking-[0.1em] text-text-secondary/60 ml-1">Email Address</Label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                <Mail className="h-4 w-4" />
              </div>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                {...register('email')}
                className={cn(
                  "pl-11 h-12 bg-surface-muted/30 border-border/40 focus:bg-surface focus:ring-primary/10 rounded-2xl transition-all text-sm",
                  errors.email && 'border-danger focus:ring-danger/10'
                )}
                disabled={loading}
              />
            </div>
            {errors.email && (
              <p className="text-[11px] font-semibold text-danger ml-2">{errors.email.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="password" className="text-xs font-bold uppercase tracking-[0.1em] text-text-secondary/60 ml-1">Password</Label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                  <Lock className="h-4 w-4" />
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  {...register('password')}
                  className={cn(
                    "pl-11 h-12 bg-surface-muted/30 border-border/40 focus:bg-surface focus:ring-primary/10 rounded-2xl transition-all text-sm",
                    errors.password && 'border-danger focus:ring-danger/10'
                  )}
                  disabled={loading}
                />
              </div>
              {errors.password && (
                <p className="text-[11px] font-semibold text-danger ml-2">{errors.password.message}</p>
              )}
            </div>
            <div className="space-y-3">
              <Label htmlFor="confirmPassword" className="text-xs font-bold uppercase tracking-[0.1em] text-text-secondary/60 ml-1">Confirm</Label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  {...register('confirmPassword')}
                  className={cn(
                    "pl-11 h-12 bg-surface-muted/30 border-border/40 focus:bg-surface focus:ring-primary/10 rounded-2xl transition-all text-sm",
                    errors.confirmPassword && 'border-danger focus:ring-danger/10'
                  )}
                  disabled={loading}
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-[11px] font-semibold text-danger ml-2">{errors.confirmPassword.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <Label className="text-xs font-bold uppercase tracking-[0.1em] text-text-secondary/60 ml-1">Select your role</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setValue('role', 'USER')}
                disabled={loading}
                className={cn(
                  "relative flex flex-col items-start p-5 rounded-2xl border-[1.5px] text-left transition-all hover:border-primary/40 group/role",
                  selectedRole === 'USER' 
                    ? "border-primary bg-primary/5 ring-1 ring-primary/10 shadow-sm" 
                    : "border-border/40 bg-surface-muted/20"
                )}
              >
                <div className={cn(
                  "p-2 rounded-xl mb-4 transition-all group-hover/role:scale-110",
                  selectedRole === 'USER' ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-surface text-text-muted border border-border/50"
                )}>
                  <User className="h-4 w-4" />
                </div>
                <span className="font-bold text-sm text-text-primary">Standard User</span>
                <span className="text-[11px] text-text-secondary/70 mt-1 leading-tight">Track your daily personal finances</span>
                {selectedRole === 'USER' && (
                  <div className="absolute top-4 right-4 text-primary">
                    <CheckCircle2 className="h-4 w-4 fill-primary/10" />
                  </div>
                )}
              </button>

              <button
                type="button"
                onClick={() => setValue('role', 'ADMIN')}
                disabled={loading}
                className={cn(
                  "relative flex flex-col items-start p-5 rounded-2xl border-[1.5px] text-left transition-all hover:border-primary/40 group/role",
                  selectedRole === 'ADMIN' 
                    ? "border-primary bg-primary/5 ring-1 ring-primary/10 shadow-sm" 
                    : "border-border/40 bg-surface-muted/20"
                )}
              >
                <div className={cn(
                  "p-2 rounded-xl mb-4 transition-all group-hover/role:scale-110",
                  selectedRole === 'ADMIN' ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-surface text-text-muted border border-border/50"
                )}>
                  <Landmark className="h-4 w-4" />
                </div>
                <span className="font-bold text-sm text-text-primary">Administrator</span>
                <span className="text-[11px] text-text-secondary/70 mt-1 leading-tight">Manage users and categories</span>
                {selectedRole === 'ADMIN' && (
                  <div className="absolute top-4 right-4 text-primary">
                    <CheckCircle2 className="h-4 w-4 fill-primary/10" />
                  </div>
                )}
              </button>
            </div>
          </div>

          {selectedRole === 'ADMIN' && (
            <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <Label htmlFor="adminCode" className="text-xs font-bold uppercase tracking-[0.1em] text-text-secondary/60 ml-1">Admin Code</Label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                  <Lock className="h-4 w-4" />
                </div>
                <Input
                  id="adminCode"
                  type="password"
                  placeholder="Enter administrator secret code"
                  {...register('adminCode')}
                  className={cn(
                    "pl-11 h-12 bg-surface-muted/30 border-border/40 focus:bg-surface focus:ring-primary/10 rounded-2xl transition-all text-sm",
                    errors.adminCode && 'border-danger focus:ring-danger/10'
                  )}
                  disabled={loading}
                />
              </div>
              {errors.adminCode && (
                <p className="text-[11px] font-semibold text-danger ml-2">{errors.adminCode.message}</p>
              )}
            </div>
          )}

          {error && (
            <div className="rounded-2xl bg-danger/10 p-3 border border-danger/20 animate-in fade-in slide-in-from-top-2 duration-300">
              <p className="text-xs font-bold text-danger text-center leading-relaxed">{error}</p>
            </div>
          )}

          <div className="pt-2">
            <Button 
              type="submit" 
              className="w-full h-14 bg-[#2C5F8A] hover:bg-[#1E4D73] shadow-xl shadow-primary/15 transition-all active:scale-[0.98] rounded-2xl text-base font-bold group" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Initializing...
                </>
              ) : (
                <span className="flex items-center gap-2">
                  Create Account <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
      
      <CardFooter className="pt-10 pb-2 border-t border-border/40 mt-6">
        <p className="text-sm text-text-secondary w-full text-center">
          Already have an account?{' '}
          <Link href="/signin" className="text-primary font-bold hover:underline underline-offset-4">
            Sign In
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
