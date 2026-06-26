import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Inbox } from 'lucide-react';

type Props = { params: Promise<{ technology: string }> };

async function getTopics(slug: string) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';
  try {
    const res = await fetch(`${apiUrl}/topics/by-technology/${slug}`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return data.data || [];
  } catch (e) {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { technology } = await params;
  return {
    title: `${technology.charAt(0).toUpperCase() + technology.slice(1)} Interview Questions`,
    description: `Practice ${technology} interview questions and take mock tests.`,
  };
}

export default async function TechnologyDetailPage({ params }: Props) {
  const { technology } = await params;
  const topics = await getTopics(technology);

  return (
    <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <Link href="/technologies" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.875rem', textDecoration: 'none' }}>
        <ArrowLeft size={16} /> Back to Technologies
      </Link>
      
      <div style={{ marginTop: '24px', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, textTransform: 'capitalize', marginBottom: '8px' }}>
          {technology.replace(/-/g, ' ')} Topics
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
          Browse topics for {technology} and practice questions.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {topics.map((t: any) => (
          <div key={t.id} style={{
            background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
            borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column',
            transition: 'transform 0.2s', cursor: 'default',
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
              {t.name}
            </h3>
            {t.description && (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '20px', lineHeight: 1.5 }}>
                {t.description}
              </p>
            )}
            
            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ fontSize: '0.8125rem', color: '#6366f1', background: 'rgba(99,102,241,0.1)', padding: '4px 10px', borderRadius: '12px' }}>
                 Topic
               </span>
               <Link href={`/technologies/${technology}/${t.slug}`} style={{
                 display: 'flex', alignItems: 'center', gap: '6px',
                 fontSize: '0.875rem', color: 'var(--text-primary)', background: 'var(--surface-2)',
                 padding: '6px 12px', borderRadius: '6px', textDecoration: 'none',
                 fontWeight: 500, transition: 'all 0.2s ease', border: '1px solid var(--border-muted)'
               }}>
                 Study Guide <ArrowRight size={14} />
               </Link>
            </div>
          </div>
        ))}
      </div>

      {topics.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)', background: 'var(--surface-1)', borderRadius: '16px', border: '1px dashed var(--border-muted)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}><Inbox size={32} /></div>
          No topics found for this technology yet.
        </div>
      )}
    </div>
  );
}
