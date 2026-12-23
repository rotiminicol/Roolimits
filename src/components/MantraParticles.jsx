import React, { useEffect, useRef } from 'react';

export function MantraParticles() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let animId = null;
    let particles = [];
    let time = 0;

    const buildParticles = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(300, Math.floor(rect.width));
      const height = Math.max(320, Math.floor(rect.height));

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen rasterization of NO / LIMITS in MergeDisplaySemibold
      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');

      const fontSize = Math.min(width * 0.28, height * 0.45);
      octx.fillStyle = '#F2F2F0';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = `600 ${fontSize}px 'MergeDisplaySemibold', -apple-system, BlinkMacSystemFont, sans-serif`;

      const lineOffset = fontSize * 0.42;
      octx.fillText('NO', width / 2, height / 2 - lineOffset);
      octx.fillText('LIMITS', width / 2, height / 2 + lineOffset);

      const img = octx.getImageData(0, 0, width, height).data;
      const step = width < 600 ? 6 : 7;
      const nextParticles = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = img[(y * width + x) * 4 + 3];
          if (alpha > 110) {
            nextParticles.push({
              ox: x,
              oy: y,
              x: x + (Math.random() - 0.5) * 4,
              y: y + (Math.random() - 0.5) * 4,
              vx: 0,
              vy: 0,
              phase: Math.random() * Math.PI * 2,
              size: step * 0.52,
            });
          }
        }
      }

      particles = nextParticles;
    };

    const render = () => {
      time += 0.018;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      const pointer = pointerRef.current;
      const radius = Math.min(width, height) * 0.24;

      ctx.fillStyle = 'rgba(242, 242, 240, 0.92)';

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const driftX = Math.sin(time + p.phase + p.oy * 0.01) * 1.8;
        const driftY = Math.cos(time * 0.9 + p.phase + p.ox * 0.01) * 1.8;
        const tx = p.ox + driftX;
        const ty = p.oy + driftY;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radius * radius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 14;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx += (tx - p.x) * 0.08;
        p.vy += (ty - p.y) * 0.08;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      animId = requestAnimationFrame(render);
    };

    const init = async () => {
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // ignore
        }
      }
      buildParticles();
      render();
    };

    init();

    const ro = new ResizeObserver(() => {
      buildParticles();
    });
    ro.observe(container);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  const handleMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      className="mantra-right"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-label="NO LIMITS interactive typography"
    >
      <canvas ref={canvasRef} className="mantra-canvas" />
    </div>
  );
}
