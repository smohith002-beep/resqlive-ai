import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Shield, Sparkles, Radio, ArrowRight, FastForward } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<number>(0); // 0: Black, 1: Earth, 2: Grid & Arcs, 3: Logo, 4: Transition
  const [skipHover, setSkipHover] = useState(false);

  useEffect(() => {
    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      onComplete();
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Starfield & Particles
    const starGeo = new THREE.BufferGeometry();
    const starCount = 1200;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 120;
      starPos[i + 1] = (Math.random() - 0.5) * 120;
      starPos[i + 2] = (Math.random() - 0.5) * 80 - 20;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x00E5FF,
      size: 0.12,
      transparent: true,
      opacity: 0.6
    });
    const starfield = new THREE.Points(starGeo, starMat);
    scene.add(starfield);

    // 3. Earth Globe Mesh (Procedural Dark Metallic Earth)
    const earthRadius = 3.6;
    const earthGeo = new THREE.SphereGeometry(earthRadius, 64, 64);

    // Procedural canvas texture for continents & mission grid
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#060B14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw continent silhouettes / dots
    ctx.fillStyle = '#1A2942';
    for (let i = 0; i < 3000; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      // Rough continental distribution mask
      if ((x > 150 && x < 400 && y > 100 && y < 350) || // Americas
          (x > 500 && x < 850 && y > 80 && y < 380) ||  // Eurasia / India
          (x > 480 && x < 680 && y > 220 && y < 450) || // Africa
          (x > 750 && x < 950 && y > 300 && y < 480)) { // Australia
        ctx.beginPath();
        ctx.arc(x, y, Math.random() * 2.5 + 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Grid lines on texture
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.08)';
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

    const earthTexture = new THREE.CanvasTexture(canvas);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.7,
      metalness: 0.3
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    earth.scale.set(0.001, 0.001, 0.001); // starts invisible
    scene.add(earth);

    // 4. Glowing Atmosphere Rim
    const atmosGeo = new THREE.SphereGeometry(earthRadius * 1.12, 48, 48);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x00E5FF,
      transparent: true,
      opacity: 0.12,
      wireframe: true
    });
    const atmosphere = new THREE.Mesh(atmosGeo, atmosMat);
    atmosphere.visible = false;
    scene.add(atmosphere);

    // 5. Emergency Incident Points & Glowing Data Pulse Arcs
    const hazardGroup = new THREE.Group();
    scene.add(hazardGroup);

    // Helper: Lat/Lng to 3D Vector
    const latLngToVector = (lat: number, lng: number, radius: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);
      return new THREE.Vector3(x, y, z);
    };

    const targetCoords = [
      { lat: 13.0827, lng: 80.2707, color: 0xFF3B30 }, // Chennai / India
      { lat: 19.076, lng: 72.8777, color: 0xFF9500 },  // Mumbai / India
      { lat: 28.6139, lng: 77.209, color: 0x00E5FF },   // New Delhi / India
      { lat: 35.6762, lng: 139.6503, color: 0xFF3B30 },// Tokyo / Japan
      { lat: 34.0522, lng: -118.2437, color: 0xFF9500 },// Los Angeles / US
      { lat: 51.5074, lng: -0.1278, color: 0x00E5FF }   // London / UK
    ];

    targetCoords.forEach(pt => {
      const pos = latLngToVector(pt.lat, pt.lng, earthRadius + 0.05);
      const pinGeo = new THREE.SphereGeometry(0.1, 16, 16);
      const pinMat = new THREE.MeshBasicMaterial({ color: pt.color });
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.copy(pos);
      hazardGroup.add(pin);
    });

    // Connecting Bezier Data Arcs
    const createDataArc = (v1: THREE.Vector3, v2: THREE.Vector3, col: number) => {
      const mid = v1.clone().add(v2).multiplyScalar(0.5);
      const midLen = mid.length();
      mid.normalize().multiplyScalar(midLen + 1.2);

      const curve = new THREE.QuadraticBezierCurve3(v1, mid, v2);
      const points = curve.getPoints(50);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
      const arcMat = new THREE.LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.75
      });
      return new THREE.Line(arcGeo, arcMat);
    };

    const pIndia = latLngToVector(13.0827, 80.2707, earthRadius + 0.05);
    const pTokyo = latLngToVector(35.6762, 139.6503, earthRadius + 0.05);
    const pLondon = latLngToVector(51.5074, -0.1278, earthRadius + 0.05);
    const pLA = latLngToVector(34.0522, -118.2437, earthRadius + 0.05);

    const arc1 = createDataArc(pIndia, pTokyo, 0x00E5FF);
    const arc2 = createDataArc(pIndia, pLondon, 0xFF9500);
    const arc3 = createDataArc(pLondon, pLA, 0x00E5FF);
    hazardGroup.add(arc1, arc2, arc3);
    hazardGroup.visible = false;

    // 6. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00E5FF, 1.8);
    dirLight.position.set(12, 10, 15);
    scene.add(dirLight);

    const redBeaconLight = new THREE.PointLight(0xFF3B30, 2, 20);
    redBeaconLight.position.set(0, 5, 8);
    scene.add(redBeaconLight);

    // 7. Timeline Sequence Animation
    let startTime = performance.now();
    let animId: number;

    const animate = (time: number) => {
      animId = requestAnimationFrame(animate);
      const elapsed = (time - startTime) / 1000;

      // Earth rotation
      earth.rotation.y += 0.003;
      atmosphere.rotation.y += 0.0025;
      hazardGroup.rotation.y += 0.003;

      // Phase 1: Earth appears & scales up (0s -> 2.2s)
      if (elapsed > 0.4 && elapsed <= 2.5) {
        setPhase(1);
        const progress = (elapsed - 0.4) / 2.1;
        const scale = THREE.MathUtils.lerp(0.001, 1.0, progress);
        earth.scale.set(scale, scale, scale);
      }

      // Phase 2: Atmosphere + Grid & Hazard Arcs illuminate (2.5s -> 4.5s)
      if (elapsed > 2.5 && elapsed <= 4.8) {
        setPhase(2);
        atmosphere.visible = true;
        hazardGroup.visible = true;
        camera.position.z = THREE.MathUtils.lerp(18, 9.5, (elapsed - 2.5) / 2.3);
      }

      // Phase 3: ResQLive AI Logo & Tagline Form (4.8s -> 7.2s)
      if (elapsed > 4.8 && elapsed <= 7.2) {
        setPhase(3);
      }

      // Phase 4: Transition to Platform (7.2s+)
      if (elapsed > 7.2) {
        setPhase(4);
        setTimeout(() => {
          onComplete();
        }, 600);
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
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onComplete]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 10000,
      backgroundColor: '#05070B',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }}>
      {/* Three.js Canvas Container */}
      <div ref={mountRef} style={{ position: 'absolute', inset: 0 }} />

      {/* Cinematic HUD Overlays */}
      <div style={{
        position: 'absolute',
        top: 24,
        left: 32,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        zIndex: 10
      }}>
        <div className="live-beacon" />
        <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', letterSpacing: '0.1em' }}>
          GLOBAL TELEMETRY STREAM INGESTION INITIALIZED
        </span>
      </div>

      {/* Skip Button */}
      <button
        onClick={onComplete}
        onMouseEnter={() => setSkipHover(true)}
        onMouseLeave={() => setSkipHover(false)}
        style={{
          position: 'absolute',
          top: 24,
          right: 32,
          zIndex: 20,
          background: skipHover ? 'rgba(0, 229, 255, 0.2)' : 'rgba(255, 255, 255, 0.08)',
          border: `1px solid ${skipHover ? 'var(--accent-cyan)' : 'var(--border-medium)'}`,
          color: skipHover ? '#FFFFFF' : 'var(--text-secondary)',
          borderRadius: 'var(--radius-full)',
          padding: '8px 18px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          backdropFilter: 'blur(10px)',
          transition: 'all 0.2s ease'
        }}
      >
        <FastForward size={14} />
        SKIP INTRO
      </button>

      {/* Center Cinematic Title & Logo Form (Phase 3) */}
      {phase >= 2 && (
        <div style={{
          position: 'absolute',
          zIndex: 15,
          textAlign: 'center',
          pointerEvents: 'none',
          animation: 'modal-fade 0.8s ease-out forwards',
          padding: '0 20px'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            background: 'rgba(5, 7, 11, 0.85)',
            border: '1px solid var(--border-cyan)',
            padding: '8px 20px',
            borderRadius: 'var(--radius-full)',
            marginBottom: 16,
            backdropFilter: 'blur(12px)',
            boxShadow: 'var(--shadow-glow-cyan)'
          }}>
            <Shield size={20} color="#00E5FF" />
            <span className="mono" style={{ fontSize: '0.82rem', color: '#00E5FF', fontWeight: 700, letterSpacing: '0.12em' }}>
              GLOBAL EMERGENCY INTELLIGENCE PLATFORM
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.4rem, 6vw, 4.2rem)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #94A3B8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '0 0 10px 0',
            textShadow: '0 10px 30px rgba(0,0,0,0.8)'
          }}>
            RESQLIVE AI
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
            fontWeight: 800,
            letterSpacing: '0.28em',
            color: 'var(--accent-cyan)',
            fontFamily: 'var(--font-main)',
            textTransform: 'uppercase',
            margin: 0
          }}>
            PROTECT. PREPARE. RESPOND.
          </p>

          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 16 }}>
            <span className="hud-badge badge-official">
              <Radio size={12} />
              LIVE USGS & WMO FEEDS CONNECTED
            </span>
            <span className="hud-badge badge-verified">
              <Sparkles size={12} />
              AI RISK REASONING ENGINE
            </span>
          </div>
        </div>
      )}

      {/* Bottom Status Ticker */}
      <div style={{
        position: 'absolute',
        bottom: 24,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        zIndex: 10,
        background: 'rgba(5, 7, 11, 0.75)',
        padding: '6px 20px',
        borderRadius: 'var(--radius-full)',
        border: '1px solid var(--border-subtle)'
      }}>
        <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          LAT: +13.0827 | LON: +80.2707 | GEODETIC WGS84
        </span>
        <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)' }}>
          © 2026 ResQLive AI • Developed by MOHITH S
        </span>
      </div>
    </div>
  );
};
