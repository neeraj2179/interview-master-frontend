'use client';

import { useQuery } from '@tanstack/react-query';
import { testsService } from '@/services';
import { Loader } from '@/components/Loader';
import Link from 'next/link';
import type { Test } from '@/types';
import { FlaskConical, Loader2, Inbox, HelpCircle, Timer, Target, ArrowRight } from 'lucide-react';

export default function TestsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['tests'],
    queryFn: () => testsService.getAll(),
  });

  const tests: Test[] = data?.data || [];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          Mock Tests <FlaskConical size={28} className="text-indigo-400" />
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
          Take timed tests to simulate real interview conditions.
        </p>
      </div>

      {isLoading ? (
        <Loader fullPage text="Loading Mock Tests..." />
      ) : tests.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <Inbox size={32} />
          </div>
          No tests available yet.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {tests.map((test) => (
            <div key={test.id} className="glass-card" style={{ padding: '24px' }}>
              {/* Tech Badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: `${test.technology?.color || '#6366f1'}18`,
                border: `1px solid ${test.technology?.color || '#6366f1'}30`,
                borderRadius: '100px', padding: '4px 12px', marginBottom: '16px',
              }}>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: test.technology?.color || '#6366f1',
                }} />
                <span style={{
                  fontSize: '0.75rem', fontWeight: 600,
                  color: test.technology?.color || '#6366f1',
                }}>
                  {test.technology?.name}
                </span>
              </div>

              <h3 style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '8px', lineHeight: 1.4 }}>
                {test.title}
              </h3>
              {test.description && (
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '16px', lineHeight: 1.5 }}>
                  {test.description}
                </p>
              )}

              <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
                {[
                  { icon: <HelpCircle size={16} />, label: `${test.totalQuestions} Questions` },
                  { icon: <Timer size={16} />, label: `${test.durationMinutes} min` },
                  { icon: <Target size={16} />, label: `${test.passingScore}% to pass` },
                ].map((info) => (
                  <div key={info.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ display: 'flex', color: 'var(--text-secondary)' }}>{info.icon}</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{info.label}</span>
                  </div>
                ))}
              </div>

              <Link
                href={`/tests/${test.id}`}
                id={`take-test-${test.id}`}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: 'white', borderRadius: '10px', padding: '10px',
                  fontWeight: 600, fontSize: '0.875rem',
                  transition: 'all 0.2s ease',
                }}
              >
                Start Test <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
