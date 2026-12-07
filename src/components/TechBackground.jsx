import { useEffect, useRef } from "react";
import { Box } from "@mui/material";

const PALETTE = [
  "34, 211, 238",   // Neon cyan
  "168, 85, 247",   // Electric violet
  "236, 72, 153",   // Hot fuchsia
  "52, 211, 153",   // Neon emerald
  "56, 189, 248",   // Electric sky
  "251, 191, 36"    // Electric amber
];

const SHAPES = ["hex", "diamond", "ring", "cross"];

function drawPolygon(ctx, x, y, radius, sides, rotation) {
  ctx.beginPath();
  for (let i = 0; i < sides; i += 1) {
    const angle = rotation + (i * Math.PI * 2) / sides;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

export default function TechBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastTime = performance.now();

    let nodes = [];
    let shapes = [];
    let pulses = [];
    let trailSparks = [];
    let ripples = [];

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      vx: 0,
      vy: 0,
      active: false,
      lastSparkAt: 0
    };

    function randomColor() {
      return PALETTE[Math.floor(Math.random() * PALETTE.length)];
    }

    function initScene() {
      const area = width * height;
      const nodeCount = Math.max(46, Math.min(92, Math.floor(area / 16500)));
      const shapeCount = Math.max(12, Math.min(26, Math.floor(area / 62000)));

      nodes = Array.from({ length: nodeCount }, () => {
        const angle = Math.random() * Math.PI * 2;
        const baseSpeed = 0.14 + Math.random() * 0.24;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * baseSpeed,
          vy: Math.sin(angle) * baseSpeed,
          wanderAngle: angle,
          baseSpeed,
          radius: 1.7 + Math.random() * 2.4,
          color: randomColor(),
          phase: Math.random() * Math.PI * 2,
          energy: 0
        };
      });

      shapes = Array.from({ length: shapeCount }, (_, index) => {
        const angle = Math.random() * Math.PI * 2;
        const baseSpeed = 0.1 + Math.random() * 0.18;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * baseSpeed,
          vy: Math.sin(angle) * baseSpeed,
          wanderAngle: angle,
          baseSpeed,
          size: 8 + Math.random() * 14,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.007,
          shape: SHAPES[index % SHAPES.length],
          color: randomColor(),
          energy: 0
        };
      });

      pulses = [];
      trailSparks = [];
      ripples = [];
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
    }

    function handleMouseMove(event) {
      const nx = event.clientX;
      const ny = event.clientY;

      if (!pointer.active) {
        pointer.smoothX = nx;
        pointer.smoothY = ny;
      }

      pointer.vx = nx - pointer.x;
      pointer.vy = ny - pointer.y;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;

      const now = performance.now();
      const speed = Math.hypot(pointer.vx, pointer.vy);
      if (!prefersReducedMotion && speed > 2 && now - pointer.lastSparkAt > 45) {
        pointer.lastSparkAt = now;
        const count = speed > 26 ? 2 : 1;
        for (let k = 0; k < count; k += 1) {
          if (trailSparks.length >= 36) break;
          const randomAngle = Math.random() * Math.PI * 2;
          const burst = 0.22 + Math.random() * 0.58;
          trailSparks.push({
            x: nx + (Math.random() - 0.5) * 10,
            y: ny + (Math.random() - 0.5) * 10,
            vx: Math.cos(randomAngle) * burst + pointer.vx * 0.02,
            vy: Math.sin(randomAngle) * burst + pointer.vy * 0.02,
            radius: 1.4 + Math.random() * 2,
            life: 1,
            decay: 0.011 + Math.random() * 0.009,
            color: randomColor()
          });
        }
      }
    }

    function handleMouseLeave() {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    }

    function handleClick(event) {
      if (prefersReducedMotion) return;
      if (ripples.length < 6) {
        ripples.push({
          x: event.clientX,
          y: event.clientY,
          radius: 12,
          maxRadius: 230,
          alpha: 0.55,
          color: randomColor()
        });
      }

      // Gentle radial impulse on nearby nodes and shapes
      const impulseRadius = 240;
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const dx = n.x - event.clientX;
        const dy = n.y - event.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < impulseRadius) {
          const force = (1 - dist / impulseRadius) * 1.85;
          n.vx += (dx / dist) * force;
          n.vy += (dy / dist) * force;
          n.energy = 1;
        }
      }
      for (let i = 0; i < shapes.length; i += 1) {
        const s = shapes[i];
        const dx = s.x - event.clientX;
        const dy = s.y - event.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < impulseRadius) {
          const force = (1 - dist / impulseRadius) * 1.5;
          s.vx += (dx / dist) * force;
          s.vy += (dy / dist) * force;
          s.energy = 1;
        }
      }
    }

    function wrapPosition(entity, margin) {
      if (entity.x < -margin) entity.x = width + margin;
      if (entity.x > width + margin) entity.x = -margin;
      if (entity.y < -margin) entity.y = height + margin;
      if (entity.y > height + margin) entity.y = -margin;
    }

    function render(now) {
      const dt = Math.min(2, (now - lastTime) / 16.67);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.1 * dt;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.1 * dt;
      }

      // Soft interactive cursor aura glow
      if (pointer.active) {
        const aura = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          230
        );
        aura.addColorStop(0, "rgba(34, 211, 238, 0.16)");
        aura.addColorStop(0.45, "rgba(168, 85, 247, 0.09)");
        aura.addColorStop(1, "rgba(236, 72, 153, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, 230, 0, Math.PI * 2);
        ctx.fill();
      }

      const maxDist = Math.min(185, Math.max(125, width * 0.13));
      const mouseRadius = 215;

      // 1. Update & draw drifting geometric tech shapes
      for (let i = 0; i < shapes.length; i += 1) {
        const s = shapes[i];

        if (!prefersReducedMotion) {
          // Organic random wander steering
          s.wanderAngle += (Math.random() - 0.5) * 0.05 * dt;
          s.vx += Math.cos(s.wanderAngle) * 0.009 * dt;
          s.vy += Math.sin(s.wanderAngle) * 0.009 * dt;

          // React dynamically to mouse proximity (repel + swirl + energize)
          if (pointer.active) {
            const dx = s.x - pointer.smoothX;
            const dy = s.y - pointer.smoothY;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < mouseRadius) {
              const strength = 1 - dist / mouseRadius;
              const nx = dx / dist;
              const ny = dy / dist;
              // Repel + subtle tangential orbit swirl
              s.vx += (nx * 0.11 - ny * 0.055) * strength * dt;
              s.vy += (ny * 0.11 + nx * 0.055) * strength * dt;
              s.rotation += 0.02 * strength * dt;
              s.energy = Math.min(1, s.energy + 0.08 * dt);
            } else {
              s.energy = Math.max(0, s.energy - 0.016 * dt);
            }
          } else {
            s.energy = Math.max(0, s.energy - 0.016 * dt);
          }

          // Smooth speed cap & damping back to random wander speed
          const currentSpeed = Math.hypot(s.vx, s.vy);
          const maxAllowed = s.baseSpeed + s.energy * 1.2;
          if (currentSpeed > maxAllowed) {
            const damp = 0.94;
            s.vx *= damp;
            s.vy *= damp;
          }

          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.rotation += s.spin * dt;
          wrapPosition(s, 36);
        }

        const scale = 1 + s.energy * 0.42;
        const size = s.size * scale;
        const alpha = 0.18 + s.energy * 0.48;

        ctx.save();
        ctx.strokeStyle = `rgba(${s.color}, ${alpha})`;
        ctx.fillStyle = `rgba(${s.color}, ${0.04 + s.energy * 0.14})`;
        ctx.lineWidth = 1.2 + s.energy * 0.9;

        if (s.shape === "hex") {
          drawPolygon(ctx, s.x, s.y, size, 6, s.rotation);
          ctx.fill();
          ctx.stroke();
        } else if (s.shape === "diamond") {
          drawPolygon(ctx, s.x, s.y, size, 4, s.rotation);
          ctx.fill();
          ctx.stroke();
        } else if (s.shape === "ring") {
          ctx.beginPath();
          ctx.arc(s.x, s.y, size * 0.78, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(s.x, s.y, size * 0.28, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color}, ${alpha * 0.9})`;
          ctx.fill();
        } else {
          // Tech crosshair (+)
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rotation);
          const arm = size * 0.65;
          ctx.beginPath();
          ctx.moveTo(-arm, 0);
          ctx.lineTo(arm, 0);
          ctx.moveTo(0, -arm);
          ctx.lineTo(0, arm);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Update autonomous random-wandering nodes
      if (!prefersReducedMotion) {
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];

          // Smooth random steering
          n.wanderAngle += (Math.random() - 0.5) * 0.07 * dt;
          n.vx += Math.cos(n.wanderAngle) * 0.012 * dt;
          n.vy += Math.sin(n.wanderAngle) * 0.012 * dt;

          // Mouse physics: gentle swirl & repulsion + energize
          if (pointer.active) {
            const dx = n.x - pointer.smoothX;
            const dy = n.y - pointer.smoothY;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < mouseRadius) {
              const strength = 1 - dist / mouseRadius;
              const nx = dx / dist;
              const ny = dy / dist;
              // Magnetic swirl + soft push so particles dance around cursor
              n.vx += (nx * 0.12 + ny * 0.065) * strength * dt;
              n.vy += (ny * 0.12 - nx * 0.065) * strength * dt;
              n.energy = Math.min(1, n.energy + 0.09 * dt);
            } else {
              n.energy = Math.max(0, n.energy - 0.018 * dt);
            }
          } else {
            n.energy = Math.max(0, n.energy - 0.018 * dt);
          }

          const speed = Math.hypot(n.vx, n.vy);
          const maxNodeSpeed = n.baseSpeed + n.energy * 1.3;
          if (speed > maxNodeSpeed) {
            n.vx *= 0.94;
            n.vy *= 0.94;
          }

          n.x += n.vx * dt;
          n.y += n.vy * dt;
          wrapPosition(n, 24);
        }
      }

      // 3. Draw neural connections between nearby nodes + cursor web
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDist * maxDist) {
            const dist = Math.sqrt(distSq);
            const boost = 1 + Math.max(a.energy, b.energy) * 1.15;
            const alpha = Math.min(0.65, (1 - dist / maxDist) * 0.28 * boost);

            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(0, `rgba(${a.color}, ${alpha})`);
            grad.addColorStop(1, `rgba(${b.color}, ${alpha})`);

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.9 + Math.max(a.energy, b.energy) * 0.7;
            ctx.stroke();

            // Randomly spawn glowing data packets traveling between nodes
            if (
              !prefersReducedMotion &&
              pulses.length < 24 &&
              dist > 45 &&
              Math.random() < 0.0024 * boost
            ) {
              pulses.push({
                from: a,
                to: b,
                t: 0,
                speed: 0.005 + Math.random() * 0.007,
                color: Math.random() > 0.5 ? a.color : b.color
              });
            }
          }
        }

        // Vivid connection lines to cursor
        if (pointer.active) {
          const pdx = pointer.smoothX - a.x;
          const pdy = pointer.smoothY - a.y;
          const pDistSq = pdx * pdx + pdy * pdy;
          if (pDistSq < mouseRadius * mouseRadius) {
            const pDist = Math.sqrt(pDistSq);
            const alpha = (1 - pDist / mouseRadius) * 0.55;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.smoothX, pointer.smoothY);
            ctx.strokeStyle = `rgba(${a.color}, ${alpha})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }
      }

      // 4. Draw traveling data pulses
      if (!prefersReducedMotion) {
        for (let i = pulses.length - 1; i >= 0; i -= 1) {
          const p = pulses[i];
          p.t += p.speed * dt;
          if (p.t >= 1) {
            pulses.splice(i, 1);
            continue;
          }
          const px = p.from.x + (p.to.x - p.from.x) * p.t;
          const py = p.from.y + (p.to.y - p.from.y) * p.t;

          ctx.beginPath();
          ctx.arc(px, py, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, 0.22)`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, 0.96)`;
          ctx.fill();
        }
      }

      // 5. Draw glowing nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const breathe = prefersReducedMotion
          ? 1
          : 0.85 + 0.22 * Math.sin(now * 0.0012 + n.phase);
        const r = n.radius * breathe * (1 + n.energy * 0.6);

        // Outer halo
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * (3.2 + n.energy * 1.4), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.color}, ${0.14 + n.energy * 0.2})`;
        ctx.fill();

        // Bright core
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.color}, ${0.85 + n.energy * 0.15})`;
        ctx.fill();
      }

      // 6. Draw mouse micro-trail sparks
      if (!prefersReducedMotion) {
        for (let i = trailSparks.length - 1; i >= 0; i -= 1) {
          const sp = trailSparks[i];
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.vx *= 0.97;
          sp.vy *= 0.97;
          sp.life -= sp.decay * dt;

          if (sp.life <= 0) {
            trailSparks.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.radius * 2.8 * sp.life, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${sp.color}, ${sp.life * 0.24})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.radius * sp.life, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${sp.color}, ${sp.life * 0.95})`;
          ctx.fill();
        }
      }

      // 7. Draw expanding click sonar ripples
      if (!prefersReducedMotion) {
        for (let i = ripples.length - 1; i >= 0; i -= 1) {
          const rp = ripples[i];
          rp.radius += 2.2 * dt;
          rp.alpha *= Math.pow(0.972, dt);

          if (rp.radius >= rp.maxRadius || rp.alpha <= 0.02) {
            ripples.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${rp.color}, ${rp.alpha})`;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(render);
      }
    }

    resize();
    animationId = window.requestAnimationFrame(render);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("click", handleClick);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden"
      }}
    >
      {/* Orbes luminosos en movimiento orgánico */}
      <Box
        className="tech-orb tech-orb-1"
        sx={{
          position: "absolute",
          top: "-14%",
          left: "-6%",
          width: { xs: 360, md: 680 },
          height: { xs: 360, md: 680 },
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.34) 0%, rgba(124, 58, 237, 0.12) 45%, rgba(124, 58, 237, 0) 72%)",
          filter: "blur(42px)"
        }}
      />
      <Box
        className="tech-orb tech-orb-2"
        sx={{
          position: "absolute",
          top: "8%",
          right: "-10%",
          width: { xs: 340, md: 640 },
          height: { xs: 340, md: 640 },
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, rgba(56, 189, 248, 0.1) 46%, rgba(6, 182, 212, 0) 72%)",
          filter: "blur(46px)"
        }}
      />
      <Box
        className="tech-orb tech-orb-3"
        sx={{
          position: "absolute",
          bottom: "-18%",
          left: "32%",
          width: { xs: 360, md: 620 },
          height: { xs: 360, md: 620 },
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(236, 72, 153, 0.26) 0%, rgba(217, 70, 239, 0.08) 48%, rgba(236, 72, 153, 0) 72%)",
          filter: "blur(52px)"
        }}
      />

      {/* Cuadrícula tecnológica fina */}
      <Box className="tech-grid-overlay" sx={{ position: "absolute", inset: 0 }} />

      {/* Haz de escaneo holográfico sutil */}
      <Box className="tech-scanline" />

      {/* Trazos de circuito SVG animados */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, opacity: 0.42 }}
      >
        <defs>
          <linearGradient id="circuitCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="circuitPink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0" />
            <stop offset="50%" stopColor="#ec4899" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M 0 160 H 210 L 265 215 H 520 L 560 175 H 860"
          fill="none"
          stroke="rgba(34, 211, 238, 0.1)"
          strokeWidth="1.2"
        />
        <path
          d="M 1440 280 H 1190 L 1130 340 H 890 L 845 295 H 640"
          fill="none"
          stroke="rgba(236, 72, 153, 0.1)"
          strokeWidth="1.2"
        />
        <path
          d="M 0 710 H 290 L 345 655 H 620 L 675 710 H 1040"
          fill="none"
          stroke="rgba(168, 85, 247, 0.1)"
          strokeWidth="1.2"
        />

        <path
          className="circuit-pulse"
          d="M 0 160 H 210 L 265 215 H 520 L 560 175 H 860"
          fill="none"
          stroke="url(#circuitCyan)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          className="circuit-pulse circuit-pulse-reverse"
          d="M 1440 280 H 1190 L 1130 340 H 890 L 845 295 H 640"
          fill="none"
          stroke="url(#circuitPink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          className="circuit-pulse circuit-pulse-slow"
          d="M 0 710 H 290 L 345 655 H 620 L 675 710 H 1040"
          fill="none"
          stroke="url(#circuitCyan)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* Motor interactivo de partículas aleatorias + formas geométricas + ondas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          display: "block"
        }}
      />
    </Box>
  );
}
