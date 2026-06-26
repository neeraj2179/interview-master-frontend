'use client';

import { useQuery } from '@tanstack/react-query';
import { progressService } from '@/services';
import { Loader } from '@/components/Loader';
import type { UserProgress } from '@/types';

export default function ProgressPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['progress'],
    queryFn: progressService.getMyProgress,
  });

  const progress: UserProgress[] = data?.data?.progress || [];
  const stats = data?.data?.stats || { totalTechnologies: 0, totalTests: 0, totalPassed: 0, overallAccuracy: 0 };

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Progress Tracking 📊</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
          Track your performance across all technologies.
        </p>
      </div>

      {/* Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {[
          { label: 'Overall Accuracy', value: `${stats.overallAccuracy}%`, icon: '🎯', color: '#6366f1' },
          { label: 'Tests Taken', value: stats.totalTests, icon: '🧪', color: '#8b5cf6' },
          { label: 'Tests Passed', value: stats.totalPassed, icon: '✅', color: '#10b981' },
          { label: 'Technologies', value: stats.totalTechnologies, icon: '🚀', color: '#f59e0b' },
        ].map((card) => (
          <div key={card.label} className="stat-card">
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px', marginBottom: '16px',
              background: `${card.color}18`, border: `1px solid ${card.color}30`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
            }}>{card.icon}</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: card.color }}>{card.value}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem', marginTop: '4px' }}>{card.label}</div>
          </div>
        ))}
      </div>

      {/* Overall Progress Bar */}
      <div style={{
        background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
        borderRadius: '16px', padding: '24px', marginBottom: '24px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontWeight: 600, fontSize: '0.9375rem' }}>Overall Accuracy</span>
          <span style={{ fontWeight: 700, color: '#6366f1', fontSize: '1.125rem' }}>{stats.overallAccuracy}%</span>
        </div>
        <div className="progress-bar" style={{ height: '10px' }}>
          <div className="progress-fill" style={{ width: `${stats.overallAccuracy}%` }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>0%</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>100%</span>
        </div>
      </div>

      {/* Per-Technology Progress */}
      {isLoading ? (
        <Loader fullPage text="Loading Progress..." />
      ) : progress.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '64px',
          background: 'var(--surface-1)', border: '1px solid var(--border-muted)', borderRadius: '16px',
          color: 'var(--text-muted)',
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '12px' }}>📊</div>
          <p>No progress yet. Take some tests to see your stats!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontWeight: 600, fontSize: '1rem' }}>By Technology</h2>
          {progress.map((p) => {
            const accuracy = p.totalAttempted > 0 ? Math.round((p.totalCorrect / p.totalAttempted) * 100) : 0;
            const passRate = p.totalTests > 0 ? Math.round((p.testsPassed / p.totalTests) * 100) : 0;
            return (
              <div key={p.id} style={{
                background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
                borderRadius: '16px', padding: '20px',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '10px',
                      background: `${p.technology?.color || '#6366f1'}18`,
                      border: `1px solid ${p.technology?.color || '#6366f1'}30`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.6875rem', fontWeight: 700, color: p.technology?.color || '#6366f1',
                    }}>
                      {p.technology?.name?.substring(0, 3).toUpperCase()}
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{p.technology?.name}</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '2px' }}>
                        {p.totalTests} tests · {p.testsPassed} passed
                      </p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: accuracy >= 60 ? '#10b981' : '#f59e0b' }}>
                      {accuracy}%
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Accuracy</div>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Accuracy</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1' }}>{accuracy}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${accuracy}%` }} />
                    </div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pass Rate</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#10b981' }}>{passRate}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${passRate}%`, background: 'linear-gradient(90deg, #10b981, #059669)' }} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
