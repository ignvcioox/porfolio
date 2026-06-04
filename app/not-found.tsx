'use client';

// External imports
import Link from 'next/link';

import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 7) % 100,
  size: (i % 3) + 1,
  duration: 10 + (i % 15),
}));

export default function NotFound() {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (countdown === 0) {
      window.location.href = '/';
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  return (
    <div className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] px-6 text-center'>
      <div
        className='absolute inset-0 opacity-[0.03]'
        style={{
          backgroundImage:
            'linear-gradient(#00ff88 1px,transparent 1px),linear-gradient(90deg,#00ff88 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className='absolute animate-pulse rounded-full bg-[#00ff88]/50'
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}

      <h1
        className='relative text-[8rem] leading-none font-black tracking-tight text-white select-none sm:text-[clamp(7rem,22vw,12rem)]'
        style={{ fontFamily: 'Syne, sans-serif' }}
      >
        <style>{`.glitch::before,.glitch::after{content:'404';position:absolute;inset:0;font:inherit}.glitch::before{color:#00ff88;animation:g1 3s infinite;clip-path:polygon(0 0,100% 0,100% 45%,0 45%)}.glitch::after{color:#0066ff;animation:g2 3s infinite;clip-path:polygon(0 55%,100% 55%,100% 100%,0 100%)}@keyframes g1{0%,90%,100%{transform:translate(0);opacity:0}92%{transform:translate(-3px,1px);opacity:.8}95%{transform:translate(3px,-1px);opacity:.8}}@keyframes g2{0%,88%,100%{transform:translate(0);opacity:0}90%{transform:translate(3px,1px);opacity:.7}93%{transform:translate(-3px,-1px);opacity:.7}}`}</style>
        <span className='glitch relative'>404</span>
      </h1>

      <div className='mt-3 mb-6 h-0.5 w-12 bg-[#00ff88]' />

      <p className='mb-2 text-base font-semibold text-[#00ff88] sm:text-lg' style={{ fontFamily: 'Syne, sans-serif' }}>
        Página no encontrada
      </p>
      <p className='mb-10 font-mono text-xs text-white/40 sm:text-sm'>La ruta que buscas no existe o fue movida.</p>

      <p className='mb-3 font-mono text-xs tracking-widest text-white/30 uppercase'>
        Volviendo al inicio en <span className='font-bold text-[#00ff88]'>{countdown}s</span>
      </p>

      <div className='mb-8 h-px w-48 overflow-hidden bg-white/10'>
        <div
          className='h-full bg-[#00ff88] shadow-[0_0_8px_#00ff88] transition-all duration-1000 ease-linear'
          style={{ width: `${((3 - countdown) / 3) * 100}%` }}
        />
      </div>

      <Link
        href='/'
        className='z-10 flex items-center gap-2 rounded border border-[#00ff88]/40 px-6 py-2.5 font-mono text-sm text-[#00ff88] transition-all duration-200 hover:border-[#00ff88] hover:bg-[#00ff88]/10'
      >
        <ArrowLeft className='size-4' />
        Volver al inicio
      </Link>
    </div>
  );
}
