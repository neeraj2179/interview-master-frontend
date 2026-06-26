'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/store/hooks';
import { setCredentials } from '@/store/slices/authSlice';
import { authService } from '@/services';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(32),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      setError(null);
      const response = await authService.register({
        name: data.name, email: data.email, password: data.password,
      });
      dispatch(setCredentials(response.data));
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--surface-0)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px', position: 'relative',
    }}>
      <div style={{
        position: 'fixed', top: '30%', left: '50%', transform: 'translateX(-50%)',
        width: '500px', height: '500px', borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)',
      }} />

      <div style={{ width: '100%', maxWidth: '440px', position: 'relative' }} className="animate-fade-in">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <img 
              src="/logo.png" 
              alt="Interview Master Logo"
              style={{
                width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0,
                objectFit: 'cover'
              }} 
            />
            <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)' }}>Interview Master</span>
          </Link>
          <h1 style={{ marginTop: '28px', fontSize: '1.5rem', fontWeight: 700 }}>Create your account</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '0.9375rem' }}>
            Start practicing for free today
          </p>
        </div>

        <div style={{
          background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
          borderRadius: '20px', padding: '36px',
        }}>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {error && (
              <div style={{
                background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: '10px', padding: '12px 16px',
                color: '#fca5a5', fontSize: '0.875rem',
              }}>{error}</div>
            )}

            <div>
              <label className="form-label">Full name</label>
              <input {...register('name')} className="input-field" placeholder="John Doe" id="register-name" />
              {errors.name && <p className="error-text">{errors.name.message}</p>}
            </div>
            <div>
              <label className="form-label">Email address</label>
              <input {...register('email')} type="email" className="input-field" placeholder="you@example.com" id="register-email" />
              {errors.email && <p className="error-text">{errors.email.message}</p>}
            </div>
            <div>
              <label className="form-label">Password</label>
              <input {...register('password')} type="password" className="input-field" placeholder="Min. 8 characters" id="register-password" />
              {errors.password && <p className="error-text">{errors.password.message}</p>}
            </div>
            <div>
              <label className="form-label">Confirm Password</label>
              <input {...register('confirmPassword')} type="password" className="input-field" placeholder="Re-enter password" id="register-confirm-password" />
              {errors.confirmPassword && <p className="error-text">{errors.confirmPassword.message}</p>}
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
              id="register-submit"
              style={{ marginTop: '4px', width: '100%', padding: '12px' }}
            >
              {isSubmitting ? 'Creating account...' : 'Create Account →'}
            </button>

            <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', lineHeight: 1.5 }}>
              By registering, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>
        </div>

        <p style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: '#6366f1', textDecoration: 'none', fontWeight: 600 }}>
            Sign in →
          </Link>
        </p>
      </div>
    </div>
  );
}
