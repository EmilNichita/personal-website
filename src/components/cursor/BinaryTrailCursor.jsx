import { useEffect, useRef } from "react";

const BinaryTrailCursor = ({
  maxDistance = 40,
  particleSize = 4,
  particleSpeedModifier = 0.5,
  particleSpeedOffset = 0.1,
  particleCreationTime = 4,
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Skip touch screens (no hovering pointer) and visitors who prefer less motion.
    const enabled =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!enabled) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let particles = [];
    let hue = 0;
    let moveCount = 0;
    let frame = null;

    // Keep the backing store in sync with the displayed size (and the
    // device pixel ratio) so drawing coordinates match CSS pixels exactly.
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const connectParticles = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const distance = Math.hypot(
            particles[i].x - particles[j].x,
            particles[i].y - particles[j].y
          );
          if (distance <= maxDistance) {
            ctx.globalAlpha = 1 - distance / maxDistance;
            ctx.strokeStyle = particles[i].color;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    // The loop only runs while there is something to draw.
    const animate = () => {
      frame = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      hue = (hue + 1) % 256;
      connectParticles();

      particles = particles.filter((p) => p.size > 0.3);
      for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;
        p.size -= particleSize / 200;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(p.size, 0), 0, Math.PI * 2);
        ctx.fill();
      }

      if (particles.length > 0 && !document.hidden) {
        frame = requestAnimationFrame(animate);
      }
    };

    const start = () => {
      if (frame === null) frame = requestAnimationFrame(animate);
    };

    const handleMouseMove = (event) => {
      if (++moveCount <= particleCreationTime) return;
      moveCount = 0;
      particles.push({
        x: event.clientX,
        y: event.clientY,
        size: Number(particleSize),
        color: `hsl(${hue},40%,80%)`,
        speedX: Math.random() * particleSpeedModifier - particleSpeedOffset,
        speedY: Math.random() * particleSpeedModifier - particleSpeedOffset,
      });
      start();
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [
    maxDistance,
    particleSize,
    particleSpeedModifier,
    particleSpeedOffset,
    particleCreationTime,
  ]);

  return <canvas ref={canvasRef} className="canvas" aria-hidden="true" />;
};

export default BinaryTrailCursor;
