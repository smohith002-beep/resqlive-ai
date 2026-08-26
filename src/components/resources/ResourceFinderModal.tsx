import React, { useState } from 'react';
import { Hospital, Home, Utensils, Shield, Phone, MapPin, CheckCircle, Search, Filter, X } from 'lucide-react';
import { EmergencyResource } from '../../types';

interface ResourceFinderModalProps {
  resources: EmergencyResource[];
  userLocationName: string;
  onClose: () => void;
  onFocusOnMap?: (resource: EmergencyResource) => void;
}

export const ResourceFinderModal: React.FC<ResourceFinderModalProps> = ({
  resources,
  userLocationName,
  onClose,
  onFocusOnMap
}) => {
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = resources.filter(res => {
    if (filterType !== 'ALL' && res.type !== filterType) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        res.name.toLowerCase().includes(q) ||
        res.address.toLowerCase().includes(q) ||
        res.specialAmenities.some(a => a.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: 780 }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(9, 14, 23, 0.95)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: 'var(--radius-md)',
              background: 'rgba(52, 199, 89, 0.15)',
              border: '1px solid var(--accent-green)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Hospital size={18} color="var(--accent-green)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', color: '#FFFFFF', margin: 0 }}>
                Verified Emergency Resource Directory
              </h3>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                OFFICIAL REGISTRY • LIVE OCCUPANCY & CAPACITY TELEMETRY
              </span>
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', background: 'rgba(10, 16, 28, 0.6)' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: 10, top: 11 }} />
            <input
              type="text"
              placeholder="Search hospitals, shelters, oxygen, wheelchair..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="input-control"
              style={{ paddingLeft: 30, fontSize: '0.82rem' }}
            />
          </div>

          <div style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
            {['ALL', 'HOSPITAL', 'SHELTER', 'RELIEF_CAMP'].map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className="btn-ghost"
                style={{
                  fontSize: '0.74rem',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  background: filterType === type ? 'rgba(0, 229, 255, 0.15)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${filterType === type ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                  color: filterType === type ? 'var(--accent-cyan)' : 'var(--text-secondary)'
                }}
              >
                {type === 'ALL' ? 'All Types' : type.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Resource Cards List */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 12, maxHeight: '60vh', overflowY: 'auto' }}>
          {filteredResources.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
              No verified facilities match your search criteria.
            </div>
          ) : (
            filteredResources.map(res => {
              const capPct = Math.round((res.capacityAvailable / res.capacityTotal) * 100);
              const isHosp = res.type === 'HOSPITAL';

              return (
                <div
                  key={res.id}
                  style={{
                    background: 'rgba(15, 23, 38, 0.85)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '14px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFFFFF' }}>{res.name}</span>
                        <span className="hud-badge badge-verified" style={{ fontSize: '0.65rem' }}>
                          {res.type}
                        </span>
                        {res.distanceKm !== undefined && (
                          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)' }}>
                            📍 {res.distanceKm} km away
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                        {res.address}
                      </p>
                    </div>

                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <span style={{
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-full)',
                        background: res.operationalStatus === 'OPEN' ? 'rgba(52, 199, 89, 0.15)' : 'rgba(255, 149, 0, 0.15)',
                        color: res.operationalStatus === 'OPEN' ? 'var(--accent-green)' : 'var(--accent-amber)',
                        border: `1px solid ${res.operationalStatus === 'OPEN' ? 'var(--accent-green)' : 'var(--accent-amber)'}`
                      }}>
                        STATUS: {res.operationalStatus}
                      </span>
                    </div>
                  </div>

                  {/* Capacity Bar */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                      <span>AVAILABLE CAPACITY: <strong>{res.capacityAvailable} / {res.capacityTotal} BEDS/COTS</strong></span>
                      <span>{capPct}% Available</span>
                    </div>
                    <div style={{ width: '100%', height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ width: `${capPct}%`, height: '100%', background: capPct > 25 ? 'var(--accent-green)' : 'var(--accent-red)' }} />
                    </div>
                  </div>

                  {/* Amenities Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {res.specialAmenities.map((amenity, i) => (
                      <span key={i} style={{
                        fontSize: '0.68rem',
                        background: 'rgba(0, 229, 255, 0.06)',
                        border: '1px solid rgba(0, 229, 255, 0.2)',
                        color: '#E2E8F0',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-sm)'
                      }}>
                        ✓ {amenity}
                      </span>
                    ))}
                  </div>

                  {/* Verification Info & Action */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: 8,
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)'
                  }}>
                    <span>Verified by: <strong>{res.verifiedBy}</strong></span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <a href={`tel:${res.phone}`} className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.74rem' }}>
                        <Phone size={12} /> Call Dispatch ({res.phone})
                      </a>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
