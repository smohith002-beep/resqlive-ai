// Offline Storage & Resilience Service
// Stores critical emergency contacts, disaster preparedness checklists, and cached offline data

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  type: 'NATIONAL' | 'STATE' | 'PERSONAL' | 'HOSPITAL';
}

export interface PreparednessGuide {
  category: string;
  title: string;
  steps: string[];
}

export const NATIONAL_EMERGENCY_NUMBERS: Record<string, { label: string; number: string; desc: string }[]> = {
  INDIA: [
    { label: 'National Emergency Helpline (All-in-One)', number: '112', desc: 'Unified pan-India emergency number for Police, Fire, Ambulance' },
    { label: 'NDRF Disaster Management Helpline', number: '1078', desc: 'National Disaster Response Force HQ Control Room' },
    { label: 'State Disaster Management Control', number: '1070', desc: 'State emergency operations centre helpline' },
    { label: 'District Disaster Management Control', number: '1077', desc: 'Collectorate emergency operations' },
    { label: 'Ambulance Emergency Services', number: '108', desc: 'Medical emergency triage & transport' },
    { label: 'Fire Service Dispatch', number: '101', desc: 'Fire & Hazmat rescue' },
    { label: 'Police Emergency Assistance', number: '100', desc: 'Law enforcement & immediate protection' },
    { label: 'Women Emergency Helpline', number: '1091', desc: '24x7 women safety & protection' }
  ],
  INTERNATIONAL: [
    { label: 'United States (911)', number: '911', desc: 'Police, Fire, EMS Emergency Dispatch' },
    { label: 'United Kingdom (999 / 112)', number: '999', desc: 'Police, Fire, Ambulance, Coastguard' },
    { label: 'European Union (112)', number: '112', desc: 'Pan-European Unified Emergency Number' },
    { label: 'Japan Emergency Services', number: '119 / 110', desc: '119 Ambulance/Fire, 110 Police' },
    { label: 'Australia Emergency Services', number: '000', desc: 'Triple Zero Police, Fire, Ambulance' },
    { label: 'Canada Emergency Services', number: '911', desc: 'National Emergency Response' }
  ]
};

export const PREPAREDNESS_GUIDES: PreparednessGuide[] = [
  {
    category: 'FLOOD',
    title: 'Flash Flood & Urban Inundation Protocol',
    steps: [
      'Store at least 15 liters of drinking water per person in sealed containers.',
      'Move valuable electronics and important documents (Aadhaar, Passport, deeds) to the upper floor in waterproof bags.',
      'Switch off main electricity breaker and cooking gas valves before water enters.',
      'Never drive or walk through flooded underpasses or fast-flowing water channels.',
      'Keep emergency whistle, torch with spare batteries, and high-frequency radio ready.'
    ]
  },
  {
    category: 'EARTHQUAKE',
    title: 'Seismic Shock & Tremor Protocol',
    steps: [
      'DROP down onto your hands and knees.',
      'COVER your head and neck under a sturdy table or desk.',
      'HOLD ON to your shelter until shaking stops.',
      'If in a high-rise building, stay away from glass windows and DO NOT use elevators.',
      'If outdoors, move away from power poles, high-rise facades, and sinkhole zones.'
    ]
  },
  {
    category: 'CYCLONE',
    title: 'Severe Cyclone & Coastal Surge Protocol',
    steps: [
      'Board up or tape glass windows with criss-cross heavy duct tape.',
      'Anchor all loose rooftop items, solar panels, and asbestos/tin sheets.',
      'Fully charge mobile devices, power banks, and battery-powered LED lanterns.',
      'Keep dry rations, ready-to-eat biscuits, and basic medication kits for 72 hours.',
      'Follow official evacuation mandates to concrete multi-hazard relief shelters immediately.'
    ]
  },
  {
    category: 'WILDFIRE',
    title: 'Wildfire Interface & Dense Smoke Protocol',
    steps: [
      'Create a 10-meter defensible perimeter by clearing dry brush and combustible timber.',
      'Close all external windows, blinds, and intake vents; run HEPA filtration if available.',
      'Wear N95/FFP2 protective respirators to shield against toxic particulate matter (PM2.5).',
      'Keep Go-Bag in your vehicle with keys in ignition, parked facing outwards for rapid exit.'
    ]
  }
];

export class OfflineStorageService {
  private static STORAGE_KEY_SAVED_LOCATIONS = 'resqlive_saved_locations';
  private static STORAGE_KEY_FAMILY_MEMBERS = 'resqlive_family_members';
  private static STORAGE_KEY_SAVED_INCIDENTS = 'resqlive_offline_incidents';
  private static STORAGE_KEY_LANGUAGE = 'resqlive_user_language';

  public static getSavedLocations(): { label: string; lat: number; lng: number }[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY_SAVED_LOCATIONS);
      return data ? JSON.parse(data) : [
        { label: 'Home Base (Primary)', lat: 11.0168, lng: 76.9558 },
        { label: 'Workplace / Office Hub', lat: 13.0827, lng: 80.2707 }
      ];
    } catch {
      return [];
    }
  }

  public static saveLocation(loc: { label: string; lat: number; lng: number }) {
    const list = this.getSavedLocations();
    list.push(loc);
    localStorage.setItem(this.STORAGE_KEY_SAVED_LOCATIONS, JSON.stringify(list));
  }

  public static getStoredLanguage(): string {
    return localStorage.getItem(this.STORAGE_KEY_LANGUAGE) || 'en';
  }

  public static setStoredLanguage(lang: string) {
    localStorage.setItem(this.STORAGE_KEY_LANGUAGE, lang);
  }
}
