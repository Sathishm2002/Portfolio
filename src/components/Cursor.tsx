'use client';
import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const mouse   = useRef({ x: 0, y: 0 });
  const blob    = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX - 5}px`;
        dotRef.current.style.top  = `${e.clientY - 5}px`;
      }
    };
    window.addEventListener('mousemove', onMove);

    let raf: number;
    const loop = () => {
      blob.current.x += (mouse.current.x - blob.current.x) * 0.1;
      blob.current.y += (mouse.current.y - blob.current.y) * 0.1;
      if (blobRef.current) {
        blobRef.current.style.left = `${blob.current.x - 22}px`;
        blobRef.current.style.top  = `${blob.current.y - 22}px`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    const grow   = () => {
      if (blobRef.current) { blobRef.current.style.width = '64px'; blobRef.current.style.height = '64px'; blobRef.current.style.borderColor = 'rgba(197,184,240,0.7)'; }
      if (dotRef.current)  { dotRef.current.style.transform = 'scale(1.8)'; dotRef.current.style.background = 'var(--lavender)'; }
    };
    const shrink = () => {
      if (blobRef.current) { blobRef.current.style.width = '44px'; blobRef.current.style.height = '44px'; blobRef.current.style.borderColor = 'rgba(232,160,160,0.5)'; }
      if (dotRef.current)  { dotRef.current.style.transform = 'scale(1)'; dotRef.current.style.background = 'var(--rose)'; }
    };

    document.querySelectorAll('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', grow);
      el.addEventListener('mouseleave', shrink);
    });

    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  />
      <div ref={blobRef} className="cursor-blob" />
    </>
  );
}
