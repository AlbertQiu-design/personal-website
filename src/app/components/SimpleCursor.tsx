import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

function canUseCustomCursor(): boolean {
  if (typeof window === 'undefined') return false;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return finePointer && !reducedMotion;
}

export function SimpleCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [enabled, setEnabled] = useState(canUseCustomCursor);

  const particleIdRef = useRef(0);
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const hasParticlesRef = useRef(false);

  // 动态响应指针类型与减少动画偏好，以及触屏输入自动降级为系统默认光标
  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(pointerQuery.matches && !motionQuery.matches);
    update();
    pointerQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);

    const onTouchStart = () => {
      setEnabled(false);
      setIsVisible(false);
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    return () => {
      pointerQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, []);

  // 仅在自定义光标实际启用且已捕获鼠标位置时隐藏系统光标
  useEffect(() => {
    if (enabled && isVisible) {
      document.documentElement.classList.add('cursor-none');
    } else {
      document.documentElement.classList.remove('cursor-none');
    }
    return () => {
      document.documentElement.classList.remove('cursor-none');
    };
  }, [enabled, isVisible]);

  useEffect(() => {
    if (!enabled) return;

    const startParticleLoop = () => {
      if (animationFrameRef.current !== null) return;
      const animate = () => {
        setParticles((prev) => {
          const next = prev
            .map((p) => ({
              ...p,
              x: p.x + p.vx,
              y: p.y + p.vy,
              life: p.life - 0.02,
              vx: p.vx * 0.98,
              vy: p.vy * 0.98,
            }))
            .filter((p) => p.life > 0);
          hasParticlesRef.current = next.length > 0;
          return next;
        });

        if (hasParticlesRef.current) {
          animationFrameRef.current = requestAnimationFrame(animate);
        } else {
          animationFrameRef.current = null;
        }
      };
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      rafRef.current = requestAnimationFrame(() => {
        setIsVisible(true);
        setMousePosition({ x: e.clientX, y: e.clientY });

        const target = e.target as HTMLElement | null;
        setIsHovering(
          Boolean(
            target &&
              (target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') !== null ||
                target.closest('a') !== null ||
                target.closest('[data-interactive="true"]') !== null),
          ),
        );

        const dx = e.clientX - lastMousePosRef.current.x;
        const dy = e.clientY - lastMousePosRef.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 12 && distance < 300) {
          const numParticles = Math.min(Math.floor(distance / 18), 2);
          const created: Particle[] = [];
          for (let i = 0; i < numParticles; i++) {
            const t = i / numParticles;
            created.push({
              id: particleIdRef.current++,
              x: lastMousePosRef.current.x + dx * t,
              y: lastMousePosRef.current.y + dy * t,
              vx: (Math.random() - 0.5) * 1.4,
              vy: (Math.random() - 0.5) * 1.4,
              life: 1,
              maxLife: 1,
              size: Math.random() * 4 + 2,
            });
          }
          if (created.length > 0) {
            hasParticlesRef.current = true;
            setParticles((prev) => [...prev, ...created].slice(-24));
            startParticleLoop();
          }
        }

        lastMousePosRef.current = { x: e.clientX, y: e.clientY };
      });
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [enabled]);

  if (!enabled || !isVisible) {
    return null;
  }

  return (
    <>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="fixed rounded-full pointer-events-none z-[9998] mix-blend-difference"
          style={{
            left: particle.x - particle.size / 2,
            top: particle.y - particle.size / 2,
            width: particle.size,
            height: particle.size,
            backgroundColor: '#ffffff',
            opacity: particle.life * 0.8,
            transform: `scale(${particle.life})`,
          }}
        />
      ))}

      <motion.div
        className="fixed top-0 left-0 w-12 h-12 rounded-full border-2 border-white pointer-events-none z-[9999] mix-blend-difference"
        style={{ willChange: 'transform' }}
        animate={{
          x: mousePosition.x - 24,
          y: mousePosition.y - 24,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: 'tween',
          ease: 'linear',
          duration: 0,
          scale: {
            type: 'spring',
            stiffness: 400,
            damping: 30,
          },
        }}
      />

      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[10000] mix-blend-difference"
        style={{
          backgroundColor: '#ffffff',
          willChange: 'transform',
        }}
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{
          type: 'tween',
          ease: 'linear',
          duration: 0,
        }}
      />
    </>
  );
}
