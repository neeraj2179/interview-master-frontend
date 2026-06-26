'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { usersService } from '@/services';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateUser } from '@/store/slices/authSlice';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
});
type ProfileForm = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((s) => s.auth);
  const [saved, setSaved] = useState(false);
  const queryClient = useQueryClient();

  const { data } = useQuery({ queryKey: ['profile'], queryFn: usersService.getProfile });
  const profile = data?.data || user;

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: profile?.name || '' },
  });

  const mutation = useMutation({
    mutationFn: usersService.updateProfile,
    onSuccess: (res) => {
      dispatch(updateUser(res.data));
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    },
  });

  const onSubmit = (data: ProfileForm) => mutation.mutate(data);

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Profile 👤</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>Manage your account details.</p>
      </div>

      {/* Avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.75rem', fontWeight: 700, color: 'white',
          flexShrink: 0,
        }}>
          {profile?.name?.charAt(0)?.toUpperCase()}
        </div>
        <div>
          <h2 style={{ fontWeight: 600, fontSize: '1.125rem' }}>{profile?.name}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{profile?.email}</p>
          <span style={{
            display: 'inline-block', marginTop: '6px', fontSize: '0.75rem', fontWeight: 600,
            color: '#a5b4fc', background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)',
            borderRadius: '100px', padding: '2px 10px',
          }}>
            {profile?.role?.name}
          </span>
        </div>
      </div>

      {/* Update Form */}
      <div style={{
        background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
        borderRadius: '16px', padding: '28px',
      }}>
        <h3 style={{ fontWeight: 600, marginBottom: '20px' }}>Edit Profile</h3>
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label className="form-label">Full Name</label>
            <input {...register('name')} className="input-field" id="profile-name" />
            {errors.name && <p className="error-text">{errors.name.message}</p>}
          </div>
          <div>
            <label className="form-label">Email address</label>
            <input
              value={profile?.email || ''}
              className="input-field"
              disabled
              style={{ opacity: 0.5, cursor: 'not-allowed' }}
            />
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Email cannot be changed.
            </p>
          </div>
          <div>
            <label className="form-label">Role</label>
            <input
              value={profile?.role?.name || ''}
              className="input-field"
              disabled
              style={{ opacity: 0.5, cursor: 'not-allowed' }}
            />
          </div>

          {saved && (
            <div style={{
              background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
              borderRadius: '10px', padding: '10px 14px', color: '#6ee7b7', fontSize: '0.875rem',
            }}>
              ✓ Profile updated successfully
            </div>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={isSubmitting || mutation.isPending}
            id="profile-save-btn"
            style={{ alignSelf: 'flex-start', padding: '10px 24px' }}
          >
            {isSubmitting || mutation.isPending ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* Account Info */}
      <div style={{
        background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
        borderRadius: '16px', padding: '24px', marginTop: '16px',
      }}>
        <h3 style={{ fontWeight: 600, marginBottom: '16px', fontSize: '0.9375rem' }}>Account Info</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { label: 'Member since', value: profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—' },
            { label: 'Tests taken', value: `${(profile as any)?._count?.attempts || 0}` },
          ].map((info) => (
            <div key={info.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{info.label}</span>
              <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>{info.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
