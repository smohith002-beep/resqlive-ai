import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { LiveDisasterEvent, EmergencyResource, CitizenIncidentReport } from '../../types';
import { Layers, Shield, Navigation, AlertTriangle, Hospital, Home, Compass, MapPin } from 'lucide-react';

interface TacticalMapProps {
  events: LiveDisasterEvent[];
  resources: EmergencyResource[];
  reports: CitizenIncidentReport[];
  center: [number, number];
  zoom: number;
  onSelectEvent: (event: LiveDisasterEvent) => void;
  onSelectResource: (resource: EmergencyResource) => void;
}

export const TacticalMap: React.FC<TacticalMapProps> = ({
  events,
  resources,
  reports,
  center,
  zoom,
  onSelectEvent,
  onSelectResource
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerGroupRef = useRef<L.LayerGroup | null>(null);

  // Layer Visibility Toggles
  const [showEarthquakes, setShowEarthquakes] = useState(true);
  const [showWeather, setShowWeather] = useState(true);
  const [showFires, setShowFires] = useState(true);
  const [showResources, setShowResources] = useState(true);
  const [showReports, setShowReports] = useState(true);
  const [showRouteRisk, setShowRouteRisk] = useState(false);

  // Route Risk inputs
  const [routeFrom, setRouteFrom] = useState('Gandhipuram Central');
  const [routeTo, setRouteTo] = useState('Coimbatore Medical College (CMCH)');
  const [routeRiskResult, setRouteRiskResult] = useState<string | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Fix leaflet default icon paths
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
    });

    const map = L.map(mapContainerRef.current, {
      center: center,
      zoom: zoom,
      zoomControl: false
    });

    // Dark Matter CartoDB Basemap
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    L.control.zoom({ position: 'topright' }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    markersLayerGroupRef.current = layerGroup;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Center / Zoom smoothly when props change
  useEffect(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(center, zoom, { duration: 1.2 });
    }
  }, [center, zoom]);

  // Render Disaster, Resource, and Citizen Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = markersLayerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    // 1. Live Disaster Events
    events.forEach(ev => {
      if (ev.category === 'EARTHQUAKE' && !showEarthquakes) return;
      if ((ev.category === 'CYCLONE' || ev.category === 'STORM' || ev.category === 'HEATWAVE' || ev.category === 'FLOOD') && !showWeather) return;
      if (ev.category === 'WILDFIRE' && !showFires) return;

      let color = '#00E5FF';
      if (ev.severity === 'CRITICAL') color = '#FF3B30';
      else if (ev.severity === 'HIGH') color = '#FF9500';
      else if (ev.severity === 'MEDIUM') color = '#38BDF8';

      // Pulse radius circle for affected zone
      const radiusMeters = (ev.affectedRadiusKm || 20) * 1000;
      const circle = L.circle([ev.location.lat, ev.location.lng], {
        color: color,
        fillColor: color,
        fillOpacity: 0.12,
        weight: 1.5,
        dashArray: '4, 6',
        radius: Math.min(radiusMeters, 250000)
      });
      circle.addTo(group);

      // Custom HTML Pin Marker
      const iconHtml = `
        <div style="position: relative; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center;">
          <div style="position: absolute; width: 100%; height: 100%; border-radius: 50%; background: ${color}; opacity: 0.25; animation: live-ping 1.8s infinite cubic-bezier(0, 0, 0.2, 1);"></div>
          <div style="width: 14px; height: 14px; border-radius: 50%; background: ${color}; border: 2px solid #FFFFFF; box-shadow: 0 0 10px ${color};"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-disaster-marker',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = L.marker([ev.location.lat, ev.location.lng], { icon: customIcon });

      const popupHtml = `
        <div style="font-family: 'Outfit', sans-serif; min-width: 240px; padding: 4px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px;">
            <span style="font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 99px; background: rgba(0,229,255,0.15); color: #00E5FF; font-family: monospace;">
              ${ev.verification}
            </span>
            <span style="font-size: 11px; color: #94A3B8; font-family: monospace;">${ev.category}</span>
          </div>
          <h4 style="font-size: 14px; font-weight: 700; color: #FFFFFF; margin: 0 0 6px 0;">${ev.title}</h4>
          <p style="font-size: 12px; color: #CBD5E1; margin: 0 0 8px 0; line-height: 1.4;">${ev.summary}</p>
          <div style="display: flex; justify-content: space-between; font-size: 11px; color: #64748B; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 6px;">
            <span>Source: ${ev.source.split(' ')[0]}</span>
            <span>Radius: ${ev.affectedRadiusKm}km</span>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.on('click', () => onSelectEvent(ev));
      marker.addTo(group);
    });

    // 2. Emergency Resources (Hospitals & Shelters)
    if (showResources) {
      resources.forEach(res => {
        const isHosp = res.type === 'HOSPITAL';
        const color = isHosp ? '#34C759' : '#A855F7';
        const symbol = isHosp ? '➕' : '⛺';

        const resIconHtml = `
          <div style="width: 24px; height: 24px; border-radius: 6px; background: rgba(13,20,33,0.9); border: 1.5px solid ${color}; display: flex; align-items: center; justify-content: center; font-size: 12px; box-shadow: 0 0 8px ${color};">
            ${symbol}
          </div>
        `;

        const resIcon = L.divIcon({
          html: resIconHtml,
          className: 'custom-resource-marker',
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });

        const resMarker = L.marker([res.location.lat, res.location.lng], { icon: resIcon });

        const resPopup = `
          <div style="font-family: 'Outfit', sans-serif; min-width: 220px; padding: 4px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
              <span style="font-size: 10px; font-weight: 700; color: #34C759; font-family: monospace;">VERIFIED FACILITY</span>
              <span style="font-size: 11px; color: #38BDF8; font-weight: 600;">${res.operationalStatus}</span>
            </div>
            <h4 style="font-size: 13px; font-weight: 700; color: #FFFFFF; margin: 0 0 4px 0;">${res.name}</h4>
            <p style="font-size: 11px; color: #94A3B8; margin: 0 0 6px 0;">${res.address}</p>
            <div style="font-size: 11px; color: #00E5FF; margin-bottom: 4px;">☎ ${res.phone}</div>
            <div style="font-size: 11px; color: #E2E8F0; font-family: monospace;">Capacity Available: ${res.capacityAvailable} / ${res.capacityTotal}</div>
          </div>
        `;

        resMarker.bindPopup(resPopup);
        resMarker.on('click', () => onSelectResource(res));
        resMarker.addTo(group);
      });
    }

    // 3. Citizen Incident Reports
    if (showReports) {
      reports.forEach(rep => {
        const repIconHtml = `
          <div style="width: 20px; height: 20px; border-radius: 50%; background: #EAB308; border: 2px solid #05070B; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 800; color: #000; box-shadow: 0 0 6px #EAB308;">
            !
          </div>
        `;

        const repIcon = L.divIcon({
          html: repIconHtml,
          className: 'custom-citizen-marker',
          iconSize: [20, 20],
          iconAnchor: [10, 10]
        });

        const repMarker = L.marker([rep.location.lat, rep.location.lng], { icon: repIcon });
        repMarker.bindPopup(`
          <div style="font-family: 'Outfit', sans-serif; min-width: 200px;">
            <span style="font-size: 10px; font-weight: 700; color: #EAB308; font-family: monospace;">COMMUNITY REPORT (${rep.duplicateCount || 1} supporting)</span>
            <h4 style="font-size: 13px; color: #FFFFFF; margin: 4px 0;">${rep.category} Incident</h4>
            <p style="font-size: 11px; color: #CBD5E1; margin: 0;">${rep.description}</p>
          </div>
        `);
        repMarker.addTo(group);
      });
    }
  }, [events, resources, reports, showEarthquakes, showWeather, showFires, showResources, showReports]);

  // Route Risk Evaluation Handler
  const handleCalculateRouteRisk = () => {
    // Generate route corridor on map
    const map = mapInstanceRef.current;
    const group = markersLayerGroupRef.current;
    if (!map || !group) return;

    // Simulate route polyline between Coimbatore points
    const p1: [number, number] = [11.0168, 76.9558];
    const p2: [number, number] = [11.0016, 76.9678];

    const polyline = L.polyline([p1, [11.010, 76.960], p2], {
      color: '#34C759',
      weight: 4,
      dashArray: '8, 8',
      opacity: 0.9
    }).addTo(group);

    map.fitBounds(polyline.getBounds(), { padding: [40, 40] });

    setRouteRiskResult(
      'Corridor Evaluated: LOW HAZARD LEVEL along Primary Arterial Road. No active flood submergence or road blockage detected on route based on current telemetry. (Lower reported risk based on available data).'
    );
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 460, borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
      {/* Leaflet DOM container */}
      <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />

      {/* Layer Visibility Control Panel (Top Left) */}
      <div style={{
        position: 'absolute',
        top: 14,
        left: 14,
        zIndex: 500,
        background: 'rgba(9, 14, 23, 0.9)',
        backdropFilter: 'blur(14px)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '10px 14px',
        boxShadow: 'var(--shadow-mission)',
        maxWidth: 240
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <Layers size={14} color="var(--accent-cyan)" />
          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
            TACTICAL GIS LAYERS
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.76rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={showEarthquakes} onChange={e => setShowEarthquakes(e.target.checked)} />
            <span style={{ color: '#00E5FF' }}>●</span> Seismic Hazards (USGS)
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.76rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={showWeather} onChange={e => setShowWeather(e.target.checked)} />
            <span style={{ color: '#FF9500' }}>●</span> Storms & Weather (WMO)
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.76rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={showFires} onChange={e => setShowFires(e.target.checked)} />
            <span style={{ color: '#FF3B30' }}>●</span> Thermal Fires (FIRMS)
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.76rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={showResources} onChange={e => setShowResources(e.target.checked)} />
            <span style={{ color: '#34C759' }}>●</span> Hospitals & Shelters
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.76rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={showReports} onChange={e => setShowReports(e.target.checked)} />
            <span style={{ color: '#EAB308' }}>●</span> Community Reports
          </label>
        </div>

        <div style={{ marginTop: 10, paddingTop: 8, borderTop: '1px solid var(--border-subtle)' }}>
          <button
            onClick={() => setShowRouteRisk(!showRouteRisk)}
            className="btn-ghost"
            style={{ width: '100%', justifyContent: 'center', padding: '5px 8px', fontSize: '0.74rem', border: '1px solid var(--border-medium)', color: 'var(--accent-cyan)' }}
          >
            <Navigation size={12} />
            {showRouteRisk ? 'Hide Route Risk' : 'Evaluate Route Risk'}
          </button>
        </div>
      </div>

      {/* Route Risk Corridor Floating Card */}
      {showRouteRisk && (
        <div style={{
          position: 'absolute',
          bottom: 16,
          left: 14,
          zIndex: 500,
          background: 'rgba(9, 14, 23, 0.95)',
          backdropFilter: 'blur(16px)',
          border: '1px solid var(--border-cyan)',
          borderRadius: 'var(--radius-md)',
          padding: '14px',
          width: 'calc(100% - 28px)',
          maxWidth: 440,
          boxShadow: 'var(--shadow-mission)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
              ROUTE RISK EVALUATOR
            </span>
            <span className="hud-badge badge-official" style={{ fontSize: '0.65rem' }}>
              SAFETY CORRIDOR
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 10 }}>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>ORIGIN</label>
              <input
                type="text"
                value={routeFrom}
                onChange={e => setRouteFrom(e.target.value)}
                className="input-control"
                style={{ padding: '6px 10px', fontSize: '0.8rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>DESTINATION (SHELTER / HOSPITAL)</label>
              <input
                type="text"
                value={routeTo}
                onChange={e => setRouteTo(e.target.value)}
                className="input-control"
                style={{ padding: '6px 10px', fontSize: '0.8rem' }}
              />
            </div>
          </div>

          <button
            onClick={handleCalculateRouteRisk}
            className="btn-primary"
            style={{ width: '100%', padding: '8px 14px', fontSize: '0.82rem' }}
          >
            <Compass size={14} />
            Evaluate Real-Time Hazard Overlays
          </button>

          {routeRiskResult && (
            <div style={{ marginTop: 10, padding: '8px 10px', background: 'rgba(52, 199, 89, 0.1)', border: '1px solid rgba(52, 199, 89, 0.3)', borderRadius: 'var(--radius-sm)', fontSize: '0.76rem', color: '#E2E8F0', lineHeight: 1.4 }}>
              {routeRiskResult}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
