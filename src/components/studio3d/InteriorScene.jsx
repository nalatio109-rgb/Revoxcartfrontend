import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { loadCarModel } from './CarModelLoader';
import { HotspotPins, HOTSPOTS_DATA } from './HotspotPins';
import { Sun, Moon } from 'lucide-react';
import { COLORS } from '../../data/autoSkinData';

export const InteriorScene = ({
  configuration,
  activeComponentId,
  onSelectComponent,
  viewMode = 'rotate', // 'rotate' | 'focus'
  onSetCursorState
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const controlsRef = useRef(null);
  const carModelRef = useRef(null);
  const carMaterialsRef = useRef(null);
  const animFrameIdRef = useRef(null);

  // Studio background theme ('sky-blue' matching Image 1 | 'dark' matching visionOS)
  const [studioTheme, setStudioTheme] = useState('sky-blue');

  // Hotspot pins projection
  const [projectedPins, setProjectedPins] = useState([]);
  const [activePinId, setActivePinId] = useState('fender'); // Active like Image 1

  // Scan line animation state
  const [isScanning, setIsScanning] = useState(false);

  // Camera lerp target
  const targetCamPos = useRef(new THREE.Vector3(-2.8, 1.3, 2.6)); // Three-quarter front view elevated
  const targetLookAt = useRef(new THREE.Vector3(0.0, 0.45, 0.0));
  const isTransitioningCam = useRef(false);

  // Mouse parallax for typography
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseParallax({ x: x * 14, y: y * 8 });
  };

  // 1. INITIALIZE SCENE & LOAD CAR MODEL
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera (three-quarter front view elevated, matching Image 1)
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(-2.8, 1.3, 2.6);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.target.set(0.0, 0.45, 0.0);
    controls.minDistance = 1.8;
    controls.maxDistance = 6.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.04; // Do not go under ground
    controlsRef.current = controls;

    // LIGHTING (High-end Studio Lighting matching Image 1)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    // Main Studio Overhead Softbox
    const mainSoftbox = new THREE.DirectionalLight(0xffffff, 2.8);
    mainSoftbox.position.set(-2.5, 5.0, 3.0);
    mainSoftbox.castShadow = true;
    mainSoftbox.shadow.mapSize.width = 2048;
    mainSoftbox.shadow.mapSize.height = 2048;
    mainSoftbox.shadow.bias = -0.0001;
    scene.add(mainSoftbox);

    // Fill Light on passenger side
    const fillLight = new THREE.DirectionalLight(0xdbeafe, 1.6);
    fillLight.position.set(3.5, 3.5, 2.0);
    scene.add(fillLight);

    // Rear rim backlight (accentuates roofline & fender curves)
    const rimLight = new THREE.DirectionalLight(0xffffff, 1.5);
    rimLight.position.set(0, 3.0, -4.0);
    scene.add(rimLight);

    // Ground plane floor with soft shadow
    const groundGeo = new THREE.PlaneGeometry(30, 30);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.ShadowMaterial({ opacity: 0.28 });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.receiveShadow = true;
    groundMesh.position.y = 0;
    scene.add(groundMesh);

    // LOAD PHOTOREALISTIC CAR MODEL
    loadCarModel(
      ({ carGroup, parts, materials }) => {
        carModelRef.current = carGroup;
        carMaterialsRef.current = materials;
        scene.add(carGroup);

        // Apply initial configuration paint color
        if (configuration.seats?.color) {
          // If user picked a color, or default to metallic baby blue from Image 1!
          materials.body.color.setStyle(configuration.carPaintColor || '#8baec9');
        }
      },
      (err) => {
        console.error('Car model error:', err);
      }
    );

    // RESIZE
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    // ANIMATION & HOTSPOT PROJECTION LOOP
    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      // Smooth camera interpolation
      if (isTransitioningCam.current) {
        camera.position.lerp(targetCamPos.current, 0.06);
        controls.target.lerp(targetLookAt.current, 0.06);

        if (
          camera.position.distanceTo(targetCamPos.current) < 0.01 &&
          controls.target.distanceTo(targetLookAt.current) < 0.01
        ) {
          isTransitioningCam.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      // Project 3D Hotspot Coordinates to 2D Screen
      if (container) {
        const rect = container.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const updated = HOTSPOTS_DATA.map((h) => {
          const vec = new THREE.Vector3(...h.position);
          vec.project(camera);

          const isVisible = vec.z <= 1;
          const x = (vec.x * 0.5 + 0.5) * width;
          const y = (-vec.y * 0.5 + 0.5) * height;

          return {
            id: h.id,
            x: Math.round(x),
            y: Math.round(y),
            visible: isVisible
          };
        });

        setProjectedPins(updated);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameIdRef.current);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  // 2. RESPOND TO HOTSPOT CLICK & VIEW MODE
  const handleSelectHotspotPin = useCallback((pinId, componentId) => {
    setActivePinId(pinId);
    if (onSelectComponent) onSelectComponent(componentId);

    const hotspot = HOTSPOTS_DATA.find((h) => h.id === pinId);
    if (hotspot && cameraRef.current && controlsRef.current) {
      const pinPos = new THREE.Vector3(...hotspot.position);

      if (pinId === 'wheel') {
        targetCamPos.current.set(-2.2, 0.6, 1.6);
        targetLookAt.current.set(-0.95, 0.35, 1.2);
      } else if (pinId === 'hood') {
        targetCamPos.current.set(-1.8, 1.6, 2.2);
        targetLookAt.current.set(0.0, 0.7, 1.0);
      } else if (pinId === 'interior') {
        targetCamPos.current.set(-1.2, 1.2, 0.4);
        targetLookAt.current.set(-0.35, 0.65, 0.0);
      } else {
        targetCamPos.current.set(-2.6, 1.2, 2.2);
        targetLookAt.current.set(0.0, 0.45, 0.0);
      }
      isTransitioningCam.current = true;
    }
  }, [onSelectComponent]);

  // 3. RESPOND TO COLOR & MATERIAL UPDATES
  useEffect(() => {
    const mats = carMaterialsRef.current;
    if (!mats) return;

    // Trigger golden scan line effect (850ms)
    setIsScanning(true);
    const timer = setTimeout(() => setIsScanning(false), 850);

    // Update Exterior Paint Color
    const activeColor = configuration.seats?.color || configuration.carPaintColor || '#8baec9';
    if (mats.body) {
      mats.body.color.setStyle(activeColor);
      mats.body.needsUpdate = true;
    }

    // Update Interior Leather
    if (mats.interior) {
      mats.interior.color.setStyle(activeColor);
      mats.interior.needsUpdate = true;
    }

    // Update Rims
    if (mats.rims && configuration.dashboard?.finish === 'carbon-fiber') {
      mats.rims.color.setStyle('#222222'); // Dark titanium/carbon rims
    } else if (mats.rims) {
      mats.rims.color.setStyle('#e2e2e2'); // Silver alloy
    }

    return () => clearTimeout(timer);
  }, [configuration]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative w-full h-full overflow-hidden select-none transition-colors duration-500 ${
        studioTheme === 'sky-blue'
          ? 'bg-gradient-to-b from-[#8baec9] via-[#7d9fb9] to-[#6d8fa8]'
          : 'bg-gradient-to-b from-[#101113] via-[#15171a] to-[#0a0a0c]'
      }`}
    >
      {/* 1. Backdrop Studio Lighting Atmosphere */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

      {/* 2. Massive Ghosted AUTOSKIN Typography with Parallax */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-300 ease-out z-0"
        style={{
          transform: `translate(${mouseParallax.x}px, ${mouseParallax.y}px)`
        }}
      >
        <span
          className={`font-black text-[17vw] tracking-[0.06em] leading-none select-none uppercase font-sans ${
            studioTheme === 'sky-blue' ? 'text-white/[0.12]' : 'text-white/[0.04]'
          }`}
        >
          AUTOSKIN
        </span>
      </div>

      {/* 3. Golden Laser Scan Sweep Effect */}
      {isScanning && (
        <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-center items-center overflow-hidden">
          <div className="w-full h-[3px] bg-gradient-to-r from-transparent via-[#EAB308] to-transparent shadow-[0_0_25px_#EAB308] animate-scan-sweep" />
          <div className="w-full h-24 bg-gradient-to-b from-[#EAB308]/20 to-transparent animate-scan-sweep -mt-24" />
        </div>
      )}

      {/* 4. 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="relative z-10 w-full h-full block cursor-none outline-none"
      />

      {/* 5. Interactive Yellow Hotspot Pins (Matching Image 1!) */}
      <HotspotPins
        projectedPins={projectedPins}
        activePinId={activePinId}
        onSelectPin={handleSelectHotspotPin}
        onSetCursorState={onSetCursorState}
      />

      {/* 6. Studio Theme Switcher (Sky Blue matching Image 1 vs Dark) */}
      <div className="absolute top-24 left-6 z-30 hidden sm:flex items-center gap-1.5 p-1 rounded-full glass shadow-lg">
        <button
          type="button"
          onClick={() => setStudioTheme('sky-blue')}
          title="Sky Blue Studio (Exact Image 1)"
          className={`p-2 rounded-full transition-all ${
            studioTheme === 'sky-blue' ? 'bg-[#8baec9] text-white shadow-md' : 'text-white/60 hover:text-white'
          }`}
        >
          <Sun className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setStudioTheme('dark')}
          title="Dark Luxury Showroom"
          className={`p-2 rounded-full transition-all ${
            studioTheme === 'dark' ? 'bg-[#101113] text-[#c6a574] shadow-md' : 'text-white/60 hover:text-white'
          }`}
        >
          <Moon className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
