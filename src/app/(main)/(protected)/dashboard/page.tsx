'use client';

import { useQuery } from '@tanstack/react-query';
import { useAppSelector } from '@/store/hooks';
import { progressService, technologiesService, attemptsService } from '@/services';
import Link from 'next/link';
import type { Attempt, UserProgress } from '@/types';
import { FlaskConical, CheckCircle, Target, Rocket, BarChart2, ChevronRight, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAppSelector((s) => s.auth);

  const { data: progressData } = useQuery({
    queryKey: ['progress'],
    queryFn: progressService.getMyProgress,
  });

  const { data: techData } = useQuery({
    queryKey: ['technologies'],
    queryFn: technologiesService.getAll,
  });

  const progress = progressData?.data;
  const technologies = techData?.data?.slice(0, 6) || [];
  const stats = progress?.stats || { totalTechnologies: 0, totalTests: 0, totalPassed: 0, overallAccuracy: 0 };
  const recentAttempts: Attempt[] = progress?.recentAttempts || [];

  const statCards = [
    { label: 'Tests Taken', value: stats.totalTests, icon: <FlaskConical size={20} />, color: '#6366f1' },
    { label: 'Tests Passed', value: stats.totalPassed, icon: <CheckCircle size={20} />, color: '#10b981' },
    { label: 'Accuracy', value: `${stats.overallAccuracy}%`, icon: <Target size={20} />, color: '#f59e0b' },
    { label: 'Technologies', value: stats.totalTechnologies, icon: <Rocket size={20} />, color: '#8b5cf6' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0]}!</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
          Ready to ace your next interview? Let&apos;s practice.
        </p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {statCards.map((card) => (
          <div key={card.label} className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '10px',
                background: `${card.color}18`, border: `1px solid ${card.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
              }}>{card.icon}</div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: card.color }}>{card.value}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '4px' }}>{card.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
        {/* Quick Actions */}
        <div style={{
          background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
          borderRadius: '16px', padding: '24px',
        }}>
          <h2 style={{ fontWeight: 600, marginBottom: '16px', fontSize: '1rem' }}>Quick Actions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { href: '/practice', label: 'Start Practice Session', icon: <Target size={20} />, desc: 'MCQ questions by topic' },
              { href: '/tests', label: 'Take a Mock Test', icon: <FlaskConical size={20} />, desc: 'Timed interview simulation' },
              { href: '/progress', label: 'View My Progress', icon: <BarChart2 size={20} />, desc: 'Track your improvement' },
            ].map((action) => (
              <Link key={action.href} href={action.href} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '12px', borderRadius: '10px', textDecoration: 'none',
                background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-muted)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.4)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(99,102,241,0.06)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-muted)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)';
              }}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>{action.icon}</span>
                <div>
                  <div style={{ color: 'var(--text-primary)', fontWeight: 500, fontSize: '0.875rem' }}>{action.label}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{action.desc}</div>
                </div>
                <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', display: 'flex' }}><ChevronRight size={18} /></span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{
          background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
          borderRadius: '16px', padding: '24px',
        }}>
          <h2 style={{ fontWeight: 600, marginBottom: '16px', fontSize: '1rem' }}>Recent Attempts</h2>
          {recentAttempts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}><Target size={32} /></div>
              <p style={{ fontSize: '0.875rem' }}>No tests taken yet.<br />Start with a mock test!</p>
              <Link href="/tests" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '16px', fontSize: '0.8125rem' }}>
                Take First Test <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {recentAttempts.map((attempt) => (
                <Link key={attempt.id} href={`/results/${attempt.id}`} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '10px 12px', borderRadius: '10px', textDecoration: 'none',
                  background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-muted)',
                }}>
                  <div>
                    <p style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                      {attempt.test?.title}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {attempt.test?.technology?.name}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      fontSize: '1rem', fontWeight: 700,
                      color: attempt.score >= 60 ? '#10b981' : '#ef4444',
                    }}>
                      {attempt.score}%
                    </div>
                    <div style={{ fontSize: '0.6875rem', color: attempt.isPassed ? '#10b981' : '#ef4444' }}>
                      {attempt.isPassed ? 'Passed' : 'Failed'}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Technologies Grid */}
      <div style={{
        background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
        borderRadius: '16px', padding: '24px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontWeight: 600, fontSize: '1rem' }}>Browse Technologies</h2>
          <Link href="/technologies" style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6366f1', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500 }}>
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px' }}>
          {technologies.map((tech: any) => (
            <Link key={tech.id} href={`/technologies/${tech.slug}`} style={{ textDecoration: 'none' }}>
              <div style={{
                padding: '16px', borderRadius: '12px', border: '1px solid var(--border-muted)',
                background: 'rgba(255,255,255,0.02)', cursor: 'pointer',
                transition: 'all 0.2s ease', textAlign: 'center',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = tech.color + '50';
                (e.currentTarget as HTMLElement).style.background = tech.color + '10';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-muted)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)';
              }}>
                <div style={{
                  fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.02em',
                  color: tech.color || '#6366f1', marginBottom: '8px',
                  padding: '4px 8px', borderRadius: '6px',
                  background: (tech.color || '#6366f1') + '18',
                  display: 'inline-block',
                }}>
                  {tech.name?.substring(0, 3).toUpperCase()}
                </div>
                <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{tech.name}</p>
                <p style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {tech._count?.questions || 0} questions
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
