import * as THREE from 'three';
import {
  getLeatherTexture,
  getCarbonFiberTexture,
  getWoodTexture,
  getBrushedMetalTexture,
  getStitchingTexture
} from './proceduralTextures';

/**
 * Builds the complete 3D SUV interior cabin scene graph
 * Returns { cabinGroup, meshRegistry, updateMaterials, ambientLightMeshList }
 */
export function buildCabinScene(materialsMap, configuration) {
  const cabinGroup = new THREE.Group();
  cabinGroup.name = 'CarInteriorCabin';

  // Registry to easily update meshes by componentId
  const meshRegistry = {
    driverSeat: [],
    passengerSeat: [],
    rearSeats: [],
    dashboard: [],
    steeringWheel: [],
    doorPanels: [],
    centreConsole: [],
    headliner: [],
    armrests: [],
    floorCarpeting: [],
    decorativeTrims: [],
    ambientLighting: []
  };

  // Helper to register mesh
  const registerMesh = (mesh, componentId) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { componentId };
    if (meshRegistry[componentId]) {
      meshRegistry[componentId].push(mesh);
    }
    return mesh;
  };

  // ==========================================
  // 1. CARPET & FLOOR TUB
  // ==========================================
  const floorMat = materialsMap.floorCarpeting;
  const floorGeo = new THREE.BoxGeometry(2.1, 0.08, 3.2);
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.position.set(0, 0.04, -0.1);
  registerMesh(floorMesh, 'floorCarpeting');
  cabinGroup.add(floorMesh);

  // Custom front floor mats with piped border
  const matGeo = new THREE.BoxGeometry(0.55, 0.02, 0.75);
  const driverMatMesh = new THREE.Mesh(matGeo, floorMat);
  driverMatMesh.position.set(-0.45, 0.09, 0.2);
  registerMesh(driverMatMesh, 'floorCarpeting');
  cabinGroup.add(driverMatMesh);

  const passMatMesh = new THREE.Mesh(matGeo, floorMat);
  passMatMesh.position.set(0.45, 0.09, 0.2);
  registerMesh(passMatMesh, 'floorCarpeting');
  cabinGroup.add(passMatMesh);

  // ==========================================
  // 2. HELPER TO CREATE HIGH-END BUCKET SEAT
  // ==========================================
  const createBucketSeat = (isDriver = true) => {
    const seatGroup = new THREE.Group();
    const compId = isDriver ? 'driverSeat' : 'passengerSeat';
    const seatMat = materialsMap[compId];

    // Cushion base (bottom)
    const baseGeo = new THREE.BoxGeometry(0.52, 0.16, 0.58);
    const baseMesh = new THREE.Mesh(baseGeo, seatMat);
    baseMesh.position.set(0, 0.22, 0);
    registerMesh(baseMesh, compId);
    seatGroup.add(baseMesh);

    // Front thigh extension / support
    const thighGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.52, 16, 1, false, 0, Math.PI);
    thighGeo.rotateZ(Math.PI / 2);
    const thighMesh = new THREE.Mesh(thighGeo, seatMat);
    thighMesh.position.set(0, 0.22, 0.29);
    registerMesh(thighMesh, compId);
    seatGroup.add(thighMesh);

    // Cushion side bolsters (left & right)
    const bolsterGeo = new THREE.BoxGeometry(0.1, 0.14, 0.54);
    const leftBolster = new THREE.Mesh(bolsterGeo, seatMat);
    leftBolster.position.set(-0.24, 0.28, 0.02);
    leftBolster.rotation.z = -0.25;
    registerMesh(leftBolster, compId);
    seatGroup.add(leftBolster);

    const rightBolster = new THREE.Mesh(bolsterGeo, seatMat);
    rightBolster.position.set(0.24, 0.28, 0.02);
    rightBolster.rotation.z = 0.25;
    registerMesh(rightBolster, compId);
    seatGroup.add(rightBolster);

    // Backrest group (tilted slightly back)
    const backGroup = new THREE.Group();
    backGroup.position.set(0, 0.26, -0.25);
    backGroup.rotation.x = -0.18; // sporty recline

    // Center backrest panel
    const backGeo = new THREE.BoxGeometry(0.48, 0.68, 0.14);
    const backMesh = new THREE.Mesh(backGeo, seatMat);
    backMesh.position.set(0, 0.36, 0);
    registerMesh(backMesh, compId);
    backGroup.add(backMesh);

    // Backrest upper wings (shoulder bolsters)
    const wingGeo = new THREE.BoxGeometry(0.12, 0.6, 0.16);
    const leftWing = new THREE.Mesh(wingGeo, seatMat);
    leftWing.position.set(-0.25, 0.38, 0.04);
    leftWing.rotation.y = 0.3;
    registerMesh(leftWing, compId);
    backGroup.add(leftWing);

    const rightWing = new THREE.Mesh(wingGeo, seatMat);
    rightWing.position.set(0.25, 0.38, 0.04);
    rightWing.rotation.y = -0.3;
    registerMesh(rightWing, compId);
    backGroup.add(rightWing);

    // Headrest support posts (metallic chrome)
    const postGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.14, 16);
    const leftPost = new THREE.Mesh(postGeo, materialsMap.metalAccent);
    leftPost.position.set(-0.08, 0.74, 0);
    backGroup.add(leftPost);

    const rightPost = new THREE.Mesh(postGeo, materialsMap.metalAccent);
    rightPost.position.set(0.08, 0.74, 0);
    backGroup.add(rightPost);

    // Headrest cushion
    const headGeo = new THREE.BoxGeometry(0.28, 0.18, 0.12);
    const headMesh = new THREE.Mesh(headGeo, seatMat);
    headMesh.position.set(0, 0.82, 0.02);
    registerMesh(headMesh, compId);
    backGroup.add(headMesh);

    seatGroup.add(backGroup);

    // Seat base rail / metallic mounting pedestal
    const railGeo = new THREE.BoxGeometry(0.48, 0.12, 0.52);
    const railMat = new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.6, metalness: 0.5 });
    const railMesh = new THREE.Mesh(railGeo, railMat);
    railMesh.position.set(0, 0.08, 0);
    seatGroup.add(railMesh);

    return seatGroup;
  };

  // Driver Seat (left)
  const driverSeat = createBucketSeat(true);
  driverSeat.position.set(-0.45, 0, 0.05);
  cabinGroup.add(driverSeat);

  // Passenger Seat (right)
  const passSeat = createBucketSeat(false);
  passSeat.position.set(0.45, 0, 0.05);
  cabinGroup.add(passSeat);

  // ==========================================
  // 3. REAR BENCH SEATS (60:40 SPLIT)
  // ==========================================
  const rearSeatsGroup = new THREE.Group();
  rearSeatsGroup.position.set(0, 0, -1.05);
  const rearMat = materialsMap.rearSeats;

  // Rear cushion
  const rearCushionGeo = new THREE.BoxGeometry(1.38, 0.16, 0.58);
  const rearCushion = new THREE.Mesh(rearCushionGeo, rearMat);
  rearCushion.position.set(0, 0.22, 0);
  registerMesh(rearCushion, 'rearSeats');
  rearSeatsGroup.add(rearCushion);

  // Rear backrest (reclined)
  const rearBackGroup = new THREE.Group();
  rearBackGroup.position.set(0, 0.26, -0.24);
  rearBackGroup.rotation.x = -0.15;

  const rearBackGeo = new THREE.BoxGeometry(1.36, 0.65, 0.14);
  const rearBack = new THREE.Mesh(rearBackGeo, rearMat);
  rearBack.position.set(0, 0.35, 0);
  registerMesh(rearBack, 'rearSeats');
  rearBackGroup.add(rearBack);

  // Rear headrests (Left, Middle, Right)
  [-0.45, 0, 0.45].forEach((xPos) => {
    const hrGeo = new THREE.BoxGeometry(0.24, 0.16, 0.11);
    const hrMesh = new THREE.Mesh(hrGeo, rearMat);
    hrMesh.position.set(xPos, 0.76, 0.02);
    registerMesh(hrMesh, 'rearSeats');
    rearBackGroup.add(hrMesh);
  });

  rearSeatsGroup.add(rearBackGroup);
  cabinGroup.add(rearSeatsGroup);

  // ==========================================
  // 4. CENTRE CONSOLE & TUNNEL & ARMRESTS
  // ==========================================
  const consoleGroup = new THREE.Group();
  const consoleMat = materialsMap.centreConsole;
  const trimMat = materialsMap.trim;

  // Tunnel body
  const tunnelGeo = new THREE.BoxGeometry(0.28, 0.32, 1.35);
  const tunnelMesh = new THREE.Mesh(tunnelGeo, consoleMat);
  tunnelMesh.position.set(0, 0.26, 0.15);
  registerMesh(tunnelMesh, 'centreConsole');
  consoleGroup.add(tunnelMesh);

  // Top decorative console trim panel (Carbon / Wood / Piano Black)
  const consoleTrimGeo = new THREE.BoxGeometry(0.24, 0.02, 0.65);
  const consoleTrimMesh = new THREE.Mesh(consoleTrimGeo, trimMat);
  consoleTrimMesh.position.set(0, 0.43, 0.35);
  registerMesh(consoleTrimMesh, 'decorativeTrims');
  consoleGroup.add(consoleTrimMesh);

  // Rotary commander dial
  const dialGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.022, 24);
  const dialMesh = new THREE.Mesh(dialGeo, materialsMap.metalAccent);
  dialMesh.position.set(0, 0.45, 0.25);
  consoleGroup.add(dialMesh);

  // Electronic Gear Shifter Knob
  const shifterStemGeo = new THREE.CylinderGeometry(0.015, 0.02, 0.08, 16);
  const shifterStem = new THREE.Mesh(shifterStemGeo, materialsMap.metalAccent);
  shifterStem.position.set(0, 0.47, 0.42);
  consoleGroup.add(shifterStem);

  const shifterKnobGeo = new THREE.BoxGeometry(0.065, 0.045, 0.085);
  const shifterKnob = new THREE.Mesh(shifterKnobGeo, consoleMat);
  shifterKnob.position.set(0, 0.52, 0.42);
  shifterKnob.rotation.x = -0.15;
  registerMesh(shifterKnob, 'centreConsole');
  consoleGroup.add(shifterKnob);

  // Split Center Armrest (covered in Armrest leather)
  const armrestMat = materialsMap.armrests;
  const armrestGeo = new THREE.BoxGeometry(0.26, 0.09, 0.42);
  const centerArmrestMesh = new THREE.Mesh(armrestGeo, armrestMat);
  centerArmrestMesh.position.set(0, 0.45, -0.15);
  registerMesh(centerArmrestMesh, 'armrests');
  consoleGroup.add(centerArmrestMesh);

  cabinGroup.add(consoleGroup);

  // ==========================================
  // 5. SCULPTED SUV DASHBOARD & COCKPIT
  // ==========================================
  const dashGroup = new THREE.Group();
  dashGroup.position.set(0, 0.32, 0.68);
  const dashMat = materialsMap.dashboard;

  // Main dashboard cross-beam structure
  const dashMainGeo = new THREE.BoxGeometry(1.68, 0.38, 0.42);
  const dashMain = new THREE.Mesh(dashMainGeo, dashMat);
  dashMain.position.set(0, 0.42, 0);
  registerMesh(dashMain, 'dashboard');
  dashGroup.add(dashMain);

  // Driver instrument cowl / binnacle hood
  const cowlGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.44, 16, 1, false, 0, Math.PI);
  cowlGeo.rotateZ(Math.PI / 2);
  const cowlMesh = new THREE.Mesh(cowlGeo, dashMat);
  cowlMesh.position.set(-0.45, 0.62, -0.06);
  registerMesh(cowlMesh, 'dashboard');
  dashGroup.add(cowlMesh);

  // Horizontal decorative trim sweep across dashboard
  const dashTrimGeo = new THREE.BoxGeometry(1.64, 0.05, 0.43);
  const dashTrimMesh = new THREE.Mesh(dashTrimGeo, trimMat);
  dashTrimMesh.position.set(0, 0.38, 0.01);
  registerMesh(dashTrimMesh, 'decorativeTrims');
  dashGroup.add(dashTrimMesh);

  // Floating Dual Widescreen Display (Instrument Cluster + Infotainment)
  const screenBezelGeo = new THREE.BoxGeometry(0.85, 0.18, 0.03);
  const screenBezelMat = new THREE.MeshStandardMaterial({ color: 0x0a0c0e, roughness: 0.2, metalness: 0.8 });
  const screenBezel = new THREE.Mesh(screenBezelGeo, screenBezelMat);
  screenBezel.position.set(-0.15, 0.60, -0.08);
  dashGroup.add(screenBezel);

  // Screen glass with cockpit UI glow
  const screenGlassGeo = new THREE.PlaneGeometry(0.82, 0.15);
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 512;
  screenCanvas.height = 128;
  const sCtx = screenCanvas.getContext('2d');
  sCtx.fillStyle = '#060B12';
  sCtx.fillRect(0, 0, 512, 128);
  // Dials & UI
  sCtx.strokeStyle = '#00E5FF';
  sCtx.lineWidth = 3;
  sCtx.beginPath();
  sCtx.arc(100, 64, 40, 0.8 * Math.PI, 2.2 * Math.PI);
  sCtx.stroke();
  sCtx.beginPath();
  sCtx.arc(412, 64, 40, 0.8 * Math.PI, 2.2 * Math.PI);
  sCtx.stroke();
  sCtx.fillStyle = '#FFFFFF';
  sCtx.font = 'bold 20px Inter, sans-serif';
  sCtx.fillText('REVOX STUDIO 3D', 180, 55);
  sCtx.fillStyle = '#C91F2C';
  sCtx.font = '14px Inter, sans-serif';
  sCtx.fillText('DYNAMIC COCKPIT PRO', 188, 80);

  const screenTex = new THREE.CanvasTexture(screenCanvas);
  const screenGlassMat = new THREE.MeshBasicMaterial({ map: screenTex });
  const screenGlass = new THREE.Mesh(screenGlassGeo, screenGlassMat);
  screenGlass.position.set(-0.15, 0.60, -0.06);
  dashGroup.add(screenGlass);

  // Center & Passenger HVAC air vents (metallic louvers)
  [-0.45, -0.15, 0.15, 0.55].forEach((vx) => {
    const ventGeo = new THREE.BoxGeometry(0.12, 0.035, 0.03);
    const ventMesh = new THREE.Mesh(ventGeo, materialsMap.metalAccent);
    ventMesh.position.set(vx, 0.47, -0.20);
    dashGroup.add(ventMesh);
  });

  cabinGroup.add(dashGroup);

  // ==========================================
  // 6. SPORT STEERING WHEEL WITH D-CUT & EMBLEM
  // ==========================================
  const wheelGroup = new THREE.Group();
  wheelGroup.position.set(-0.45, 0.82, 0.48);
  wheelGroup.rotation.x = -0.38; // driver ergonomics angle
  const wheelMat = materialsMap.steeringWheel;

  // Steering column
  const colGeo = new THREE.CylinderGeometry(0.045, 0.055, 0.22, 16);
  const colMat = new THREE.MeshStandardMaterial({ color: 0x16181c, roughness: 0.5 });
  const colMesh = new THREE.Mesh(colGeo, colMat);
  colMesh.rotation.x = Math.PI / 2;
  colMesh.position.set(0, 0, 0.11);
  wheelGroup.add(colMesh);

  // Outer Torus Rim
  const rimGeo = new THREE.TorusGeometry(0.18, 0.024, 16, 36);
  const rimMesh = new THREE.Mesh(rimGeo, wheelMat);
  registerMesh(rimMesh, 'steeringWheel');
  wheelGroup.add(rimMesh);

  // Central Airbag Boss / Hub
  const hubGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.03, 24);
  hubGeo.rotateX(Math.PI / 2);
  const hubMesh = new THREE.Mesh(hubGeo, wheelMat);
  registerMesh(hubMesh, 'steeringWheel');
  wheelGroup.add(hubMesh);

  // Metallic REVOX Logo in center
  const logoGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.005, 16);
  logoGeo.rotateX(Math.PI / 2);
  const logoMesh = new THREE.Mesh(logoGeo, materialsMap.metalAccent);
  logoMesh.position.set(0, 0, -0.018);
  wheelGroup.add(logoMesh);

  // 3 Spokes (Left, Right, Bottom)
  const spokeMat = materialsMap.metalAccent;
  const leftSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 0.018), spokeMat);
  leftSpoke.position.set(-0.1, 0, -0.005);
  wheelGroup.add(leftSpoke);

  const rightSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 0.018), spokeMat);
  rightSpoke.position.set(0.1, 0, -0.005);
  wheelGroup.add(rightSpoke);

  const bottomSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.12, 0.018), spokeMat);
  bottomSpoke.position.set(0, -0.1, -0.005);
  wheelGroup.add(bottomSpoke);

  // Paddle shifters (+ and - on back of wheel)
  const paddleGeo = new THREE.BoxGeometry(0.022, 0.08, 0.008);
  const leftPaddle = new THREE.Mesh(paddleGeo, materialsMap.metalAccent);
  leftPaddle.position.set(-0.16, 0.04, 0.03);
  wheelGroup.add(leftPaddle);

  const rightPaddle = new THREE.Mesh(paddleGeo, materialsMap.metalAccent);
  rightPaddle.position.set(0.16, 0.04, 0.03);
  wheelGroup.add(rightPaddle);

  cabinGroup.add(wheelGroup);

  // ==========================================
  // 7. DOOR PANELS & INTEGRATED ARMRESTS
  // ==========================================
  const doorMat = materialsMap.doorPanels;
  const armMat = materialsMap.armrests;

  const createDoor = (isLeft = true) => {
    const doorGroup = new THREE.Group();
    const xPos = isLeft ? -0.92 : 0.92;
    const sideSign = isLeft ? 1 : -1;

    // Door structural frame
    const frameGeo = new THREE.BoxGeometry(0.08, 0.72, 1.8);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x141619, roughness: 0.7 });
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.position.set(xPos, 0.52, 0);
    doorGroup.add(frameMesh);

    // Leather upholstered door insert
    const insertGeo = new THREE.BoxGeometry(0.03, 0.38, 1.35);
    const insertMesh = new THREE.Mesh(insertGeo, doorMat);
    insertMesh.position.set(xPos - sideSign * 0.04, 0.54, 0.05);
    registerMesh(insertMesh, 'doorPanels');
    doorGroup.add(insertMesh);

    // Sculpted Door Armrest
    const doorArmGeo = new THREE.BoxGeometry(0.10, 0.08, 0.75);
    const doorArmMesh = new THREE.Mesh(doorArmGeo, armMat);
    doorArmMesh.position.set(xPos - sideSign * 0.06, 0.48, 0.15);
    registerMesh(doorArmMesh, 'armrests');
    doorGroup.add(doorArmMesh);

    // Door decorative trim spear
    const trimSpearGeo = new THREE.BoxGeometry(0.02, 0.035, 1.1);
    const trimSpear = new THREE.Mesh(trimSpearGeo, trimMat);
    trimSpear.position.set(xPos - sideSign * 0.05, 0.62, 0.1);
    registerMesh(trimSpear, 'decorativeTrims');
    doorGroup.add(trimSpear);

    // Metallic Door Release Handle
    const handleGeo = new THREE.BoxGeometry(0.025, 0.04, 0.12);
    const handleMesh = new THREE.Mesh(handleGeo, materialsMap.metalAccent);
    handleMesh.position.set(xPos - sideSign * 0.05, 0.62, 0.45);
    doorGroup.add(handleMesh);

    // Premium Sound Speaker Grille
    const speakerGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.02, 24);
    speakerGeo.rotateZ(Math.PI / 2);
    const speakerMat = new THREE.MeshStandardMaterial({ color: 0x22262c, metalness: 0.6, roughness: 0.4 });
    const speakerMesh = new THREE.Mesh(speakerGeo, speakerMat);
    speakerMesh.position.set(xPos - sideSign * 0.04, 0.28, 0.45);
    doorGroup.add(speakerMesh);

    return doorGroup;
  };

  const leftDoor = createDoor(true);
  cabinGroup.add(leftDoor);

  const rightDoor = createDoor(false);
  cabinGroup.add(rightDoor);

  // ==========================================
  // 8. HEADLINER / ROOF & PILLARS
  // ==========================================
  const roofGroup = new THREE.Group();
  const roofMat = materialsMap.headliner;

  // Curved roof ceiling
  const roofGeo = new THREE.BoxGeometry(1.72, 0.06, 2.6);
  const roofMesh = new THREE.Mesh(roofGeo, roofMat);
  roofMesh.position.set(0, 1.42, -0.05);
  registerMesh(roofMesh, 'headliner');
  roofGroup.add(roofMesh);

  // A-Pillars (Front windshield frame)
  const pillarGeo = new THREE.BoxGeometry(0.07, 0.65, 0.08);
  const leftAPillar = new THREE.Mesh(pillarGeo, roofMat);
  leftAPillar.position.set(-0.84, 1.1, 0.72);
  leftAPillar.rotation.x = -0.55;
  registerMesh(leftAPillar, 'headliner');
  roofGroup.add(leftAPillar);

  const rightAPillar = new THREE.Mesh(pillarGeo, roofMat);
  rightAPillar.position.set(0.84, 1.1, 0.72);
  rightAPillar.rotation.x = -0.55;
  registerMesh(rightAPillar, 'headliner');
  roofGroup.add(rightAPillar);

  // Overhead console with ambient LED spotlight
  const overheadGeo = new THREE.BoxGeometry(0.24, 0.04, 0.32);
  const overheadMesh = new THREE.Mesh(overheadGeo, dashMat);
  overheadMesh.position.set(0, 1.39, 0.55);
  roofGroup.add(overheadMesh);

  // Rearview Mirror
  const mirrorGeo = new THREE.BoxGeometry(0.22, 0.07, 0.025);
  const mirrorMat = new THREE.MeshStandardMaterial({ color: 0x08090a, roughness: 0.1, metalness: 0.9 });
  const mirrorMesh = new THREE.Mesh(mirrorGeo, mirrorMat);
  mirrorMesh.position.set(0, 1.31, 0.58);
  roofGroup.add(mirrorMesh);

  cabinGroup.add(roofGroup);

  // ==========================================
  // 9. AMBIENT LED LIGHTING CONDUITS
  // ==========================================
  const ambientLightMeshList = [];
  const ambMat = materialsMap.ambientLighting;

  // 1. Dashboard ambient line
  const dashLightGeo = new THREE.BoxGeometry(1.62, 0.015, 0.02);
  const dashLight = new THREE.Mesh(dashLightGeo, ambMat);
  dashLight.position.set(0, 0.73, 0.68);
  ambientLightMeshList.push(dashLight);
  registerMesh(dashLight, 'ambientLighting');
  cabinGroup.add(dashLight);

  // 2. Door ambient lines (left & right)
  const doorLightGeo = new THREE.BoxGeometry(0.015, 0.015, 1.1);
  const leftDoorLight = new THREE.Mesh(doorLightGeo, ambMat);
  leftDoorLight.position.set(-0.87, 0.62, 0.1);
  ambientLightMeshList.push(leftDoorLight);
  registerMesh(leftDoorLight, 'ambientLighting');
  cabinGroup.add(leftDoorLight);

  const rightDoorLight = new THREE.Mesh(doorLightGeo, ambMat);
  rightDoorLight.position.set(0.87, 0.62, 0.1);
  ambientLightMeshList.push(rightDoorLight);
  registerMesh(rightDoorLight, 'ambientLighting');
  cabinGroup.add(rightDoorLight);

  // 3. Center console ambient contour
  const consoleLightGeo = new THREE.BoxGeometry(0.25, 0.015, 0.65);
  const consoleLight = new THREE.Mesh(consoleLightGeo, ambMat);
  consoleLight.position.set(0, 0.42, 0.35);
  ambientLightMeshList.push(consoleLight);
  registerMesh(consoleLight, 'ambientLighting');
  cabinGroup.add(consoleLight);

  // ==========================================
  // 10. SHOWROOM ENVIRONMENT & FLOOR REFLECTION
  // ==========================================
  // Dark luxury mirror studio platform
  const studioFloorGeo = new THREE.CylinderGeometry(4.2, 4.4, 0.06, 64);
  const studioFloorMat = new THREE.MeshStandardMaterial({
    color: 0x0C0D10,
    roughness: 0.18,
    metalness: 0.65
  });
  const studioFloor = new THREE.Mesh(studioFloorGeo, studioFloorMat);
  studioFloor.position.set(0, -0.03, 0);
  studioFloor.receiveShadow = true;
  cabinGroup.add(studioFloor);

  // Outer ambient ring light in floor
  const ringGeo = new THREE.RingGeometry(3.6, 3.65, 64);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xC91F2C, transparent: true, opacity: 0.45 });
  const floorRing = new THREE.Mesh(ringGeo, ringMat);
  floorRing.position.set(0, 0.01, 0);
  cabinGroup.add(floorRing);

  return {
    cabinGroup,
    meshRegistry,
    ambientLightMeshList
  };
}

