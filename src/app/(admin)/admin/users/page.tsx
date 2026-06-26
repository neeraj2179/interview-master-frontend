'use client';

import { useEffect, useState } from 'react';
import { adminUsersService } from '@/services';
import { Users, Shield, UserX, UserCheck } from 'lucide-react';
import { Loader } from '@/components/Loader';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await adminUsersService.getAll();
      setUsers(res.data || []);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    const action = currentStatus ? 'suspend' : 'activate';
    if (confirm(`Are you sure you want to ${action} this user?`)) {
      try {
        await adminUsersService.toggleStatus(id, !currentStatus);
        fetchData();
      } catch (e) {
        alert('Failed to change user status');
      }
    }
  };

  return (
    <div className="animate-fade-in" style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
            Manage <span className="gradient-text">Users</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>View registered users and manage access.</p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--border-muted)' }}>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>User</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Role</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Status</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Test Attempts</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Joined</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6}><Loader size="medium" text="Loading Users..." /></td></tr>
            ) : users.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid var(--border-muted)' }}>
                <td style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--brand-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '1.2rem' }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 500 }}>{user.name}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{user.email}</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {user.role?.name === 'ADMIN' && <Shield size={14} color="#6366f1" />}
                    <span style={{ fontSize: '0.8125rem', fontWeight: user.role?.name === 'ADMIN' ? 700 : 500, color: user.role?.name === 'ADMIN' ? '#6366f1' : 'var(--text-secondary)' }}>
                      {user.role?.name || 'USER'}
                    </span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ 
                    padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600,
                    background: user.isActive ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                    color: user.isActive ? '#10b981' : '#ef4444'
                  }}>
                    {user.isActive ? 'Active' : 'Suspended'}
                  </span>
                </td>
                <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>
                  {user._count?.attempts || 0}
                </td>
                <td style={{ padding: '16px 24px', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td style={{ padding: '16px 24px' }}>
                  {user.role?.name !== 'ADMIN' && (
                    <button 
                      onClick={() => handleToggleStatus(user.id, user.isActive)} 
                      style={{ 
                        background: 'none', border: '1px solid var(--border-muted)', borderRadius: '6px', 
                        padding: '6px 12px', color: user.isActive ? '#ef4444' : '#10b981', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600
                      }}
                    >
                      {user.isActive ? <><UserX size={14} /> Suspend</> : <><UserCheck size={14} /> Activate</>}
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {users.length === 0 && !loading && (
               <tr><td colSpan={6} style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>No users found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
