import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from './LanguageContext';

/**
 * 双向滚动驱动的 2D 字体丝带（Kinetic Typography Ribbon）：
 * 随页面滚动距离实时驱动两行关键词反向水平错位滑动。
 */
export function KineticMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const isZh = language === 'zh';

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ['4%', '-22%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['-22%', '4%']);

  const rowA = isZh
    ? ['业务需求拆解', 'AS-IS / TO-BE 旅程', 'LIVE AI POC', 'MOSCOW 优先级', '数据质量验证', 'B2B2C 商业闭环']
    : ['REQUIREMENTS', 'AS-IS / TO-BE JOURNEY', 'LIVE AI POC', 'MOSCOW PRIORITISATION', 'DATA VALIDATION', 'B2B2C STRATEGY'];

  const rowB = isZh
    ? ['DELOITTE DIGITAL CX', '混合检索架构', '快速原型交付', 'PYTHON · REACT', '68 → 92 匹配度闭环', '人本数字化方案']
    : ['HUMAN-CENTERED CX', 'HYBRID RETRIEVAL', 'RAPID PROTOTYPING', 'PYTHON · REACT', '68 → 92 UPLIFT', 'DIGITAL SOLUTIONS'];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-zinc-950/60 py-7 md:py-9 select-none"
    >
      <motion.div style={{ x: xLeft }} className="flex whitespace-nowrap gap-8 md:gap-12 mb-3">
        {[...rowA, ...rowA].map((item, i) => (
          <span
            key={`a-${i}`}
            className={`text-xl md:text-3xl font-bold tracking-tight ${
              i % 3 === 0 ? 'text-[#DBFE02]' : 'text-white/25'
            }`}
          >
            {item}
            <span className="ml-8 md:ml-12 text-white/15">·</span>
          </span>
        ))}
      </motion.div>

      <motion.div style={{ x: xRight }} className="flex whitespace-nowrap gap-8 md:gap-12">
        {[...rowB, ...rowB].map((item, i) => (
          <span
            key={`b-${i}`}
            className={`font-meta text-sm md:text-lg tracking-[0.14em] uppercase ${
              i % 3 === 1 ? 'text-cyan-300/80' : 'text-white/35'
            }`}
          >
            {item}
            <span className="ml-8 md:ml-12 text-white/15">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
