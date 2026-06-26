'use client';

import { useEffect, useState } from 'react';
import { adminTopicsService, adminTechnologiesService } from '@/services';
import { Plus, Edit2, Trash2, X, BookOpen } from 'lucide-react';
import { createPortal } from 'react-dom';
import { Loader } from '@/components/Loader';
import type { Topic, Technology } from '@/types';

export default function AdminTopicsPage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '', slug: '', description: '', content: '', technologyId: '', isActive: true, sortOrder: 0
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [topicsRes, techRes] = await Promise.all([
        adminTopicsService.getAll(),
        adminTechnologiesService.getAll()
      ]);
      setTopics(topicsRes.data || []);
      setTechnologies(techRes.data || []);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = (topic?: Topic) => {
    if (topic) {
      setEditingId(topic.id);
      setFormData({
        name: topic.name,
        slug: topic.slug,
        description: topic.description || '',
        content: (topic as any).content || '',
        technologyId: topic.technologyId,
        isActive: topic.isActive,
        sortOrder: topic.sortOrder
      });
    } else {
      setEditingId(null);
      setFormData({ name: '', slug: '', description: '', content: '', technologyId: technologies[0]?.id || '', isActive: true, sortOrder: 0 });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await adminTopicsService.update(editingId, formData);
      } else {
        await adminTopicsService.create(formData);
      }
      setIsModalOpen(false);
      fetchData();
    } catch (e) {
      alert('Failed to save topic');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this topic? This will delete all related questions!')) {
      try {
        await adminTopicsService.delete(id);
        fetchData();
      } catch (e) {
        alert('Failed to delete topic');
      }
    }
  };

  return (
    <div className="animate-fade-in" style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
            Manage <span className="gradient-text">Topics</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Add, edit, or remove study topics manually.</p>
        </div>
        <button className="btn-primary" onClick={() => handleOpenModal()} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Plus size={20} /> Add Topic
        </button>
      </div>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--border-muted)' }}>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Name</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Technology</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Status</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Questions</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5}><Loader size="medium" text="Loading Topics..." /></td></tr>
            ) : topics.map((topic) => (
              <tr key={topic.id} style={{ borderBottom: '1px solid var(--border-muted)' }}>
                <td style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <BookOpen size={18} className="text-indigo-400" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 500 }}>{topic.name}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{topic.slug}</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ background: 'var(--surface-2)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.875rem' }}>
                    {topic.technology?.name}
                  </span>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ 
                    padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600,
                    background: topic.isActive ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                    color: topic.isActive ? '#10b981' : '#ef4444'
                  }}>
                    {topic.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>{topic._count?.questions || 0}</td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={() => handleOpenModal(topic)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><Edit2 size={18} /></button>
                    <button onClick={() => handleDelete(topic.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && typeof document !== 'undefined' && createPortal(
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', padding: '32px', background: 'var(--surface-0)', border: '1px solid var(--border-muted)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{editingId ? 'Edit Topic' : 'Add Topic'}</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="input-group">
                  <label className="input-label">Name</label>
                  <input required className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Optionals" />
                </div>
                <div className="input-group">
                  <label className="input-label">Slug</label>
                  <input required className="input-field" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} placeholder="e.g. optionals" />
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="input-group">
                  <label className="input-label">Technology</label>
                  <select required className="input-field" value={formData.technologyId} onChange={e => setFormData({...formData, technologyId: e.target.value})}>
                    <option value="" disabled>Select a technology...</option>
                    {technologies.map(tech => (
                      <option key={tech.id} value={tech.id}>{tech.name}</option>
                    ))}
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Sort Order</label>
                  <input type="number" required className="input-field" value={formData.sortOrder} onChange={e => setFormData({...formData, sortOrder: parseInt(e.target.value)})} />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Description (Short)</label>
                <textarea className="input-field" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Brief description..." rows={2} />
              </div>

              <div className="input-group">
                <label className="input-label">Study Guide Content (Markdown)</label>
                <textarea className="input-field" value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} placeholder="# Study Guide&#10;Write your markdown content here..." rows={12} style={{ fontFamily: 'monospace' }} />
              </div>
              
              <div className="input-group" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                <input type="checkbox" id="isActive" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} style={{ width: '16px', height: '16px' }} />
                <label htmlFor="isActive" className="input-label" style={{ marginBottom: 0 }}>Is Active</label>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '16px', width: '100%' }}>
                {editingId ? 'Update' : 'Create'} Topic
              </button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
