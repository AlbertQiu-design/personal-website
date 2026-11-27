import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ExternalLink, Layers, Sparkles, TrendingUp, Workflow } from 'lucide-react';
import { SolutionCaseDetail } from './SolutionCaseDetail';
import { useLanguage } from './LanguageContext';
import { CAREEREDU_SITE } from './solutionProjects';
import { SpotlightCard } from './SpotlightCard';
import { CountUpMetric } from './CountUpMetric';
import motionSearch from '../assets/academy/motion-a-search.mp4';
import motionPasteJd from '../assets/academy/motion-b-paste-jd.mp4';
import motionUploadCv from '../assets/academy/motion-c-upload-cv.mp4';
import motionGaps from '../assets/academy/motion-d-gaps.mp4';

interface CareerEduDetailProps {
  onNavigate?: (sectionId: string) => void;
}

function AcademyWalkthrough() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const isZh = language === 'zh';

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScale = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  const briefCards = [
    {
      icon: Workflow,
      label: isZh ? 'As-Is 痛点诊断' : 'As-Is Problem Diagnosis',
      title: isZh ? '高校课程与企业真实 JD 之间存在断层' : 'Bridging the gap between coursework & live JDs',
      body: isZh
        ? '应届生与转行者面对海量岗位难以判断自身短板，传统课程又缺乏针对具体目标岗位的精准对齐。'
        : 'Graduates struggle to pinpoint exact skill gaps against live enterprise requirements, while generic courses lack role-level alignment.',
    },
    {
      icon: Sparkles,
      label: isZh ? 'To-Be 零摩擦闭环' : 'To-Be Zero-Friction Loop',
      title: isZh ? '免登录三入口 → 诊断缺口 → 定向微课' : 'No-login 3-mode entry → Gap diagnosis → Micro-lessons',
      body: isZh
        ? '无需登录或邀请码，支持模糊搜岗、粘贴 JD、上传 CV 三种方式即时分析，将弱匹配拆解为可执行微课卡片。'
        : 'Zero-friction access via fuzzy search, paste JD, or upload CV turns weak matches into targeted micro-learning cards.',
    },
    {
      icon: TrendingUp,
      label: isZh ? 'B2B2C 三阶段商业路径' : '3-Phase B2B2C Strategy',
      title: isZh ? 'C 端数据资产 → 高校/招聘 SaaS → 企业人才池' : 'C-end data asset → SaaS plugin → Enterprise talent pool',
      body: isZh
        ? '一期免费 C 端工具沉淀技能缺口数据；二期为招聘平台（如 JobsDB/LinkedIn）与高校职业中心提供 SaaS 插件；三期对接企业岗前微项目。'
        : 'Phase 1 free C-end tool builds skill-gap data; Phase 2 SaaS plugin for job boards & university career centres; Phase 3 pre-job enterprise micro-projects.',
    },
    {
      icon: Layers,
      label: isZh ? '轻量化系统架构' : 'Lightweight Architecture',
      title: isZh ? '混合检索 + 关系型元数据与 CDN 媒体分离' : 'Hybrid retrieval + Relational metadata & CDN media split',
      body: isZh
        ? '向量与关键词混合检索精准映射岗位技能缺口；课程元数据与视频/媒体存储解耦，兼顾低延迟体验与后期横向扩展。'
        : 'Hybrid vector-keyword retrieval maps gaps to lessons; relational course metadata stays decoupled from object storage / CDN media.',
    },
  ];

  const steps = [
    {
      src: motionSearch,
      step: '01',
      title: isZh ? '免登录模糊搜岗：3 秒进入对应职级与赛道' : 'Zero-Friction Fuzzy Search: Instant Role & Track Presets',
      desc: isZh
        ? '按城市、薪资、职能与年限快速筛选真实岗位，消除传统求职平台冗长的注册拦截。'
        : 'Filter live postings by city, pay, function, and seniority without a login wall.',
    },
    {
      src: motionPasteJd,
      step: '02',
      title: isZh ? '粘贴任意 JD：即时拆解核心能力权重' : 'Paste Any JD: Instant Requirement Decomposition',
      desc: isZh
        ? '直接粘贴目标岗位 JD，自动提取硬技能、业务方法论与优先考察点。'
        : 'Paste any target job description to decompose core competencies and evaluation priorities.',
    },
    {
      src: motionUploadCv,
      step: '03',
      title: isZh ? '上传 CV 对齐：量化岗位匹配度' : 'Upload CV: Quantified Job-to-Candidate Alignment',
      desc: isZh
        ? '基于真实简历内容对比目标岗位，直观呈现强项与待补齐缺口。'
        : 'Benchmark resume evidence against live requirements to surface strengths and missing signals.',
    },
    {
      src: motionGaps,
      step: '04',
      title: isZh ? '技能缺口闭环：微课补齐并可视化提升匹配度（68 → 92）' : 'Skill-Gap Loop: Targeted Micro-Lessons Lifting Match Score (68 → 92)',
      desc: isZh
        ? '每个薄弱环节直连对应微课卡片，完成学习后实时反馈匹配度跃升。'
        : 'Every weak signal links directly to a targeted lesson card, visualising match-score uplift from 68 to 92.',
    },
  ];

  return (
    <div className="space-y-10 md:space-y-12">
      {/* 1 屏商业与产品 Executive Brief */}
      <SpotlightCard
        tilt={false}
        spotlightColor="rgba(52, 211, 153, 0.18)"
        className="rounded-3xl border border-white/15 bg-zinc-950/90 p-6 md:p-8"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-white/10 pb-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DBFE02]/35 bg-[#DBFE02]/10 px-3 py-1 font-meta text-[11px] font-semibold text-[#DBFE02]">
              <span className="h-2 w-2 rounded-full bg-[#DBFE02] animate-pulse" />
              {isZh ? 'EXECUTIVE BRIEF · 1 屏商业与产品速览' : 'EXECUTIVE BRIEF · 30-SECOND CONSULTING SUMMARY'}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-white md:text-3xl">
              {isZh ? '从真实岗位缺口出发的 AI 职教 Live PoC' : 'An AI Job-to-Learning Live PoC Built Around Real Skill Gaps'}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-2.5 text-center">
              <div className="font-meta text-[11px] uppercase tracking-wider text-emerald-200/80">
                {isZh ? '匹配度可视化闭环' : 'Match Score Uplift'}
              </div>
              <div className="text-xl font-bold text-white md:text-2xl">
                <CountUpMetric value="68" /> <span className="text-[#DBFE02]">→</span> <CountUpMetric value="92" />
              </div>
            </div>

            <a
              href={CAREEREDU_SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#DBFE02] px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-105 hover:bg-[#b8d402]"
              data-interactive="true"
            >
              {isZh ? '直接体验 Live PoC' : 'Launch Live PoC'}
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {briefCards.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/20"
              >
                <div className="mb-2 flex items-center gap-2 font-meta text-xs text-[#DBFE02]">
                  <Icon size={15} />
                  <span>{item.label}</span>
                </div>
                <div className="mb-1.5 text-base font-semibold text-white">{item.title}</div>
                <p className="text-sm leading-relaxed text-white/65">{item.body}</p>
              </div>
            );
          })}
        </div>
      </SpotlightCard>

      {/* 4 段带 2D 滚动绘制主轴与剪裁揭示动画的交互演示流 */}
      <div ref={timelineRef} className="relative pl-6 md:pl-12">
        {/* 左侧背景轨道 + 滚动绘制荧光绿进度轴 */}
        <div className="absolute left-2 md:left-4 top-4 bottom-4 w-[2px] bg-white/10" aria-hidden="true" />
        <motion.div
          aria-hidden="true"
          className="absolute left-2 md:left-4 top-4 bottom-4 w-[2px] origin-top bg-gradient-to-b from-[#DBFE02] via-emerald-300 to-cyan-300"
          style={{ scaleY: spineScale }}
        />

        <div className="flex flex-col gap-8 md:gap-12">
          {steps.map((item) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: 24, clipPath: 'inset(0% 0% 10% 0% round 24px)' }}
              whileInView={{ opacity: 1, x: 0, clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl border border-white/10 bg-zinc-950/75 p-4 md:p-6"
            >
              {/* 左侧轨道发光节点 */}
              <span
                aria-hidden="true"
                className="absolute -left-[23px] md:-left-[39px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#DBFE02] bg-black shadow-[0_0_12px_rgba(219,254,2,0.65)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#DBFE02]" />
              </span>

              <div className="mb-3 flex flex-col gap-1.5 md:flex-row md:items-baseline md:justify-between">
                <div className="flex items-baseline gap-3">
                  <span className="font-meta text-xs font-semibold text-[#DBFE02]">{item.step}</span>
                  <h4 className="text-lg font-semibold text-white md:text-xl">{item.title}</h4>
                </div>
              </div>
              <p className="mb-4 text-sm text-white/60 md:text-base">{item.desc}</p>
              <video
                src={item.src}
                className="w-full rounded-2xl bg-black border border-white/10"
                controls
                playsInline
                preload="metadata"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CareerEduDetail({ onNavigate }: CareerEduDetailProps) {
  return <SolutionCaseDetail projectId="careeredu" onNavigate={onNavigate} leading={<AcademyWalkthrough />} />;
}
