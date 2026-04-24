import { useEffect, useRef } from 'react';

export function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let time = 0;

    const draw = () => {
      if (!ctx || !canvas) return;

      ctx.fillStyle = '#0D1117';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid pattern
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.05)';
      ctx.lineWidth = 1;

      const gridSize = 40;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Animated orbs
      const orbs = [
        { x: 0.3, y: 0.3, size: 300, color: 'rgba(34, 197, 94, 0.03)' },
        { x: 0.7, y: 0.6, size: 250, color: 'rgba(6, 182, 212, 0.03)' },
        { x: 0.5, y: 0.8, size: 200, color: 'rgba(34, 197, 94, 0.02)' },
      ];

      orbs.forEach((orb, i) => {
        const offsetX = Math.sin(time * 0.001 + i) * 30;
        const offsetY = Math.cos(time * 0.001 + i) * 30;

        const gradient = ctx.createRadialGradient(
          canvas.width * orb.x + offsetX,
          canvas.height * orb.y + offsetY,
          0,
          canvas.width * orb.x + offsetX,
          canvas.height * orb.y + offsetY,
          orb.size
        );

        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });

      time++;
      requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10"
    />
  );
}
