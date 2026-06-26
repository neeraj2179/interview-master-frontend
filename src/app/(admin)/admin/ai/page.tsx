'use client';

import { useState } from 'react';
import { Send, Bot, User, DatabaseZap } from 'lucide-react';
import { apiClient } from '@/services/api-client';
import { Loader } from '@/components/Loader';

interface Message {
  role: 'user' | 'bot';
  content: string;
}

export default function AdminAIPage() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'bot', 
      content: 'Hello! I am your AI Content Assistant. Give me a command like: "Add the technology Docker, create a topic Containers vs VMs, and add 5 questions."'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await apiClient.post('/admin/chat', { prompt: userMsg });
      const data = response.data.data;
      setMessages(prev => [...prev, { 
        role: 'bot', 
        content: `✅ Success! \n\n${data.message}` 
      }]);
    } catch (error: any) {
      setMessages(prev => [...prev, { 
        role: 'bot', 
        content: `❌ Error: ${error.response?.data?.message || error.message}` 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <DatabaseZap className="text-indigo-400" size={32} />
          Content Generation AI
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Automate database insertion using natural language commands.
        </p>
      </div>

      <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: '500px', maxHeight: '70vh' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ 
              display: 'flex', 
              gap: '16px', 
              alignItems: 'flex-start',
              flexDirection: msg.role === 'user' ? 'row-reverse' : 'row'
            }}>
              <div style={{ 
                width: '40px', height: '40px', borderRadius: '50%', 
                background: msg.role === 'bot' ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                {msg.role === 'bot' ? <Bot size={20} className="text-indigo-400" /> : <User size={20} />}
              </div>
              <div style={{
                background: msg.role === 'bot' ? 'var(--surface-1)' : '#6366f1',
                padding: '16px', borderRadius: '16px', maxWidth: '80%',
                border: msg.role === 'bot' ? '1px solid var(--border-muted)' : 'none',
                whiteSpace: 'pre-wrap', lineHeight: '1.6'
              }}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
               <div style={{ 
                width: '40px', height: '40px', borderRadius: '50%', 
                background: 'rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Bot size={20} className="text-indigo-400" />
              </div>
              <div style={{ background: 'var(--surface-1)', padding: '16px', borderRadius: '16px', border: '1px solid var(--border-muted)', display: 'flex', alignItems: 'center' }}>
                <Loader size="small" />
              </div>
            </div>
          )}
        </div>

        <div style={{ padding: '20px', borderTop: '1px solid var(--border-muted)', background: 'rgba(0,0,0,0.2)' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="e.g. Generate a guide and 5 questions for Python Decorators..."
              className="input-field"
              style={{ flex: 1, padding: '16px', fontSize: '1rem' }}
              disabled={isLoading}
            />
            <button 
              onClick={handleSend}
              className="btn-primary"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}
              disabled={isLoading || !input.trim()}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
