'use client';

import { useQuery } from '@tanstack/react-query';
import { technologiesService } from '@/services';
import { Loader } from '@/components/Loader';
import Link from 'next/link';
import type { Technology } from '@/types';

export default function TechnologiesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['technologies'],
    queryFn: technologiesService.getAll,
  });

  const technologies: Technology[] = data?.data || [];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Technologies 🚀</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
          Browse all available technologies and their topics.
        </p>
      </div>

      {isLoading ? (
        <Loader fullPage text="Loading Technologies..." />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {technologies.map((tech) => (
            <Link key={tech.id} href={`/technologies/${tech.slug}`} style={{ textDecoration: 'none' }}>
              <div className="tech-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{
                    padding: '6px 14px', borderRadius: '8px', fontSize: '0.8125rem', fontWeight: 700,
                    color: tech.color || '#6366f1',
                    background: `${tech.color || '#6366f1'}18`,
                    border: `1px solid ${tech.color || '#6366f1'}30`,
                    letterSpacing: '0.02em',
                  }}>
                    {tech.name?.substring(0, 4).toUpperCase()}
                  </div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '20px' }}>›</span>
                </div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.0625rem', marginBottom: '6px' }}>{tech.name}</h3>
                  {tech.description && (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem', lineHeight: 1.55 }}>
                      {tech.description.substring(0, 100)}...
                    </p>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '16px', borderTop: '1px solid var(--border-muted)', paddingTop: '12px' }}>
                  {[
                    { label: 'Topics', value: tech._count?.topics || 0 },
                    { label: 'Questions', value: tech._count?.questions || 0 },
                    { label: 'Tests', value: tech._count?.tests || 0 },
                  ].map((stat) => (
                    <div key={stat.label} style={{ textAlign: 'center' }}>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: tech.color || '#6366f1' }}>{stat.value}</div>
                      <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
