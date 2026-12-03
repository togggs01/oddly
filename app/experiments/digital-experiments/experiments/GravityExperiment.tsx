'use client';

import { useEffect, useRef } from 'react';

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  mass: number;
}

const BALL_COLORS = ['#171717', '#D9FF43', '#E7E7E3', '#777777', '#F8F8F6'];

export default function GravityExperiment() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ballsRef = useRef<Ball[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, pressing: false });
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initBalls();
    };

    const initBalls = () => {
      ballsRef.current = Array.from({ length: 10 }, (_, i) => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.6,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 2,
        radius: 12 + Math.random() * 20,
        color: BALL_COLORS[i % BALL_COLORS.length],
        mass: 1 + Math.random() * 2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gravity = 0.3;
      const friction = 0.98;
      const bounce = 0.6;
      const mouseGravity = mouseRef.current.pressing ? 0.5 : 0;

      ballsRef.current.forEach(ball => {
        // Gravity
        ball.vy += gravity;

        // Mouse attraction when clicking
        if (mouseRef.current.pressing) {
          const dx = mouseRef.current.x - ball.x;
          const dy = mouseRef.current.y - ball.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > ball.radius) {
            ball.vx += (dx / dist) * mouseGravity;
            ball.vy += (dy / dist) * mouseGravity;
          }
        }

        // Friction
        ball.vx *= friction;

        ball.x += ball.vx;
        ball.y += ball.vy;

        // Floor collision
        if (ball.y + ball.radius > canvas.height) {
          ball.y = canvas.height - ball.radius;
          ball.vy *= -bounce;
          ball.vx *= 0.95;
        }

        // Wall collisions
        if (ball.x - ball.radius < 0) {
          ball.x = ball.radius;
          ball.vx *= -bounce;
        }
        if (ball.x + ball.radius > canvas.width) {
          ball.x = canvas.width - ball.radius;
          ball.vx *= -bounce;
        }

        // Ceiling
        if (ball.y - ball.radius < 0) {
          ball.y = ball.radius;
          ball.vy *= -bounce;
        }

        // Draw
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fillStyle = ball.color;
        ctx.fill();

        // Stroke for visibility
        if (ball.color === '#F8F8F6' || ball.color === '#E7E7E3') {
          ctx.strokeStyle = '#E7E7E3';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // Ball collisions
      const balls = ballsRef.current;
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const dx = balls[j].x - balls[i].x;
          const dy = balls[j].y - balls[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = balls[i].radius + balls[j].radius;

          if (dist < minDist) {
            const angle = Math.atan2(dy, dx);
            const overlap = minDist - dist;

            // Push apart
            balls[i].x -= Math.cos(angle) * overlap * 0.5;
            balls[i].y -= Math.sin(angle) * overlap * 0.5;
            balls[j].x += Math.cos(angle) * overlap * 0.5;
            balls[j].y += Math.sin(angle) * overlap * 0.5;

            // Exchange velocities
            const tempVx = balls[i].vx;
            const tempVy = balls[i].vy;
            balls[i].vx = balls[j].vx * 0.8;
            balls[i].vy = balls[j].vy * 0.8;
            balls[j].vx = tempVx * 0.8;
            balls[j].vy = tempVy * 0.8;
          }
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const handleMouseDown = () => { mouseRef.current.pressing = true; };
    const handleMouseUp = () => { mouseRef.current.pressing = false; };

    const handleTouchMove = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.touches[0].clientX - rect.left;
      mouseRef.current.y = e.touches[0].clientY - rect.top;
      mouseRef.current.pressing = true;
    };

    const handleTouchEnd = () => { mouseRef.current.pressing = false; };

    resize();
    draw();

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #E7E7E3' }}>
      <div className="px-6 py-4 flex justify-between items-center" style={{ borderBottom: '1px solid #E7E7E3', backgroundColor: '#FFFFFF' }}>
        <div>
          <p className="text-sm font-medium text-[#171717]">Gravity Playground</p>
          <p className="text-xs" style={{ color: '#777777' }}>Click and hold to attract the balls</p>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        className="w-full block cursor-pointer select-none"
        style={{ height: '480px', backgroundColor: '#FAFAF8' }}
      />
    </div>
  );
}
