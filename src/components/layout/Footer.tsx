import React from 'react';
import { Shield, Radio, Heart, Mail, ExternalLink, Activity } from 'lucide-react';
import { ProviderHealthStatus } from '../../types';

interface FooterProps {
  onOpenInfoModal: (type: 'ABOUT' | 'DATA_SOURCES' | 'ACCESSIBILITY' | 'TERMS' | 'CHECKLIST') => void;
  healthStatuses: Record<string, ProviderHealthStatus>;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInfoModal, healthStatuses }) => {
  return (
    <footer style={{
      background: 'rgba(5, 7, 11, 0.95)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '12px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 12,
      fontSize: '0.76rem',
      color: 'var(--text-muted)',
      zIndex: 100
    }}>
      {/* Brand, Developer & Contact */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Shield size={14} color="var(--accent-cyan)" />
          <span style={{ color: '#FFFFFF', fontWeight: 700 }}>ResQLive AI</span>
          <span style={{ color: 'var(--text-muted)' }}>— Protect. Prepare. Respond.</span>
        </div>

        <span style={{ color: 'var(--border-medium)' }}>|</span>

        <div>
          <span>Developed by <strong style={{ color: '#E2E8F0' }}>MOHITH S</strong></span>
        </div>

        <span style={{ color: 'var(--border-medium)' }}>|</span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Mail size={12} color="var(--accent-cyan)" />
          <a href="mailto:smohith002@gmail.com" style={{ color: 'var(--accent-cyan)', textDecoration: 'none' }}>
            smohith002@gmail.com
          </a>
        </div>
      </div>

      {/* Real-Time Telemetry Provider Health Badges */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {Object.entries(healthStatuses).map(([key, stat]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontSize: '0.68rem' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: stat.status === 'CONNECTED' ? 'var(--accent-green)' : 'var(--accent-amber)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>{key}</span>
            <span style={{ color: 'var(--text-muted)' }}>({stat.latencyMs}ms)</span>
          </div>
        ))}
      </div>

      {/* Navigation & Safety Modals Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
        <button onClick={() => onOpenInfoModal('ABOUT')} className="btn-ghost" style={{ padding: '2px 6px', fontSize: '0.74rem' }}>
          About
        </button>
        <button onClick={() => onOpenInfoModal('DATA_SOURCES')} className="btn-ghost" style={{ padding: '2px 6px', fontSize: '0.74rem' }}>
          Data Sources
        </button>
        <button onClick={() => onOpenInfoModal('CHECKLIST')} className="btn-ghost" style={{ padding: '2px 6px', fontSize: '0.74rem' }}>
          Preparedness Checklist
        </button>
        <button onClick={() => onOpenInfoModal('ACCESSIBILITY')} className="btn-ghost" style={{ padding: '2px 6px', fontSize: '0.74rem' }}>
          Accessibility
        </button>
        <button onClick={() => onOpenInfoModal('TERMS')} className="btn-ghost" style={{ padding: '2px 6px', fontSize: '0.74rem' }}>
          Safety Terms
        </button>
        <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          © 2026 ResQLive AI
        </span>
      </div>
    </footer>
  );
};
