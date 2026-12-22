import React, { useEffect, useRef } from "react";

const BinaryTrailCursor = ({
  maxDistance = 40,
  particleSize = 4,
  particleSpeedModifier = 0.5,
  particleSpeedOffset = 0.1,
  particleCreationTime = 4,
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let particles = [];
    let hue = 0;
    let moveCount = 0;
    let frame;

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

    const animate = () => {
      frame = requestAnimationFrame(animate);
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
    };

    resize();
    animate();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [
    maxDistance,
    particleSize,
    particleSpeedModifier,
    particleSpeedOffset,
    particleCreationTime,
  ]);

  return <canvas ref={canvasRef} className="canvas" />;
};

export default BinaryTrailCursor;
