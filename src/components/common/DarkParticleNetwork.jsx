import React, { useEffect, useRef } from 'react';

/**
 * Animated constellation & morphing geometric triangle mesh for dark sections.
 * Uses stratified spawning, self-healing canvas sizing, wall bouncing, and
 * capped neighbor connections so particles stay evenly spread across the full
 * container and never clump or collapse into narrow vertical strips.
 */
export const DarkParticleNetwork = ({
  className = '',
  density = 'normal',
  maxDistance = 155,
  opacity = 1
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = null;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let particles = [];
    let time = 0;
    const pointer = { x: null, y: null, active: false };

    const getParticleCount = (w, h) => {
      const area = w * h;
      const divisor = density === 'low' ? 24000 : 16500;
      const minCount = density === 'low' ? 16 : 26;
      const maxCount = density === 'low' ? 38 : 66;
      return Math.max(minCount, Math.min(maxCount, Math.round(area / divisor)));
    };

    // Stratified jittered-grid distribution ensures particles spread evenly across the full width
    const initParticles = (w, h) => {
      const count = getParticleCount(w, h);
      const cols = Math.max(2, Math.round(Math.sqrt((count * w) / Math.max(1, h))));
      const rows = Math.max(2, Math.ceil(count / cols));
      const cellW = w / cols;
      const cellH = h / rows;

      const list = [];
      let idx = 0;
      for (let r = 0; r < rows && list.length < count; r++) {
        for (let c = 0; c < cols && list.length < count; c++) {
          const x = (c + 0.15 + Math.random() * 0.7) * cellW;
          const y = (r + 0.15 + Math.random() * 0.7) * cellH;
          const speed = 0.35 + Math.random() * 0.45;
          let angle = Math.random() * Math.PI * 2;
          let vx = Math.cos(angle) * speed;
          let vy = Math.sin(angle) * speed;
          // Ensure gentle diagonal drift so no particle gets stuck moving purely vertically
          if (Math.abs(vx) < 0.16) {
            vx = (vx >= 0 ? 1 : -1) * 0.22;
          }
          list.push({
            x,
            y,
            vx,
            vy,
            r: 1.2 + Math.random() * 1.9,
            baseAlpha: 0.32 + Math.random() * 0.42,
            phase: Math.random() * Math.PI * 2,
            isAccent: idx % 7 === 0
          });
          idx++;
        }
      }
      particles = list;
    };

    const syncSize = () => {
      const w = Math.floor(canvas.clientWidth);
      const h = Math.floor(canvas.clientHeight);

      // Guard against collapsed/unlaid-out containers
      if (w < 80 || h < 60) {
        width = 0;
        height = 0;
        return false;
      }

      if (w === width && h === height && particles.length > 0) {
        return true;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = w;
      height = h;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initParticles(w, h);
      return true;
    };

    const drawFrame = () => {
      if (!syncSize()) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }

      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      const n = particles.length;

      // 1. Update particle positions with smooth organic motion & clean wall bounce
      for (let i = 0; i < n; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(time + p.phase) * 0.12;
        p.y += p.vy + Math.cos(time * 0.85 + p.phase) * 0.12;

        if (pointer.active && pointer.x !== null && pointer.y !== null) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const pushRadius = 100;
          if (distSq > 4 && distSq < pushRadius * pushRadius) {
            const dist = Math.sqrt(distSq);
            const force = ((pushRadius - dist) / pushRadius) * 0.2;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }

        // Clean elastic bounce inside canvas bounds (prevents edge bunching)
        if (p.x <= 4) {
          p.x = 4;
          p.vx = Math.abs(p.vx);
        } else if (p.x >= width - 4) {
          p.x = width - 4;
          p.vx = -Math.abs(p.vx);
        }

        if (p.y <= 4) {
          p.y = 4;
          p.vy = Math.abs(p.vy);
        } else if (p.y >= height - 4) {
          p.y = height - 4;
          p.vy = -Math.abs(p.vy);
        }
      }

      // 2. Build capped nearest-neighbor list (max 4 links per vertex)
      const maxDistSq = maxDistance * maxDistance;
      const neighbors = Array.from({ length: n }, () => []);

      for (let i = 0; i < n; i++) {
        const a = particles[i];
        for (let j = i + 1; j < n; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            if (neighbors[i].length < 4) {
              neighbors[i].push({ idx: j, dist });
            }
          }
        }
      }

      // 3. Draw softly shimmering geometric triangles
      for (let i = 0; i < n; i++) {
        const list = neighbors[i];
        if (list.length < 2) continue;
        const a = particles[i];

        for (let m = 0; m < list.length; m++) {
          const j = list[m].idx;
          const b = particles[j];
          const distAB = list[m].dist;

          for (let k = m + 1; k < list.length; k++) {
            const l = list[k].idx;
            const c = particles[l];
            const distAC = list[k].dist;

            const dxBC = b.x - c.x;
            const dyBC = b.y - c.y;
            const distBCSq = dxBC * dxBC + dyBC * dyBC;

            if (distBCSq < maxDistSq) {
              const distBC = Math.sqrt(distBCSq);
              const maxSide = Math.max(distAB, distAC, distBC);
              const tightness = 1 - maxSide / maxDistance;
              const pulse = 0.65 + 0.35 * Math.sin(time * 1.8 + a.phase + b.phase);
              const fillAlpha = tightness * 0.065 * pulse * opacity;

              if (fillAlpha > 0.004) {
                const useRedAccent = a.isAccent || b.isAccent;
                ctx.fillStyle = useRedAccent
                  ? `rgba(201, 31, 44, ${(fillAlpha * 1.15).toFixed(3)})`
                  : `rgba(255, 255, 255, ${fillAlpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.lineTo(c.x, c.y);
                ctx.closePath();
                ctx.fill();
              }
            }
          }
        }
      }

      // 4. Draw delicate connecting lines
      ctx.lineWidth = 0.8;
      for (let i = 0; i < n; i++) {
        const a = particles[i];
        const list = neighbors[i];
        for (let m = 0; m < list.length; m++) {
          const b = particles[list[m].idx];
          const ratio = 1 - list[m].dist / maxDistance;
          const lineAlpha = ratio * 0.3 * opacity;
          ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        if (pointer.active && pointer.x !== null && pointer.y !== null) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const mouseMax = maxDistance * 1.15;
          const distSq = dx * dx + dy * dy;
          if (distSq < mouseMax * mouseMax) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / mouseMax) * 0.32 * opacity;
            ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // 5. Draw softly twinkling vertex dots
      for (let i = 0; i < n; i++) {
        const p = particles[i];
        const twinkle = 0.72 + 0.28 * Math.sin(time * 2.2 + p.phase);
        const dotAlpha = p.baseAlpha * twinkle * opacity;
        ctx.fillStyle = `rgba(255, 255, 255, ${dotAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!isVisible) {
        animationFrameId = null;
        return;
      }
      drawFrame();
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (animationFrameId !== null) return;
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const handleMouseMove = (e) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (inside) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    syncSize();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => syncSize())
        : null;
    if (resizeObserver) {
      resizeObserver.observe(canvas);
    }

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) {
                startLoop();
              } else if (animationFrameId !== null) {
                window.cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
              }
            },
            { threshold: 0.01 }
          )
        : null;
    if (intersectionObserver) {
      intersectionObserver.observe(canvas);
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    startLoop();

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
    };
  }, [density, maxDistance, opacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block'
      }}
    />
  );
};
