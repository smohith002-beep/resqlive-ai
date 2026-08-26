import React, { useState } from 'react';
import { Shield, MapPin, User, Globe, Check, Lock, ChevronRight, X, Sparkles } from 'lucide-react';
import { CountryMode, UserRole, UserProfile, IndiaGeoHierarchy, InternationalGeoHierarchy } from '../../types';
import { INDIA_STATES_DATA, getIndiaState, getIndiaDistrict } from '../../services/geo/indiaGeoData';
import { INTERNATIONAL_COUNTRIES, getIntlCountry } from '../../services/geo/internationalGeoData';

interface AuthModalProps {
  currentUser: UserProfile;
  onClose: () => void;
  onSaveProfile: (profile: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  currentUser,
  onClose,
  onSaveProfile
}) => {
  const [mode, setMode] = useState<CountryMode>(currentUser.mode);
  const [role, setRole] = useState<UserRole>(currentUser.role);
  const [fullName, setFullName] = useState(currentUser.fullName);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone || '');

  // India Cascading Form State
  const [selectedIndiaState, setSelectedIndiaState] = useState<string>(currentUser.indiaGeo?.state || 'Tamil Nadu');
  const [selectedIndiaDistrict, setSelectedIndiaDistrict] = useState<string>(currentUser.indiaGeo?.district || 'Coimbatore');
  const [selectedIndiaSubdivision, setSelectedIndiaSubdivision] = useState<string>(currentUser.indiaGeo?.subdivisionName || 'Coimbatore North');
  const [selectedIndiaLocality, setSelectedIndiaLocality] = useState<string>(currentUser.indiaGeo?.locality || 'Gandhipuram');
  const [selectedIndiaWard, setSelectedIndiaWard] = useState<string>(currentUser.indiaGeo?.ward || 'Ward 12');
  const [indiaPincode, setIndiaPincode] = useState<string>(currentUser.indiaGeo?.pincode || '641012');

  // International Cascading Form State
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>(currentUser.intlGeo?.countryCode || 'US');
  const [selectedLevel1, setSelectedLevel1] = useState<string>(currentUser.intlGeo?.divisionLevel1Value || 'California');
  const [selectedLevel2, setSelectedLevel2] = useState<string>(currentUser.intlGeo?.divisionLevel2Value || 'Los Angeles County');
  const [selectedIntlLocality, setSelectedIntlLocality] = useState<string>(currentUser.intlGeo?.locality || 'Los Angeles');
  const [intlPostalCode, setIntlPostalCode] = useState<string>(currentUser.intlGeo?.postalCode || '90001');

  // India cascading helpers
  const currentIndiaStateObj = getIndiaState(selectedIndiaState);
  const districtList = currentIndiaStateObj?.districts || [];
  const currentDistrictObj = districtList.find(d => d.name === selectedIndiaDistrict) || districtList[0];
  const subdivisionList = currentDistrictObj?.subdivisions || [];
  const currentSubdivisionObj = subdivisionList.find(s => s.name === selectedIndiaSubdivision) || subdivisionList[0];
  const localityList = currentSubdivisionObj?.localities || [];
  const wardList = currentSubdivisionObj?.wards || [];

  // International cascading helpers
  const currentIntlCountryObj = getIntlCountry(selectedCountryCode) || INTERNATIONAL_COUNTRIES[0];
  const level1List = currentIntlCountryObj.divisions;
  const currentLevel1Obj = level1List.find(d => d.name === selectedLevel1) || level1List[0];
  const level2List = currentLevel1Obj?.level2Divisions || [];
  const currentLevel2Obj = level2List.find(l2 => l2.name === selectedLevel2) || level2List[0];
  const intlLocalityList = currentLevel2Obj?.localities || [];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    let indiaGeo: IndiaGeoHierarchy | undefined;
    let intlGeo: InternationalGeoHierarchy | undefined;
    let assignedJurisdiction: UserProfile['assignedJurisdiction'];

    if (mode === 'INDIA') {
      indiaGeo = {
        state: selectedIndiaState,
        district: selectedIndiaDistrict,
        subdivisionType: currentIndiaStateObj?.subdivisionTerminology || 'Taluk',
        subdivisionName: selectedIndiaSubdivision,
        locality: selectedIndiaLocality,
        ward: selectedIndiaWard,
        pincode: indiaPincode
      };

      // Assign authority scope
      if (role === 'NATIONAL_AUTHORITY' || role === 'SUPER_ADMIN' || role === 'ADMINISTRATOR') {
        assignedJurisdiction = { scopeLevel: 'NATIONAL', country: 'India' };
      } else if (role === 'REGIONAL_AUTHORITY') {
        assignedJurisdiction = { scopeLevel: 'STATE', country: 'India', stateOrRegion: selectedIndiaState };
      } else if (role === 'LOCAL_AUTHORITY' || role === 'EMERGENCY_OPERATOR') {
        assignedJurisdiction = { scopeLevel: 'DISTRICT', country: 'India', stateOrRegion: selectedIndiaState, districtOrCounty: selectedIndiaDistrict, locality: selectedIndiaLocality };
      }
    } else {
      intlGeo = {
        countryCode: selectedCountryCode,
        countryName: currentIntlCountryObj.countryName,
        divisionLevel1Label: currentIntlCountryObj.level1Label,
        divisionLevel1Value: selectedLevel1,
        divisionLevel2Label: currentIntlCountryObj.level2Label,
        divisionLevel2Value: selectedLevel2,
        locality: selectedIntlLocality,
        postalCode: intlPostalCode
      };

      if (role === 'NATIONAL_AUTHORITY' || role === 'SUPER_ADMIN' || role === 'ADMINISTRATOR') {
        assignedJurisdiction = { scopeLevel: 'NATIONAL', country: currentIntlCountryObj.countryName };
      } else if (role === 'REGIONAL_AUTHORITY') {
        assignedJurisdiction = { scopeLevel: 'STATE', country: currentIntlCountryObj.countryName, stateOrRegion: selectedLevel1 };
      } else if (role === 'LOCAL_AUTHORITY' || role === 'EMERGENCY_OPERATOR') {
        assignedJurisdiction = { scopeLevel: 'LOCAL', country: currentIntlCountryObj.countryName, stateOrRegion: selectedLevel1, districtOrCounty: selectedLevel2, locality: selectedIntlLocality };
      }
    }

    const updatedProfile: UserProfile = {
      ...currentUser,
      fullName: fullName || 'Authorized Officer',
      email: email || 'user@resqlive.ai',
      phone,
      role,
      mode,
      indiaGeo,
      intlGeo,
      assignedJurisdiction,
      isVerified: role !== 'CITIZEN'
    };

    onSaveProfile(updatedProfile);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: 720 }}>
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
              <User size={18} color="var(--accent-cyan)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', color: '#FFFFFF', margin: 0 }}>
                Profile & Geospatial Jurisdiction Assignment
              </h3>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                CONFIGURABLE GEOGRAPHIC ENGINE • ROLE ACCESS CONTROL
              </span>
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSave} style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 16, maxHeight: '80vh', overflowY: 'auto' }}>
          {/* Dual World Switcher Buttons */}
          <div>
            <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
              WHERE ARE YOU ACCESSING RESQLIVE FROM?
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button
                type="button"
                onClick={() => setMode('INDIA')}
                style={{
                  background: mode === 'INDIA' ? 'rgba(0, 229, 255, 0.18)' : 'rgba(15, 23, 38, 0.8)',
                  border: `1.5px solid ${mode === 'INDIA' ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                  color: mode === 'INDIA' ? '#FFFFFF' : 'var(--text-secondary)',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8
                }}
              >
                <span>🇮🇳</span> India / National Geographic System
              </button>
              <button
                type="button"
                onClick={() => setMode('INTERNATIONAL')}
                style={{
                  background: mode === 'INTERNATIONAL' ? 'rgba(0, 229, 255, 0.18)' : 'rgba(15, 23, 38, 0.8)',
                  border: `1.5px solid ${mode === 'INTERNATIONAL' ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                  color: mode === 'INTERNATIONAL' ? '#FFFFFF' : 'var(--text-secondary)',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8
                }}
              >
                <span>🌍</span> International Adaptive System
              </button>
            </div>
          </div>

          {/* User Account Info & Role Selection */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                FULL NAME
              </label>
              <input
                type="text"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                className="input-control"
                placeholder="e.g. Mohith S"
                required
              />
            </div>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                OPERATIONAL ROLE
              </label>
              <select
                value={role}
                onChange={e => setRole(e.target.value as UserRole)}
                className="select-control"
              >
                <option value="CITIZEN">👤 Citizen (Public Safety)</option>
                <option value="VOLUNTEER">🤝 Volunteer First Responder</option>
                <option value="VERIFIED_ORGANIZATION">🏥 Verified Organization / Hospital</option>
                <option value="EMERGENCY_OPERATOR">🎧 Emergency Operator Dispatch</option>
                <option value="LOCAL_AUTHORITY">🏛️ Local Authority (District/Taluk)</option>
                <option value="REGIONAL_AUTHORITY">🏢 Regional / State Authority</option>
                <option value="NATIONAL_AUTHORITY">🇮🇳 National Authority (NDMA/FEMA)</option>
                <option value="ADMINISTRATOR">⚙️ System Administrator</option>
                <option value="SUPER_ADMIN">⚡ Super Admin (Global Mission Command)</option>
              </select>
            </div>
          </div>

          {/* DUAL WORLD FORM: INDIA CASCADING HIERARCHY */}
          {mode === 'INDIA' ? (
            <div style={{ background: 'rgba(15, 23, 38, 0.85)', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-md)', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                  INDIA ADMINISTRATIVE GEOGRAPHY (CASCADING)
                </span>
              </div>

              {/* State & District */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                    STATE / UNION TERRITORY
                  </label>
                  <select
                    value={selectedIndiaState}
                    onChange={e => {
                      const stateName = e.target.value;
                      setSelectedIndiaState(stateName);
                      const sObj = getIndiaState(stateName);
                      if (sObj && sObj.districts.length > 0) {
                        const firstDist = sObj.districts[0];
                        setSelectedIndiaDistrict(firstDist.name);
                        if (firstDist.subdivisions.length > 0) {
                          const firstSub = firstDist.subdivisions[0];
                          setSelectedIndiaSubdivision(firstSub.name);
                          setSelectedIndiaLocality(firstSub.localities[0] || '');
                          setSelectedIndiaWard(firstSub.wards?.[0] || '');
                        }
                      }
                    }}
                    className="select-control"
                  >
                    {INDIA_STATES_DATA.map(st => (
                      <option key={st.code} value={st.name}>
                        {st.name} ({st.type})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                    DISTRICT
                  </label>
                  <select
                    value={selectedIndiaDistrict}
                    onChange={e => {
                      const distName = e.target.value;
                      setSelectedIndiaDistrict(distName);
                      const dObj = districtList.find(d => d.name === distName);
                      if (dObj && dObj.subdivisions.length > 0) {
                        const firstSub = dObj.subdivisions[0];
                        setSelectedIndiaSubdivision(firstSub.name);
                        setSelectedIndiaLocality(firstSub.localities[0] || '');
                        setSelectedIndiaWard(firstSub.wards?.[0] || '');
                      }
                    }}
                    className="select-control"
                  >
                    {districtList.map(dist => (
                      <option key={dist.name} value={dist.name}>{dist.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* State-aware Subdivision & Locality */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                    {currentIndiaStateObj?.subdivisionTerminology || 'Taluk'} / SUB-DISTRICT
                  </label>
                  <select
                    value={selectedIndiaSubdivision}
                    onChange={e => {
                      const subName = e.target.value;
                      setSelectedIndiaSubdivision(subName);
                      const sObj = subdivisionList.find(s => s.name === subName);
                      if (sObj) {
                        setSelectedIndiaLocality(sObj.localities[0] || '');
                        setSelectedIndiaWard(sObj.wards?.[0] || '');
                      }
                    }}
                    className="select-control"
                  >
                    {subdivisionList.map(sub => (
                      <option key={sub.name} value={sub.name}>{sub.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                    CITY / TOWN / VILLAGE / LOCALITY
                  </label>
                  <select
                    value={selectedIndiaLocality}
                    onChange={e => setSelectedIndiaLocality(e.target.value)}
                    className="select-control"
                  >
                    {localityList.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Optional Ward & PIN */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                    MUNICIPAL WARD (OPTIONAL)
                  </label>
                  {wardList.length > 0 ? (
                    <select
                      value={selectedIndiaWard}
                      onChange={e => setSelectedIndiaWard(e.target.value)}
                      className="select-control"
                    >
                      {wardList.map(w => (
                        <option key={w} value={w}>{w}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      placeholder="e.g. Ward 14"
                      value={selectedIndiaWard}
                      onChange={e => setSelectedIndiaWard(e.target.value)}
                      className="input-control"
                    />
                  )}
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                    POSTAL PIN CODE (INDIA)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 641012"
                    value={indiaPincode}
                    onChange={e => setIndiaPincode(e.target.value)}
                    className="input-control"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* DUAL WORLD FORM: INTERNATIONAL ADAPTIVE HIERARCHY */
            <div style={{ background: 'rgba(15, 23, 38, 0.85)', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-md)', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                  INTERNATIONAL ADAPTIVE GEOGRAPHY
                </span>
              </div>

              {/* Country Selection */}
              <div>
                <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                  COUNTRY
                </label>
                <select
                  value={selectedCountryCode}
                  onChange={e => {
                    const cCode = e.target.value;
                    setSelectedCountryCode(cCode);
                    const cObj = getIntlCountry(cCode);
                    if (cObj && cObj.divisions.length > 0) {
                      const firstL1 = cObj.divisions[0];
                      setSelectedLevel1(firstL1.name);
                      if (firstL1.level2Divisions.length > 0) {
                        const firstL2 = firstL1.level2Divisions[0];
                        setSelectedLevel2(firstL2.name);
                        setSelectedIntlLocality(firstL2.localities[0] || '');
                      }
                    }
                  }}
                  className="select-control"
                >
                  {INTERNATIONAL_COUNTRIES.map(cntry => (
                    <option key={cntry.countryCode} value={cntry.countryCode}>
                      {cntry.countryName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dynamic Level 1 & Level 2 Labels */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                    {currentIntlCountryObj.level1Label.toUpperCase()}
                  </label>
                  <select
                    value={selectedLevel1}
                    onChange={e => {
                      const l1Name = e.target.value;
                      setSelectedLevel1(l1Name);
                      const l1Obj = level1List.find(d => d.name === l1Name);
                      if (l1Obj && l1Obj.level2Divisions.length > 0) {
                        const firstL2 = l1Obj.level2Divisions[0];
                        setSelectedLevel2(firstL2.name);
                        setSelectedIntlLocality(firstL2.localities[0] || '');
                      }
                    }}
                    className="select-control"
                  >
                    {level1List.map(l1 => (
                      <option key={l1.name} value={l1.name}>{l1.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                    {currentIntlCountryObj.level2Label.toUpperCase()}
                  </label>
                  <select
                    value={selectedLevel2}
                    onChange={e => {
                      const l2Name = e.target.value;
                      setSelectedLevel2(l2Name);
                      const l2Obj = level2List.find(d => d.name === l2Name);
                      if (l2Obj) {
                        setSelectedIntlLocality(l2Obj.localities[0] || '');
                      }
                    }}
                    className="select-control"
                  >
                    {level2List.map(l2 => (
                      <option key={l2.name} value={l2.name}>{l2.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dynamic Level 3 / Locality & Postal Code */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                    {currentIntlCountryObj.level3Label.toUpperCase()}
                  </label>
                  <select
                    value={selectedIntlLocality}
                    onChange={e => setSelectedIntlLocality(e.target.value)}
                    className="select-control"
                  >
                    {intlLocalityList.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                    POSTAL / ZIP CODE
                  </label>
                  <input
                    type="text"
                    value={intlPostalCode}
                    onChange={e => setIntlPostalCode(e.target.value)}
                    placeholder="e.g. 90001 / SW1A 1AA"
                    className="input-control"
                  />
                </div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              <Check size={16} />
              Save Profile & Apply Geographic Scope
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
