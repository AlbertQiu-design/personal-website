import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Cpu, ShieldCheck, Target, Compass } from 'lucide-react';
import { SolutionCaseDetail } from './SolutionCaseDetail';
import { useLanguage } from './LanguageContext';
import { SpotlightCard } from './SpotlightCard';
import slide01 from '../assets/vanta/slide-01.jpg';
import slide02 from '../assets/vanta/slide-02.jpg';
import slide03 from '../assets/vanta/slide-03.jpg';
import slide04 from '../assets/vanta/slide-04.jpg';
import slide05 from '../assets/vanta/slide-05.jpg';
import slide06 from '../assets/vanta/slide-06.jpg';
import slide07 from '../assets/vanta/slide-07.jpg';
import slide08 from '../assets/vanta/slide-08.jpg';
import slide09 from '../assets/vanta/slide-09.jpg';
import slide10 from '../assets/vanta/slide-10.jpg';
import slide11 from '../assets/vanta/slide-11.jpg';
import slide12 from '../assets/vanta/slide-12.jpg';
import slide13 from '../assets/vanta/slide-13.jpg';
import slide14 from '../assets/vanta/slide-14.jpg';
import slide15 from '../assets/vanta/slide-15.jpg';
import slide16 from '../assets/vanta/slide-16.jpg';
import slide17 from '../assets/vanta/slide-17.jpg';
import slide18 from '../assets/vanta/slide-18.jpg';

interface VantaDetailProps {
  onNavigate?: (sectionId: string) => void;
}

const SLIDES = [
  slide01, slide02, slide03, slide04, slide05, slide06,
  slide07, slide08, slide09, slide10, slide11, slide12,
  slide13, slide14, slide15, slide16, slide17, slide18,
];

const PREVIEW_COUNT = 4;

function VantaDeck() {
  const [expanded, setExpanded] = useState(false);
  const { language } = useLanguage();
  const isZh = language === 'zh';

  const summary = [
    {
      icon: Target,
      label: isZh ? '核心痛点' : 'Core Problem',
      text: isZh
        ? '水下/复杂环境视线受限，潜航与穿戴设备缺乏低认知负荷的方位感知与碰撞预警。'
        : 'Low-visibility environments create high cognitive load for spatial orientation and obstacle warning.',
    },
    {
      icon: Compass,
      label: isZh ? '方案设计' : 'Solution Architecture',
      text: isZh
        ? '构建视野扇形 + 方位刻度环 + 实时预警点的多模态 HUD 交互方案，聚焦关键决策信号。'
        : 'Designed a multimodal HUD combining FOV arcs, bearing rings, and real-time collision cues.',
    },
    {
      icon: Cpu,
      label: isZh ? '系统落地' : 'System Delivery',
      text: isZh
        ? '打通端到端软硬件协同与原型测试，从用户任务流收敛至可验证的工程规格。'
        : 'Delivered end-to-end hardware-software prototyping from user task flows to validated specs.',
    },
    {
      icon: ShieldCheck,
      label: isZh ? '验证结论' : 'Validation Outcome',
      text: isZh
        ? '通过结构化场景测试验证预警响应效率与信息可读性，形成完整 18 页交付方案 Deck。'
        : 'Validated alert comprehension and response speed across test scenarios in a full 18-slide deck.',
    },
  ];

  const previewSlides = SLIDES.slice(0, PREVIEW_COUNT);
  const remainingSlides = SLIDES.slice(PREVIEW_COUNT);

  return (
    <div className="space-y-8 md:space-y-10">
      {/* 1 屏 Executive Brief */}
      <SpotlightCard
        tilt={false}
        spotlightColor="rgba(56, 189, 248, 0.18)"
        className="rounded-3xl border border-white/15 bg-zinc-950/90 p-6 md:p-8"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-300/10 px-3 py-1 font-meta text-[11px] font-semibold text-cyan-200">
          {isZh ? 'EXECUTIVE BRIEF · 30 秒方案速览' : 'EXECUTIVE BRIEF · 30-SECOND OVERVIEW'}
        </span>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {summary.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-1.5 flex items-center gap-2 font-meta text-xs text-cyan-200">
                  <Icon size={14} />
                  <span>{item.label}</span>
                </div>
                <p className="text-sm leading-relaxed text-white/70">{item.text}</p>
              </div>
            );
          })}
        </div>
      </SpotlightCard>

      {/* 默认展示前 4 页精选，其余 14 页按需展开 */}
      <div className="flex flex-col gap-4 md:gap-6">
        {previewSlides.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`VANTA presentation slide ${index + 1}`}
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full rounded-3xl"
          />
        ))}
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-4 md:gap-6">
              {remainingSlides.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={`VANTA presentation slide ${PREVIEW_COUNT + idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-3xl"
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-300/10 px-6 py-3 text-sm font-semibold text-cyan-200 transition-all hover:bg-cyan-300/20"
          data-interactive="true"
          aria-expanded={expanded}
        >
          <span>
            {expanded
              ? isZh
                ? '收起完整方案 Deck'
                : 'Collapse Full Deck'
              : isZh
                ? `展开全部 ${SLIDES.length} 页完整方案 Deck`
                : `Expand All ${SLIDES.length} Slides`}
          </span>
          <ChevronDown size={16} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  );
}

export function VantaDetail({ onNavigate }: VantaDetailProps) {
  return <SolutionCaseDetail projectId="vanta" onNavigate={onNavigate} leading={<VantaDeck />} />;
}
