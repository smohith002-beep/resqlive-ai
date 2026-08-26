import React, { useState, useMemo } from 'react';
import { LiveDisasterEvent, EmergencyResource, CitizenIncidentReport, UserProfile, RiskAssessment } from '../../types';
import { TacticalMap } from '../map/TacticalMap';
import { ThreeGlobe } from '../globe/ThreeGlobe';
import { ResQLiveCopilot } from '../copilot/ResQLiveCopilot';
import { AICopilotService } from '../../services/ai/copilotService';
import { Radio, AlertTriangle, Shield, MapPin, Hospital, Clock, Activity, Flame, Waves, Wind, Layers, ChevronRight, Zap } from 'lucide-react';

interface MainDashboardProps {
  events: LiveDisasterEvent[];
  resources: EmergencyResource[];
  reports: CitizenIncidentReport[];
  currentUser: UserProfile;
  viewMode: '2D_GIS' | '3D_GLOBE';
  onSelectEvent: (event: LiveDisasterEvent) => void;
  onOpenReportModal: () => void;
  onOpenSOSModal: () => void;
  onOpenResourceModal: () => void;
  onOpenCopilotModal: () => void;
}

export const MainDashboard: React.FC<MainDashboardProps> = ({
  events,
  resources,
  reports,
  currentUser,
  viewMode,
  onSelectEvent,
  onOpenReportModal,
  onOpenSOSModal,
  onOpenResourceModal,
  onOpenCopilotModal
}) => {
  const [selectedEvent, setSelectedEvent] = useState<LiveDisasterEvent | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  // Compute active coordinates
  const userLat = currentUser.mode === 'INDIA'
    ? (currentUser.indiaGeo?.district === 'Chennai' ? 13.0827 : 11.0168)
    : (currentUser.intlGeo?.divisionLevel1Value === 'California' ? 34.0522 : 51.5074);

  const userLng = currentUser.mode === 'INDIA'
    ? (currentUser.indiaGeo?.district === 'Chennai' ? 80.2707 : 76.9558)
    : (currentUser.intlGeo?.divisionLevel1Value === 'California' ? -118.2437 : -0.1278);

  const userLocationName = currentUser.mode === 'INDIA'
    ? (currentUser.indiaGeo ? `${currentUser.indiaGeo.locality}, ${currentUser.indiaGeo.district}` : 'Tamil Nadu, India')
    : (currentUser.intlGeo ? `${currentUser.intlGeo.locality}, ${currentUser.intlGeo.divisionLevel1Value}` : 'Los Angeles, USA');

  // Compute Transparent Risk Assessment
  const riskAssessment: RiskAssessment = useMemo(() => {
    return AICopilotService.computeRiskAssessment(userLat, userLng, events, reports);
  }, [userLat, userLng, events, reports]);

  // Filtered Events
  const filteredEvents = useMemo(() => {
    if (categoryFilter === 'ALL') return events;
    return events.filter(e => e.category === categoryFilter);
  }, [events, categoryFilter]);

  const handleEventClick = (event: LiveDisasterEvent) => {
    setSelectedEvent(event);
    onSelectEvent(event);
  };

  return (
    <div className="mission-grid">
      {/* LEFT COLUMN: RISK ENGINE & LIVE INCIDENT FEED */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto', paddingRight: 4 }}>
        {/* Transparent Risk Score Card */}
        <div className="glass-panel" style={{ padding: '16px', border: `1px solid ${riskAssessment.score > 60 ? 'var(--border-red)' : 'var(--border-cyan)'}` }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Zap size={15} color={riskAssessment.score > 60 ? 'var(--accent-red)' : 'var(--accent-cyan)'} />
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontWeight: 700 }}>
                RISK INTELLIGENCE ENGINE
              </span>
            </div>
            <span style={{
              fontSize: '0.68rem',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: 'var(--radius-full)',
              background: riskAssessment.score > 60 ? 'rgba(255, 59, 48, 0.2)' : 'rgba(0, 229, 255, 0.15)',
              color: riskAssessment.score > 60 ? 'var(--accent-red)' : 'var(--accent-cyan)',
              border: `1px solid ${riskAssessment.score > 60 ? 'var(--border-red)' : 'var(--border-cyan)'}`
            }}>
              {riskAssessment.tier} RISK
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
            <span className="mono" style={{ fontSize: '2.2rem', fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.04em' }}>
              {riskAssessment.score}
            </span>
            <span className="mono" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/ 100 INDEX</span>
          </div>

          {/* Transparent Factors Breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
            {riskAssessment.factors.map((factor, i) => (
              <div key={i} style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>+{factor.weight}pt</span>
                <span>{factor.detail}</span>
              </div>
            ))}
          </div>

          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-subtle)', paddingTop: 6 }}>
            📍 Evaluated for: <strong>{userLocationName}</strong>
          </div>
        </div>

        {/* Live Incident Stream & Category Filter */}
        <div className="glass-panel" style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', minHeight: 380 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="live-beacon" />
              <span className="mono" style={{ fontSize: '0.78rem', color: '#FFFFFF', fontWeight: 700 }}>
                ACTIVE CRISIS TELEMETRY ({filteredEvents.length})
              </span>
            </div>
            <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              POLLING: 60s
            </span>
          </div>

          {/* Category Filter Chips */}
          <div style={{ display: 'flex', gap: 4, overflowX: 'auto', paddingBottom: 8, marginBottom: 8 }}>
            {['ALL', 'EARTHQUAKE', 'CYCLONE', 'WILDFIRE', 'FLOOD'].map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                style={{
                  background: categoryFilter === cat ? 'rgba(0, 229, 255, 0.15)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${categoryFilter === cat ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                  color: categoryFilter === cat ? 'var(--accent-cyan)' : 'var(--text-muted)',
                  borderRadius: 'var(--radius-full)',
                  padding: '3px 8px',
                  fontSize: '0.68rem',
                  fontFamily: 'var(--font-mono)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Event Cards Scroll List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto', flex: 1, maxHeight: 420 }}>
            {filteredEvents.map(ev => {
              const isCrit = ev.severity === 'CRITICAL';
              const isHigh = ev.severity === 'HIGH';
              return (
                <div
                  key={ev.id}
                  onClick={() => handleEventClick(ev)}
                  style={{
                    background: selectedEvent?.id === ev.id ? 'rgba(0, 229, 255, 0.12)' : 'rgba(15, 23, 38, 0.7)',
                    border: `1px solid ${selectedEvent?.id === ev.id ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                    borderRadius: 'var(--radius-md)',
                    padding: '10px 12px',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span className={`hud-badge ${isCrit ? 'badge-critical' : isHigh ? 'badge-high' : 'badge-official'}`} style={{ fontSize: '0.62rem', padding: '1px 6px' }}>
                      {ev.category} • {ev.severity}
                    </span>
                    <span className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>
                      {new Date(ev.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '0.84rem', color: '#FFFFFF', margin: '2px 0 4px 0', lineHeight: 1.3 }}>
                    {ev.title}
                  </h4>

                  <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.35, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {ev.summary}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6, fontSize: '0.66rem', color: 'var(--text-muted)', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 4 }}>
                    <span>Source: <strong>{ev.source.split(' ')[0]}</strong></span>
                    <span className="mono" style={{ color: 'var(--accent-cyan)' }}>Radius: {ev.affectedRadiusKm}km</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CENTER COLUMN: 2D GIS MAP OR 3D GLOBE STAGE */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
        <div className="glass-panel" style={{ flex: 1, overflow: 'hidden', padding: 0, position: 'relative' }}>
          {viewMode === '2D_GIS' ? (
            <TacticalMap
              events={events}
              resources={resources}
              reports={reports}
              center={[userLat, userLng]}
              zoom={7}
              onSelectEvent={handleEventClick}
              onSelectResource={() => onOpenResourceModal()}
            />
          ) : (
            <ThreeGlobe
              events={events}
              onSelectEvent={handleEventClick}
              selectedEvent={selectedEvent}
            />
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: AI COPILOT & VERIFIED RESOURCES */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto' }}>
        {/* ResQLive AI Copilot Container */}
        <div style={{ height: 420 }}>
          <ResQLiveCopilot
            liveEvents={events}
            resources={resources}
            userLocationName={userLocationName}
            userCoords={{ lat: userLat, lng: userLng }}
          />
        </div>

        {/* Nearest Verified Facilities Quick Card */}
        <div className="glass-panel" style={{ padding: '14px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Hospital size={15} color="var(--accent-green)" />
              <span className="mono" style={{ fontSize: '0.74rem', color: '#FFFFFF', fontWeight: 700 }}>
                NEARBY VERIFIED CAPACITY
              </span>
            </div>
            <button onClick={onOpenResourceModal} className="btn-ghost" style={{ fontSize: '0.7rem', padding: '2px 6px', color: 'var(--accent-cyan)' }}>
              View All →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {resources.slice(0, 2).map(res => (
              <div key={res.id} style={{ background: 'rgba(15, 23, 38, 0.7)', borderRadius: 'var(--radius-sm)', padding: '8px 10px', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFFFFF' }}>{res.name}</span>
                  <span style={{ fontSize: '0.68rem', color: 'var(--accent-green)', fontWeight: 700 }}>{res.operationalStatus}</span>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Capacity: {res.capacityAvailable} / {res.capacityTotal} Beds Available • ☎ {res.phone}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Community Reports Mini-Ticker */}
        <div className="glass-panel" style={{ padding: '14px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontWeight: 700 }}>
              COMMUNITY REPORTS ({reports.length})
            </span>
            <button onClick={onOpenReportModal} className="btn-ghost" style={{ fontSize: '0.7rem', padding: '2px 6px', color: 'var(--accent-amber)' }}>
              + Report
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {reports.slice(0, 2).map(rep => (
              <div key={rep.id} style={{ fontSize: '0.74rem', color: '#CBD5E1', borderLeft: '2px solid #EAB308', paddingLeft: 8 }}>
                <strong>{rep.category}</strong>: {rep.description.slice(0, 60)}...
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
