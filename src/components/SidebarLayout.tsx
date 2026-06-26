'use client';

import React from 'react';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';
import { toggleSidebar } from '@/store/slices/uiSlice';
import { authService } from '@/services';
import { ThemeToggle } from '@/components/ThemeToggle';

import { Home, Target, FlaskConical, BarChart2, Rocket, User, LogOut, LogIn, ChevronLeft, ChevronRight, ShieldCheck, LayoutDashboard, Code2, BrainCircuit, BarChart3, MessageSquarePlus, BookOpen } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Practice', href: '/technologies', icon: Code2 },
  { name: 'Mock Tests', href: '/tests', icon: BrainCircuit },
  { name: 'Progress', href: '/progress', icon: BarChart3 },
];

// Admin navigation moved to a dedicated admin layout

export function SidebarLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const { sidebarOpen } = useAppSelector((s) => s.ui);

  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const handleLogout = async () => {
    try { await authService.logout(); } catch {}
    dispatch(logout());
    window.location.href = '/login';
  };

  const sidebarWidth = sidebarOpen ? '240px' : '68px';

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--surface-0)' }}>
      <aside className="sidebar" style={{ width: sidebarWidth }}>
        <div style={{
          padding: '20px 16px', display: 'flex', alignItems: 'center', gap: '12px',
          borderBottom: '1px solid var(--border-muted)',
        }}>
          <img 
            src="/logo.png" 
            alt="Interview Master Logo"
            style={{
              width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
              objectFit: 'cover'
            }} 
          />
          {sidebarOpen && (
            <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
              Interview Master
            </span>
          )}
        </div>

        <nav style={{ padding: '16px 8px', flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                style={{ justifyContent: sidebarOpen ? 'flex-start' : 'center' }}
                title={!sidebarOpen ? item.name : undefined}
              >
                <span style={{ fontSize: '18px', flexShrink: 0 }}><item.icon size={20} /></span>
                {sidebarOpen && <span>{item.name}</span>}
              </Link>
            );
          })}

          {/* Admin Navigation Button */}
          {mounted && (user?.role === 'ADMIN' || user?.role === 1 || user?.role?.name === 'ADMIN') && (
            <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-muted)', paddingTop: '16px' }}>
              {sidebarOpen && <div style={{ padding: '0 8px 8px', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>ADMIN</div>}
              <Link
                href="/admin"
                className="sidebar-link"
                style={{ 
                  justifyContent: sidebarOpen ? 'flex-start' : 'center',
                  background: 'var(--surface-2)'
                }}
                title={!sidebarOpen ? 'Admin Panel' : undefined}
              >
                <span style={{ fontSize: '18px', flexShrink: 0 }}>
                  <ShieldCheck size={20} className="text-indigo-400" />
                </span>
                {sidebarOpen && (
                  <span style={{ fontWeight: 600 }}>
                    Admin Panel
                  </span>
                )}
              </Link>
            </div>
          )}
        </nav>

        {mounted ? (
          isAuthenticated ? (
            <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border-muted)' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px', borderRadius: '10px',
                background: 'rgba(255,255,255,0.03)',
              }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '13px', fontWeight: 700, color: 'white',
                }}>
                  {user?.name?.charAt(0).toUpperCase() || '?'}
                </div>
                {sidebarOpen && (
                  <div style={{ minWidth: 0, flex: 1, overflow: 'hidden' }}>
                    <p style={{ fontSize: '0.8125rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {user?.name || 'User'}
                    </p>
                    <p style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {user?.email || ''}
                    </p>
                  </div>
                )}
              </div>
              <button
                onClick={handleLogout}
                id="logout-btn"
                className="sidebar-link"
                style={{
                  width: '100%', marginTop: '4px', border: 'none', cursor: 'pointer',
                  justifyContent: sidebarOpen ? 'flex-start' : 'center', background: 'none',
                  color: '#f87171',
                }}
                title={!sidebarOpen ? 'Logout' : undefined}
              >
                <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}><LogOut size={18} /></span>
                {sidebarOpen && <span>Logout</span>}
              </button>
              <ThemeToggle sidebarOpen={sidebarOpen} />
            </div>
          ) : (
            <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border-muted)' }}>
               <Link
                  href="/login"
                  className="sidebar-link"
                  style={{
                    width: '100%', border: 'none', cursor: 'pointer',
                    justifyContent: sidebarOpen ? 'flex-start' : 'center',
                    background: 'rgba(99,102,241,0.1)', color: '#a5b4fc',
                  }}
                  title={!sidebarOpen ? 'Login' : undefined}
                >
                  <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}><LogIn size={18} /></span>
                  {sidebarOpen && <span>Login</span>}
                </Link>
                <ThemeToggle sidebarOpen={sidebarOpen} />
            </div>
          )
        ) : (
          <div style={{ padding: '12px 8px', height: '80px' }} /> // Empty skeleton space to prevent layout jump
        )}
      </aside>

      <button
        onClick={() => dispatch(toggleSidebar())}
        id="sidebar-toggle"
        style={{
          position: 'fixed', top: '24px', left: `calc(${sidebarWidth} - 14px)`, zIndex: 60,
          width: '28px', height: '28px', borderRadius: '50%',
          background: 'var(--brand-primary)', border: '2px solid var(--surface-0)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          transition: 'left 0.3s ease',
        }}
      >
        {sidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      <main className="p-4 md:p-8" style={{
        marginLeft: sidebarWidth, flex: 1,
        transition: 'margin-left 0.3s ease',
        minHeight: '100vh',
        maxWidth: `calc(100vw - ${sidebarWidth})`,
      }}>
        {children}
      </main>
    </div>
  );
}
