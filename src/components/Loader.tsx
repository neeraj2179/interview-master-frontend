import React from 'react';

interface LoaderProps {
  size?: 'small' | 'medium' | 'large';
  fullPage?: boolean;
  text?: string;
  className?: string;
}

export const Loader: React.FC<LoaderProps> = ({ 
  size = 'medium', 
  fullPage = false, 
  text,
  className = ''
}) => {
  const sizeMap = {
    small: { width: '24px', height: '24px', borderWidth: '2px' },
    medium: { width: '40px', height: '40px', borderWidth: '3px' },
    large: { width: '64px', height: '64px', borderWidth: '4px' },
  };

  const spinner = (
    <div 
      className={`theme-loader ${className}`} 
      style={sizeMap[size]} 
    />
  );

  const content = (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
      {spinner}
      {text && <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{text}</span>}
    </div>
  );

  if (fullPage) {
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '60vh',
        width: '100%'
      }}>
        {content}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '24px' }}>
      {content}
    </div>
  );
};
