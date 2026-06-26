'use client';

import { Users, Database, LayoutTemplate, MessageSquarePlus } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  return (
    <div className="animate-fade-in" style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
        Admin <span className="gradient-text">Dashboard</span>
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
        Manage platform content, view analytics, and access AI tools.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ background: 'rgba(99,102,241,0.1)', padding: '12px', borderRadius: '12px' }}>
              <Database className="text-indigo-400" size={24} />
            </div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Total Questions</h3>
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800 }}>842</p>
        </div>
        
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ background: 'rgba(16,185,129,0.1)', padding: '12px', borderRadius: '12px' }}>
              <LayoutTemplate color="#10b981" size={24} />
            </div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Technologies</h3>
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800 }}>12</p>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ background: 'rgba(245,158,11,0.1)', padding: '12px', borderRadius: '12px' }}>
              <Users color="#f59e0b" size={24} />
            </div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Total Users</h3>
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800 }}>1,204</p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageSquarePlus className="text-indigo-400" /> Content Generation AI
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px' }}>
            Instantly generate new topics, comprehensive study guides, and multiple-choice questions using the integrated AI Assistant.
          </p>
        </div>
        <Link href="/admin/ai" className="btn-primary" style={{ textDecoration: 'none' }}>
          Open AI Assistant
        </Link>
      </div>
    </div>
  );
}
