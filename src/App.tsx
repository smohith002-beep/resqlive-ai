import React, { useState, useEffect } from 'react';
import { CountryMode, UserProfile, LiveDisasterEvent, EmergencyResource, CitizenIncidentReport, ProviderHealthStatus } from './types';
import { LiveDataProviderService } from './services/realtime/liveDataProvider';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MainDashboard } from './components/dashboard/MainDashboard';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { IncidentReportModal } from './components/reporting/IncidentReportModal';
import { EmergencySOSModal } from './components/emergency/EmergencySOSModal';
import { FamilySafetyModal } from './components/family/FamilySafetyModal';
import { ResourceFinderModal } from './components/resources/ResourceFinderModal';
import { CommandCenter } from './components/admin/CommandCenter';
import { SimulationLab } from './components/simulation/SimulationLab';
import { AuthModal } from './components/auth/AuthModal';
import { InfoModal } from './components/modals/InfoModals';
import { LanguageCode } from './services/i18n/translations';
import { WifiOff, AlertTriangle } from 'lucide-react';

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Platform Modes & View
  const [countryMode, setCountryMode] = useState<CountryMode>('INDIA');
  const [viewMode, setViewMode] = useState<'2D_GIS' | '3D_GLOBE'>('2D_GIS');
  const [language, setLanguage] = useState<LanguageCode>('en');

  // User Profile
  const [currentUser, setCurrentUser] = useState<UserProfile>({
    id: 'user-001',
    fullName: 'MOHITH S',
    email: 'smohith002@gmail.com',
    role: 'SUPER_ADMIN',
    mode: 'INDIA',
    isVerified: true,
    phone: '+91 98400 12345',
    indiaGeo: {
      state: 'Tamil Nadu',
      district: 'Coimbatore',
      subdivisionType: 'Taluk',
      subdivisionName: 'Coimbatore North',
      locality: 'Gandhipuram',
      ward: 'Ward 12',
      pincode: '641012'
    },
    intlGeo: {
      countryCode: 'US',
      countryName: 'United States',
      divisionLevel1Label: 'State',
      divisionLevel1Value: 'California',
      divisionLevel2Label: 'County',
      divisionLevel2Value: 'Los Angeles County',
      locality: 'Los Angeles',
      postalCode: '90001'
    },
    assignedJurisdiction: {
      scopeLevel: 'NATIONAL',
      country: 'India'
    }
  });

  // Real-time Live Events & Telemetry
  const [liveEvents, setLiveEvents] = useState<LiveDisasterEvent[]>([]);
  const [resources, setResources] = useState<EmergencyResource[]>([]);
  const [healthStatuses, setHealthStatuses] = useState<Record<string, ProviderHealthStatus>>({});

  // Citizen Incident Reports state
  const [citizenReports, setCitizenReports] = useState<CitizenIncidentReport[]>([
    {
      id: 'rep-01',
      reporterName: 'Karthik R (Local Volunteer)',
      category: 'FLOOD',
      severity: 'HIGH',
      description: 'Avinashi Road underpass submerged under 1.4m water. 2 passenger vehicles stalled.',
      location: { lat: 11.018, lng: 76.965 },
      locationName: 'Avinashi Road Junction, Coimbatore',
      timestamp: new Date(Date.now() - 22 * 60 * 1000).toISOString(),
      verification: 'COMMUNITY_REPORT',
      duplicateCount: 3,
      status: 'VERIFIED',
      upvotes: 12
    },
    {
      id: 'rep-02',
      reporterName: 'Meena S (Resident)',
      category: 'INFRASTRUCTURE',
      severity: 'MEDIUM',
      description: 'High tension electricity wire snapped and dangling near residential ward entrance.',
      location: { lat: 11.012, lng: 76.952 },
      locationName: 'RS Puram West, Coimbatore',
      timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
      verification: 'COMMUNITY_REPORT',
      duplicateCount: 1,
      status: 'ASSIGNED',
      upvotes: 6
    }
  ]);

  // Active Modals
  const [modalState, setModalState] = useState<{
    report: boolean;
    sos: boolean;
    family: boolean;
    resources: boolean;
    command: boolean;
    simulation: boolean;
    auth: boolean;
    infoType: 'ABOUT' | 'DATA_SOURCES' | 'ACCESSIBILITY' | 'TERMS' | 'CHECKLIST' | null;
  }>({
    report: false,
    sos: false,
    family: false,
    resources: false,
    command: false,
    simulation: false,
    auth: false,
    infoType: null
  });

  // Ingest Real-time Feeds & Health Telemetry
  useEffect(() => {
    const liveService = LiveDataProviderService.getInstance();

    const unsubscribe = liveService.subscribe(events => {
      setLiveEvents(events);
      setHealthStatuses({ ...liveService.getHealthStatuses() });
    });

    const userLat = countryMode === 'INDIA' ? 11.0168 : 34.0522;
    const userLng = countryMode === 'INDIA' ? 76.9558 : -118.2437;
    setResources(liveService.getVerifiedResources(userLat, userLng));

    // Online / Offline Listeners
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      unsubscribe();
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [countryMode]);

  // Handlers
  const handleToggleCountryMode = (mode: CountryMode) => {
    setCountryMode(mode);
    setCurrentUser(prev => ({ ...prev, mode }));
    const liveService = LiveDataProviderService.getInstance();
    const userLat = mode === 'INDIA' ? 11.0168 : 34.0522;
    const userLng = mode === 'INDIA' ? 76.9558 : -118.2437;
    setResources(liveService.getVerifiedResources(userLat, userLng));
  };

  const handleAddNewCitizenReport = (report: CitizenIncidentReport) => {
    setCitizenReports(prev => [report, ...prev]);
  };

  const handleUpdateReportStatus = (reportId: string, newStatus: CitizenIncidentReport['status']) => {
    setCitizenReports(prev => prev.map(r => r.id === reportId ? { ...r, status: newStatus } : r));
  };

  const handleBroadcastAlert = (newEvent: Partial<LiveDisasterEvent>) => {
    setLiveEvents(prev => [newEvent as LiveDisasterEvent, ...prev]);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-deep)' }}>
      {/* 3D Cinematic Opening Sequence */}
      {showIntro && (
        <CinematicIntro onComplete={() => setShowIntro(false)} />
      )}

      {/* Offline Status Warning Bar */}
      {!isOnline && (
        <div style={{
          background: 'linear-gradient(90deg, #FF3B30 0%, #B91C1C 100%)',
          color: '#FFFFFF',
          padding: '6px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.76rem',
          fontWeight: 700,
          zIndex: 9999
        }}>
          <WifiOff size={14} />
          OFFLINE — LIVE DATA UNAVAILABLE • SERVING CACHED DIRECTORIES & SAVED CONTACTS
        </div>
      )}

      {/* Main Mission Control Header */}
      <Header
        countryMode={countryMode}
        onToggleCountryMode={handleToggleCountryMode}
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
        currentUser={currentUser}
        onOpenAuthModal={() => setModalState(prev => ({ ...prev, auth: true }))}
        onOpenCopilot={() => {}}
        onOpenReportModal={() => setModalState(prev => ({ ...prev, report: true }))}
        onOpenSOSModal={() => setModalState(prev => ({ ...prev, sos: true }))}
        onOpenFamilyModal={() => setModalState(prev => ({ ...prev, family: true }))}
        onOpenResourceModal={() => setModalState(prev => ({ ...prev, resources: true }))}
        onOpenCommandCenter={() => setModalState(prev => ({ ...prev, command: true }))}
        onOpenSimulationLab={() => setModalState(prev => ({ ...prev, simulation: true }))}
        language={language}
        onChangeLanguage={setLanguage}
        healthStatuses={healthStatuses}
      />

      {/* Main Dashboard Interactive Stage */}
      <main style={{ flex: 1 }}>
        <MainDashboard
          events={liveEvents}
          resources={resources}
          reports={citizenReports}
          currentUser={currentUser}
          viewMode={viewMode}
          onSelectEvent={ev => {}}
          onOpenReportModal={() => setModalState(prev => ({ ...prev, report: true }))}
          onOpenSOSModal={() => setModalState(prev => ({ ...prev, sos: true }))}
          onOpenResourceModal={() => setModalState(prev => ({ ...prev, resources: true }))}
          onOpenCopilotModal={() => {}}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenInfoModal={type => setModalState(prev => ({ ...prev, infoType: type }))}
        healthStatuses={healthStatuses}
      />

      {/* Modals & Dialogs */}
      {modalState.report && (
        <IncidentReportModal
          existingReports={citizenReports}
          userCoords={countryMode === 'INDIA' ? { lat: 11.0168, lng: 76.9558 } : { lat: 34.0522, lng: -118.2437 }}
          userLocationName={countryMode === 'INDIA' ? (currentUser.indiaGeo?.locality || 'Coimbatore North') : (currentUser.intlGeo?.locality || 'Los Angeles')}
          onClose={() => setModalState(prev => ({ ...prev, report: false }))}
          onSubmitReport={handleAddNewCitizenReport}
        />
      )}

      {modalState.sos && (
        <EmergencySOSModal
          countryMode={countryMode}
          userLocationName={countryMode === 'INDIA' ? (currentUser.indiaGeo?.locality || 'Coimbatore North') : (currentUser.intlGeo?.locality || 'Los Angeles')}
          userCoords={countryMode === 'INDIA' ? { lat: 11.0168, lng: 76.9558 } : { lat: 34.0522, lng: -118.2437 }}
          onClose={() => setModalState(prev => ({ ...prev, sos: false }))}
        />
      )}

      {modalState.family && (
        <FamilySafetyModal
          onClose={() => setModalState(prev => ({ ...prev, family: false }))}
        />
      )}

      {modalState.resources && (
        <ResourceFinderModal
          resources={resources}
          userLocationName={countryMode === 'INDIA' ? (currentUser.indiaGeo?.locality || 'Coimbatore North') : (currentUser.intlGeo?.locality || 'Los Angeles')}
          onClose={() => setModalState(prev => ({ ...prev, resources: false }))}
        />
      )}

      {modalState.command && (
        <CommandCenter
          currentUser={currentUser}
          liveEvents={liveEvents}
          citizenReports={citizenReports}
          onClose={() => setModalState(prev => ({ ...prev, command: false }))}
          onUpdateReportStatus={handleUpdateReportStatus}
          onBroadcastAlert={handleBroadcastAlert}
        />
      )}

      {modalState.simulation && (
        <SimulationLab
          onClose={() => setModalState(prev => ({ ...prev, simulation: false }))}
        />
      )}

      {modalState.auth && (
        <AuthModal
          currentUser={currentUser}
          onClose={() => setModalState(prev => ({ ...prev, auth: false }))}
          onSaveProfile={prof => setCurrentUser(prof)}
        />
      )}

      {modalState.infoType && (
        <InfoModal
          type={modalState.infoType}
          onClose={() => setModalState(prev => ({ ...prev, infoType: null }))}
        />
      )}
    </div>
  );
};

export default App;
