import type { Metadata } from 'next';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export const metadata: Metadata = {
  title: 'Interview Master — Ace Your Tech Interviews',
  description: 'Practice MCQ questions, take mock tests, and track your progress. Master JavaScript, React, Node.js, and more.',
};

const features = [
  { icon: '🎯', title: 'Targeted Practice', desc: 'Practice MCQs by technology, topic, and difficulty level.' },
  { icon: '🧪', title: 'Mock Tests', desc: 'Simulate real interview conditions with timed tests.' },
  { icon: '📊', title: 'Progress Tracking', desc: 'Visualize your improvement across all technologies.' },
  { icon: '💡', title: 'Explanations', desc: 'Understand why answers are correct with detailed explanations.' },
  { icon: '🚀', title: '10+ Technologies', desc: 'From JavaScript to System Design, we cover it all.' },
  { icon: '🏆', title: 'Performance Reports', desc: 'Detailed breakdown after every test you take.' },
];

const techs = [
  { name: 'JavaScript', icon: 'JS', color: '#F7DF1E', bg: 'rgba(247,223,30,0.1)' },
  { name: 'TypeScript', icon: 'TS', color: '#3178C6', bg: 'rgba(49,120,198,0.1)' },
  { name: 'React', icon: '⚛', color: '#61DAFB', bg: 'rgba(97,218,251,0.1)' },
  { name: 'Node.js', icon: '⬡', color: '#339933', bg: 'rgba(51,153,51,0.1)' },
  { name: 'NestJS', icon: '🏠', color: '#E0234E', bg: 'rgba(224,35,78,0.1)' },
  { name: 'PostgreSQL', icon: '🐘', color: '#4169E1', bg: 'rgba(65,105,225,0.1)' },
];

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface-0)' }}>
      {/* ── Navbar ────────────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        background: 'var(--surface-0)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border-muted)',
        padding: '0 32px', height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img 
            src="/logo.png" 
            alt="Interview Master Logo"
            style={{
              width: '32px', height: '32px', borderRadius: '8px', flexShrink: 0,
              objectFit: 'cover'
            }} 
          />
          <span style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--text-primary)' }}>
            Interview <span style={{ color: '#6366f1' }}>Master</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <ThemeToggle className="navbar-theme-toggle" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '8px', borderRadius: '50%',
          }} />
          <Link href="/login" style={{
            color: 'var(--text-secondary)', textDecoration: 'none',
            fontSize: '0.875rem', fontWeight: 500,
            padding: '8px 16px', borderRadius: '8px',
            transition: 'color 0.2s',
          }}>Login</Link>
          <Link href="/register" className="btn-primary" style={{ textDecoration: 'none' }}>
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section style={{
        paddingTop: '160px', paddingBottom: '100px', textAlign: 'center',
        position: 'relative', overflow: 'hidden', padding: '160px 24px 100px',
      }}>
        {/* Glow background */}
        <div style={{
          position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
          width: '600px', height: '600px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }} className="animate-fade-in">
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)',
            borderRadius: '100px', padding: '6px 16px', marginBottom: '28px',
            fontSize: '0.8125rem', color: '#a5b4fc', fontWeight: 500,
          }}>
            🚀 Version 1.0 is live — Start practicing today
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 800,
            lineHeight: 1.15, marginBottom: '24px', color: 'var(--text-primary)',
          }}>
            Ace Your{' '}
            <span className="gradient-text">Tech Interviews</span>
            {' '}with Confidence
          </h1>

          <p style={{
            fontSize: '1.125rem', color: 'var(--text-secondary)', maxWidth: '560px',
            margin: '0 auto 40px', lineHeight: 1.7,
          }}>
            Master JavaScript, React, Node.js and more through targeted MCQ practice,
            timed mock tests, and detailed progress tracking.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/register" className="btn-primary" style={{
              textDecoration: 'none', fontSize: '1rem', padding: '14px 32px',
            }}>
              Start Practicing Free →
            </Link>
            <Link href="/technologies" style={{
              textDecoration: 'none', color: 'var(--text-secondary)',
              border: '1px solid var(--border-muted)', borderRadius: '10px',
              padding: '14px 32px', fontSize: '1rem', fontWeight: 500,
              transition: 'all 0.2s ease',
            }}>
              Browse Technologies
            </Link>
          </div>

          {/* Hero Stats */}
          <div style={{
            display: 'flex', justifyContent: 'center', gap: '48px',
            marginTop: '64px', flexWrap: 'wrap',
          }}>
            {[
              { label: 'Technologies', value: '10+' },
              { label: 'Questions', value: '500+' },
              { label: 'Mock Tests', value: '50+' },
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800 }} className="gradient-text">
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technologies Strip ─────────────────────────────────── */}
      <section style={{ padding: '40px 24px', borderTop: '1px solid var(--border-muted)', borderBottom: '1px solid var(--border-muted)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8125rem', marginBottom: '24px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Technologies Covered
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {techs.map((tech) => (
              <div key={tech.name} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: tech.bg, border: `1px solid ${tech.color}30`,
                borderRadius: '100px', padding: '8px 16px',
              }}>
                <span style={{ fontSize: '1rem' }}>{tech.icon}</span>
                <span style={{ color: tech.color, fontWeight: 600, fontSize: '0.875rem' }}>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────── */}
      <section style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px' }}>
              Everything you need to <span className="gradient-text">succeed</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '480px', margin: '0 auto' }}>
              A comprehensive platform designed to simulate real interview environments.
            </p>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px',
          }}>
            {features.map((f) => (
              <div key={f.title} className="glass-card" style={{ padding: '28px' }}>
                <div style={{
                  fontSize: '2rem', marginBottom: '16px',
                  width: '56px', height: '56px', borderRadius: '14px',
                  background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{f.icon}</div>
                <h3 style={{ fontWeight: 600, marginBottom: '8px', fontSize: '1.0625rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{
          maxWidth: '700px', margin: '0 auto', textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))',
          border: '1px solid rgba(99,102,241,0.25)', borderRadius: '24px',
          padding: '64px 48px',
        }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px' }}>
            Ready to land your dream job?
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
            Join thousands of developers preparing smarter with Interview Master.
          </p>
          <Link href="/register" className="btn-primary" style={{
            textDecoration: 'none', fontSize: '1rem', padding: '14px 40px',
          }}>
            Start for Free Today 🎯
          </Link>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid var(--border-muted)', padding: '32px 24px',
        textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem',
      }}>
        © 2025 Interview Master. Built for developers, by developers.
      </footer>
    </div>
  );
}
