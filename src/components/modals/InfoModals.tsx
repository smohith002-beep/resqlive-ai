import React from 'react';
import { Shield, Radio, Eye, Heart, FileText, CheckCircle2, Lock, X, ExternalLink, HelpCircle } from 'lucide-react';
import { PREPAREDNESS_GUIDES } from '../../services/storage/offlineStore';

interface InfoModalProps {
  type: 'ABOUT' | 'DATA_SOURCES' | 'ACCESSIBILITY' | 'TERMS' | 'CHECKLIST';
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ type, onClose }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: 740 }}>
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
              background: 'rgba(0, 229, 255, 0.15)',
              border: '1px solid var(--accent-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Shield size={18} color="var(--accent-cyan)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', color: '#FFFFFF', margin: 0 }}>
                {type === 'ABOUT' && 'About ResQLive AI'}
                {type === 'DATA_SOURCES' && 'Authoritative Data Feeds & Telemetry Sources'}
                {type === 'ACCESSIBILITY' && 'Accessibility Statement & Assistive Features'}
                {type === 'TERMS' && 'Terms of Use & AI Safety Compliance'}
                {type === 'CHECKLIST' && 'Disaster Preparedness & Go-Bag Checklist'}
              </h3>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                RESQLIVE AI GLOBAL PLATFORM
              </span>
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '20px', overflowY: 'auto', maxHeight: '75vh', fontSize: '0.86rem', color: '#CBD5E1', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {type === 'ABOUT' && (
            <>
              <div style={{
                background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.1) 0%, rgba(99, 102, 241, 0.1) 100%)',
                border: '1px solid var(--border-cyan)',
                borderRadius: 'var(--radius-md)',
                padding: '16px'
              }}>
                <h2 style={{ fontSize: '1.2rem', color: '#FFFFFF', margin: '0 0 6px 0', fontWeight: 800 }}>
                  ResQLive AI — Global Real-Time Emergency Intelligence Platform
                </h2>
                <p style={{ color: 'var(--accent-cyan)', fontWeight: 700, margin: '0 0 10px 0', letterSpacing: '0.1em' }}>
                  PROTECT. PREPARE. RESPOND.
                </p>
                <p style={{ margin: 0, fontSize: '0.82rem' }}>
                  ResQLive AI is an advanced global emergency intelligence and civil defense technology platform engineered to bridge real-time sensor networks, satellite thermal telemetry, computer vision damage classification, and multi-tier geospatial administration for both Indian (National) and International jurisdictions.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ background: 'rgba(15, 23, 38, 0.8)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>LEAD ARCHITECT & DEVELOPER</span>
                  <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#FFFFFF', marginTop: 4 }}>MOHITH S</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>smohith002@gmail.com</div>
                </div>

                <div style={{ background: 'rgba(15, 23, 38, 0.8)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-green)', fontWeight: 700 }}>SYSTEM VERSION & COPYRIGHT</span>
                  <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#FFFFFF', marginTop: 4 }}>Version 2026.4 Production</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>© 2026 ResQLive AI. All Rights Reserved.</div>
                </div>
              </div>
            </>
          )}

          {type === 'DATA_SOURCES' && (
            <>
              <p>
                ResQLive AI ingests and normalizes real-time live open data feeds from verified global and national meteorological and seismological services:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ background: 'rgba(15, 23, 38, 0.85)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <strong style={{ color: '#00E5FF' }}>USGS Earthquake Hazards Program</strong>
                    <span className="hud-badge badge-official">REAL-TIME API</span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Global seismic GeoJSON feeds streaming M2.5+ earthquake hypocenters, focal depths, magnitudes, and tsunami warning flags updated every 60 seconds.
                  </p>
                </div>

                <div style={{ background: 'rgba(15, 23, 38, 0.85)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <strong style={{ color: '#38BDF8' }}>Open-Meteo & WMO Meteorological Telemetry</strong>
                    <span className="hud-badge badge-official">REAL-TIME API</span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                    High-resolution weather modeling providing real-time surface wind gusts, extreme temperature thresholds, convective precipitation, and atmospheric pressure.
                  </p>
                </div>

                <div style={{ background: 'rgba(15, 23, 38, 0.85)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <strong style={{ color: '#FF9500' }}>NASA FIRMS / VIIRS Thermal Hotspot Alerts</strong>
                    <span className="hud-badge badge-official">SATELLITE DATA</span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Visible Infrared Imaging Radiometer Suite (VIIRS) satellite thermal anomaly detection for active wildfire interface zones.
                  </p>
                </div>
              </div>
            </>
          )}

          {type === 'ACCESSIBILITY' && (
            <>
              <p>
                ResQLive AI is designed in compliance with WCAG 2.1 Level AA accessibility criteria to ensure mission-critical information is available to everyone during crises:
              </p>
              <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <li><strong>Reduced Motion Compliance:</strong> Automatic suppression of 3D animations and fast transitions for users with <code>prefers-reduced-motion</code> enabled.</li>
                <li><strong>Screen Reader Optimization:</strong> Explicit ARIA landmarks, roles, and status alerts for screen readers.</li>
                <li><strong>Acoustic Emergency Beacon:</strong> Web Audio sound synthesis for non-visual acoustic localization.</li>
                <li><strong>High Contrast Typography:</strong> Mission-control dark theme with high luminance contrast ratios.</li>
              </ul>
            </>
          )}

          {type === 'TERMS' && (
            <>
              <div style={{ background: 'rgba(255, 59, 48, 0.1)', border: '1px solid var(--accent-red)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
                <strong style={{ color: 'var(--accent-red)' }}>CRITICAL LIFE SAFETY POLICY & AI COMPLIANCE:</strong>
                <p style={{ fontSize: '0.78rem', margin: '4px 0 0 0', color: '#F1F5F9' }}>
                  ResQLive AI is an intelligence augmentation and monitoring platform. Artificial Intelligence algorithms DO NOT independently issue mandatory evacuation orders, declare uninspected physical zones "Safe", or replace official National Disaster Management Authority (NDMA / FEMA / civil defense) sirens and broadcasts. In immediate life-threatening situations, dial 112 / 911 / 999 directly.
                </p>
              </div>
              <p>
                All data ingested from community observers is categorized as <code>COMMUNITY REPORT</code> until verified by an authorized district emergency operator.
              </p>
            </>
          )}

          {type === 'CHECKLIST' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {PREPAREDNESS_GUIDES.map((guide, idx) => (
                <div key={idx} style={{ background: 'rgba(15, 23, 38, 0.85)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <h4 style={{ fontSize: '0.92rem', color: '#00E5FF', margin: '0 0 8px 0' }}>
                    {guide.title}
                  </h4>
                  <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.78rem' }}>
                    {guide.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border-subtle)', background: 'rgba(9, 14, 23, 0.95)', display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={onClose} className="btn-primary" style={{ padding: '6px 16px', fontSize: '0.8rem' }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
