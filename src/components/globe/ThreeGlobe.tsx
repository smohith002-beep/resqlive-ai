import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { LiveDisasterEvent } from '../../types';
import { Radio, AlertTriangle, Shield, Layers, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface ThreeGlobeProps {
  events: LiveDisasterEvent[];
  onSelectEvent: (event: LiveDisasterEvent) => void;
  selectedEvent: LiveDisasterEvent | null;
}

export const ThreeGlobe: React.FC<ThreeGlobeProps> = ({ events, onSelectEvent, selectedEvent }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredEvent, setHoveredEvent] = useState<LiveDisasterEvent | null>(null);
  const controlsRef = useRef<{ resetCamera: () => void; zoomIn: () => void; zoomOut: () => void }>({
    resetCamera: () => {},
    zoomIn: () => {},
    zoomOut: () => {}
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 2, 10);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Globe Mesh
    const earthRadius = 3.2;
    const globeGeo = new THREE.SphereGeometry(earthRadius, 64, 64);

    // High detail procedural dark mission-control texture
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#060A12';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Detailed landmass grid dots
    ctx.fillStyle = '#18253A';
    for (let i = 0; i < 7000; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      if ((x > 300 && x < 800 && y > 200 && y < 700) || // Americas
          (x > 1000 && x < 1700 && y > 150 && y < 750) || // Eurasia / India
          (x > 950 && x < 1350 && y > 450 && y < 900) || // Africa
          (x > 1500 && x < 1900 && y > 600 && y < 950)) { // Australia
        ctx.beginPath();
        ctx.arc(x, y, Math.random() * 2.2 + 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Latitude & Longitude Coordinate Grid Lines
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.07)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    const globeTexture = new THREE.CanvasTexture(canvas);
    const globeMat = new THREE.MeshStandardMaterial({
      map: globeTexture,
      roughness: 0.6,
      metalness: 0.35
    });
    const globe = new THREE.Mesh(globeGeo, globeMat);
    scene.add(globe);

    // Glowing Atmosphere Halo
    const haloGeo = new THREE.SphereGeometry(earthRadius * 1.08, 48, 48);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x00E5FF,
      transparent: true,
      opacity: 0.1,
      wireframe: true
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    scene.add(halo);

    // 3. Live Disaster Markers & Beacons
    const markersGroup = new THREE.Group();
    scene.add(markersGroup);

    const latLngToVector = (lat: number, lng: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      const x = -(r * Math.sin(phi) * Math.cos(theta));
      const z = r * Math.sin(phi) * Math.sin(theta);
      const y = r * Math.cos(phi);
      return new THREE.Vector3(x, y, z);
    };

    const markerObjects: { mesh: THREE.Mesh; event: LiveDisasterEvent }[] = [];

    events.forEach(ev => {
      const pos = latLngToVector(ev.location.lat, ev.location.lng, earthRadius + 0.08);

      let color = 0x00E5FF;
      if (ev.severity === 'CRITICAL') color = 0xFF3B30;
      else if (ev.severity === 'HIGH') color = 0xFF9500;
      else if (ev.severity === 'MEDIUM') color = 0x38BDF8;

      const pinGeo = new THREE.SphereGeometry(0.09, 16, 16);
      const pinMat = new THREE.MeshBasicMaterial({ color });
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.copy(pos);
      pin.userData = { event: ev };

      // Add radial pulse ring
      const ringGeo = new THREE.RingGeometry(0.12, 0.18, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.lookAt(0, 0, 0);

      markersGroup.add(pin);
      markersGroup.add(ring);
      markerObjects.push({ mesh: pin, event: ev });
    });

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0x00E5FF, 1.8);
    sunLight.position.set(10, 8, 12);
    scene.add(sunLight);

    // 5. Interactive Mouse Orbit & Drag Controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / container.clientWidth) * 2 - 1;
      const mouseY = -((e.clientY - rect.top) / container.clientHeight) * 2 + 1;

      // Raycasting for marker hover
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(new THREE.Vector2(mouseX, mouseY), camera);
      const intersects = raycaster.intersectObjects(markerObjects.map(m => m.mesh));

      if (intersects.length > 0) {
        const found = markerObjects.find(m => m.mesh === intersects[0].object);
        if (found) {
          setHoveredEvent(found.event);
          container.style.cursor = 'pointer';
        }
      } else {
        setHoveredEvent(null);
        container.style.cursor = isDragging ? 'grabbing' : 'grab';
      }

      if (!isDragging) return;

      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      globe.rotation.y += deltaX * 0.005;
      halo.rotation.y += deltaX * 0.005;
      markersGroup.rotation.y += deltaX * 0.005;

      globe.rotation.x += deltaY * 0.005;
      halo.rotation.x += deltaY * 0.005;
      markersGroup.rotation.x += deltaY * 0.005;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / container.clientWidth) * 2 - 1;
      const mouseY = -((e.clientY - rect.top) / container.clientHeight) * 2 + 1;

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(new THREE.Vector2(mouseX, mouseY), camera);
      const intersects = raycaster.intersectObjects(markerObjects.map(m => m.mesh));

      if (intersects.length > 0) {
        const found = markerObjects.find(m => m.mesh === intersects[0].object);
        if (found) {
          onSelectEvent(found.event);
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      camera.position.z = Math.max(5.5, Math.min(16, camera.position.z + e.deltaY * 0.01));
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('click', onClick);
    container.addEventListener('wheel', onWheel, { passive: false });

    // Controls ref helpers
    controlsRef.current = {
      resetCamera: () => {
        camera.position.set(0, 2, 10);
        globe.rotation.set(0, 0, 0);
        halo.rotation.set(0, 0, 0);
        markersGroup.rotation.set(0, 0, 0);
      },
      zoomIn: () => {
        camera.position.z = Math.max(5.5, camera.position.z - 1.5);
      },
      zoomOut: () => {
        camera.position.z = Math.min(16, camera.position.z + 1.5);
      }
    };

    // Auto rotate when idle
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isDragging) {
        globe.rotation.y += 0.001;
        halo.rotation.y += 0.001;
        markersGroup.rotation.y += 0.001;
      }
      renderer.render(scene, camera);
    };
    animId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('click', onClick);
      container.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [events, onSelectEvent]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 460, overflow: 'hidden', background: '#05070B', borderRadius: 'var(--radius-lg)' }}>
      {/* 3D WebGL Canvas */}
      <div ref={mountRef} style={{ width: '100%', height: '100%', cursor: 'grab' }} />

      {/* Top Left HUD Telemetry Overlay */}
      <div style={{
        position: 'absolute',
        top: 16,
        left: 16,
        background: 'rgba(8, 12, 20, 0.85)',
        backdropFilter: 'blur(12px)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '8px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        pointerEvents: 'none'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="live-beacon" />
          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
            3D SPHERICAL TELEMETRY
          </span>
        </div>
        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          {events.length} ACTIVE GLOBAL CRISIS NODES
        </span>
      </div>

      {/* Top Right Floating Controls */}
      <div style={{
        position: 'absolute',
        top: 16,
        right: 16,
        display: 'flex',
        gap: 6,
        background: 'rgba(8, 12, 20, 0.8)',
        backdropFilter: 'blur(8px)',
        padding: '4px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)'
      }}>
        <button
          onClick={() => controlsRef.current.zoomIn()}
          className="btn-ghost"
          style={{ padding: '6px 8px' }}
          title="Zoom In"
        >
          <ZoomIn size={16} />
        </button>
        <button
          onClick={() => controlsRef.current.zoomOut()}
          className="btn-ghost"
          style={{ padding: '6px 8px' }}
          title="Zoom Out"
        >
          <ZoomOut size={16} />
        </button>
        <button
          onClick={() => controlsRef.current.resetCamera()}
          className="btn-ghost"
          style={{ padding: '6px 8px' }}
          title="Reset Orientation"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Hover Tooltip Pin Card */}
      {hoveredEvent && (
        <div style={{
          position: 'absolute',
          bottom: 20,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(10, 16, 28, 0.95)',
          backdropFilter: 'blur(16px)',
          border: '1px solid var(--border-cyan)',
          borderRadius: 'var(--radius-md)',
          padding: '12px 18px',
          maxWidth: 420,
          width: '90%',
          boxShadow: 'var(--shadow-mission)',
          pointerEvents: 'none',
          animation: 'modal-fade 0.15s ease-out'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            <span className={`hud-badge ${hoveredEvent.severity === 'CRITICAL' ? 'badge-critical' : hoveredEvent.severity === 'HIGH' ? 'badge-high' : 'badge-official'}`}>
              {hoveredEvent.category} • {hoveredEvent.severity}
            </span>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {new Date(hoveredEvent.publishedAt).toLocaleTimeString()}
            </span>
          </div>
          <h4 style={{ fontSize: '0.9rem', color: '#FFFFFF', margin: '4px 0 6px 0' }}>{hoveredEvent.title}</h4>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
            {hoveredEvent.summary}
          </p>
          <div style={{ marginTop: 6, fontSize: '0.72rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
            CLICK MARKER TO ZOOM & INSPECT INCIDENT
          </div>
        </div>
      )}
    </div>
  );
};
