// ResQLive AI — Types & Data Contracts
export type CountryMode = 'INDIA' | 'INTERNATIONAL';

export type UserRole =
  | 'CITIZEN'
  | 'VOLUNTEER'
  | 'VERIFIED_ORGANIZATION'
  | 'EMERGENCY_OPERATOR'
  | 'LOCAL_AUTHORITY'
  | 'REGIONAL_AUTHORITY'
  | 'NATIONAL_AUTHORITY'
  | 'ADMINISTRATOR'
  | 'SUPER_ADMIN';

export type VerificationTier =
  | 'OFFICIAL'
  | 'VERIFIED_ORGANIZATION'
  | 'COMMUNITY_REPORT'
  | 'UNVERIFIED'
  | 'AI_ASSISTED';

export type DisasterCategory =
  | 'EARTHQUAKE'
  | 'FLOOD'
  | 'CYCLONE'
  | 'WILDFIRE'
  | 'STORM'
  | 'HEATWAVE'
  | 'LANDSLIDE'
  | 'TSUNAMI'
  | 'INFRASTRUCTURE'
  | 'MEDICAL'
  | 'OTHER';

export type SeverityLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface GeoCoordinate {
  lat: number;
  lng: number;
  altitude?: number;
  accuracy?: number;
}

export interface IndiaGeoHierarchy {
  state: string;
  district: string;
  subdivisionType: 'Taluk' | 'Tehsil' | 'Mandal' | 'Block' | 'Subdivision';
  subdivisionName: string;
  locality: string;
  ward?: string;
  pincode?: string;
}

export interface InternationalGeoHierarchy {
  countryCode: string;
  countryName: string;
  divisionLevel1Label: string; // e.g. State / Prefecture / Region / Province
  divisionLevel1Value: string;
  divisionLevel2Label: string; // e.g. County / Municipality / Department
  divisionLevel2Value: string;
  locality: string;
  postalCode?: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  mode: CountryMode;
  indiaGeo?: IndiaGeoHierarchy;
  intlGeo?: InternationalGeoHierarchy;
  phone?: string;
  emergencyContact?: string;
  bloodGroup?: string;
  isVerified: boolean;
  assignedJurisdiction?: {
    scopeLevel: 'NATIONAL' | 'STATE' | 'DISTRICT' | 'LOCAL';
    country: string;
    stateOrRegion?: string;
    districtOrCounty?: string;
    locality?: string;
  };
}

export interface LiveDisasterEvent {
  id: string;
  title: string;
  category: DisasterCategory;
  severity: SeverityLevel;
  location: GeoCoordinate;
  locationName: string;
  country: string;
  stateOrRegion?: string;
  districtOrCounty?: string;
  source: string;
  sourceType: 'USGS' | 'OPEN_METEO' | 'GDACS' | 'NASA_FIRMS' | 'NDMA_INDIA' | 'CITIZEN' | 'OFFICIAL_FEED';
  verification: VerificationTier;
  magnitude?: number; // e.g. Richter scale or wind speed km/h
  depthKm?: number;
  affectedRadiusKm: number;
  publishedAt: string;
  updatedAt: string;
  expiresAt?: string;
  status: 'ACTIVE' | 'CONTAINED' | 'MONITORING' | 'RESOLVED';
  summary: string;
  officialAdvisory?: string;
  rawPayload?: Record<string, any>;
}

export interface CitizenIncidentReport {
  id: string;
  reporterName?: string;
  category: DisasterCategory;
  severity: SeverityLevel;
  description: string;
  location: GeoCoordinate;
  locationName: string;
  timestamp: string;
  verification: VerificationTier;
  imageUrl?: string;
  aiDamageAnalysis?: {
    detectedHazard: string;
    confidenceScore: number;
    severityEstimate: SeverityLevel;
    evidenceKeywords: string[];
    needsHumanReview: boolean;
  };
  voiceTranscript?: string;
  clusterParentId?: string; // Duplicate detection cluster
  duplicateCount: number;
  status: 'REPORTED' | 'CLASSIFIED' | 'VERIFIED' | 'ASSIGNED' | 'IN_PROGRESS' | 'RESOLVED';
  assignedTeamId?: string;
  upvotes: number;
}

export interface EmergencyResource {
  id: string;
  name: string;
  type: 'HOSPITAL' | 'SHELTER' | 'RELIEF_CAMP' | 'FIRE_STATION' | 'POLICE' | 'FOOD_WATER' | 'ACCESSIBLE_FACILITY';
  location: GeoCoordinate;
  address: string;
  phone: string;
  operationalStatus: 'OPEN' | 'LIMITED' | 'FULL' | 'CLOSED';
  capacityTotal: number;
  capacityAvailable: number;
  verifiedBy: string;
  lastVerifiedAt: string;
  distanceKm?: number;
  specialAmenities: string[]; // e.g. ["Oxygen", "Wheelchair Ramp", "Pediatric Triage", "Generator Power"]
}

export interface FamilyMemberStatus {
  id: string;
  name: string;
  relation: string;
  phone: string;
  status: 'SAFE' | 'NEED_ASSISTANCE' | 'EMERGENCY' | 'UNKNOWN';
  lastCheckIn: string;
  batteryLevel?: number;
  location?: GeoCoordinate;
  locationShared: boolean;
  message?: string;
}

export interface ResponseTeam {
  id: string;
  name: string;
  unitType: 'SEARCH_AND_RESCUE' | 'MEDICAL_TRIAGE' | 'FIRE_HAZMAT' | 'BOAT_EVACUATION' | 'LOGISTICS_SUPPLY';
  status: 'AVAILABLE' | 'ASSIGNED' | 'EN_ROUTE' | 'ON_SCENE' | 'COMPLETED';
  personnelCount: number;
  assignedIncidentId?: string;
  jurisdiction: string;
  contactFreq: string;
  equipment: string[];
}

export interface ResourceInventory {
  id: string;
  item: string;
  category: 'MEDICAL' | 'FOOD_RATIONS' | 'WATER_LITRES' | 'RESCUE_BOATS' | 'POWER_GENERATORS' | 'TARPAULIN_TENTS';
  totalStock: number;
  allocated: number;
  available: number;
  unit: string;
  warehouseLocation: string;
}

export interface DisasterSimulationScenario {
  id: string;
  title: string;
  category: DisasterCategory;
  regionName: string;
  center: GeoCoordinate;
  description: string;
  timelineSteps: {
    minuteOffset: number;
    phase: string;
    eventDescription: string;
    affectedRadiusKm: number;
    riskScore: number;
    simulatedIncidents: number;
    resourcePressurePct: number;
    recommendedActions: string[];
  }[];
}

export interface RiskAssessment {
  score: number; // 0 to 100
  tier: 'MINIMAL' | 'MODERATE' | 'ELEVATED' | 'HIGH' | 'EXTREME';
  factors: {
    label: string;
    weight: number;
    detail: string;
  }[];
  explanation: string;
}

export interface ProviderHealthStatus {
  name: string;
  endpoint: string;
  status: 'CONNECTED' | 'DEGRADED' | 'RATE_LIMITED' | 'OFFLINE';
  latencyMs: number;
  lastSuccessfulFetch: string;
  totalRecordsFetched: number;
}
