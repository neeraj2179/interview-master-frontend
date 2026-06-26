'use client';

import { use } from 'react';
import { useQuery } from '@tanstack/react-query';
import { attemptsService } from '@/services';
import { Loader } from '@/components/Loader';
import Link from 'next/link';
import type { AttemptAnswer } from '@/types';
import { Loader2, Trophy, BookOpen, Check, X, Lightbulb, ArrowLeft } from 'lucide-react';

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, isLoading } = useQuery({
    queryKey: ['attempt', id],
    queryFn: () => attemptsService.getById(id),
  });

  const attempt = data?.data;

  if (isLoading) return <Loader fullPage text="Loading Results..." />;

  if (!attempt) return (
    <div style={{ textAlign: 'center', padding: '100px', color: 'var(--text-muted)' }}>Result not found.</div>
  );

  const { score, totalMarks, isPassed, answers = [], attemptAnswers = [] } = attempt;
  const reviewAnswers = answers.length > 0 ? answers : attemptAnswers;
  const correctCount = reviewAnswers.filter((a: AttemptAnswer) => a.isCorrect).length;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Score Card */}
      <div style={{
        background: isPassed
          ? 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(5,150,105,0.05))'
          : 'linear-gradient(135deg, rgba(239,68,68,0.1), rgba(220,38,38,0.05))',
        border: `1px solid ${isPassed ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.25)'}`,
        borderRadius: '20px', padding: '40px', textAlign: 'center', marginBottom: '32px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px', color: isPassed ? '#10b981' : '#f59e0b' }}>
          {isPassed ? <Trophy size={48} /> : <BookOpen size={48} />}
        </div>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '8px' }}>
          {isPassed ? 'Congratulations!' : 'Keep Practicing!'}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          {attempt.test?.title}
        </p>

        <div style={{ fontSize: '4rem', fontWeight: 800, color: isPassed ? '#10b981' : '#ef4444', marginBottom: '8px' }}>
          {score}%
        </div>
        <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
          {correctCount} of {totalMarks} correct · {isPassed ? <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>PASSED <Check size={16} /></span> : <span style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}>FAILED <X size={16} /></span>}
        </p>

        {/* Progress bar */}
        <div style={{ maxWidth: '320px', margin: '24px auto 0' }}>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${score}%`, background: isPassed ? 'linear-gradient(90deg, #10b981, #059669)' : 'linear-gradient(90deg, #ef4444, #dc2626)' }} />
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '32px' }}>
        {[
          { label: 'Score', value: `${score}%`, color: isPassed ? '#10b981' : '#ef4444' },
          { label: 'Correct', value: `${correctCount}/${totalMarks}`, color: '#6366f1' },
          { label: 'Status', value: isPassed ? 'Passed' : 'Failed', color: isPassed ? '#10b981' : '#ef4444' },
        ].map((s) => (
          <div key={s.label} className="stat-card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Question Review */}
      <div style={{
        background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
        borderRadius: '16px', padding: '24px', marginBottom: '24px',
      }}>
        <h2 style={{ fontWeight: 600, marginBottom: '20px', fontSize: '1rem' }}>Answer Review</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {(reviewAnswers as AttemptAnswer[]).map((aa, idx) => (
            <div key={aa.id} style={{
              borderBottom: '1px solid var(--border-muted)', paddingBottom: '20px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Q{idx + 1}</span>
                <span style={{
                  display: 'flex', alignItems: 'center', gap: '4px',
                  fontSize: '0.75rem', fontWeight: 600, padding: '2px 8px', borderRadius: '100px',
                  color: aa.isCorrect ? '#10b981' : '#ef4444',
                  background: aa.isCorrect ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                  border: `1px solid ${aa.isCorrect ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`,
                }}>
                  {aa.isCorrect ? <><Check size={12} /> Correct</> : <><X size={12} /> Incorrect</>}
                </span>
              </div>
              <p style={{ fontWeight: 500, fontSize: '0.9375rem', marginBottom: '10px', lineHeight: 1.5 }}>
                {aa.question?.text}
              </p>
              {/* Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {aa.question?.options?.map((opt) => {
                  const isSelected = aa.selectedOptionId === opt.id;
                  const isCorrect = opt.isCorrect;
                  return (
                    <div key={opt.id} style={{
                      padding: '8px 12px', borderRadius: '8px', fontSize: '0.875rem',
                      border: `1px solid ${isCorrect ? 'rgba(16,185,129,0.4)' : isSelected && !isCorrect ? 'rgba(239,68,68,0.4)' : 'var(--border-muted)'}`,
                      background: isCorrect ? 'rgba(16,185,129,0.08)' : isSelected && !isCorrect ? 'rgba(239,68,68,0.08)' : 'transparent',
                      color: isCorrect ? '#6ee7b7' : isSelected && !isCorrect ? '#fca5a5' : 'var(--text-secondary)',
                      display: 'flex', alignItems: 'center', gap: '8px',
                    }}>
                      {isCorrect ? <Check size={14} /> : isSelected ? <X size={14} /> : <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'currentColor', marginLeft: '5px', marginRight: '5px' }} />} {opt.text}
                    </div>
                  );
                })}
              </div>
              {aa.question?.explanation && (
                <div style={{
                  marginTop: '10px', padding: '10px 14px',
                  background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)',
                  borderRadius: '8px', fontSize: '0.8125rem', color: '#c4b5fd', lineHeight: 1.6,
                  display: 'flex', gap: '8px', alignItems: 'flex-start'
                }}>
                  <Lightbulb size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                  <div>{aa.question.explanation}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        <Link href="/tests" style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          textDecoration: 'none', padding: '12px 24px',
          border: '1px solid var(--border-muted)', borderRadius: '10px',
          color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500,
        }}>
          <ArrowLeft size={16} /> Back to Tests
        </Link>
        <Link href="/dashboard" className="btn-primary" style={{ textDecoration: 'none' }}>
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
