import React from 'react';
import { Shield, Radio, Globe, Map, Bot, AlertTriangle, Users, Hospital, FlaskConical, Settings, Globe2, Siren, ChevronDown } from 'lucide-react';
import { CountryMode, UserProfile, ProviderHealthStatus } from '../../types';
import { LanguageCode, TRANSLATIONS } from '../../services/i18n/translations';

interface HeaderProps {
  countryMode: CountryMode;
  onToggleCountryMode: (mode: CountryMode) => void;
  viewMode: '2D_GIS' | '3D_GLOBE';
  onToggleViewMode: (view: '2D_GIS' | '3D_GLOBE') => void;
  currentUser: UserProfile;
  onOpenAuthModal: () => void;
  onOpenCopilot: () => void;
  onOpenReportModal: () => void;
  onOpenSOSModal: () => void;
  onOpenFamilyModal: () => void;
  onOpenResourceModal: () => void;
  onOpenCommandCenter: () => void;
  onOpenSimulationLab: () => void;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  healthStatuses: Record<string, ProviderHealthStatus>;
}

export const Header: React.FC<HeaderProps> = ({
  countryMode,
  onToggleCountryMode,
  viewMode,
  onToggleViewMode,
  currentUser,
  onOpenAuthModal,
  onOpenCopilot,
  onOpenReportModal,
  onOpenSOSModal,
  onOpenFamilyModal,
  onOpenResourceModal,
  onOpenCommandCenter,
  onOpenSimulationLab,
  language,
  onChangeLanguage,
  healthStatuses
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const locationDisplay = countryMode === 'INDIA'
    ? (currentUser.indiaGeo ? `${currentUser.indiaGeo.locality}, ${currentUser.indiaGeo.district}` : 'Tamil Nadu, India')
    : (currentUser.intlGeo ? `${currentUser.intlGeo.locality}, ${currentUser.intlGeo.divisionLevel1Value}` : 'Los Angeles, USA');

  const isAuthority = currentUser.role.includes('AUTHORITY') || currentUser.role === 'ADMINISTRATOR' || currentUser.role === 'SUPER_ADMIN' || currentUser.role === 'EMERGENCY_OPERATOR';

  return (
    <header style={{
      background: 'rgba(7, 10, 15, 0.94)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-medium)',
      padding: '10px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      {/* Brand & Mission Tagline */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.25) 0%, rgba(2, 132, 199, 0.3) 100%)',
          border: '1.5px solid var(--accent-cyan)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-glow-cyan)'
        }}>
          <Shield size={22} color="var(--accent-cyan)" />
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '1.18rem', fontWeight: 900, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
              ResQLive AI
            </span>
            <div className="live-beacon" />
            <span className="mono" style={{ fontSize: '0.66rem', color: 'var(--accent-cyan)', letterSpacing: '0.08em' }}>
              GLOBAL LIVE
            </span>
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.04em' }}>
            {t.tagline}
          </span>
        </div>
      </div>

      {/* Center Action Toolbar: Dual World + Views + Main Tools */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        {/* Dual Primary World Switcher */}
        <div style={{
          background: 'rgba(15, 23, 38, 0.8)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-full)',
          padding: '2px',
          display: 'flex'
        }}>
          <button
            onClick={() => onToggleCountryMode('INDIA')}
            style={{
              background: countryMode === 'INDIA' ? 'rgba(0, 229, 255, 0.2)' : 'transparent',
              border: `1px solid ${countryMode === 'INDIA' ? 'var(--accent-cyan)' : 'transparent'}`,
              color: countryMode === 'INDIA' ? '#FFFFFF' : 'var(--text-secondary)',
              borderRadius: 'var(--radius-full)',
              padding: '5px 12px',
              fontSize: '0.76rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}
          >
            🇮🇳 India
          </button>
          <button
            onClick={() => onToggleCountryMode('INTERNATIONAL')}
            style={{
              background: countryMode === 'INTERNATIONAL' ? 'rgba(0, 229, 255, 0.2)' : 'transparent',
              border: `1px solid ${countryMode === 'INTERNATIONAL' ? 'var(--accent-cyan)' : 'transparent'}`,
              color: countryMode === 'INTERNATIONAL' ? '#FFFFFF' : 'var(--text-secondary)',
              borderRadius: 'var(--radius-full)',
              padding: '5px 12px',
              fontSize: '0.76rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}
          >
            🌍 International
          </button>
        </div>

        {/* 2D GIS / 3D Globe View Mode Toggle */}
        <div style={{
          background: 'rgba(15, 23, 38, 0.8)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-full)',
          padding: '2px',
          display: 'flex'
        }}>
          <button
            onClick={() => onToggleViewMode('2D_GIS')}
            style={{
              background: viewMode === '2D_GIS' ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
              color: viewMode === '2D_GIS' ? '#FFFFFF' : 'var(--text-muted)',
              border: 'none',
              borderRadius: 'var(--radius-full)',
              padding: '5px 10px',
              fontSize: '0.74rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}
          >
            <Map size={12} /> 2D Tactical GIS
          </button>
          <button
            onClick={() => onToggleViewMode('3D_GLOBE')}
            style={{
              background: viewMode === '3D_GLOBE' ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
              color: viewMode === '3D_GLOBE' ? '#FFFFFF' : 'var(--text-muted)',
              border: 'none',
              borderRadius: 'var(--radius-full)',
              padding: '5px 10px',
              fontSize: '0.74rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}
          >
            <Globe size={12} /> 3D Globe
          </button>
        </div>

        {/* Action Buttons */}
        <button onClick={onOpenReportModal} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
          <AlertTriangle size={13} color="var(--accent-amber)" /> Report
        </button>

        <button onClick={onOpenCopilot} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.78rem', border: '1px solid var(--accent-cyan)', color: 'var(--accent-cyan)' }}>
          <Bot size={14} /> AI Copilot
        </button>

        <button onClick={onOpenResourceModal} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
          <Hospital size={13} color="var(--accent-green)" /> Resources
        </button>

        <button onClick={onOpenFamilyModal} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
          <Users size={13} color="var(--accent-indigo)" /> Family
        </button>

        <button onClick={onOpenSimulationLab} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
          <FlaskConical size={13} color="#818CF8" /> Simulation
        </button>

        {isAuthority && (
          <button onClick={onOpenCommandCenter} className="btn-primary" style={{ padding: '6px 14px', fontSize: '0.78rem', background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)', color: '#FFF' }}>
            <Shield size={13} /> Command Center
          </button>
        )}
      </div>

      {/* Right Side: High-Visibility SOS + Language + User Profile Scope */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Large SOS Button */}
        <button onClick={onOpenSOSModal} className="btn-sos" style={{ padding: '8px 18px', fontSize: '0.82rem' }}>
          <Siren size={15} />
          {t.needHelpSOS}
        </button>

        {/* Language Selector */}
        <select
          value={language}
          onChange={e => onChangeLanguage(e.target.value as LanguageCode)}
          className="select-control"
          style={{ width: 'auto', padding: '6px 8px', fontSize: '0.74rem' }}
        >
          <option value="en">English (US/UK)</option>
          <option value="ta">தமிழ் (Tamil)</option>
          <option value="hi">हिन्दी (Hindi)</option>
        </select>

        {/* User / Location Jurisdiction Capsule */}
        <button
          onClick={onOpenAuthModal}
          style={{
            background: 'rgba(15, 23, 38, 0.85)',
            border: '1px solid var(--border-cyan)',
            borderRadius: 'var(--radius-full)',
            padding: '6px 14px',
            color: '#FFFFFF',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}
          title="Change Geographic Location or Operational Role"
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-cyan)' }} />
          <div style={{ textAlign: 'left' }}>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
              {locationDisplay}
            </div>
            <span style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
              Role: {currentUser.role}
            </span>
          </div>
          <ChevronDown size={12} color="var(--text-muted)" />
        </button>
      </div>
    </header>
  );
};
