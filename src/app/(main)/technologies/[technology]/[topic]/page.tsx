import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, BrainCircuit } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type Props = { params: Promise<{ technology: string; topic: string }> };

async function getTopic(techSlug: string, topicSlug: string) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';
  try {
    const res = await fetch(`${apiUrl}/topics/${techSlug}/${topicSlug}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data;
  } catch (e) {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { technology, topic } = await params;
  const topicData = await getTopic(technology, topic);
  return {
    title: topicData ? `${topicData.name} in ${topicData.technology.name}` : 'Study Guide',
    description: topicData?.description || `Learn everything about ${topic.replace(/-/g, ' ')} in ${technology.replace(/-/g, ' ')}`,
  };
}

export default async function PublicTopicPage({ params }: Props) {
  const { technology, topic } = await params;
  const topicData = await getTopic(technology, topic);

  if (!topicData) {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <h2>Topic Not Found</h2>
        <Link href={`/technologies/${technology}`} className="btn-primary" style={{ marginTop: '20px', display: 'inline-block', textDecoration: 'none' }}>
          Back to {technology}
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '80px' }}>
      <Link href={`/technologies/${technology}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.875rem', textDecoration: 'none' }}>
        <ArrowLeft size={16} /> Back to {topicData.technology.name} Topics
      </Link>
      
      <div style={{ marginTop: '24px', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px', lineHeight: 1.2 }}>
          {topicData.name}
        </h1>
        {topicData.description && (
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', lineHeight: 1.6 }}>
            {topicData.description}
          </p>
        )}
      </div>

      <article className="prose dark:prose-invert prose-lg max-w-none" style={{
        background: 'var(--surface-1)',
        padding: '40px',
        borderRadius: '16px',
        border: '1px solid var(--border-muted)',
        marginBottom: '60px'
      }}>
        {topicData.content ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {topicData.content}
          </ReactMarkdown>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>No study guide content available yet.</p>
        )}
      </article>

      {/* LEAD GENERATION FUNNEL CTA */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))',
        border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: '16px',
        padding: '40px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px'
      }}>
        <div style={{ background: '#6366f1', padding: '16px', borderRadius: '50%', color: 'white' }}>
          <BrainCircuit size={32} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '8px' }}>Test your knowledge!</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', maxWidth: '500px', margin: '0 auto' }}>
            Ready to prove you understand {topicData.name}? Take a mock interview or practice multiple-choice questions right now!
          </p>
        </div>
        <Link href={`/login?redirect=/practice`} style={{
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          color: 'white',
          padding: '16px 32px',
          borderRadius: '30px',
          fontWeight: 700,
          fontSize: '1.125rem',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 10px 25px -5px rgba(99,102,241,0.4)',
          transition: 'transform 0.2s',
          cursor: 'pointer'
        }}>
          Practice Now for Free <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
