'use client';

import { useState, useEffect, useCallback, use, useMemo } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { testsService, attemptsService } from '@/services';
import { useRouter } from 'next/navigation';
import { Loader } from '@/components/Loader';
import type { Question } from '@/types';
import { Loader2, FlaskConical, HelpCircle, Timer, Target, ArrowRight, ArrowLeft, Check, Clock } from 'lucide-react';

export default function TestRunnerPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [started, setStarted] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);

  const { data, isLoading } = useQuery({
    queryKey: ['test', id],
    queryFn: () => testsService.getById(id),
  });

  const test = data?.data;
  const questions: Question[] = useMemo(() => {
    if (!test?.questions) return [];
    return test.questions.map((q: Question) => ({
      ...q,
      options: [...(q.options || [])].sort(() => Math.random() - 0.5)
    }));
  }, [test]);

  useEffect(() => {
    if (test && !started) {
      setTimeLeft(test.durationMinutes * 60);
    }
  }, [test, started]);

  const submitMutation = useMutation({
    mutationFn: attemptsService.submit,
    onSuccess: (res) => {
      router.push(`/results/${res.data.id}`);
    },
  });

  const handleSubmit = useCallback(() => {
    const timeTaken = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
    submitMutation.mutate({
      testId: id,
      answers: questions.map((q) => ({
        questionId: q.id,
        selectedOptionId: answers[q.id],
      })),
      timeTaken,
    });
  }, [answers, questions, id, startTime, submitMutation]);

  useEffect(() => {
    if (!started || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { handleSubmit(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, timeLeft, handleSubmit]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleStart = () => { setStarted(true); setStartTime(Date.now()); };
  const handleSelect = (qId: string, optId: string) => setAnswers((p) => ({ ...p, [qId]: optId }));

  if (isLoading) return <Loader fullPage text="Loading Test..." />;

  if (!test) return (
    <div style={{ textAlign: 'center', padding: '100px', color: 'var(--text-muted)' }}>Test not found.</div>
  );

  if (!started) {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', paddingTop: '60px' }} className="animate-fade-in">
        <div style={{
          fontSize: '3rem', marginBottom: '20px',
          width: '80px', height: '80px', borderRadius: '20px',
          background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px',
          color: '#8b5cf6'
        }}><FlaskConical size={40} /></div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '12px' }}>{test.title}</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
          {test.technology?.name} — {questions.length} Questions
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginBottom: '40px' }}>
          {[
            { icon: <HelpCircle size={24} />, label: `${questions.length} Questions` },
            { icon: <Timer size={24} />, label: `${test.durationMinutes} minutes` },
            { icon: <Target size={24} />, label: `${test.passingScore}% to pass` },
          ].map((info) => (
            <div key={info.label} style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px', color: 'var(--text-secondary)' }}>{info.icon}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{info.label}</div>
            </div>
          ))}
        </div>
        <button onClick={handleStart} id="start-test-btn" className="btn-primary" style={{ padding: '14px 48px', fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          Start Test <ArrowRight size={18} />
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQ];
  const answered = Object.keys(answers).length;

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: '24px', background: 'var(--surface-1)',
        border: '1px solid var(--border-muted)', borderRadius: '14px', padding: '16px 20px',
      }}>
        <div>
          <h2 style={{ fontWeight: 600, fontSize: '1rem' }}>{test.title}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem', marginTop: '2px' }}>
            {answered}/{questions.length} answered
          </p>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          fontSize: '1.25rem', fontWeight: 700,
          color: timeLeft < 60 ? '#ef4444' : timeLeft < 300 ? '#f59e0b' : '#10b981',
        }}>
          <Clock size={20} /> {formatTime(timeLeft)}
        </div>
      </div>

      {/* Question Nav */}
      <div style={{
        display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap',
      }}>
        {questions.map((q, idx) => (
          <button
            key={q.id}
            onClick={() => setCurrentQ(idx)}
            style={{
              width: '36px', height: '36px', borderRadius: '8px', border: '1px solid',
              fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer',
              borderColor: answers[q.id] ? '#6366f1' : currentQ === idx ? 'rgba(99,102,241,0.5)' : 'var(--border-muted)',
              background: answers[q.id] ? 'rgba(99,102,241,0.2)' : currentQ === idx ? 'rgba(99,102,241,0.1)' : 'transparent',
              color: answers[q.id] ? '#a5b4fc' : currentQ === idx ? '#6366f1' : 'var(--text-muted)',
            }}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      {/* Current Question */}
      {currentQuestion && (
        <div style={{
          background: 'var(--surface-1)', border: '1px solid var(--border-muted)',
          borderRadius: '16px', padding: '28px', marginBottom: '20px',
        }}>
          <p style={{ fontWeight: 600, marginBottom: '8px', color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
            Question {currentQ + 1} of {questions.length}
          </p>
          <p style={{ fontWeight: 500, fontSize: '1rem', lineHeight: 1.65, marginBottom: '20px' }}>
            {currentQuestion.text}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {currentQuestion.options?.map((opt) => (
              <div
                key={opt.id}
                onClick={() => handleSelect(currentQuestion.id, opt.id)}
                className={`mcq-option ${answers[currentQuestion.id] === opt.id ? 'selected' : ''}`}
              >
                <div style={{
                  width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                  border: `2px solid ${answers[currentQuestion.id] === opt.id ? '#6366f1' : 'rgba(255,255,255,0.2)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px',
                }}>
                  {answers[currentQuestion.id] === opt.id ? '•' : ''}
                </div>
                <span>{opt.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          onClick={() => setCurrentQ((c) => Math.max(0, c - 1))}
          disabled={currentQ === 0}
          style={{
            background: 'var(--surface-2)', border: '1px solid var(--border-muted)',
            borderRadius: '10px', padding: '10px 20px', color: 'var(--text-secondary)',
            cursor: currentQ === 0 ? 'not-allowed' : 'pointer', fontSize: '0.875rem',
            opacity: currentQ === 0 ? 0.5 : 1,
            display: 'flex', alignItems: 'center', gap: '6px'
          }}
        >
          <ArrowLeft size={16} /> Previous
        </button>

        {currentQ < questions.length - 1 ? (
          <button
            onClick={() => setCurrentQ((c) => Math.min(questions.length - 1, c + 1))}
            className="btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            Next <ArrowRight size={16} />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submitMutation.isPending}
            id="submit-test-btn"
            className="btn-primary"
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            {submitMutation.isPending ? 'Submitting...' : <><Check size={16} /> Submit Test</>}
          </button>
        )}
      </div>
    </div>
  );
}
