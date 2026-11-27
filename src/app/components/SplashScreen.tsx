import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { Lens, LENSES } from './LensContext';
import { SpotlightCard } from './SpotlightCard';

interface SplashScreenProps {
  onEnter: (lens: Lens) => void;
}

const LENS_ACCENTS: Record<Exclude<Lens, 'all'>, { spotlight: string; badge: string }> = {
  ba: { spotlight: 'rgba(219, 254, 2, 0.22)', badge: '01 · BA / CONSULTING' },
  dse: { spotlight: 'rgba(56, 189, 248, 0.22)', badge: '02 · DIGITAL SOLUTIONS' },
  aipm: { spotlight: 'rgba(52, 211, 153, 0.22)', badge: '03 · AI PRODUCT' },
};

/** 首次进入：保留三岗位身份分流，采用动态极光网格 + 3D 磁吸聚光灯卡片 */
export function SplashScreen({ onEnter }: SplashScreenProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { t, language } = useLanguage();
  const enteredRef = useRef(false);

  const choose = useCallback(
    (lens: Lens) => {
      if (enteredRef.current) return;
      enteredRef.current = true;
      setIsTransitioning(true);
      window.setTimeout(() => onEnter(lens), 260);
    },
    [onEnter],
  );

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[60] overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: isTransitioning ? 0 : 1 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      style={{ pointerEvents: isTransitioning ? 'none' : 'auto' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="splash-prompt"
      data-splash-overlay="true"
    >
      {/* 背景层：顶栏下沿开始模糊，叠加极光漂浮球与科技网格 */}
      <div
        className="fixed inset-x-0 bottom-0 top-[77px] bg-black/80 backdrop-blur-xl md:top-[83px] overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, black 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, black 35%, transparent 100%)',
          }}
        />
        <motion.div
          className="absolute -top-24 left-[12%] h-[420px] w-[420px] rounded-full bg-[#DBFE02]/15 blur-[110px]"
          animate={{ x: [0, 48, -24, 0], y: [0, 32, -16, 0], scale: [1, 1.12, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[10%] h-[380px] w-[380px] rounded-full bg-cyan-400/15 blur-[110px]"
          animate={{ x: [0, -40, 20, 0], y: [0, -28, 18, 0], scale: [1, 0.94, 1.1, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-28 pb-16">
        <motion.div
          className="w-full max-w-5xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-4 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DBFE02]/30 bg-[#DBFE02]/10 px-4 py-1.5 font-meta text-xs tracking-wider text-[#DBFE02]">
              <Sparkles size={13} />
              {language === 'zh' ? '按招聘岗位定制浏览视角' : 'TAILORED PORTFOLIO BY ROLE'}
            </span>
          </div>

          <h2
            id="splash-prompt"
            className="mb-3 text-center text-3xl leading-tight text-white md:text-5xl"
            style={{ fontWeight: 700 }}
          >
            {t('splash.prompt')}
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-center text-sm text-white/55 md:mb-10 md:text-base">
            {language === 'zh'
              ? '选择对应岗位后，首页核心项目排序、数据指标与推荐简历将即时匹配'
              : 'Select a track to immediately tailor project order, metrics, and recommended CV'}
          </p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {LENSES.map((lens, i) => {
              const cfg = LENS_ACCENTS[lens];
              return (
                <motion.div
                  key={lens}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.06 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard
                    asButton
                    onClick={() => choose(lens)}
                    spotlightColor={cfg.spotlight}
                    data-splash-lens={lens}
                    className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-zinc-950/85 p-6 text-left backdrop-blur-md transition-colors duration-300 hover:border-[#DBFE02]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DBFE02]"
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <span className="font-meta text-[11px] tracking-[0.16em] text-white/45">
                          {cfg.badge}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-all duration-300 group-hover:border-[#DBFE02] group-hover:bg-[#DBFE02] group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight size={16} />
                        </span>
                      </div>

                      <div className="mb-3 text-xl font-bold tracking-tight text-white md:text-2xl">
                        {t(`lens.${lens}`)}
                      </div>
                      <p className="text-sm leading-relaxed text-white/60">
                        {t(`lens.see.${lens}`)}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-3 font-meta text-[11px] text-[#DBFE02]/85">
                      {t(`lens.kw.${lens}`)}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
