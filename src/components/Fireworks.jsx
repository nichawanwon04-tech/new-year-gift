
import { useEffect, useRef } from "react";

export default function Fireworks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let particles = [];
    let rockets = [];
    let animationId;
    let launchTimer;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function explode(x, y, color) {
      for (let i = 0; i < 105; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.2 + Math.random() * 5.2;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.008 + Math.random() * 0.009,
          r: 1 + Math.random() * 2,
          color
        });
      }
    }

    function launchRocket() {
      const x = canvas.clientWidth * (0.12 + Math.random() * 0.76);
      const targetY = canvas.clientHeight * (0.12 + Math.random() * 0.4);

      rockets.push({
        x,
        y: canvas.clientHeight + 5,
        targetY,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -7 - Math.random() * 2,
        color: ["#ff9dcc", "#c5a9ff", "#ffe3ad", "#a9e7ff"][
          Math.floor(Math.random() * 4)
        ]
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.99;

        ctx.fillStyle = r.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.986;
        p.vy = p.vy * 0.986 + 0.025;
        p.life -= p.decay;

        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 9;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      particles = particles.filter(p => p.life > 0);

      animationId = requestAnimationFrame(draw);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    for (let i = 0; i < 6; i++) {
      setTimeout(launchRocket, i * 250);
    }

    launchTimer = setInterval(() => {
      if (Math.random() > 0.12) launchRocket();
    }, 650);

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      clearInterval(launchTimer);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return <canvas ref={canvasRef} className="fireworks-canvas" />;
}
