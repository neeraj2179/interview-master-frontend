'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { questionsService, technologiesService, topicsService } from '@/services';
import { Loader } from '@/components/Loader';
import type { Question, Technology } from '@/types';
import { getDifficultyColor } from '@/utils';
import { Target, Loader2, Inbox, Link as LinkIcon, Lightbulb, Check, X } from 'lucide-react';

export default function PracticePage() {
  const [selectedTechId, setSelectedTechId] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('');
  const [selectedAnswer, setSelectedAnswer] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  // Use dynamic import for Redux hooks to avoid hydration mismatch if needed, or simply use them
  const { useAppSelector } = require('@/store/hooks');
  const { isAuthenticated } = useAppSelector((state: any) => state.auth);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { data: techData } = useQuery({ queryKey: ['technologies'], queryFn: technologiesService.getAll });
  const technologies: Technology[] = techData?.data || [];

  const { data: questionsData, isLoading } = useQuery({
    queryKey: ['questions', selectedTechId, selectedDifficulty],
    queryFn: () => questionsService.getAll({
      technologyId: selectedTechId || undefined,
      difficulty: selectedDifficulty || undefined,
      limit: 10,
    }),
    enabled: true,
  });

  const questions: Question[] = questionsData?.data?.items || questionsData?.data?.questions || [];

  const handleSelect = (questionId: string, optionId: string) => {
    if (revealed[questionId]) return;
    setSelectedAnswer((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleReveal = (questionId: string) => {
    setRevealed((prev) => ({ ...prev, [questionId]: true }));
  };

  const optionStyle = { background: '#1a1a2e', color: '#f1f5f9' };

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          Practice Questions <Target size={28} className="text-indigo-400" />
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
          Select technology and difficulty to practice targeted questions.
        </p>
      </div>

      {(mounted && !isAuthenticated) && (
        <div style={{
          background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)',
          borderRadius: '12px', padding: '16px', marginBottom: '24px', display: 'flex',
          alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px',
        }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#a5b4fc', marginBottom: '4px' }}>Save your progress!</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Log in to track your scores, save answers, and take Mock Tests.</p>
          </div>
          <a href="/login" style={{
            background: '#6366f1', color: 'white', padding: '8px 16px', borderRadius: '8px',
            fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none',
          }}>
            Log In Free
          </a>
        </div>
      )}

      {/* Filters */}
      <div style={{
        background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
        borderRadius: '16px', padding: '20px', marginBottom: '24px',
        display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center',
      }}>
        <select
          value={selectedTechId}
          onChange={(e) => setSelectedTechId(e.target.value)}
          id="practice-tech-filter"
          style={{
            background: 'var(--surface-0)', border: '1px solid var(--border-muted)',
            borderRadius: '10px', color: 'var(--text-primary)', padding: '10px 14px',
            fontSize: '0.875rem', minWidth: '200px', outline: 'none',
          }}
        >
          <option value="" style={optionStyle}>All Technologies</option>
          {technologies.map((t) => (
            <option key={t.id} value={t.id} style={optionStyle}>{t.name}</option>
          ))}
        </select>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          id="practice-difficulty-filter"
          style={{
            background: 'var(--surface-0)', border: '1px solid var(--border-muted)',
            borderRadius: '10px', color: 'var(--text-primary)', padding: '10px 14px',
            fontSize: '0.875rem', minWidth: '160px', outline: 'none',
          }}
        >
          <option value="" style={optionStyle}>All Difficulties</option>
          <option value="BEGINNER" style={optionStyle}>Beginner</option>
          <option value="INTERMEDIATE" style={optionStyle}>Intermediate</option>
          <option value="ADVANCED" style={optionStyle}>Advanced</option>
        </select>

        <div style={{ marginLeft: 'auto', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          {questions.length} questions
        </div>
      </div>

      {/* Questions */}
      {isLoading ? (
        <Loader fullPage text="Loading Questions..." />
      ) : questions.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <Inbox size={32} />
          </div>
          No questions found. Try different filters.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {questions.map((q, idx) => (
            <div key={q.id} style={{
              background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
              borderRadius: '16px', padding: '24px',
            }}>
              {/* Question Header */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 700, color: '#a5b4fc', flexShrink: 0,
                  }}>{idx + 1}</span>
                  <span className={`badge badge-${q.difficulty.toLowerCase()}`}>
                    {q.difficulty}
                  </span>
                  {q.topic && (
                    <span style={{
                      fontSize: '0.75rem', color: 'var(--text-muted)',
                      background: 'rgba(255,255,255,0.04)', padding: '2px 8px', borderRadius: '20px',
                    }}>
                      {q.topic.name}
                    </span>
                  )}
                </div>
                <a href={`/questions/${q.id}`} style={{
                  fontSize: '0.75rem', color: 'var(--text-secondary)', textDecoration: 'none',
                  background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px',
                  display: 'flex', alignItems: 'center', gap: '4px'
                }}>
                  <LinkIcon size={12} /> Link
                </a>
              </div>

              <p style={{ fontWeight: 500, fontSize: '0.9375rem', lineHeight: 1.65, marginBottom: '16px' }}>
                {q.text}
              </p>

              {/* Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {q.options.map((opt) => {
                  const isSelected = selectedAnswer[q.id] === opt.id;
                  const isRevealedCorrect = revealed[q.id] && opt.isCorrect;
                  const isRevealedWrong = revealed[q.id] && isSelected && !opt.isCorrect;

                  return (
                    <div
                      key={opt.id}
                      onClick={() => handleSelect(q.id, opt.id)}
                      className={`mcq-option ${isRevealedCorrect ? 'correct' : ''} ${isRevealedWrong ? 'incorrect' : ''} ${isSelected && !revealed[q.id] ? 'selected' : ''}`}
                    >
                      <div style={{
                        width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0, marginTop: '1px',
                        border: `2px solid ${isRevealedCorrect ? '#10b981' : isRevealedWrong ? '#ef4444' : isSelected ? '#6366f1' : 'rgba(255,255,255,0.2)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {isRevealedCorrect ? <Check size={12} color="#10b981" /> : isRevealedWrong ? <X size={12} color="#ef4444" /> : isSelected ? <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6366f1' }} /> : ''}
                      </div>
                      <span>{opt.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* Reveal / Explanation */}
              {!revealed[q.id] ? (
                <button
                  onClick={() => handleReveal(q.id)}
                  style={{
                    marginTop: '16px', background: 'rgba(99,102,241,0.1)',
                    border: '1px solid rgba(99,102,241,0.25)', borderRadius: '8px',
                    color: '#a5b4fc', padding: '8px 16px', fontSize: '0.8125rem',
                    cursor: 'pointer', fontWeight: 500,
                  }}
                >
                  Reveal Answer
                </button>
              ) : q.explanation ? (
                <div style={{
                  marginTop: '16px', padding: '14px 16px',
                  background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)',
                  borderRadius: '10px', fontSize: '0.875rem', color: '#a7f3d0', lineHeight: 1.6,
                  display: 'flex', gap: '8px', alignItems: 'flex-start'
                }}>
                  <Lightbulb size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div><strong>Explanation:</strong> {q.explanation}</div>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
