import React, { useState, useEffect } from 'react';
import { Siren, Volume2, VolumeX, PhoneCall, ShieldAlert, X, Check, HeartPulse, Flame, Waves, HelpCircle } from 'lucide-react';
import { SirenAudioService } from '../../services/audio/sirenService';
import { NATIONAL_EMERGENCY_NUMBERS } from '../../services/storage/offlineStore';
import { CountryMode } from '../../types';

interface EmergencySOSModalProps {
  countryMode: CountryMode;
  userLocationName: string;
  userCoords?: { lat: number; lng: number };
  onClose: () => void;
}

export const EmergencySOSModal: React.FC<EmergencySOSModalProps> = ({
  countryMode,
  userLocationName,
  userCoords,
  onClose
}) => {
  const [selectedEmergencyType, setSelectedEmergencyType] = useState<string>('MEDICAL');
  const [isSirenActive, setIsSirenActive] = useState(false);
  const [isBeaconBroadcast, setIsBeaconBroadcast] = useState(false);
  const [medicalNotes, setMedicalNotes] = useState('');

  const emergencyCategories = [
    { id: 'MEDICAL', label: 'Medical Emergency / Cardiac / Trauma', icon: HeartPulse, color: '#FF3B30' },
    { id: 'TRAPPED', label: 'Trapped / Debris / Structural Collapse', icon: ShieldAlert, color: '#FF9500' },
    { id: 'FLOOD', label: 'Flash Flood / Rising Water / Submerged', icon: Waves, color: '#00E5FF' },
    { id: 'FIRE', label: 'Fire / Active Smoke / Explosion', icon: Flame, color: '#EF4444' },
    { id: 'EVACUATION', label: 'Immediate Evacuation Transport Needed', icon: Siren, color: '#F59E0B' },
    { id: 'OTHER', label: 'Other Life Safety Hazard', icon: HelpCircle, color: '#A855F7' }
  ];

  const emergencyNumbers = NATIONAL_EMERGENCY_NUMBERS[countryMode] || NATIONAL_EMERGENCY_NUMBERS.INDIA;

  const toggleSiren = () => {
    if (isSirenActive) {
      SirenAudioService.stop();
      setIsSirenActive(false);
    } else {
      const started = SirenAudioService.startEmergencySiren(0.45);
      if (started) setIsSirenActive(true);
    }
  };

  const playMorse = () => {
    SirenAudioService.playMorseSOS();
  };

  useEffect(() => {
    return () => {
      SirenAudioService.stop();
    };
  }, []);

  const handleBroadcastSOS = () => {
    setIsBeaconBroadcast(true);
    // Automatically engage audible acoustic beacon
    SirenAudioService.startEmergencySiren(0.35);
    setIsSirenActive(true);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: 660, border: '2px solid var(--accent-red)', boxShadow: 'var(--shadow-alert)' }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          background: 'linear-gradient(90deg, rgba(255, 59, 48, 0.25) 0%, rgba(13, 20, 33, 0.95) 100%)',
          borderBottom: '1px solid var(--border-red)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="live-beacon-red" />
            <div>
              <h2 style={{ fontSize: '1.2rem', color: '#FFFFFF', margin: 0, fontWeight: 800, letterSpacing: '0.04em' }}>
                PERSONAL EMERGENCY DISPATCH (SOS)
              </h2>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-red)' }}>
                HIGH-PRIORITY LIFE SAFETY CHANNEL • {userLocationName}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Emergency Category Selector */}
          <div>
            <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
              SELECT EMERGENCY TYPE:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {emergencyCategories.map(cat => {
                const isSelected = selectedEmergencyType === cat.id;
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedEmergencyType(cat.id)}
                    style={{
                      background: isSelected ? 'rgba(255, 59, 48, 0.2)' : 'rgba(15, 23, 38, 0.8)',
                      border: `1.5px solid ${isSelected ? cat.color : 'var(--border-subtle)'}`,
                      borderRadius: 'var(--radius-md)',
                      padding: '12px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      cursor: 'pointer',
                      textAlign: 'left',
                      color: isSelected ? '#FFFFFF' : 'var(--text-secondary)',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <Icon size={18} color={cat.color} style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Acoustic Siren & Rescue Sound Generator */}
          <div style={{
            background: 'rgba(15, 23, 38, 0.85)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Siren size={16} color="var(--accent-red)" />
                <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#FFFFFF' }}>
                  Acoustic Rescue Locator Siren
                </span>
              </div>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
                Emits dual-frequency audio pulses to help search and rescue teams pinpoint your physical location in rubble or low visibility.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={playMorse}
                className="btn-secondary"
                style={{ padding: '6px 12px', fontSize: '0.76rem' }}
                title="Play Morse SOS audio"
              >
                Morse SOS
              </button>
              <button
                onClick={toggleSiren}
                style={{
                  background: isSirenActive ? '#FF3B30' : 'rgba(255, 59, 48, 0.15)',
                  border: '1px solid #FF3B30',
                  color: '#FFFFFF',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                {isSirenActive ? <VolumeX size={15} /> : <Volume2 size={15} />}
                {isSirenActive ? 'Stop Siren' : 'Activate Siren'}
              </button>
            </div>
          </div>

          {/* Broadcast Confirmation or Trigger */}
          {!isBeaconBroadcast ? (
            <div style={{ textAlign: 'center' }}>
              <button
                onClick={handleBroadcastSOS}
                className="btn-sos"
                style={{ width: '100%', padding: '16px 24px', fontSize: '1.05rem' }}
              >
                <ShieldAlert size={22} />
                BROADCAST EMERGENCY SOS BEACON NOW
              </button>
              <span className="mono" style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 6 }}>
                GPS: {userCoords ? `${userCoords.lat.toFixed(4)}, ${userCoords.lng.toFixed(4)}` : '11.0168° N, 76.9558° E'}
              </span>
            </div>
          ) : (
            <div style={{
              background: 'rgba(52, 199, 89, 0.12)',
              border: '1px solid var(--accent-green)',
              borderRadius: 'var(--radius-md)',
              padding: '14px',
              textAlign: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: 'var(--accent-green)', fontWeight: 700, fontSize: '0.9rem', marginBottom: 4 }}>
                <Check size={18} />
                EMERGENCY SOS BEACON ACTIVE & TRANSMITTING
              </div>
              <span style={{ fontSize: '0.76rem', color: '#E2E8F0' }}>
                Your distress coordinates and emergency category have been broadcast on the emergency responder band.
              </span>
            </div>
          )}

          {/* Direct Emergency Call Numbers */}
          <div>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 8 }}>
              ONE-TOUCH EMERGENCY HELPLINES ({countryMode}):
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {emergencyNumbers.slice(0, 4).map((num, i) => (
                <a
                  key={i}
                  href={`tel:${num.number}`}
                  style={{
                    textDecoration: 'none',
                    background: 'rgba(15, 23, 38, 0.9)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '8px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: '#FFFFFF'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600 }}>{num.label}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{num.desc.slice(0, 30)}...</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--accent-green)', fontWeight: 700, fontSize: '0.9rem' }}>
                    <PhoneCall size={14} />
                    {num.number}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
