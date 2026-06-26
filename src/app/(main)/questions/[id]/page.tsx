import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, Lightbulb } from 'lucide-react';

// We fetch directly from the database or via fetch to our own API
// Since this is a Server Component, we use native fetch
async function getQuestion(id: string) {
  // Use absolute URL for server-side fetching
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';
  const res = await fetch(`${apiUrl}/questions/${id}`, { cache: 'no-store' });
  if (!res.ok) return null;
  const data = await res.json();
  return data.data;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const question = await getQuestion(id);
  if (!question) return { title: 'Question Not Found' };
  
  return {
    title: `${question.text.substring(0, 50)}... | Interview Master`,
    description: question.explanation || 'Practice this interview question on Interview Master.',
    keywords: [question.technology?.name, question.topic?.name, 'interview question'].filter(Boolean) as string[],
  };
}

export default async function QuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const question = await getQuestion(id);

  if (!question) {
    notFound();
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <Link href="/practice" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#a5b4fc', textDecoration: 'none', fontSize: '0.875rem' }}>
          <ArrowLeft size={16} /> Back to Practice
        </Link>
      </div>

      <div style={{
        background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
        borderRadius: '16px', padding: '32px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
          <span className={`badge badge-${question.difficulty.toLowerCase()}`}>
            {question.difficulty}
          </span>
          {question.technology && (
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {question.technology.name}
            </span>
          )}
          {question.topic && (
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              • {question.topic.name}
            </span>
          )}
        </div>

        <h1 style={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.5, marginBottom: '32px' }}>
          {question.text}
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
          {question.options.map((opt: any) => (
            <div key={opt.id} style={{
              padding: '16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)',
              background: opt.isCorrect ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.02)',
              borderColor: opt.isCorrect ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.1)',
              display: 'flex', alignItems: 'center', gap: '12px'
            }}>
              <div style={{
                width: '24px', height: '24px', borderRadius: '50%',
                background: opt.isCorrect ? '#10b981' : 'rgba(255,255,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white'
              }}>
                {opt.isCorrect && <Check size={14} />}
              </div>
              <span style={{ color: opt.isCorrect ? '#a7f3d0' : 'var(--text-primary)' }}>
                {opt.text}
              </span>
            </div>
          ))}
        </div>

        {question.explanation && (
          <div style={{
            padding: '24px', background: 'rgba(99,102,241,0.05)',
            border: '1px solid rgba(99,102,241,0.2)', borderRadius: '12px'
          }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.125rem', fontWeight: 600, color: '#a5b4fc', marginBottom: '12px' }}>
              <Lightbulb size={20} className="text-indigo-400" /> Explanation
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {question.explanation}
            </p>
          </div>
        )}
      </div>
      
      {/* SEO Call to Action */}
      <div style={{
        marginTop: '32px', textAlign: 'center', padding: '32px',
        background: 'linear-gradient(to right, rgba(99,102,241,0.1), rgba(139,92,246,0.1))',
        borderRadius: '16px', border: '1px solid rgba(99,102,241,0.2)'
      }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
          Want to test your skills?
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          Create a free account to take full mock tests and track your progress.
        </p>
        <Link href="/register" style={{
          display: 'inline-block', background: '#6366f1', color: 'white',
          padding: '12px 24px', borderRadius: '8px', fontWeight: 600, textDecoration: 'none'
        }}>
          Start Practicing for Free
        </Link>
      </div>
    </div>
  );
}
