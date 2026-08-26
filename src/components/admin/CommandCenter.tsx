import React, { useState } from 'react';
import { Shield, Users, Radio, AlertTriangle, Package, CheckSquare, Truck, ArrowRight, X, Plus, Filter, Send } from 'lucide-react';
import { UserProfile, LiveDisasterEvent, CitizenIncidentReport, ResponseTeam, ResourceInventory } from '../../types';

interface CommandCenterProps {
  currentUser: UserProfile;
  liveEvents: LiveDisasterEvent[];
  citizenReports: CitizenIncidentReport[];
  onClose: () => void;
  onUpdateReportStatus: (reportId: string, newStatus: CitizenIncidentReport['status']) => void;
  onBroadcastAlert: (event: Partial<LiveDisasterEvent>) => void;
}

export const CommandCenter: React.FC<CommandCenterProps> = ({
  currentUser,
  liveEvents,
  citizenReports,
  onClose,
  onUpdateReportStatus,
  onBroadcastAlert
}) => {
  const [activeTab, setActiveTab] = useState<'TRIAGE' | 'TEAMS' | 'INVENTORY' | 'BROADCAST'>('TRIAGE');

  // Response Teams Mock State
  const [responseTeams, setResponseTeams] = useState<ResponseTeam[]>([
    {
      id: 'team-01',
      name: 'NDRF 04 Battalion — Quick Response Bravo',
      unitType: 'SEARCH_AND_RESCUE',
      status: 'ON_SCENE',
      personnelCount: 18,
      assignedIncidentId: 'rep-01',
      jurisdiction: 'Tamil Nadu (Coimbatore / Nilgiris Sector)',
      contactFreq: 'VHF Ch 14 / 156.7 MHz',
      equipment: ['Inflatable Motorized Rafts', 'Hydraulic Spreaders', 'Thermal Cameras', 'Satellite Comms']
    },
    {
      id: 'team-02',
      name: 'State Disaster Response Force (SDRF) Unit 2',
      unitType: 'BOAT_EVACUATION',
      status: 'ASSIGNED',
      personnelCount: 12,
      jurisdiction: 'Coimbatore District Lowlands',
      contactFreq: 'VHF Ch 08',
      equipment: ['Flood Rescue Boats', 'Life Jackets (x50)', 'Submersible Pumps']
    },
    {
      id: 'team-03',
      name: 'Emergency Medical Triage Alpha',
      unitType: 'MEDICAL_TRIAGE',
      status: 'AVAILABLE',
      personnelCount: 8,
      jurisdiction: 'Coimbatore Medical Hub',
      contactFreq: 'VHF Ch 04',
      equipment: ['Mobile Trauma Kits', 'Defibrillators', 'Oxygen Cylinders', 'Stretcher Units']
    }
  ]);

  // Inventory Mock State
  const [inventoryList, setInventoryList] = useState<ResourceInventory[]>([
    { id: 'inv-01', item: 'Purified Drinking Water Rations (20L Packs)', category: 'WATER_LITRES', totalStock: 5000, allocated: 1800, available: 3200, unit: 'packs', warehouseLocation: 'Coimbatore Civil Supplies Depot' },
    { id: 'inv-02', item: 'Emergency Dry Food Ration Kits (72-Hour)', category: 'FOOD_RATIONS', totalStock: 8000, allocated: 2400, available: 5600, unit: 'kits', warehouseLocation: 'District Logistics Hub' },
    { id: 'inv-03', item: 'Mobile High-Output Diesel Generators (15kVA)', category: 'POWER_GENERATORS', totalStock: 45, allocated: 28, available: 17, unit: 'units', warehouseLocation: 'TANGEDCO Emergency Yard' },
    { id: 'inv-04', item: 'Heavy-Duty Inflatable Rescue Boats with Outboard', category: 'RESCUE_BOATS', totalStock: 25, allocated: 14, available: 11, unit: 'boats', warehouseLocation: 'Fire & Rescue Services HQ' },
    { id: 'inv-05', item: 'Level-1 Emergency Trauma Triage Field Packs', category: 'MEDICAL', totalStock: 600, allocated: 190, available: 410, unit: 'packs', warehouseLocation: 'CMCH Medical Store' }
  ]);

  // Broadcast Alert Form State
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastCategory, setBroadcastCategory] = useState<LiveDisasterEvent['category']>('CYCLONE');
  const [broadcastSeverity, setBroadcastSeverity] = useState<LiveDisasterEvent['severity']>('HIGH');
  const [broadcastSummary, setBroadcastSummary] = useState('');
  const [broadcastAdvisory, setBroadcastAdvisory] = useState('');
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  const handleCreateBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastSummary) return;

    onBroadcastAlert({
      id: `official-alert-${Date.now()}`,
      title: broadcastTitle,
      category: broadcastCategory,
      severity: broadcastSeverity,
      location: { lat: 11.0168, lng: 76.9558 },
      locationName: currentUser.assignedJurisdiction?.locality || 'Assigned District Sector',
      country: currentUser.mode === 'INDIA' ? 'India' : 'International',
      stateOrRegion: currentUser.assignedJurisdiction?.stateOrRegion,
      source: `${currentUser.role.replace('_', ' ')} Command Dispatch`,
      sourceType: 'OFFICIAL_FEED',
      verification: 'OFFICIAL',
      affectedRadiusKm: 50,
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'ACTIVE',
      summary: broadcastSummary,
      officialAdvisory: broadcastAdvisory
    });

    setBroadcastSuccess(true);
    setBroadcastTitle('');
    setBroadcastSummary('');
    setBroadcastAdvisory('');
    setTimeout(() => setBroadcastSuccess(false), 3000);
  };

  const jurisdictionDisplay = currentUser.assignedJurisdiction
    ? `${currentUser.assignedJurisdiction.scopeLevel} — ${currentUser.assignedJurisdiction.stateOrRegion || ''} ${currentUser.assignedJurisdiction.districtOrCounty || ''}`
    : 'NATIONAL JURISDICTION (FULL PRIVILEGES)';

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: 960, maxHeight: '92vh' }}>
        {/* Header */}
        <div style={{
          padding: '16px 22px',
          background: 'linear-gradient(90deg, rgba(99, 102, 241, 0.25) 0%, rgba(13, 20, 33, 0.95) 100%)',
          borderBottom: '1px solid var(--border-medium)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 'var(--radius-md)',
              background: 'rgba(99, 102, 241, 0.2)',
              border: '1.5px solid var(--accent-indigo)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Shield size={20} color="var(--accent-indigo)" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h2 style={{ fontSize: '1.1rem', color: '#FFFFFF', margin: 0, fontWeight: 800 }}>
                  AUTHORITY INCIDENT COMMAND CENTER
                </h2>
                <span className="hud-badge badge-official" style={{ fontSize: '0.64rem' }}>
                  {currentUser.role}
                </span>
              </div>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)' }}>
                ASSIGNED JURISDICTION: {jurisdictionDisplay}
              </span>
            </div>
          </div>

          <button onClick={onClose} className="btn-ghost" style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={{
          padding: '10px 22px',
          background: 'rgba(10, 16, 28, 0.8)',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          gap: 10
        }}>
          {[
            { id: 'TRIAGE', label: `Incident Triage (${citizenReports.length})`, icon: CheckSquare },
            { id: 'TEAMS', label: `Response Units (${responseTeams.length})`, icon: Truck },
            { id: 'INVENTORY', label: `Relief Inventory (${inventoryList.length})`, icon: Package },
            { id: 'BROADCAST', label: 'Issue Geo-Broadcast Alert', icon: Radio }
          ].map(tab => {
            const Icon = tab.icon;
            const isSel = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  background: isSel ? 'rgba(0, 229, 255, 0.15)' : 'transparent',
                  border: `1px solid ${isSel ? 'var(--accent-cyan)' : 'transparent'}`,
                  color: isSel ? '#FFFFFF' : 'var(--text-secondary)',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                <Icon size={14} color={isSel ? 'var(--accent-cyan)' : 'var(--text-muted)'} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div style={{ padding: '20px', overflowY: 'auto', flex: 1 }}>
          {/* TAB 1: INCIDENT TRIAGE KANBAN */}
          {activeTab === 'TRIAGE' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  ACTIVE COMMUNITY REPORTS IN JURISDICTION:
                </span>
                <span className="hud-badge badge-verified" style={{ fontSize: '0.68rem' }}>
                  AUTOMATED DUPLICATE CLUSTERING ACTIVE
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {citizenReports.map(rep => (
                  <div
                    key={rep.id}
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFFFFF' }}>
                            {rep.category} Incident — {rep.locationName}
                          </span>
                          <span className={`hud-badge ${rep.severity === 'CRITICAL' ? 'badge-critical' : 'badge-high'}`}>
                            {rep.severity}
                          </span>
                          {rep.duplicateCount > 1 && (
                            <span className="hud-badge badge-official">
                              {rep.duplicateCount} CLUSTERED REPORTS
                            </span>
                          )}
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                          "{rep.description}"
                        </p>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          Status: <strong>{rep.status}</strong>
                        </span>
                      </div>
                    </div>

                    {/* AI Damage Keywords if available */}
                    {rep.aiDamageAnalysis && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', color: '#A5B4FC' }}>
                        <span>AI Scan: <strong>{rep.aiDamageAnalysis.detectedHazard}</strong> ({Math.round(rep.aiDamageAnalysis.confidenceScore * 100)}% conf)</span>
                      </div>
                    )}

                    {/* Authority Action Bar */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: 8 }}>
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        Reporter: {rep.reporterName} • {new Date(rep.timestamp).toLocaleTimeString()}
                      </span>

                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          onClick={() => onUpdateReportStatus(rep.id, 'VERIFIED')}
                          className="btn-secondary"
                          style={{ padding: '4px 10px', fontSize: '0.74rem', color: 'var(--accent-green)' }}
                        >
                          Verify Incident
                        </button>
                        <button
                          onClick={() => onUpdateReportStatus(rep.id, 'ASSIGNED')}
                          className="btn-secondary"
                          style={{ padding: '4px 10px', fontSize: '0.74rem', color: 'var(--accent-cyan)' }}
                        >
                          Dispatch Team
                        </button>
                        <button
                          onClick={() => onUpdateReportStatus(rep.id, 'RESOLVED')}
                          className="btn-secondary"
                          style={{ padding: '4px 10px', fontSize: '0.74rem', color: 'var(--text-muted)' }}
                        >
                          Mark Resolved
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: RESPONSE TEAMS */}
          {activeTab === 'TEAMS' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {responseTeams.map(team => (
                <div
                  key={team.id}
                  style={{
                    background: 'rgba(15, 23, 38, 0.85)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '14px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ fontSize: '0.94rem', color: '#FFFFFF', margin: 0 }}>{team.name}</h4>
                      <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)' }}>
                        {team.unitType} • {team.personnelCount} Personnel • Comm: {team.contactFreq}
                      </span>
                    </div>
                    <span className="hud-badge badge-verified">
                      {team.status}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    Jurisdiction: {team.jurisdiction}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {team.equipment.map((eq, i) => (
                      <span key={i} style={{ fontSize: '0.68rem', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: 'var(--radius-sm)', color: '#CBD5E1' }}>
                        ⚙ {eq}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: RELIEF INVENTORY */}
          {activeTab === 'INVENTORY' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {inventoryList.map(inv => (
                <div
                  key={inv.id}
                  style={{
                    background: 'rgba(15, 23, 38, 0.85)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '12px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: '0.88rem', color: '#FFFFFF', margin: 0 }}>{inv.item}</h4>
                    <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      Location: {inv.warehouseLocation}
                    </span>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div className="mono" style={{ fontSize: '0.86rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                      {inv.available} / {inv.totalStock} {inv.unit} Available
                    </div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--accent-amber)' }}>
                      ({inv.allocated} {inv.unit} Allocated to Active Zones)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: ISSUE GEO-TARGETED BROADCAST */}
          {activeTab === 'BROADCAST' && (
            <form onSubmit={handleCreateBroadcast} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {broadcastSuccess && (
                <div style={{ background: 'rgba(52, 199, 89, 0.15)', border: '1px solid var(--accent-green)', color: 'var(--accent-green)', padding: '10px 14px', borderRadius: 'var(--radius-md)', fontSize: '0.82rem' }}>
                  ✓ Official Emergency Alert broadcast successfully transmitted to GIS layer and citizen devices.
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                    ALERT HEADLINE
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Extreme Flash Flood Warning — Cauvery River Sector"
                    value={broadcastTitle}
                    onChange={e => setBroadcastTitle(e.target.value)}
                    className="input-control"
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                    SEVERITY LEVEL
                  </label>
                  <select
                    value={broadcastSeverity}
                    onChange={e => setBroadcastSeverity(e.target.value as any)}
                    className="select-control"
                  >
                    <option value="CRITICAL">🔴 CRITICAL (Immediate Evacuation / Threat)</option>
                    <option value="HIGH">🟠 HIGH (Major Impact Warning)</option>
                    <option value="MEDIUM">🟡 MEDIUM (Advisory / Vigilance)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                  TECHNICAL TELEMETRY SUMMARY
                </label>
                <textarea
                  placeholder="State water level surge, wind speeds, affected sub-districts, and meteorological observations..."
                  value={broadcastSummary}
                  onChange={e => setBroadcastSummary(e.target.value)}
                  rows={3}
                  className="input-control"
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                  OFFICIAL CITIZEN ADVISORY & DIRECTIVES
                </label>
                <input
                  type="text"
                  placeholder="e.g. Move to designated stilt shelters. Avoid underpasses. Toll-free helpline 1077."
                  value={broadcastAdvisory}
                  onChange={e => setBroadcastAdvisory(e.target.value)}
                  className="input-control"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="submit" className="btn-primary" style={{ background: 'linear-gradient(135deg, #FF3B30 0%, #DC2626 100%)', color: '#FFF' }}>
                  <Send size={15} />
                  Authorize & Transmit Official Geo-Alert
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
