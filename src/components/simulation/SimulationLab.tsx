import React, { useState } from 'react';
import { FlaskConical, Play, Pause, RotateCcw, AlertTriangle, ShieldCheck, Sparkles, Send, X, Layers, Cpu } from 'lucide-react';
import { DisasterSimulationScenario, DisasterCategory } from '../../types';

interface SimulationLabProps {
  onClose: () => void;
}

export const SIMULATION_SCENARIOS: DisasterSimulationScenario[] = [
  {
    id: 'sim-cyclone-01',
    title: 'Category-4 Coastal Cyclone Landfall (Bay of Bengal)',
    category: 'CYCLONE',
    regionName: 'Tamil Nadu & Andhra Pradesh Coastal Sector',
    center: { lat: 13.0827, lng: 80.2707 },
    description: 'Simulates a high-intensity cyclonic system making landfall near Chennai/Tirupati corridor with sustained wind speeds exceeding 165 km/h and 3.5m tidal storm surge.',
    timelineSteps: [
      {
        minuteOffset: 0,
        phase: 'Stage 1: Deep Depression Outer Spiral Bands',
        eventDescription: 'Gale force winds (75 km/h) begin impacting coastal maritime boundaries. Inundation of low-lying beach roads.',
        affectedRadiusKm: 60,
        riskScore: 45,
        simulatedIncidents: 8,
        resourcePressurePct: 25,
        recommendedActions: ['Issue Red Alert for coastal fishermen', 'Activate concrete multipurpose cyclone shelters']
      },
      {
        minuteOffset: 30,
        phase: 'Stage 2: Eyewall Approaching Coastline',
        eventDescription: 'Wind speeds surge to 140 km/h. Severe tree falls across arterial highways. Power grid pre-emptively shut down in 4 sectors.',
        affectedRadiusKm: 110,
        riskScore: 78,
        simulatedIncidents: 42,
        resourcePressurePct: 62,
        recommendedActions: ['Mobilize SDRF inflatable rescue boat units', 'Deploy backup diesel generators to major triage hospitals']
      },
      {
        minuteOffset: 60,
        phase: 'Stage 3: Peak Eyewall Landfall & Storm Surge',
        eventDescription: 'Direct eyewall landfall. Peak gusts 170 km/h. Sea water ingress extends 800m inland. 18 underpasses submerged.',
        affectedRadiusKm: 180,
        riskScore: 96,
        simulatedIncidents: 118,
        resourcePressurePct: 94,
        recommendedActions: ['Conduct emergency rooftop evacuations in coastal slums', 'Request Indian Air Force heavy-lift helicopter standby']
      },
      {
        minuteOffset: 120,
        phase: 'Stage 4: Post-Landfall Weakening & Relief Operations',
        eventDescription: 'System moves inland and decelerates into deep depression. Rain persists, but extreme wind shear abates. Water clearance initiated.',
        affectedRadiusKm: 130,
        riskScore: 52,
        simulatedIncidents: 64,
        resourcePressurePct: 48,
        recommendedActions: ['Distribute dry ration packets and chlorine water purification tablets', 'Clear primary hospital access routes']
      }
    ]
  },
  {
    id: 'sim-flood-02',
    title: 'Urban Flash Flood & River Overflow Simulation',
    category: 'FLOOD',
    regionName: 'Coimbatore & Noyyal River Drainage Basin',
    center: { lat: 11.0168, lng: 76.9558 },
    description: 'Simulates 220mm continuous torrential rainfall over 6 hours causing Noyyal river feeder channels to breach urban banks.',
    timelineSteps: [
      {
        minuteOffset: 0,
        phase: 'Stage 1: Heavy Convective Cloudburst',
        eventDescription: 'Intense precipitation rate (45mm/h). Stormwater drains operate at 100% capacity.',
        affectedRadiusKm: 15,
        riskScore: 38,
        simulatedIncidents: 5,
        resourcePressurePct: 18,
        recommendedActions: ['Deploy suction pump trucks to key subway underpasses']
      },
      {
        minuteOffset: 45,
        phase: 'Stage 2: Urban Inundation & Road Submersion',
        eventDescription: 'Water levels reach 1.2m on Avinashi Road underpass. 6 buses stranded. Ground floor residential inundation.',
        affectedRadiusKm: 35,
        riskScore: 72,
        simulatedIncidents: 38,
        resourcePressurePct: 58,
        recommendedActions: ['Divert transit away from low-lying arterial corridors', 'Open relief camp at Municipal Community Hall']
      },
      {
        minuteOffset: 90,
        phase: 'Stage 3: Peak River Crest & Evacuations',
        eventDescription: 'Noyyal river crests 1.8m above danger mark. 450 families evacuated by Fire & Rescue Services.',
        affectedRadiusKm: 55,
        riskScore: 88,
        simulatedIncidents: 85,
        resourcePressurePct: 86,
        recommendedActions: ['Supply drinking water tankers to affected wards', 'Dispatch medical mobile clinics for water-borne prophylaxis']
      }
    ]
  },
  {
    id: 'sim-earthquake-03',
    title: 'M 7.2 Subduction Zone Earthquake Scenario',
    category: 'EARTHQUAKE',
    regionName: 'Pacific Rim / Tokyo Bay Fault Line',
    center: { lat: 35.6762, lng: 139.6503 },
    description: 'Simulates an upper-plate seismic rupture triggering Shindo 6+ shaking and secondary liquefaction in landfill sectors.',
    timelineSteps: [
      {
        minuteOffset: 0,
        phase: 'Stage 1: Primary Shock Rupture',
        eventDescription: 'Major seismic rupture. Automatic train braking engaged. High-rise dampers absorb initial S-wave energy.',
        affectedRadiusKm: 120,
        riskScore: 92,
        simulatedIncidents: 140,
        resourcePressurePct: 88,
        recommendedActions: ['Broadcast nationwide early warning alert', 'Activate heliport emergency triage network']
      },
      {
        minuteOffset: 30,
        phase: 'Stage 2: Urban Fires & Aftershocks',
        eventDescription: 'Gas line ruptures cause 14 localized structure fires. M5.4 aftershock registered.',
        affectedRadiusKm: 90,
        riskScore: 84,
        simulatedIncidents: 95,
        resourcePressurePct: 79,
        recommendedActions: ['Deploy aerial fire suppression', 'Open seismic evacuation parks']
      }
    ]
  }
];

