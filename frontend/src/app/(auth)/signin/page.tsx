'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, Mail, Lock, ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';
import { getErrorMessage, cn } from '@/lib/utils';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type FormData = z.infer<typeof schema>;

export default function SignInPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/auth/signin', data);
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
      <CardHeader className="pb-10 space-y-4">
        <div className="w-fit rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
          Welcome Back
        </div>
        <div className="space-y-2">
          <CardTitle className="text-4xl font-extrabold tracking-tight text-text-primary leading-tight">
            Sign In
          </CardTitle>
          <CardDescription className="text-base text-text-secondary leading-relaxed">
            Enter your credentials to access your Monify account
          </CardDescription>
        </div>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="space-y-3">
            <Label htmlFor="email" className="text-xs font-bold uppercase tracking-[0.1em] text-text-secondary/60 ml-1">Email Address</Label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                <Mail className="h-4 w-4" />
              </div>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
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

          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <Label htmlFor="password" className="text-xs font-bold uppercase tracking-[0.1em] text-text-secondary/60">Password</Label>
              <Link
                href="/forgot-password"
                className="text-[11px] font-bold text-primary hover:underline transition-all"
              >
                Forgot password?
              </Link>
            </div>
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

          <div className="flex items-center space-x-3 px-1">
            <Checkbox id="remember" className="rounded-md border-border/60 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
            <label
              htmlFor="remember"
              className="text-xs font-semibold text-text-secondary/80 cursor-pointer select-none"
            >
              Remember me for 30 days
            </label>
          </div>

          {error && (
            <div className="rounded-2xl bg-danger/10 p-4 border border-danger/20 animate-in fade-in slide-in-from-top-2 duration-300">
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
                  Authenticating...
                </>
              ) : (
                <span className="flex items-center gap-2">
                  Sign In <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
      
      <CardFooter className="pt-10 pb-2 border-t border-border/40 mt-6">
        <p className="text-sm text-text-secondary w-full text-center">
          Don't have an account?{' '}
          <Link href="/signup" className="text-primary font-bold hover:underline underline-offset-4">
            Sign Up
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
