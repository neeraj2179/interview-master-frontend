'use client';

import { useAppSelector } from '@/store/hooks';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, MessageSquarePlus, LogOut, ShieldCheck, BookOpen, ClipboardList, HelpCircle, Users } from 'lucide-react';
import { authService } from '@/services';
import { useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state: any) => state.auth);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (mounted) {
      const isAdmin = user?.role === 'ADMIN' || user?.role === 1 || user?.role?.name === 'ADMIN';
      if (!isAuthenticated || !isAdmin) {
        router.push('/');
      }
    }
  }, [isAuthenticated, user, router, mounted]);

  const isAdmin = user?.role === 'ADMIN' || user?.role === 1 || user?.role?.name === 'ADMIN';
  if (!mounted || !isAuthenticated || !isAdmin) {
    return null;
  }

  const handleLogout = () => {
    authService.logout();
    dispatch(logout());
    router.push('/login');
  };

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'AI Assistant', href: '/admin/ai', icon: MessageSquarePlus },
    { name: 'Technologies', href: '/admin/technologies', icon: ShieldCheck },
    { name: 'Topics', href: '/admin/topics', icon: BookOpen },
    { name: 'Tests', href: '/admin/tests', icon: ClipboardList },
    { name: 'Questions', href: '/admin/questions', icon: HelpCircle },
    { name: 'Users', href: '/admin/users', icon: Users },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--surface-0)' }}>
      {/* Sidebar */}
      <aside style={{
        width: '260px',
        background: 'var(--surface-1)',
        borderRight: '1px solid var(--border-muted)',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-muted)' }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img 
              src="/logo.png" 
              alt="Interview Master Logo"
              style={{
                width: '32px', height: '32px', borderRadius: '8px', flexShrink: 0,
                objectFit: 'cover'
              }} 
            />
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'white' }}>Admin<span style={{ color: '#6366f1' }}>Panel</span></span>
          </Link>
        </div>

        <nav style={{ padding: '24px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
              >
                <item.icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div style={{ padding: '24px', borderTop: '1px solid var(--border-muted)' }}>
          <button 
            onClick={handleLogout}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)',
              background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
              width: '100%', padding: '8px 0'
            }}
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, height: '100vh', overflowY: 'auto', position: 'relative' }}>
        {children}
      </main>
    </div>
  );
}
