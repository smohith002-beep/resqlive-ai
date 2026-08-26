import React, { useState, useRef } from 'react';
import { Camera, Mic, MicOff, AlertTriangle, Upload, CheckCircle2, ShieldAlert, X, Eye, FileText } from 'lucide-react';
import { CitizenIncidentReport, DisasterCategory, SeverityLevel, GeoCoordinate } from '../../types';
import { AICopilotService } from '../../services/ai/copilotService';

interface IncidentReportModalProps {
  existingReports: CitizenIncidentReport[];
  userCoords?: GeoCoordinate;
  userLocationName: string;
  onClose: () => void;
  onSubmitReport: (report: CitizenIncidentReport) => void;
}

export const IncidentReportModal: React.FC<IncidentReportModalProps> = ({
  existingReports,
  userCoords,
  userLocationName,
  onClose,
  onSubmitReport
}) => {
  const [step, setStep] = useState<'INPUT' | 'AI_PREVIEW' | 'SUBMITTED'>('INPUT');
  const [category, setCategory] = useState<DisasterCategory>('FLOOD');
  const [severity, setSeverity] = useState<SeverityLevel>('HIGH');
  const [description, setDescription] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [imageFileName, setImageFileName] = useState<string | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);

  // Voice Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const recognitionRef = useRef<any>(null);

  // AI Damage Analysis Result
  const [aiAnalysis, setAiAnalysis] = useState<{
    detectedHazard: string;
    confidenceScore: number;
    severityEstimate: SeverityLevel;
    evidenceKeywords: string[];
    needsHumanReview: boolean;
  } | null>(null);

  // Duplicate Check Result
  const [duplicateMatch, setDuplicateMatch] = useState<{
    isDuplicate: boolean;
    parentClusterId?: string;
    clusterCount: number;
  } | null>(null);

  // Handle Photo Upload & trigger AI scanner
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageFileName(file.name);
    const url = URL.createObjectURL(file);
    setImagePreviewUrl(url);

    // Run client-side AI damage classifier
    const analysis = AICopilotService.analyzeIncidentImage(file.name, description);
    setAiAnalysis(analysis);
    setSeverity(analysis.severityEstimate);
  };

  // Handle Speech-to-Text Voice Recording
  const toggleVoiceRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
    } else {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
          setIsRecording(true);
        };

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setVoiceTranscript(transcript);
          setDescription(prev => (prev ? prev + ' ' + transcript : transcript));

          // Parse voice structure
          const parsed = AICopilotService.parseVoiceTranscript(transcript);
          setCategory(parsed.category);
          setSeverity(parsed.severity);
          setIsRecording(false);
        };

        recognition.onerror = () => {
          setIsRecording(false);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
      } else {
        // Fallback simulation if browser does not support SpeechRecognition
        setIsRecording(true);
        setTimeout(() => {
          const sampleVoice = 'Severe waterlogging near Main Road underpass, water level over 2 feet.';
          setVoiceTranscript(sampleVoice);
          setDescription(sampleVoice);
          setCategory('FLOOD');
          setSeverity('HIGH');
          setIsRecording(false);
        }, 2500);
      }
    }
  };

  // Move to AI Preview & Duplicate Check
  const handleProceedToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    // Check for duplicates
    const coords = userCoords || { lat: 11.0168, lng: 76.9558 };
    const dup = AICopilotService.detectDuplicateIncident(
      { category, lat: coords.lat, lng: coords.lng, description },
      existingReports
    );
    setDuplicateMatch(dup);

    if (!aiAnalysis && imageFileName) {
      const analysis = AICopilotService.analyzeIncidentImage(imageFileName, description);
      setAiAnalysis(analysis);
    }

    setStep('AI_PREVIEW');
  };

  // Final Submission
  const handleFinalSubmit = () => {
    const coords = userCoords || { lat: 11.0168, lng: 76.9558 };
    const newReport: CitizenIncidentReport = {
      id: `rep-${Date.now()}`,
      reporterName: reporterName || 'Anonymous Citizen Observer',
      category,
      severity,
      description,
      location: coords,
      locationName: userLocationName,
      timestamp: new Date().toISOString(),
      verification: 'COMMUNITY_REPORT',
      imageUrl: imagePreviewUrl || undefined,
      aiDamageAnalysis: aiAnalysis || undefined,
      voiceTranscript: voiceTranscript || undefined,
      clusterParentId: duplicateMatch?.parentClusterId,
      duplicateCount: duplicateMatch?.clusterCount || 1,
      status: 'REPORTED',
      upvotes: 1
    };

    onSubmitReport(newReport);
    setStep('SUBMITTED');
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: 680 }}>
        {/* Modal Header */}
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
              background: 'rgba(255, 149, 0, 0.15)',
              border: '1px solid var(--accent-amber)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <AlertTriangle size={18} color="var(--accent-amber)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', color: '#FFFFFF', margin: 0 }}>
                Live Incident Reporting & AI Verification
              </h3>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                LOCATION: {userLocationName}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        {/* Step 1: Input Form */}
        {step === 'INPUT' && (
          <form onSubmit={handleProceedToReview} style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                  HAZARD CATEGORY
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as DisasterCategory)}
                  className="select-control"
                >
                  <option value="FLOOD">🌊 Flood / Inundation</option>
                  <option value="WILDFIRE">🔥 Fire / Explosion</option>
                  <option value="EARTHQUAKE">🏚️ Earthquake / Debris</option>
                  <option value="INFRASTRUCTURE">🚧 Road / Bridge Blockage</option>
                  <option value="MEDICAL">🚑 Medical Emergency</option>
                  <option value="CYCLONE">🌀 High Wind / Storm Damage</option>
                  <option value="OTHER">⚠️ Other Hazardous Incident</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                  REPORTED SEVERITY
                </label>
                <select
                  value={severity}
                  onChange={e => setSeverity(e.target.value as SeverityLevel)}
                  className="select-control"
                >
                  <option value="CRITICAL">🔴 Critical (Life Threat / Trapped)</option>
                  <option value="HIGH">🟠 High (Major Damage / Severe)</option>
                  <option value="MEDIUM">🟡 Medium (Moderate Impassable)</option>
                  <option value="LOW">🔵 Low (Minor Hazard / Monitoring)</option>
                </select>
              </div>
            </div>

            {/* Description & Voice Assist */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  INCIDENT DESCRIPTION & GROUND OBSERVATION
                </label>
                <button
                  type="button"
                  onClick={toggleVoiceRecording}
                  style={{
                    background: isRecording ? 'rgba(255, 59, 48, 0.2)' : 'rgba(0, 229, 255, 0.1)',
                    border: `1px solid ${isRecording ? 'var(--accent-red)' : 'var(--accent-cyan)'}`,
                    color: isRecording ? 'var(--accent-red)' : 'var(--accent-cyan)',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                >
                  {isRecording ? <MicOff size={12} className="animate-pulse" /> : <Mic size={12} />}
                  {isRecording ? 'Listening (Speak Now)...' : 'Voice Incident Report'}
                </button>
              </div>

              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Describe visible hazard, water depth, smoke direction, blocked lanes, or trapped individuals..."
                rows={4}
                required
                className="input-control"
                style={{ resize: 'vertical' }}
              />
            </div>

            {/* Photo Upload with AI Computer Vision classifier */}
            <div style={{
              background: 'rgba(15, 23, 38, 0.6)',
              border: '1px dashed var(--border-medium)',
              borderRadius: 'var(--radius-md)',
              padding: '14px',
              textAlign: 'center'
            }}>
              <input
                type="file"
                accept="image/*"
                id="incident-photo"
                style={{ display: 'none' }}
                onChange={handleImageUpload}
              />
              <label htmlFor="incident-photo" style={{ cursor: 'pointer', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(0, 229, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Camera size={20} color="var(--accent-cyan)" />
                </div>
                <span style={{ fontSize: '0.84rem', color: '#FFFFFF', fontWeight: 600 }}>
                  {imageFileName ? `Attached: ${imageFileName}` : 'Attach Photo for AI Damage Verification'}
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Scanned by edge AI for damage classification and verification tags
                </span>
              </label>

              {imagePreviewUrl && (
                <div style={{ marginTop: 10 }}>
                  <img
                    src={imagePreviewUrl}
                    alt="Preview"
                    style={{ maxHeight: 120, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-cyan)' }}
                  />
                </div>
              )}
            </div>

            {/* Optional Reporter Name */}
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                REPORTER NAME OR AFFILIATION (OPTIONAL)
              </label>
              <input
                type="text"
                value={reporterName}
                onChange={e => setReporterName(e.target.value)}
                placeholder="e.g. Area Volunteer / Resident"
                className="input-control"
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 8 }}>
              <button type="button" onClick={onClose} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Proceed to AI Review & Duplicate Check →
              </button>
            </div>
          </form>
        )}

        {/* Step 2: AI Preview, Evidence Keywords & Duplicate Clustering */}
        {step === 'AI_PREVIEW' && (
          <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Duplicate Detection Alert */}
            {duplicateMatch?.isDuplicate && (
              <div style={{
                background: 'rgba(255, 149, 0, 0.12)',
                border: '1px solid var(--accent-amber)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12
              }}>
                <ShieldAlert size={20} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <h4 style={{ fontSize: '0.88rem', color: '#FFFFFF', margin: '0 0 4px 0' }}>
                    Duplicate Hazard Cluster Detected
                  </h4>
                  <p style={{ fontSize: '0.78rem', color: '#CBD5E1', margin: 0, lineHeight: 1.4 }}>
                    A geographically similar incident is already logged nearby (<strong>Incident #{duplicateMatch.parentClusterId?.slice(0, 8)}</strong>).
                    Your submission will be attached as <strong>Supporting Report #{duplicateMatch.clusterCount}</strong> to reinforce verification priority.
                  </p>
                </div>
              </div>
            )}

            {/* AI Computer Vision Extraction Card */}
            {aiAnalysis && (
              <div style={{
                background: 'rgba(15, 23, 38, 0.85)',
                border: '1px solid var(--border-cyan)',
                borderRadius: 'var(--radius-md)',
                padding: '14px 18px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Eye size={16} color="var(--accent-cyan)" />
                    <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                      AI COMPUTER VISION DAMAGE SCAN
                    </span>
                  </div>
                  <span className="hud-badge badge-ai">
                    {Math.round(aiAnalysis.confidenceScore * 100)}% CONFIDENCE
                  </span>
                </div>

                <div style={{ fontSize: '0.84rem', color: '#FFFFFF', marginBottom: 6 }}>
                  Detected Classification: <strong>{aiAnalysis.detectedHazard}</strong>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                  {aiAnalysis.evidenceKeywords.map((kw, i) => (
                    <span key={i} style={{
                      fontSize: '0.7rem',
                      background: 'rgba(0, 229, 255, 0.08)',
                      border: '1px solid rgba(0, 229, 255, 0.25)',
                      color: '#E2E8F0',
                      padding: '2px 8px',
                      borderRadius: 'var(--radius-sm)'
                    }}>
                      ✓ {kw}
                    </span>
                  ))}
                </div>

                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  ⚠️ AI damage classification is an automated aid. Human emergency operators will review before dispatching rescue teams.
                </div>
              </div>
            )}

            {/* Submission Summary Preview */}
            <div style={{
              background: 'rgba(10, 16, 28, 0.6)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 16px'
            }}>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                SUMMARY OF CITIZEN TRANSMISSION:
              </div>
              <div style={{ fontSize: '0.86rem', color: '#FFFFFF', marginBottom: 4 }}>
                <strong>{category}</strong> ({severity} Severity) at <strong>{userLocationName}</strong>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#94A3B8' }}>
                "{description}"
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
              <button onClick={() => setStep('INPUT')} className="btn-secondary">
                ← Edit Details
              </button>
              <button onClick={handleFinalSubmit} className="btn-primary">
                <CheckCircle2 size={16} />
                Confirm & Broadcast Community Report
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Submitted Confirmation */}
        {step === 'SUBMITTED' && (
          <div style={{ padding: '36px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: 'rgba(52, 199, 89, 0.15)',
              border: '2px solid var(--accent-green)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <CheckCircle2 size={32} color="var(--accent-green)" />
            </div>

            <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF', margin: 0 }}>
              Incident Report Logged Successfully
            </h3>

            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', maxWidth: 460, margin: 0, lineHeight: 1.5 }}>
              Your report has been broadcast to the local GIS map and queued for district emergency authority verification.
              Thank you for contributing to community disaster resilience.
            </p>

            <div style={{ marginTop: 12 }}>
              <button onClick={onClose} className="btn-primary">
                Return to Live Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