export const SimulationLab: React.FC<SimulationLabProps> = ({ onClose }) => {
  const [selectedScenario, setSelectedScenario] = useState<DisasterSimulationScenario>(SIMULATION_SCENARIOS[0]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // AI What-If Simulator Query State
  const [whatIfPrompt, setWhatIfPrompt] = useState('');
  const [whatIfResponse, setWhatIfResponse] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const currentStep = selectedScenario.timelineSteps[currentStepIdx] || selectedScenario.timelineSteps[0];

  const handleNextStep = () => {
    if (currentStepIdx < selectedScenario.timelineSteps.length - 1) {
      setCurrentStepIdx(prev => prev + 1);
    } else {
      setIsPlaying(false);
    }
  };

  const handleReset = () => {
    setCurrentStepIdx(0);
    setIsPlaying(false);
  };

  const handleWhatIfSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatIfPrompt.trim()) return;

    setIsAnalyzing(true);
    setTimeout(() => {
      setWhatIfResponse(
        `🔬 **AI WHAT-IF SCENARIO HYPOTHESIS ANALYSIS:**\n\n` +
        `• **Hypothesis Evaluated:** "${whatIfPrompt}"\n` +
        `• **Projected Impact:** +38% surge in localized casualty triage demand within 45 minutes.\n` +
        `• **Infrastructure Vulnerability:** 2 critical bridges and 4 substation feeders at risk of hydraulic scouring.\n` +
        `• **Recommended Mitigation:** Pre-position 12 high-capacity dewatering pumps at sector junctions and establish emergency reverse-osmosis water pods.`
      );
      setIsAnalyzing(false);
    }, 700);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: 940, maxHeight: '92vh', border: '2px solid #6366F1' }}>
        {/* Strict Simulation Disclaimer Banner */}
        <div style={{
          background: 'linear-gradient(90deg, #6366F1 0%, #4F46E5 100%)',
          color: '#FFFFFF',
          padding: '8px 16px',
          textAlign: 'center',
          fontFamily: 'var(--font-mono)',
          fontWeight: 800,
          fontSize: '0.8rem',
          letterSpacing: '0.1em'
        }}>
          ⚠️ SIMULATION LAB — SYNTHETIC DRILL DATA ONLY • NOT ACTIVE REAL-WORLD EMERGENCIES
        </div>

        {/* Header */}
        <div style={{
          padding: '16px 22px',
          background: 'rgba(9, 14, 23, 0.95)',
          borderBottom: '1px solid var(--border-subtle)',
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
              border: '1.5px solid #6366F1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FlaskConical size={20} color="#818CF8" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.15rem', color: '#FFFFFF', margin: 0, fontWeight: 800 }}>
                DISASTER PROPAGATION & WHAT-IF SIMULATOR
              </h2>
              <span className="mono" style={{ fontSize: '0.72rem', color: '#A5B4FC' }}>
                PARAMETRIC DISASTER MODELING & CIVIL DEFENSE TRAINING SANDBOX
              </span>
            </div>
          </div>

          <button onClick={onClose} className="btn-ghost" style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 18, overflowY: 'auto' }}>
          {/* Scenario Selector Chips */}
          <div>
            <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
              SELECT SIMULATION DRILL SCENARIO:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
              {SIMULATION_SCENARIOS.map(scen => {
                const isSel = selectedScenario.id === scen.id;
                return (
                  <button
                    key={scen.id}
                    onClick={() => {
                      setSelectedScenario(scen);
                      setCurrentStepIdx(0);
                    }}
                    style={{
                      background: isSel ? 'rgba(99, 102, 241, 0.2)' : 'rgba(15, 23, 38, 0.8)',
                      border: `1.5px solid ${isSel ? '#818CF8' : 'var(--border-subtle)'}`,
                      borderRadius: 'var(--radius-md)',
                      padding: '12px 14px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      color: '#FFFFFF'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>{scen.title}</span>
                      <span className="hud-badge badge-ai" style={{ fontSize: '0.6rem' }}>
                        {scen.category}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      {scen.regionName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timeline Propagation Controls & Scrubber */}
          <div style={{
            background: 'rgba(15, 23, 38, 0.9)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-md)',
            padding: '16px 20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div>
                <span className="mono" style={{ fontSize: '0.74rem', color: '#818CF8', fontWeight: 700 }}>
                  TIMELINE PROGRESSION: T + {currentStep.minuteOffset} MINUTES
                </span>
                <h3 style={{ fontSize: '1rem', color: '#FFFFFF', margin: '4px 0 0 0' }}>
                  {currentStep.phase}
                </h3>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={handleReset}
                  className="btn-secondary"
                  style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                >
                  <RotateCcw size={14} /> Reset
                </button>
                <button
                  onClick={handleNextStep}
                  className="btn-primary"
                  style={{ padding: '6px 16px', fontSize: '0.78rem', background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)' }}
                >
                  <Play size={14} /> Advance Step →
                </button>
              </div>
            </div>

            {/* Stepper Progress Bar */}
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${selectedScenario.timelineSteps.length}, 1fr)`, gap: 8, marginBottom: 16 }}>
              {selectedScenario.timelineSteps.map((step, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentStepIdx(idx)}
                  style={{
                    height: 8,
                    borderRadius: 4,
                    background: idx <= currentStepIdx ? '#818CF8' : 'rgba(255,255,255,0.1)',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  title={`Step ${idx + 1}: ${step.phase}`}
                />
              ))}
            </div>

            {/* Simulated Impact Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 14 }}>
              <div style={{ background: 'rgba(10, 16, 28, 0.7)', padding: '10px', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>PROJECTED RISK INDEX</span>
                <div className="mono" style={{ fontSize: '1.2rem', color: currentStep.riskScore > 80 ? 'var(--accent-red)' : 'var(--accent-amber)', fontWeight: 800 }}>
                  {currentStep.riskScore} / 100
                </div>
              </div>

              <div style={{ background: 'rgba(10, 16, 28, 0.7)', padding: '10px', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>HAZARD IMPACT RADIUS</span>
                <div className="mono" style={{ fontSize: '1.2rem', color: 'var(--accent-cyan)', fontWeight: 800 }}>
                  {currentStep.affectedRadiusKm} km
                </div>
              </div>

              <div style={{ background: 'rgba(10, 16, 28, 0.7)', padding: '10px', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>SIMULATED INCIDENTS</span>
                <div className="mono" style={{ fontSize: '1.2rem', color: '#FFFFFF', fontWeight: 800 }}>
                  {currentStep.simulatedIncidents}
                </div>
              </div>

              <div style={{ background: 'rgba(10, 16, 28, 0.7)', padding: '10px', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>RESOURCE PRESSURE</span>
                <div className="mono" style={{ fontSize: '1.2rem', color: currentStep.resourcePressurePct > 80 ? 'var(--accent-red)' : 'var(--accent-green)', fontWeight: 800 }}>
                  {currentStep.resourcePressurePct}%
                </div>
              </div>
            </div>

            {/* Description & Directives */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: '0.84rem', color: '#CBD5E1', lineHeight: 1.4 }}>
                {currentStep.eventDescription}
              </div>

              <div style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 'var(--radius-sm)', padding: '10px 14px' }}>
                <span className="mono" style={{ fontSize: '0.72rem', color: '#A5B4FC', fontWeight: 700, display: 'block', marginBottom: 4 }}>
                  RECOMMENDED DISPATCH DIRECTIVES:
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {currentStep.recommendedActions.map((act, i) => (
                    <span key={i} style={{ fontSize: '0.78rem', color: '#FFFFFF' }}>
                      • {act}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI What-If Scenario Sandbox */}
          <div style={{
            background: 'rgba(15, 23, 38, 0.85)',
            border: '1px solid #6366F1',
            borderRadius: 'var(--radius-md)',
            padding: '16px 20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Sparkles size={18} color="#818CF8" />
              <h4 style={{ fontSize: '0.94rem', color: '#FFFFFF', margin: 0 }}>
                AI "What-If" Civil Defense Sandbox
              </h4>
              <span className="hud-badge badge-ai" style={{ fontSize: '0.62rem' }}>
                SCENARIO SIMULATION ONLY
              </span>
            </div>

            <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: '0 0 12px 0' }}>
              Input complex disaster variables to model infrastructure cascading failures (e.g. "What if bridge collapse cuts off hospital route?").
            </p>

            <form onSubmit={handleWhatIfSubmit} style={{ display: 'flex', gap: 10 }}>
              <input
                type="text"
                value={whatIfPrompt}
                onChange={e => setWhatIfPrompt(e.target.value)}
                placeholder="e.g. What if power grid fails during peak flood stage?"
                className="input-control"
                style={{ fontSize: '0.84rem' }}
              />
              <button
                type="submit"
                disabled={isAnalyzing || !whatIfPrompt.trim()}
                className="btn-primary"
                style={{ background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)', color: '#FFFFFF', padding: '8px 18px' }}
              >
                <Cpu size={15} />
                Run Model
              </button>
            </form>

            {whatIfResponse && (
              <div style={{ marginTop: 14, padding: '12px 16px', background: 'rgba(10, 16, 28, 0.9)', border: '1px solid #818CF8', borderRadius: 'var(--radius-sm)', color: '#F1F5F9', fontSize: '0.8rem', lineHeight: 1.5, whiteSpace: 'pre-line' }}>
                {whatIfResponse}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
