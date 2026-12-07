import * as THREE from 'three';

// Cache generated textures so we don't recreate identical textures repeatedly
const textureCache = new Map();

/**
 * Creates procedural leather bump/normal map
 */
export function getLeatherTexture(type = 'nappa') {
  const cacheKey = `leather_${type}`;
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey);

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Base background
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 512);

  if (type === 'alcantara') {
    // Alcantara suede fine noise
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 45;
      const v = Math.min(255, Math.max(0, 128 + noise));
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
  } else if (type === 'perforated') {
    // Perforated leather: fine grain + grid of micro holes
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 20;
      const v = Math.min(255, Math.max(0, 128 + noise));
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);

    // Grid of holes
    ctx.fillStyle = '#303030';
    const step = 24;
    for (let x = 8; x < 512; x += step) {
      for (let y = 8; y < 512; y += step) {
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else {
    // Nappa / Semi-Aniline natural cellular leather grain
    ctx.strokeStyle = 'rgba(60, 60, 60, 0.4)';
    ctx.lineWidth = 1.2;

    // Simulate Voronoi/cells with random polygons
    const points = [];
    const cellSize = type === 'nappa' ? 14 : 18;
    for (let x = 0; x < 512; x += cellSize) {
      for (let y = 0; y < 512; y += cellSize) {
        points.push({
          x: x + (Math.random() - 0.5) * (cellSize * 0.7),
          y: y + (Math.random() - 0.5) * (cellSize * 0.7)
        });
      }
    }

    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, (cellSize * 0.48), 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${120 + Math.floor(Math.random() * 20)}, ${120 + Math.floor(Math.random() * 20)}, ${120 + Math.floor(Math.random() * 20)})`;
      ctx.fill();
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(type === 'alcantara' ? 6 : 8, type === 'alcantara' ? 6 : 8);

  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Creates procedural 2x2 Twill Carbon Fiber texture
 */
export function getCarbonFiberTexture() {
  const cacheKey = 'carbon_fiber';
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey);

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#16181B';
  ctx.fillRect(0, 0, 128, 128);

  const size = 16;
  for (let x = 0; x < 128; x += size) {
    for (let y = 0; y < 128; y += size) {
      const isAlt = ((x / size) + (y / size)) % 2 === 0;
      const grad = ctx.createLinearGradient(x, y, x + size, y + size);
      if (isAlt) {
        grad.addColorStop(0, '#282C34');
        grad.addColorStop(0.5, '#404652');
        grad.addColorStop(1, '#1A1C20');
      } else {
        grad.addColorStop(0, '#1A1C20');
        grad.addColorStop(0.5, '#30343D');
        grad.addColorStop(1, '#252930');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, size, size);

      // Weave micro lines
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + size, y + size);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(16, 16);

  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Creates procedural Wood Grain texture
 */
export function getWoodTexture(type = 'dark-wood') {
  const cacheKey = `wood_${type}`;
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey);

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const baseCol = type === 'dark-wood' ? '#2A1B12' : '#7A5438';
  const grainCol = type === 'dark-wood' ? '#180E09' : '#4E311D';
  const highlightCol = type === 'dark-wood' ? '#3F2C20' : '#9E714F';

  ctx.fillStyle = baseCol;
  ctx.fillRect(0, 0, 512, 512);

  // Organic wave lines
  for (let y = 0; y < 512; y += 4) {
    ctx.strokeStyle = Math.random() > 0.5 ? grainCol : highlightCol;
    ctx.lineWidth = 1 + Math.random() * 2.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x < 512; x += 32) {
      const wave = Math.sin(x * 0.02 + y * 0.01) * 8;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);

  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Creates procedural Brushed Aluminium texture
 */
export function getBrushedMetalTexture() {
  const cacheKey = 'brushed_metal';
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey);

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#A0A5AE';
  ctx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 1) {
    const alpha = Math.random() * 0.18;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255, 255, 255, ${alpha})` : `rgba(0, 0, 0, ${alpha})`;
    ctx.fillRect(x, 0, 1 + Math.random() * 2, 256);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);

  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Creates procedural Stitching bump & color pattern
 */
export function getStitchingTexture(style = 'diamond', threadHex = '#FFFFFF') {
  const cacheKey = `stitch_${style}_${threadHex}`;
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey);

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 256, 256);

  ctx.strokeStyle = threadHex;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);

  if (style === 'diamond') {
    // Diamond quilting pattern
    const step = 64;
    for (let d = -256; d < 512; d += step) {
      ctx.beginPath();
      ctx.moveTo(d, 0);
      ctx.lineTo(d + 256, 256);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(d + 256, 0);
      ctx.lineTo(d, 256);
      ctx.stroke();
    }
  } else if (style === 'double') {
    // Double parallel stitch
    ctx.beginPath();
    ctx.moveTo(120, 0);
    ctx.lineTo(120, 256);
    ctx.moveTo(136, 0);
    ctx.lineTo(136, 256);
    ctx.stroke();
  } else if (style === 'cross') {
    // Cross stitch X
    ctx.setLineDash([]);
    ctx.lineWidth = 2.5;
    const step = 48;
    for (let y = 16; y < 256; y += step) {
      ctx.beginPath();
      ctx.moveTo(120, y - 8);
      ctx.lineTo(136, y + 8);
      ctx.moveTo(136, y - 8);
      ctx.lineTo(120, y + 8);
      ctx.stroke();
    }
  } else if (style === 'sport') {
    // Sport curve chevron
    ctx.beginPath();
    for (let y = 0; y < 256; y += 32) {
      ctx.moveTo(100, y);
      ctx.lineTo(128, y + 16);
      ctx.lineTo(156, y);
    }
    ctx.stroke();
  } else {
    // Standard stitch single line
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 256);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);

  textureCache.set(cacheKey, texture);
  return texture;
}

