import { useEffect, useState } from 'react';
import { animate } from 'motion/react';

interface CountUpMetricProps {
  value: string;
  className?: string;
}

/**
 * 识别数值片段（如 "40+", "92%", "3", "2.5x"）并做平滑数字滚动递增；
 * 非纯数字内容原样渲染，确保中英双语与范围指标稳定展示。
 */
export function CountUpMetric({ value, className = '' }: CountUpMetricProps) {
  const match = value.match(/^([^\d-]*?)(\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!match) {
      setDisplay(value);
      return;
    }
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, target, {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const formatted = decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest));
        setDisplay(`${prefix}${formatted}${suffix}`);
      },
    });

    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span className={className}>{display}</span>;
}
