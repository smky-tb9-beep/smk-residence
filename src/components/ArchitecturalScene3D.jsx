import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  MeshReflectorMaterial,
  OrbitControls,
  RoundedBox,
} from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function ArchitecturalLouvers({ position, count = 14, width = 4.2, depth = 1.6, color = '#785a40' }) {
  const slats = useMemo(() => {
    const arr = [];
    const step = width / count;
    for (let i = 0; i < count; i++) {
      arr.push(-width / 2 + i * step + step / 2);
    }
    return arr;
  }, [count, width]);

  return (
    <group position={position}>
      {slats.map((x, idx) => (
        <mesh key={idx} position={[x, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.04, 0.08, depth]} />
          <meshStandardMaterial color={color} roughness={0.35} metalness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

function ArchitecturalSteps({ position, count = 5, width = 2.2 }) {
  return (
    <group position={position}>
      {Array.from({ length: count }).map((_, i) => (
        <mesh
          key={i}
          position={[0, i * 0.07, -i * 0.24]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[width, 0.06, 0.26]} />
          <meshStandardMaterial color="#e6dfd2" roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function InteriorFurnitureSilhouette({ position, isNight }) {
  const glowColor = isNight ? '#ffbd75' : '#e8decb';
  return (
    <group position={position}>
      <mesh position={[-0.7, 0.14, 0.1]} castShadow>
        <boxGeometry args={[1.5, 0.22, 0.65]} />
        <meshStandardMaterial color={glowColor} roughness={0.7} />
      </mesh>
      <mesh position={[-0.7, 0.09, 0.72]} castShadow>
        <boxGeometry args={[0.9, 0.12, 0.42]} />
        <meshStandardMaterial color="#d4cbb8" roughness={0.4} />
      </mesh>
      <mesh position={[0.8, 0.55, -0.35]} castShadow>
        <boxGeometry args={[1.4, 1.1, 0.12]} />
        <meshStandardMaterial
          color={isNight ? '#ffaa52' : '#dfd6c5'}
          emissive={isNight ? '#ff8f29' : '#000000'}
          emissiveIntensity={isNight ? 0.85 : 0}
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}

function ERAPavilionModel({
  isNight,
  activeHotspot,
  explodeFactorRef,
  scrollRotationRef,
}) {
  const rootRef = useRef();
  const level1SlabRef = useRef();
  const level2GroupRef = useRef();
  const level3GroupRef = useRef();
  const markerRingRef = useRef();

  const limestoneLight = isNight ? '#302c27' : '#F3EFE6';
  const limestoneWarm = isNight ? '#25211d' : '#E2DBD0';
  const anodizedBronze = '#241E1B';
  const teakWood = isNight ? '#3b2b1e' : '#8C6849';

  useFrame((state, delta) => {
    if (!rootRef.current) return;

    const targetRotY =
      (scrollRotationRef.current || 0) +
      Math.sin(state.clock.elapsedTime * 0.22) * 0.04;
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetRotY,
      delta * 3.5
    );

    const explode = explodeFactorRef.current || 0;
    if (level1SlabRef.current) {
      level1SlabRef.current.position.y = THREE.MathUtils.lerp(
        level1SlabRef.current.position.y,
        2.02 + explode * 0.85,
        delta * 4.5
      );
    }
    if (level2GroupRef.current) {
      level2GroupRef.current.position.y = THREE.MathUtils.lerp(
        level2GroupRef.current.position.y,
        explode * 1.75,
        delta * 4.5
      );
    }
    if (level3GroupRef.current) {
      level3GroupRef.current.position.y = THREE.MathUtils.lerp(
        level3GroupRef.current.position.y,
        explode * 3.3,
        delta * 4.5
      );
    }

    // Pulse the 3D architectural beacon on the active hotspot zone
    if (markerRingRef.current && activeHotspot?.worldPos) {
      const [wx, wy, wz] = activeHotspot.worldPos;
      markerRingRef.current.position.lerp(new THREE.Vector3(wx, wy, wz), delta * 6);
      const s = 1 + Math.sin(state.clock.elapsedTime * 3.5) * 0.18;
      markerRingRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.9, 0]}>
      {/* Pure 3D Architectural Beacon Ring (never bleeds into DOM sections) */}
      <group ref={markerRingRef} position={[0, 0.5, 3.4]}>
        <mesh>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color="#A67F58" emissive="#A67F58" emissiveIntensity={1.6} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.24, 0.3, 32]} />
          <meshBasicMaterial color="#A67F58" side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* ================= 01. ARCHITECTURAL MAQUETTE PLINTH ================= */}
      <RoundedBox
        args={[16.8, 0.45, 12.6]}
        radius={0.04}
        smoothness={4}
        position={[0, -0.24, 0.6]}
        receiveShadow
      >
        <meshStandardMaterial color={isNight ? '#121822' : '#DCD5C7'} roughness={0.7} />
      </RoundedBox>

      <RoundedBox
        args={[14.8, 0.24, 10.6]}
        radius={0.03}
        smoothness={4}
        position={[0, 0.08, 0.5]}
        receiveShadow
      >
        <meshStandardMaterial color={limestoneLight} roughness={0.5} />
      </RoundedBox>

      <mesh position={[0, 0.21, 1.45]} receiveShadow>
        <boxGeometry args={[12.2, 0.03, 1.5]} />
        <meshStandardMaterial color={teakWood} roughness={0.65} />
      </mesh>

      <ArchitecturalSteps position={[-4.6, 0.02, 4.8]} count={4} width={2.4} />

      {/* ================= 02. 48M MIRROR INFINITY LAGOON ================= */}
      <group position={[0, 0.14, 3.65]}>
        <mesh position={[0, -0.02, 0]} receiveShadow>
          <boxGeometry args={[12.4, 0.18, 3.1]} />
          <meshStandardMaterial color={limestoneWarm} roughness={0.45} />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.085, 0]}>
          <planeGeometry args={[12.0, 2.85]} />
          <MeshReflectorMaterial
            blur={[300, 100]}
            resolution={512}
            mixBlur={0.9}
            mixStrength={isNight ? 2.4 : 1.35}
            roughness={0.18}
            depthScale={1.1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color={isNight ? '#0e2436' : '#4a899c'}
            metalness={0.45}
          />
        </mesh>

        {[-3.8, -2.8, -1.8].map((x, idx) => (
          <mesh key={idx} position={[x, 0.09, -0.7]} castShadow>
            <boxGeometry args={[0.55, 0.04, 1.1]} />
            <meshStandardMaterial color={limestoneLight} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* ================= 03. GROUND LEVEL: GARDEN RESIDENCES ================= */}
      <mesh position={[0, 1.05, -2.2]} castShadow receiveShadow>
        <boxGeometry args={[12.2, 1.75, 0.35]} />
        <meshStandardMaterial color={limestoneWarm} roughness={0.55} />
      </mesh>
      <mesh position={[-5.95, 1.05, -0.6]} castShadow receiveShadow>
        <boxGeometry args={[0.35, 1.75, 3.4]} />
        <meshStandardMaterial color={limestoneLight} roughness={0.5} />
      </mesh>
      <mesh position={[5.95, 1.05, -0.6]} castShadow receiveShadow>
        <boxGeometry args={[0.35, 1.75, 3.4]} />
        <meshStandardMaterial color={limestoneLight} roughness={0.5} />
      </mesh>
      <mesh position={[0.4, 1.05, -0.6]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 1.75, 3.1]} />
        <meshStandardMaterial color={limestoneWarm} roughness={0.5} />
      </mesh>

      <InteriorFurnitureSilhouette position={[-2.6, 0.2, -0.7]} isNight={isNight} />
      <InteriorFurnitureSilhouette position={[3.1, 0.2, -0.7]} isNight={isNight} />

      <mesh position={[0, 1.88, -0.5]}>
        <boxGeometry args={[11.6, 0.04, 3.2]} />
        <meshStandardMaterial
          color={isNight ? '#ffc278' : '#fffaf0'}
          emissive={isNight ? '#ff9838' : '#fff5e4'}
          emissiveIntensity={isNight ? 2.4 : 0.2}
        />
      </mesh>

      {[-5.7, -3.8, -1.9, 0.4, 2.3, 4.1, 5.7].map((x, idx) => (
        <mesh key={`mullion-g-${idx}`} position={[x, 1.05, 0.98]} castShadow>
          <boxGeometry args={[0.06, 1.72, 0.08]} />
          <meshStandardMaterial color={anodizedBronze} metalness={0.7} roughness={0.25} />
        </mesh>
      ))}

      <mesh position={[0, 1.05, 0.96]}>
        <boxGeometry args={[11.5, 1.68, 0.03]} />
        <meshPhysicalMaterial
          color={isNight ? '#ffe3c2' : '#d8ebf2'}
          transparent
          opacity={isNight ? 0.22 : 0.34}
          roughness={0.04}
          metalness={0.1}
          ior={1.52}
          reflectivity={0.95}
        />
      </mesh>

      {/* ================= 04. FIRST FLOOR CANTILEVERED HORIZON SLAB ================= */}
      <group ref={level1SlabRef} position={[0, 2.02, -0.25]}>
        <RoundedBox
          args={[13.6, 0.26, 5.4]}
          radius={0.02}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={limestoneLight} roughness={0.45} />
        </RoundedBox>
        <mesh position={[0, 0, 2.71]}>
          <boxGeometry args={[13.62, 0.06, 0.02]} />
          <meshStandardMaterial color={anodizedBronze} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* ================= 05. LEVEL 02: PANORAMIC RESIDENCES (EXPLODABLE STRATUM) ================= */}
      <group ref={level2GroupRef}>
        <group position={[-2.3, 2.9, -0.55]}>
          <mesh position={[0, 0, -1.35]} castShadow receiveShadow>
            <boxGeometry args={[6.6, 1.52, 0.3]} />
            <meshStandardMaterial color={limestoneWarm} roughness={0.5} />
          </mesh>
          <mesh position={[-3.15, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.3, 1.52, 2.9]} />
            <meshStandardMaterial color={limestoneLight} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <boxGeometry args={[6.1, 0.04, 2.6]} />
            <meshStandardMaterial
              color={isNight ? '#ffbe70' : '#fff8eb'}
              emissive={isNight ? '#ff932b' : '#ffffff'}
              emissiveIntensity={isNight ? 2.1 : 0.15}
            />
          </mesh>
          <InteriorFurnitureSilhouette position={[0.2, -0.72, -0.1]} isNight={isNight} />
          <mesh position={[0, 0, 1.38]}>
            <boxGeometry args={[6.1, 1.48, 0.03]} />
            <meshPhysicalMaterial
              color={isNight ? '#ffe6c7' : '#cce3ed'}
              transparent
              opacity={isNight ? 0.24 : 0.36}
              roughness={0.05}
              metalness={0.15}
            />
          </mesh>
        </group>

        <group position={[3.4, 2.9, -0.75]}>
          <mesh position={[0, 0, -1.15]} castShadow receiveShadow>
            <boxGeometry args={[4.2, 1.52, 0.3]} />
            <meshStandardMaterial color={limestoneWarm} roughness={0.5} />
          </mesh>
          <mesh position={[1.95, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.3, 1.52, 2.6]} />
            <meshStandardMaterial color={limestoneLight} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <boxGeometry args={[3.7, 0.04, 2.3]} />
            <meshStandardMaterial
              color={isNight ? '#ffbe70' : '#fff8eb'}
              emissive={isNight ? '#ff932b' : '#ffffff'}
              emissiveIntensity={isNight ? 1.9 : 0.15}
            />
          </mesh>
          <mesh position={[0, 0, 1.18]}>
            <boxGeometry args={[3.7, 1.48, 0.03]} />
            <meshPhysicalMaterial
              color={isNight ? '#ffe6c7' : '#cce3ed'}
              transparent
              opacity={isNight ? 0.24 : 0.36}
              roughness={0.05}
            />
          </mesh>
        </group>

        <mesh position={[0, 2.42, 2.35]}>
          <boxGeometry args={[13.2, 0.55, 0.025]} />
          <meshPhysicalMaterial color="#d9edf7" transparent opacity={0.28} roughness={0.05} />
        </mesh>

        <RoundedBox
          args={[12.6, 0.24, 4.6]}
          radius={0.02}
          smoothness={4}
          position={[-0.3, 3.76, -0.5]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={limestoneLight} roughness={0.45} />
        </RoundedBox>
      </group>

      {/* ================= 06. LEVEL 03: SOVEREIGN SKY PENTHOUSE (EXPLODABLE CROWN) ================= */}
      <group ref={level3GroupRef}>
        <group position={[-0.6, 4.52, -0.8]}>
          <mesh position={[0, 0, -1.05]} castShadow receiveShadow>
            <boxGeometry args={[7.4, 1.32, 0.3]} />
            <meshStandardMaterial color={limestoneLight} roughness={0.45} />
          </mesh>
          <mesh position={[-3.55, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.3, 1.32, 2.4]} />
            <meshStandardMaterial color={limestoneWarm} roughness={0.48} />
          </mesh>
          <mesh position={[3.55, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.3, 1.32, 2.4]} />
            <meshStandardMaterial color={limestoneWarm} roughness={0.48} />
          </mesh>

          <mesh position={[0, 0.62, 0]}>
            <boxGeometry args={[6.9, 0.04, 2.1]} />
            <meshStandardMaterial
              color={isNight ? '#ffca85' : '#fffaf2'}
              emissive={isNight ? '#ff9d3b' : '#ffffff'}
              emissiveIntensity={isNight ? 2.5 : 0.2}
            />
          </mesh>

          <mesh position={[0, 0, 1.08]}>
            <boxGeometry args={[6.9, 1.28, 0.03]} />
            <meshPhysicalMaterial
              color={isNight ? '#ffe8cc' : '#d2e8f2'}
              transparent
              opacity={isNight ? 0.22 : 0.35}
              roughness={0.04}
            />
          </mesh>

          <RoundedBox
            args={[9.4, 0.2, 3.8]}
            radius={0.02}
            smoothness={4}
            position={[0.5, 0.74, 0.25]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color={limestoneLight} roughness={0.42} />
          </RoundedBox>

          <ArchitecturalLouvers
            position={[2.4, 0.73, 1.15]}
            count={12}
            width={2.6}
            depth={1.5}
            color={teakWood}
          />
        </group>
      </group>

      {/* ================= 07. ARCHITECTURAL LIGHTING FIXTURES ================= */}
      <pointLight position={[-2.6, 1.5, 0.3]} intensity={isNight ? 3.2 : 0.3} distance={6.5} color="#ffa64d" />
      <pointLight position={[2.8, 1.5, 0.3]} intensity={isNight ? 3.2 : 0.3} distance={6.5} color="#ffa64d" />
      <pointLight position={[-1.5, 3.2, 0.4]} intensity={isNight ? 2.8 : 0.25} distance={6} color="#ffad5c" />
      <pointLight position={[-0.6, 4.8, 0.4]} intensity={isNight ? 3.0 : 0.25} distance={6.5} color="#ffb870" />
      <pointLight
        position={[0, 0.4, 3.6]}
        intensity={isNight ? 2.4 : 0.2}
        distance={8}
        color={isNight ? '#6bc2e6' : '#ffffff'}
      />
    </group>
  );
}

function StudioCameraRig({ cameraPreset, sunAzimuth, isNight }) {
  const dirLightRef = useRef();

  const presets = useMemo(
    () => ({
      SOUTH_ELEVATION: { pos: new THREE.Vector3(0, 2.4, 11.8), target: new THREE.Vector3(0, 1.1, 0) },
      TERRACE_PERSPECTIVE: { pos: new THREE.Vector3(-8.2, 2.6, 8.8), target: new THREE.Vector3(-0.4, 1.2, 0.4) },
      CROWN_PENTHOUSE: { pos: new THREE.Vector3(6.8, 4.6, 8.4), target: new THREE.Vector3(-0.3, 2.4, -0.4) },
      AERIAL_MASTERPLAN: { pos: new THREE.Vector3(0.2, 8.6, 10.4), target: new THREE.Vector3(0, 0.6, 0.8) },
    }),
    []
  );

  useFrame((state, delta) => {
    const active = presets[cameraPreset] || presets.TERRACE_PERSPECTIVE;
    state.camera.position.lerp(active.pos, delta * 2.4);

    if (dirLightRef.current) {
      const rad = ((sunAzimuth - 90) * Math.PI) / 180;
      const sx = Math.cos(rad) * 14;
      const sz = Math.sin(rad) * 8 + 7;
      const sy = isNight ? 7 : Math.max(4.5, Math.sin((sunAzimuth / 180) * Math.PI) * 12);

      dirLightRef.current.position.lerp(new THREE.Vector3(sx, sy, sz), delta * 3);
      dirLightRef.current.intensity = THREE.MathUtils.lerp(
        dirLightRef.current.intensity,
        isNight ? 0.45 : 2.4,
        delta * 3
      );
    }
  });

  return (
    <>
      <ambientLight intensity={isNight ? 0.35 : 0.85} color={isNight ? '#2b3e5e' : '#faf3e8'} />
      <hemisphereLight
        skyColor={isNight ? '#1c2d4a' : '#ffffff'}
        groundColor={isNight ? '#0a0f17' : '#dcd2c2'}
        intensity={isNight ? 0.4 : 0.65}
      />
      <directionalLight
        ref={dirLightRef}
        position={[9, 10, 8]}
        intensity={2.4}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0002}
      />
    </>
  );
}

export default function ArchitecturalScene3D({
  isNight,
  sunAzimuth,
  onChangeSunAzimuth,
  activeHotspot,
  onSelectHotspot,
  hotspots,
}) {
  const [cameraPreset, setCameraPreset] = useState('TERRACE_PERSPECTIVE');
  const [isExploded, setIsExploded] = useState(false);

  const containerRef = useRef(null);
  const explodeFactorRef = useRef(0);
  const scrollRotationRef = useRef(0);

  useEffect(() => {
    explodeFactorRef.current = isExploded ? 1 : 0;
  }, [isExploded]);

  useEffect(() => {
    if (!containerRef.current) return;

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 80%',
      end: 'bottom 20%',
      scrub: 1,
      onUpdate: (self) => {
        scrollRotationRef.current = (self.progress - 0.5) * 0.78;
      },
    });

    return () => st.kill();
  }, []);

  const views = [
    { id: 'TERRACE_PERSPECTIVE', label: '01. West Cantilever' },
    { id: 'SOUTH_ELEVATION', label: '02. South Facade' },
    { id: 'CROWN_PENTHOUSE', label: '03. Sky Penthouse' },
    { id: 'AERIAL_MASTERPLAN', label: '04. Aerial Overview' },
  ];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[640px] md:h-[760px] hairline-box overflow-hidden select-none"
      style={{
        backgroundColor: isNight ? '#0A101A' : '#ECE7DC',
      }}
    >
      {/* Top Studio Telemetry Header */}
      <div
        className="absolute top-0 left-0 right-0 z-20 px-6 md:px-10 py-5 flex flex-wrap items-center justify-between gap-4 hairline-b pointer-events-none"
        style={{
          backgroundColor: isNight ? 'rgba(10,16,26,0.72)' : 'rgba(236,231,220,0.72)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-[0.22em]">
          <span className="w-2 h-2 rounded-full bg-[#A67F58] animate-pulse" />
          <span>INTERACTIVE 3D ARCHITECTURAL MAQUETTE · SCROLL-SYNCED</span>
        </div>

        {/* Camera Elevation Preset Switcher + Exploded View Button */}
        <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
          <button
            onClick={() => setIsExploded((prev) => !prev)}
            data-cursor="STRATA"
            className={`flex items-center gap-2 px-4 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] transition-all ${
              isExploded
                ? 'bg-[#A67F58] text-white'
                : 'hairline-box hover:border-[#A67F58]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isExploded ? 'Collapse Strata' : 'Explode 3D Levels'}</span>
          </button>

          {views.map((v) => (
            <button
              key={v.id}
              onClick={() => setCameraPreset(v.id)}
              className={`px-3.5 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] transition-all ${
                cameraPreset === v.id
                  ? 'bg-[#101A2C] text-[#F6F4EE]'
                  : 'hairline-box opacity-65 hover:opacity-100'
              }`}
              style={
                cameraPreset === v.id && isNight
                  ? { backgroundColor: '#F4F0E6', color: '#0D1420' }
                  : {}
              }
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Three.js WebGL Architectural Viewport */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [-8.2, 2.6, 8.8], fov: 35, near: 0.1, far: 100 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.08 }}
      >
        <StudioCameraRig
          cameraPreset={cameraPreset}
          sunAzimuth={sunAzimuth}
          isNight={isNight}
        />

        <ERAPavilionModel
          isNight={isNight}
          activeHotspot={activeHotspot}
          explodeFactorRef={explodeFactorRef}
          scrollRotationRef={scrollRotationRef}
        />

        <ContactShadows
          position={[0, -1.12, 0.5]}
          opacity={isNight ? 0.65 : 0.42}
          scale={24}
          blur={2.2}
          far={4.5}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.15}
          target={[0, 0.8, 0]}
        />
      </Canvas>

      {/* Bottom Interactive Solar Incident & Contained Zone Selector HUD */}
      <div
        className="absolute bottom-0 left-0 right-0 z-20 px-6 md:px-10 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hairline-t"
        style={{
          backgroundColor: isNight ? 'rgba(10,16,26,0.82)' : 'rgba(236,231,220,0.82)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {/* Contained Zone Selector Buttons (Never bleed outside the 3D Studio) */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-60 mr-2">
            3D Datum Beacon:
          </span>
          {hotspots &&
            hotspots.map((spot) => (
              <button
                key={spot.id}
                onClick={() => onSelectHotspot(spot)}
                className={`px-3 py-1 text-[10px] font-mono uppercase tracking-[0.16em] transition-all ${
                  activeHotspot?.id === spot.id
                    ? 'bg-[#A67F58] text-white'
                    : 'hairline-box opacity-70 hover:opacity-100'
                }`}
              >
                {spot.id}. {spot.title.split('—')[0]}
              </button>
            ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-65">
            Solar Angle
          </span>
          <input
            type="range"
            min="20"
            max="165"
            value={sunAzimuth}
            onChange={(e) => onChangeSunAzimuth(Number(e.target.value))}
            className="w-32 accent-[#A67F58] cursor-pointer h-1"
          />
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] w-24 text-right">
            {sunAzimuth}° AZIMUTH
          </span>
        </div>
      </div>
    </div>
  );
}
