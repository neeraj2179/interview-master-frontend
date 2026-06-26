'use client';

import { useEffect, useState } from 'react';
import { adminQuestionsService, adminTechnologiesService, adminTopicsService } from '@/services';
import { Plus, Edit2, Trash2, X, HelpCircle, CheckCircle2 } from 'lucide-react';
import { createPortal } from 'react-dom';
import { Loader } from '@/components/Loader';
import type { Technology, Topic, QuestionOption } from '@/types';

export default function AdminQuestionsPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    text: '', explanation: '', technologyId: '', topicId: '', 
    difficulty: 'BEGINNER', type: 'SINGLE_CORRECT', isActive: true,
    options: [
      { text: '', isCorrect: true },
      { text: '', isCorrect: false },
      { text: '', isCorrect: false },
      { text: '', isCorrect: false }
    ]
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [qRes, techRes, topicsRes] = await Promise.all([
        adminQuestionsService.getAll(),
        adminTechnologiesService.getAll(),
        adminTopicsService.getAll()
      ]);
      setQuestions(qRes.data || []);
      setTechnologies(techRes.data || []);
      setTopics(topicsRes.data || []);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = (q?: any) => {
    if (q) {
      setEditingId(q.id);
      
      // Ensure we have 4 options
      let paddedOptions = [...q.options];
      while (paddedOptions.length < 4) {
        paddedOptions.push({ text: '', isCorrect: false });
      }
      
      setFormData({
        text: q.text,
        explanation: q.explanation || '',
        technologyId: q.technologyId,
        topicId: q.topicId || '',
        difficulty: q.difficulty,
        type: q.type,
        isActive: q.isActive,
        options: paddedOptions.slice(0, 4)
      });
    } else {
      setEditingId(null);
      setFormData({ 
        text: '', explanation: '', technologyId: technologies[0]?.id || '', topicId: '', 
        difficulty: 'BEGINNER', type: 'SINGLE_CORRECT', isActive: true,
        options: [
          { text: '', isCorrect: true },
          { text: '', isCorrect: false },
          { text: '', isCorrect: false },
          { text: '', isCorrect: false }
        ]
      });
    }
    setIsModalOpen(true);
  };

  const handleOptionChange = (index: number, text: string) => {
    const newOptions = [...formData.options];
    newOptions[index].text = text;
    setFormData({ ...formData, options: newOptions });
  };

  const handleCorrectChange = (index: number) => {
    const newOptions = formData.options.map((opt, i) => ({
      ...opt,
      isCorrect: i === index
    }));
    setFormData({ ...formData, options: newOptions });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate options
    const filledOptions = formData.options.filter(o => o.text.trim() !== '');
    if (filledOptions.length < 2) {
      alert('Please provide at least 2 options.');
      return;
    }
    if (!formData.options.some(o => o.isCorrect)) {
      alert('Please mark one option as correct.');
      return;
    }

    try {
      const dataToSubmit = {
        ...formData,
        options: formData.options.filter(o => o.text.trim() !== '')
      };

      if (editingId) {
        await adminQuestionsService.update(editingId, dataToSubmit);
      } else {
        await adminQuestionsService.create(dataToSubmit);
      }
      setIsModalOpen(false);
      fetchData();
    } catch (e) {
      alert('Failed to save question');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this question? It will be removed from all tests!')) {
      try {
        await adminQuestionsService.delete(id);
        fetchData();
      } catch (e) {
        alert('Failed to delete question');
      }
    }
  };

  const availableTopics = topics.filter(t => t.technologyId === formData.technologyId);

  return (
    <div className="animate-fade-in" style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
            Question <span className="gradient-text">Bank</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage all multiple choice questions across all topics.</p>
        </div>
        <button className="btn-primary" onClick={() => handleOpenModal()} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Plus size={20} /> Add Question
        </button>
      </div>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--border-muted)' }}>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Question</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Technology / Topic</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Difficulty</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4}><Loader size="medium" text="Loading Questions..." /></td></tr>
            ) : questions.map((q) => (
              <tr key={q.id} style={{ borderBottom: '1px solid var(--border-muted)' }}>
                <td style={{ padding: '16px 24px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <HelpCircle size={18} className="text-indigo-400" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '400px' }}>
                    <span style={{ fontWeight: 500, lineHeight: 1.4, marginBottom: '4px' }}>
                      {q.text.length > 80 ? q.text.substring(0, 80) + '...' : q.text}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {q.options?.length || 0} Options • Correct: {q.options?.find((o: any) => o.isCorrect)?.text?.substring(0, 30) || 'None'}
                    </span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ background: 'var(--surface-2)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', width: 'fit-content' }}>
                      {q.technology?.name}
                    </span>
                    {q.topic?.name && (
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {q.topic.name}
                      </span>
                    )}
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ 
                    padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600,
                    background: q.difficulty === 'BEGINNER' ? 'rgba(16,185,129,0.1)' : q.difficulty === 'INTERMEDIATE' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
                    color: q.difficulty === 'BEGINNER' ? '#10b981' : q.difficulty === 'INTERMEDIATE' ? '#f59e0b' : '#ef4444'
                  }}>
                    {q.difficulty}
                  </span>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={() => handleOpenModal(q)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><Edit2 size={18} /></button>
                    <button onClick={() => handleDelete(q.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && typeof document !== 'undefined' && createPortal(
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000, padding: '20px' }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '800px', maxHeight: '95vh', overflowY: 'auto', padding: '32px', background: 'var(--surface-0)', border: '1px solid var(--border-muted)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{editingId ? 'Edit Question' : 'Add Question'}</h2>
              <button type="button" onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="input-group">
                <label className="input-label">Question Text</label>
                <textarea required className="input-field" value={formData.text} onChange={e => setFormData({...formData, text: e.target.value})} placeholder="What is the output of..." rows={3} />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div className="input-group">
                  <label className="input-label">Technology</label>
                  <select required className="input-field" value={formData.technologyId} onChange={e => setFormData({...formData, technologyId: e.target.value, topicId: ''})}>
                    <option value="" disabled>Select...</option>
                    {technologies.map(tech => (
                      <option key={tech.id} value={tech.id}>{tech.name}</option>
                    ))}
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Topic (Optional)</label>
                  <select className="input-field" value={formData.topicId} onChange={e => setFormData({...formData, topicId: e.target.value})}>
                    <option value="">None / General</option>
                    {availableTopics.map(topic => (
                      <option key={topic.id} value={topic.id}>{topic.name}</option>
                    ))}
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Difficulty</label>
                  <select className="input-field" value={formData.difficulty} onChange={e => setFormData({...formData, difficulty: e.target.value})}>
                    <option value="BEGINNER">Beginner</option>
                    <option value="INTERMEDIATE">Intermediate</option>
                    <option value="ADVANCED">Advanced</option>
                  </select>
                </div>
              </div>

              <div style={{ background: 'var(--surface-1)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-muted)' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={18} color="#10b981" /> Answer Options
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  Provide up to 4 options. Select the radio button to mark the correct answer.
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[0, 1, 2, 3].map((index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <input 
                        type="radio" 
                        name="correctOption" 
                        checked={formData.options[index].isCorrect}
                        onChange={() => handleCorrectChange(index)}
                        style={{ width: '18px', height: '18px', accentColor: '#6366f1', cursor: 'pointer' }}
                      />
                      <input 
                        className="input-field" 
                        style={{ flex: 1, borderColor: formData.options[index].isCorrect ? '#6366f1' : 'var(--border-muted)' }}
                        value={formData.options[index].text} 
                        onChange={e => handleOptionChange(index, e.target.value)} 
                        placeholder={`Option ${String.fromCharCode(65 + index)}`} 
                        required={index < 2} // First 2 options are required
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Explanation (Shown after test)</label>
                <textarea className="input-field" value={formData.explanation} onChange={e => setFormData({...formData, explanation: e.target.value})} placeholder="Explain why the answer is correct..." rows={2} />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '8px', width: '100%' }}>
                {editingId ? 'Update' : 'Create'} Question
              </button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
