import { useRef, ReactNode, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'motion/react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
  onClick?: () => void;
  asButton?: boolean;
  'data-splash-lens'?: string;
}

/**
 * GPU 加速的 3D 磁吸倾斜 + 光标聚光灯卡片：
 * 使用 motion value 直接驱动样式，不触发 React 重渲染，保持 60fps 顺滑。
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(219, 254, 2, 0.16)',
  tilt = true,
  onClick,
  asButton = false,
  'data-splash-lens': splashLens,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (tilt) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rawRotateX.set(-py * 7);
      rawRotateY.set(px * 7);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(-400);
    mouseY.set(-400);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      role={asButton ? 'button' : undefined}
      tabIndex={asButton ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        asButton && onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      whileTap={onClick ? { scale: 0.985 } : undefined}
      className={`group relative overflow-hidden ${className}`}
      data-interactive={onClick ? 'true' : undefined}
      data-splash-lens={splashLens}
    >
      {/* 实时光标聚光灯层 */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />
      {children}
    </motion.div>
  );
}
