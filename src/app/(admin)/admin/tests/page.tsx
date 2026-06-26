'use client';

import { useEffect, useState } from 'react';
import { adminTestsService, adminTechnologiesService, adminTopicsService } from '@/services';
import { Plus, Edit2, Trash2, X, ClipboardList } from 'lucide-react';
import { createPortal } from 'react-dom';
import { Loader } from '@/components/Loader';
import type { Technology, Topic } from '@/types';

export default function AdminTestsPage() {
  const [tests, setTests] = useState<any[]>([]);
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '', description: '', technologyId: '', topicId: '', 
    durationMinutes: 30, totalQuestions: 10, passingScore: 60, isActive: true
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [testsRes, techRes, topicsRes] = await Promise.all([
        adminTestsService.getAll(),
        adminTechnologiesService.getAll(),
        adminTopicsService.getAll()
      ]);
      setTests(testsRes.data || []);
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

  const handleOpenModal = (test?: any) => {
    if (test) {
      setEditingId(test.id);
      setFormData({
        title: test.title,
        description: test.description || '',
        technologyId: test.technologyId,
        topicId: test.topicId || '',
        durationMinutes: test.durationMinutes,
        totalQuestions: test.totalQuestions,
        passingScore: test.passingScore,
        isActive: test.isActive
      });
    } else {
      setEditingId(null);
      setFormData({ 
        title: '', description: '', technologyId: technologies[0]?.id || '', topicId: '', 
        durationMinutes: 30, totalQuestions: 10, passingScore: 60, isActive: true 
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await adminTestsService.update(editingId, formData);
      } else {
        await adminTestsService.create(formData);
      }
      setIsModalOpen(false);
      fetchData();
    } catch (e) {
      alert('Failed to save test');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this test? All user attempts for this test will be lost!')) {
      try {
        await adminTestsService.delete(id);
        fetchData();
      } catch (e) {
        alert('Failed to delete test');
      }
    }
  };

  // Filter topics based on selected technology
  const availableTopics = topics.filter(t => t.technologyId === formData.technologyId);

  return (
    <div className="animate-fade-in" style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
            Manage <span className="gradient-text">Tests</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Create and configure mock interviews and quizzes.</p>
        </div>
        <button className="btn-primary" onClick={() => handleOpenModal()} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Plus size={20} /> Create Test
        </button>
      </div>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--border-muted)' }}>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Title</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Technology / Topic</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Settings</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Questions</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5}><Loader size="medium" text="Loading Tests..." /></td></tr>
            ) : tests.map((test) => (
              <tr key={test.id} style={{ borderBottom: '1px solid var(--border-muted)' }}>
                <td style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ClipboardList size={18} className="text-indigo-400" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 500 }}>{test.title}</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ background: 'var(--surface-2)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', width: 'fit-content' }}>
                      {test.technology?.name}
                    </span>
                    {test.topic?.name && (
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {test.topic.name}
                      </span>
                    )}
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span>{test.durationMinutes} mins</span>
                    <span>Pass: {test.passingScore}%</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>
                  {test._count?.testQuestions || 0} / {test.totalQuestions}
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={() => handleOpenModal(test)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><Edit2 size={18} /></button>
                    <button onClick={() => handleDelete(test.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && typeof document !== 'undefined' && createPortal(
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', padding: '32px', background: 'var(--surface-0)', border: '1px solid var(--border-muted)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{editingId ? 'Edit Test' : 'Create Test'}</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="input-group">
                <label className="input-label">Title</label>
                <input required className="input-field" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Core JavaScript Assessment" />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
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
                    <option value="">All Topics</option>
                    {availableTopics.map(topic => (
                      <option key={topic.id} value={topic.id}>{topic.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div className="input-group">
                  <label className="input-label">Duration (mins)</label>
                  <input type="number" required className="input-field" value={formData.durationMinutes} onChange={e => setFormData({...formData, durationMinutes: parseInt(e.target.value)})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Questions</label>
                  <input type="number" required className="input-field" value={formData.totalQuestions} onChange={e => setFormData({...formData, totalQuestions: parseInt(e.target.value)})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Pass Score (%)</label>
                  <input type="number" required className="input-field" value={formData.passingScore} onChange={e => setFormData({...formData, passingScore: parseInt(e.target.value)})} />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Description (Short)</label>
                <textarea className="input-field" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Brief instructions..." rows={2} />
              </div>
              
              <div className="input-group" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                <input type="checkbox" id="isActive" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} style={{ width: '16px', height: '16px' }} />
                <label htmlFor="isActive" className="input-label" style={{ marginBottom: 0 }}>Is Active (Visible to users)</label>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '16px', width: '100%' }}>
                {editingId ? 'Update' : 'Create'} Test
              </button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
