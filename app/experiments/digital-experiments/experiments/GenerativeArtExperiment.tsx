'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Download, RefreshCw } from 'lucide-react';

function generateArt(canvas: HTMLCanvasElement, seed: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;
  const rng = (n: number) => {
    const x = Math.sin(seed + n) * 10000;
    return x - Math.floor(x);
  };

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#FAFAF8';
  ctx.fillRect(0, 0, W, H);

  const style = Math.floor(rng(0) * 4);

  if (style === 0) {
    // Concentric shapes
    const cx = W * (0.2 + rng(1) * 0.6);
    const cy = H * (0.2 + rng(2) * 0.6);
    const count = 20 + Math.floor(rng(3) * 20);
    for (let i = count; i > 0; i--) {
      const t = i / count;
      const size = t * Math.min(W, H) * 0.45;
      ctx.beginPath();
      const sides = 3 + Math.floor(rng(4 + i) * 5);
      for (let j = 0; j <= sides; j++) {
        const angle = (j / sides) * Math.PI * 2 + rng(5 + i) * 0.5;
        const r = size * (0.8 + rng(6 + j + i) * 0.2);
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        j === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(23, 23, 23, ${0.03 + t * 0.08})`;
      ctx.lineWidth = 0.5 + t;
      ctx.stroke();
      if (rng(100 + i) > 0.6) {
        ctx.fillStyle = `rgba(217, 255, 67, ${0.02 + rng(200 + i) * 0.04})`;
        ctx.fill();
      }
    }
  } else if (style === 1) {
    // Flow field
    const cols = 30;
    const rows = 20;
    const cellW = W / cols;
    const cellH = H / rows;
    const lineLength = Math.min(cellW, cellH) * 1.2;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = (i + 0.5) * cellW;
        const y = (j + 0.5) * cellH;
        const angle = rng(i * 100 + j) * Math.PI * 2 + Math.sin(i * 0.5) * Math.cos(j * 0.5);
        const dx = Math.cos(angle) * lineLength * 0.5;
        const dy = Math.sin(angle) * lineLength * 0.5;
        ctx.beginPath();
        ctx.moveTo(x - dx, y - dy);
        ctx.lineTo(x + dx, y + dy);
        ctx.strokeStyle = `rgba(23, 23, 23, ${0.08 + rng(i * 50 + j * 70) * 0.15})`;
        ctx.lineWidth = 0.5 + rng(i + j * 300) * 1.5;
        ctx.stroke();
      }
    }
  } else if (style === 2) {
    // Scattered dots
    const count = 400 + Math.floor(rng(0) * 300);
    for (let i = 0; i < count; i++) {
      const x = rng(i * 7) * W;
      const y = rng(i * 11) * H;
      const size = 1 + rng(i * 13) * 8;
      const alpha = 0.1 + rng(i * 17) * 0.3;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      if (rng(i * 23) > 0.7) {
        ctx.fillStyle = `rgba(217, 255, 67, ${alpha * 0.8})`;
      } else {
        ctx.fillStyle = `rgba(23, 23, 23, ${alpha})`;
      }
      ctx.fill();
    }
    // Connect some points
    for (let i = 0; i < 80; i++) {
      const x1 = rng(i * 31) * W;
      const y1 = rng(i * 37) * H;
      const x2 = rng(i * 41) * W;
      const y2 = rng(i * 43) * H;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `rgba(23, 23, 23, 0.04)`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
  } else {
    // Grid variation
    const gridCols = 8 + Math.floor(rng(0) * 8);
    const gridRows = Math.floor(gridCols * (H / W));
    const cellW2 = W / gridCols;
    const cellH2 = H / gridRows;
    for (let i = 0; i < gridCols; i++) {
      for (let j = 0; j < gridRows; j++) {
        const x = i * cellW2;
        const y = j * cellH2;
        const r = rng(i * 100 + j);
        const alpha = 0.03 + rng(i * 200 + j * 300) * 0.1;
        ctx.fillStyle = r > 0.3 ? `rgba(23, 23, 23, ${alpha})` : `rgba(217, 255, 67, ${alpha * 0.5})`;
        if (rng(i * 50 + j * 70 + 500) > 0.3) {
          ctx.fillRect(x + 2, y + 2, cellW2 - 4, cellH2 - 4);
        }
        if (rng(i * 60 + j * 80) > 0.5) {
          ctx.beginPath();
          ctx.arc(x + cellW2 / 2, y + cellH2 / 2, Math.min(cellW2, cellH2) * 0.3, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(23, 23, 23, ${0.06 + alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }
}

export default function GenerativeArtExperiment() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 100000));
  const [downloading, setDownloading] = useState(false);

  const render = useCallback((s: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.scale(2, 2);
    generateArt(canvas, s);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Initial render after canvas is sized
    setTimeout(() => render(seed), 50);
  }, [seed, render]);

  const regenerate = () => {
    const newSeed = Math.floor(Math.random() * 100000);
    setSeed(newSeed);
  };

  const download = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setDownloading(true);
    try {
      const link = document.createElement('a');
      link.download = `oddly-art-${seed}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #E7E7E3' }}>
      <div className="px-6 py-4 flex justify-between items-center" style={{ borderBottom: '1px solid #E7E7E3', backgroundColor: '#FFFFFF' }}>
        <div>
          <p className="text-sm font-medium text-[#171717]">Generative Art</p>
          <p className="text-xs" style={{ color: '#777777' }}>Seed #{seed} — every generation is unique</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={regenerate}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer hover:bg-[#F0F0EE] transition-colors"
            style={{ borderColor: '#E7E7E3', color: '#171717' }}
          >
            <RefreshCw size={12} />
            Regenerate
          </button>
          <button
            onClick={download}
            disabled={downloading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer hover:bg-[#F0F0EE] transition-colors disabled:opacity-50"
            style={{ borderColor: '#E7E7E3', color: '#171717' }}
          >
            <Download size={12} />
            {downloading ? 'Saving...' : 'Download'}
          </button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        className="w-full block"
        style={{ height: '480px', backgroundColor: '#FAFAF8' }}
      />
    </div>
  );
}
