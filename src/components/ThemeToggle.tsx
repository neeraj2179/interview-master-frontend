'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle({ sidebarOpen = false, className, style }: { sidebarOpen?: boolean, className?: string, style?: React.CSSProperties }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={className || "sidebar-link"}
      style={{
        width: className ? 'auto' : '100%',
        marginTop: className ? '0' : '8px',
        border: 'none',
        cursor: 'pointer',
        justifyContent: sidebarOpen ? 'flex-start' : 'center',
        background: className ? 'transparent' : 'rgba(99,102,241,0.05)',
        color: 'var(--text-secondary)',
        ...style
      }}
      title={!sidebarOpen ? 'Toggle Theme' : undefined}
    >
      <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </span>
      {sidebarOpen && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
    </button>
  );
}
