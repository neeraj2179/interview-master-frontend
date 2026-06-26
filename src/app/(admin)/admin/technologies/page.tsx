'use client';

import { useEffect, useState } from 'react';
import { adminTechnologiesService } from '@/services';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { Loader } from '@/components/Loader';
import type { Technology } from '@/types';

export default function AdminTechnologiesPage() {
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '', slug: '', description: '', icon: '', color: '', isActive: true, sortOrder: 0
  });

  const fetchTechnologies = async () => {
    setLoading(true);
    try {
      const res = await adminTechnologiesService.getAll();
      setTechnologies(res.data || []);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTechnologies();
  }, []);

  const handleOpenModal = (tech?: Technology) => {
    if (tech) {
      setEditingId(tech.id);
      setFormData({
        name: tech.name,
        slug: tech.slug,
        description: tech.description || '',
        icon: tech.icon || '',
        color: tech.color || '',
        isActive: tech.isActive,
        sortOrder: tech.sortOrder
      });
    } else {
      setEditingId(null);
      setFormData({ name: '', slug: '', description: '', icon: '', color: '', isActive: true, sortOrder: 0 });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await adminTechnologiesService.update(editingId, formData);
      } else {
        await adminTechnologiesService.create(formData);
      }
      setIsModalOpen(false);
      fetchTechnologies();
    } catch (e) {
      alert('Failed to save technology');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this technology? This will delete all related topics and questions!')) {
      try {
        await adminTechnologiesService.delete(id);
        fetchTechnologies();
      } catch (e) {
        alert('Failed to delete technology');
      }
    }
  };

  return (
    <div className="animate-fade-in" style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
            Manage <span className="gradient-text">Technologies</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Add, edit, or remove technologies manually.</p>
        </div>
        <button className="btn-primary" onClick={() => handleOpenModal()} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Plus size={20} /> Add Technology
        </button>
      </div>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--border-muted)' }}>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Name</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Slug</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Status</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Sort Order</th>
              <th style={{ padding: '16px 24px', fontWeight: 600 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5}><Loader size="medium" text="Loading Technologies..." /></td></tr>
            ) : technologies.map((tech) => (
              <tr key={tech.id} style={{ borderBottom: '1px solid var(--border-muted)' }}>
                <td style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: tech.color || 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className={tech.icon || 'devicon-javascript-plain'} style={{ color: 'white', fontSize: '18px' }} />
                  </div>
                  <span style={{ fontWeight: 500 }}>{tech.name}</span>
                </td>
                <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>{tech.slug}</td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ 
                    padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600,
                    background: tech.isActive ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                    color: tech.isActive ? '#10b981' : '#ef4444'
                  }}>
                    {tech.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>{tech.sortOrder}</td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={() => handleOpenModal(tech)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><Edit2 size={18} /></button>
                    <button onClick={() => handleDelete(tech.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && typeof document !== 'undefined' && createPortal(
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '500px', padding: '32px', background: 'var(--surface-0)', border: '1px solid var(--border-muted)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{editingId ? 'Edit Technology' : 'Add Technology'}</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="input-group">
                <label className="input-label">Name</label>
                <input required className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. React" />
              </div>
              <div className="input-group">
                <label className="input-label">Slug</label>
                <input required className="input-field" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} placeholder="e.g. react" />
              </div>
              <div className="input-group">
                <label className="input-label">Description</label>
                <textarea className="input-field" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Brief description..." rows={3} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="input-group">
                  <label className="input-label">Icon Class (Devicon)</label>
                  <input className="input-field" value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} placeholder="devicon-react-original" />
                </div>
                <div className="input-group">
                  <label className="input-label">Brand Color</label>
                  <input type="color" className="input-field" value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} style={{ height: '42px', padding: '4px' }} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="input-group">
                  <label className="input-label">Sort Order</label>
                  <input type="number" required className="input-field" value={formData.sortOrder} onChange={e => setFormData({...formData, sortOrder: parseInt(e.target.value)})} />
                </div>
                <div className="input-group" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px', paddingTop: '32px' }}>
                  <input type="checkbox" id="isActive" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} style={{ width: '16px', height: '16px' }} />
                  <label htmlFor="isActive" className="input-label" style={{ marginBottom: 0 }}>Is Active</label>
                </div>
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '16px', width: '100%' }}>
                {editingId ? 'Update' : 'Create'} Technology
              </button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
