// Multilingual Dictionary: English, Tamil (தமிழ்), Hindi (हिन्दी)

export type LanguageCode = 'en' | 'ta' | 'hi';

export interface TranslationDict {
  brand: string;
  tagline: string;
  protectPrepareRespond: string;
  indiaMode: string;
  internationalMode: string;
  liveMap: string;
  tacticalGIS: string;
  globe3D: string;
  copilot: string;
  reportIncident: string;
  needHelpSOS: string;
  familySafety: string;
  verifiedResources: string;
  commandCenter: string;
  simulationLab: string;
  activeAlerts: string;
  riskScore: string;
  emergencyContacts: string;
  offlineBanner: string;
  selectState: string;
  selectDistrict: string;
  selectSubdivision: string;
  selectLocality: string;
  liveTelemetryConnected: string;
  officialSourceOnly: string;
  footerRights: string;
  developedBy: string;
  contactEmail: string;
  disclaimer: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en: {
    brand: 'ResQLive AI',
    tagline: 'Protect. Prepare. Respond.',
    protectPrepareRespond: 'PROTECT. PREPARE. RESPOND.',
    indiaMode: '🇮🇳 India / National',
    internationalMode: '🌍 International',
    liveMap: 'Live Geospatial Map',
    tacticalGIS: '2D Tactical GIS',
    globe3D: '3D Earth Globe',
    copilot: 'AI Emergency Copilot',
    reportIncident: 'Report Incident',
    needHelpSOS: 'I NEED HELP (SOS)',
    familySafety: 'Family Safety Circle',
    verifiedResources: 'Verified Resources',
    commandCenter: 'Command Center',
    simulationLab: 'Simulation Lab',
    activeAlerts: 'Active Live Alerts',
    riskScore: 'Calculated Risk Index',
    emergencyContacts: 'Emergency Helplines',
    offlineBanner: 'OFFLINE — LIVE DATA UNAVAILABLE',
    selectState: 'Select State / UT',
    selectDistrict: 'Select District',
    selectSubdivision: 'Select Administrative Unit',
    selectLocality: 'Select Locality / Town',
    liveTelemetryConnected: 'LIVE TELEMETRY ACTIVE',
    officialSourceOnly: 'Grounded in Official & Verified Telemetry Only',
    footerRights: '© 2026 ResQLive AI. Global Real-Time Emergency Intelligence Platform.',
    developedBy: 'Developed by MOHITH S',
    contactEmail: 'smohith002@gmail.com',
    disclaimer: 'AI never independently declares safety or invents alerts. Follow official NDRF / FEMA directives.'
  },
  ta: {
    brand: 'ரெஸ்கியூலைவ் AI (ResQLive AI)',
    tagline: 'பாதுகாப்போம். தயார்செய்வோம். விரைவோம்.',
    protectPrepareRespond: 'பாதுகாப்போம். தயார்செய்வோம். விரைவோம்.',
    indiaMode: '🇮🇳 இந்தியா / தேசியம்',
    internationalMode: '🌍 சர்வதேசம்',
    liveMap: 'நேரலை புவிசார் வரைபடம்',
    tacticalGIS: '2D தந்திரோபாய வரைபடம்',
    globe3D: '3D உலகக் கோளம்',
    copilot: 'AI அவசர உதவி வழிகாட்டி',
    reportIncident: 'விபத்தை பதிவு செய்க',
    needHelpSOS: 'எனக்கு உதவி தேவை (SOS)',
    familySafety: 'குடும்ப பாதுகாப்பு வட்டம்',
    verifiedResources: 'சரிபார்க்கப்பட்ட வளங்கள்',
    commandCenter: 'அதிகார கட்டுப்பாட்டு மையம்',
    simulationLab: 'பேரழிவு மாதிரி ஆய்வகம்',
    activeAlerts: 'நேரலை அவசர எச்சரிக்கைகள்',
    riskScore: 'கணக்கிடப்பட்ட ஆபத்து குறியீடு',
    emergencyContacts: 'அவசர உதவி எண்கள்',
    offlineBanner: 'ஆஃப்லைன் — நேரலை தரவு கிடைக்கவில்லை',
    selectState: 'மாநிலத்தைத் தேர்ந்தெடுக்கவும்',
    selectDistrict: 'மாவட்டத்தைத் தேர்ந்தெடுக்கவும்',
    selectSubdivision: 'வட்டத்தைத் தேர்ந்தெடுக்கவும் (Taluk)',
    selectLocality: 'பகுதியைத் தேர்ந்தெடுக்கவும்',
    liveTelemetryConnected: 'நேரலை இணைப்பு செயலில் உள்ளது',
    officialSourceOnly: 'அரசாங்க மற்றும் சரிபார்க்கப்பட்ட தரவுகள் மட்டுமே',
    footerRights: '© 2026 ResQLive AI. உலகளாவிய அவசர நுண்ணறிவு தளம்.',
    developedBy: 'உருவாக்கியவர் MOHITH S',
    contactEmail: 'smohith002@gmail.com',
    disclaimer: 'AI ஒருபோதும் தன்னிச்சையாக பாதுகாப்பை அறிவிக்காது. அரசு வழிகாட்டுதல்களைப் பின்பற்றவும்.'
  },
  hi: {
    brand: 'रेस्क्यूलाइव एआई (ResQLive AI)',
    tagline: 'सुरक्षा। तैयारी। त्वरित प्रतिक्रिया।',
    protectPrepareRespond: 'सुरक्षा। तैयारी। त्वरित प्रतिक्रिया।',
    indiaMode: '🇮🇳 भारत / राष्ट्रीय',
    internationalMode: '🌍 अंतर्राष्ट्रीय',
    liveMap: 'लाइव भू-स्थानिक मानचित्र',
    tacticalGIS: '2D सामरिक जीआईएस',
    globe3D: '3D पृथ्वी ग्लोब',
    copilot: 'एआई आपातकालीन सहायक',
    reportIncident: 'घटना की रिपोर्ट करें',
    needHelpSOS: 'मुझे मदद चाहिए (SOS)',
    familySafety: 'परिवार सुरक्षा चक्र',
    verifiedResources: 'सत्यापित आपातकालीन संसाधन',
    commandCenter: 'कमांड सेंटर',
    simulationLab: 'आपदा सिमुलेशन लैब',
    activeAlerts: 'सक्रिय आपातकालीन अलर्ट',
    riskScore: 'जोखिम सूचकांक',
    emergencyContacts: 'आपातकालीन हेल्पलाइन',
    offlineBanner: 'ऑफ़लाइन — लाइव डेटा अनुपलब्ध',
    selectState: 'राज्य / केंद्र शासित प्रदेश चुनें',
    selectDistrict: 'जिला चुनें',
    selectSubdivision: 'तहसील / मंडल / ब्लॉक चुनें',
    selectLocality: 'क्षेत्र / नगर चुनें',
    liveTelemetryConnected: 'लाइव टेलीमेट्री सक्रिय',
    officialSourceOnly: 'केवल आधिकारिक एवं सत्यापित स्रोतों पर आधारित',
    footerRights: '© 2026 ResQLive AI. वैश्विक वास्तविक समय आपातकालीन खुफिया मंच।',
    developedBy: 'MOHITH S द्वारा विकसित',
    contactEmail: 'smohith002@gmail.com',
    disclaimer: 'एआई कभी भी स्वतंत्र रूप से सुरक्षा घोषित नहीं करता है। आधिकारिक एनडीआरएफ निर्देशों का पालन करें।'
  }
};
