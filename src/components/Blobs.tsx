'use client';

interface BlobProps {
  color: string;
  size: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay?: number;
  duration?: number;
  opacity?: number;
}

export function Blob({ color, size, top, left, right, bottom, delay = 0, duration = 18, opacity = 0.55 }: BlobProps) {
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        width: size, height: size,
        top, left, right, bottom,
        background: color,
        borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%',
        filter: `blur(${size * 0.28}px)`,
        opacity,
        animation: `blob-morph ${duration}s ease-in-out infinite, drift ${duration * 1.4}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        pointerEvents: 'none',
        zIndex: 0,
        willChange: 'transform, border-radius',
      }}
    />
  );
}

export function BlobField() {
  return (
    <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      <Blob color="radial-gradient(circle, #f4c5c5, #f5c8a0)" size={520} top="-80px" left="-100px" delay={0}   duration={20} opacity={0.4} />
      <Blob color="radial-gradient(circle, #c5b8f0, #b8d8f0)" size={460} top="20%" right="-120px" delay={5}   duration={24} opacity={0.38} />
      <Blob color="radial-gradient(circle, #a8dfd1, #b8d8f0)" size={400} bottom="-60px" left="30%" delay={10}  duration={22} opacity={0.35} />
      <Blob color="radial-gradient(circle, #f5c8a0, #f4c5c5)" size={300} top="55%" left="-60px" delay={3}    duration={19} opacity={0.3} />
      <Blob color="radial-gradient(circle, #c5b8f0, #a8dfd1)" size={350} bottom="10%" right="-80px" delay={8} duration={26} opacity={0.3} />
    </div>
  );
}
