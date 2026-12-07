import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { getCarbonFiberTexture } from './proceduralTextures';

/**
 * Loads and prepares the photorealistic 3D car model from public/models/car.glb
 */
export function loadCarModel(onLoaded, onError) {
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('/draco/gltf/');

  const loader = new GLTFLoader();
  loader.setDRACOLoader(dracoLoader);

  loader.load(
    '/models/car.glb',
    (gltf) => {
      const car = gltf.scene;

      // Center and normalize car scale
      const box = new THREE.Box3().setFromObject(car);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      // Center car at ground level
      car.position.x -= center.x;
      car.position.y -= box.min.y;
      car.position.z -= center.z;

      // Scale to realistic studio proportions (approx length ~4.2m)
      const scale = 3.8 / Math.max(size.x, size.z);
      car.scale.set(scale, scale, scale);

      // Collect specific part references for dynamic customization
      const parts = {
        body: [],
        rims: [],
        wheels: [],
        glass: [],
        trims: [],
        interior: []
      };

      // Default Metallic Ice Blue Paint (matching the exact car in Image 1!)
      const defaultPaintColor = new THREE.Color('#8baec9');

      const bodyMaterial = new THREE.MeshPhysicalMaterial({
        color: defaultPaintColor,
        metalness: 0.82,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 0.95
      });

      // Chrome/Titanium Alloy Rim Material
      const rimMaterial = new THREE.MeshStandardMaterial({
        color: 0xdedede,
        metalness: 0.95,
        roughness: 0.12
      });

      // High-Gloss Tinted Panoramic Glass
      const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x11161d,
        metalness: 0.1,
        roughness: 0.04,
        transmission: 0.88,
        transparent: true,
        opacity: 0.75,
        ior: 1.52
      });

      // Carbon Fiber Aero Trims
      const carbonMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x14161a,
        roughness: 0.22,
        metalness: 0.4,
        clearcoat: 0.95,
        map: getCarbonFiberTexture()
      });

      // Rubber Tire Material
      const tireMaterial = new THREE.MeshStandardMaterial({
        color: 0x181818,
        roughness: 0.85,
        metalness: 0.05
      });

      // Interior Leather Material (Cognac Luxury)
      const interiorMaterial = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#955D3B'),
        roughness: 0.42,
        metalness: 0.03,
        clearcoat: 0.1
      });

      car.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;

          const name = (child.name || '').toLowerCase();

          if (name.includes('body')) {
            child.material = bodyMaterial;
            child.userData.componentId = 'exteriorPaint';
            parts.body.push(child);
          } else if (name.includes('rim')) {
            child.material = rimMaterial;
            child.userData.componentId = 'wheels';
            parts.rims.push(child);
          } else if (name.includes('wheel') || name.includes('tire')) {
            child.material = tireMaterial;
            child.userData.componentId = 'wheels';
            parts.wheels.push(child);
          } else if (name.includes('glass')) {
            child.material = glassMaterial;
            child.userData.componentId = 'glass';
            parts.glass.push(child);
          } else if (name.includes('trim') || name.includes('carbon')) {
            child.material = carbonMaterial;
            child.userData.componentId = 'trim';
            parts.trims.push(child);
          } else if (name.includes('interior') || name.includes('steering')) {
            child.material = interiorMaterial;
            child.userData.componentId = 'seats';
            parts.interior.push(child);
          }
        }
      });

      // Create realistic ground contact shadow plane beneath the wheels
      const shadowGeo = new THREE.PlaneGeometry(5.2, 5.2);
      shadowGeo.rotateX(-Math.PI / 2);

      const shadowCanvas = document.createElement('canvas');
      shadowCanvas.width = 256;
      shadowCanvas.height = 256;
      const sCtx = shadowCanvas.getContext('2d');
      const grad = sCtx.createRadialGradient(128, 128, 20, 128, 128, 120);
      grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
      grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.35)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 256);

      const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        opacity: 0.75,
        depthWrite: false
      });
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.position.y = 0.005;
      car.add(shadowMesh);

      if (onLoaded) {
        onLoaded({
          carGroup: car,
          parts,
          materials: {
            body: bodyMaterial,
            rims: rimMaterial,
            glass: glassMaterial,
            trim: carbonMaterial,
            tires: tireMaterial,
            interior: interiorMaterial
          }
        });
      }
    },
    undefined,
    (err) => {
      console.error('Failed to load car model:', err);
      if (onError) onError(err);
    }
  );
}

