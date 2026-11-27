import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useLanguage } from './LanguageContext';
import { useLens } from './LensContext';

interface Chapter {
  num: string;
  tag: string;
  title: string;
  desc: string;
}

/**
 * 2D 滚动叙事剧场（Scrollytelling）：
 * 桌面端采用 sticky 100vh 舞台 + useScroll 驱动的 4 幕 2D 矢量变形与线条绘制；
 * 移动端自动回落为紧凑纵向叙事卡片，兼顾性能与可读性。
 */
export function ScrollNarrative() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const { lens } = useLens();
  const isZh = language === 'zh';

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const chapters: Chapter[] = isZh
    ? [
        {
          num: '01',
          tag: 'DIAGNOSIS · 痛点诊断',
          title: '先拆解真实业务断点，而不是直接画界面',
          desc:
            lens === 'dse'
              ? '把模糊的硬件/系统诉求拆成可验证的用户任务、边界条件与性能约束。'
              : '从 As-Is 现状出发，用访谈与数据定位核心卡点，把散乱需求收敛为清晰问题定义。',
        },
        {
          num: '02',
          tag: 'STRUCTURE · 逻辑建模',
          title: '用 JTBD、MoSCoW 与流程架构确立取舍',
          desc: '明确“先做什么、刻意不做什么”，输出可落地的 To-Be 业务流、数据口径与系统规格。',
        },
        {
          num: '03',
          tag: 'BUILD · 动手交付 PoC',
          title: '不止停留在 PPT，亲手把方案做成可运行的原型',
          desc: '结合 AI 编程、Python/React 与前端工程能力，快速交付免登录、可交互的 Live PoC。',
        },
        {
          num: '04',
          tag: 'VALIDATE · 指标验证',
          title: '用可观测的指标闭环证明方案有效',
          desc: '从 Beng 学堂的 68 → 92 匹配度跃升到软硬件实测数据，让每个决策都有数字背书。',
        },
      ]
    : [
        {
          num: '01',
          tag: 'DIAGNOSIS · AS-IS AUDIT',
          title: 'Diagnose real business friction before touching pixels',
          desc:
            lens === 'dse'
              ? 'Break ambiguous hardware and software requirements into testable user tasks and system constraints.'
              : 'Map the As-Is journey with interviews and data to turn messy stakeholder requests into a sharp problem statement.',
        },
        {
          num: '02',
          tag: 'STRUCTURE · PRIORITISATION',
          title: 'Frame clear trade-offs with JTBD, MoSCoW & To-Be flows',
          desc: 'Define what ships first and what stays out of scope, aligning business rules, data models, and architecture.',
        },
        {
          num: '03',
          tag: 'BUILD · LIVE POC DELIVERY',
          title: 'Go beyond slide decks by shipping working prototypes',
          desc: 'Combine AI workflows, Python, and React to turn concepts into interactive, zero-friction Live PoCs.',
        },
        {
          num: '04',
          tag: 'VALIDATE · MEASURED IMPACT',
          title: 'Close the loop with verifiable metrics',
          desc: 'From Beng Academy’s 68 → 92 match-score uplift to hardware usability trials, every iteration is backed by evidence.',
        },
      ];

  // 各幕文字透明度
  const ch0Opacity = useTransform(smoothProgress, [0, 0.18, 0.26], [1, 1, 0.22]);
  const ch1Opacity = useTransform(smoothProgress, [0.18, 0.28, 0.46, 0.54], [0.22, 1, 1, 0.22]);
  const ch2Opacity = useTransform(smoothProgress, [0.46, 0.56, 0.74, 0.82], [0.22, 1, 1, 0.22]);
  const ch3Opacity = useTransform(smoothProgress, [0.74, 0.84, 1], [0.22, 1, 1]);
  const chOpacities = [ch0Opacity, ch1Opacity, ch2Opacity, ch3Opacity];

  // Stage 1: 散乱痛点收敛为结构化诊断矩阵
  const s1Opacity = useTransform(smoothProgress, [0, 0.22, 0.30], [1, 1, 0]);
  const s1Cluster = useTransform(smoothProgress, [0, 0.22], [1, 0]);
  const nodeA_X = useTransform(s1Cluster, [1, 0], [-70, 0]);
  const nodeA_Y = useTransform(s1Cluster, [1, 0], [-45, 0]);
  const nodeB_X = useTransform(s1Cluster, [1, 0], [85, 0]);
  const nodeB_Y = useTransform(s1Cluster, [1, 0], [-30, 0]);
  const nodeC_X = useTransform(s1Cluster, [1, 0], [-55, 0]);
  const nodeC_Y = useTransform(s1Cluster, [1, 0], [55, 0]);
  const nodeD_X = useTransform(s1Cluster, [1, 0], [75, 0]);
  const nodeD_Y = useTransform(s1Cluster, [1, 0], [50, 0]);

  // Stage 2: 2D 流程图连线自动绘制
  const s2Opacity = useTransform(smoothProgress, [0.22, 0.30, 0.48, 0.56], [0, 1, 1, 0]);
  const s2LineDraw = useTransform(smoothProgress, [0.26, 0.46], [0, 1]);

  // Stage 3: 2D Live PoC 线框 + 扫描激光线
  const s3Opacity = useTransform(smoothProgress, [0.50, 0.58, 0.76, 0.84], [0, 1, 1, 0]);
  const s3ScanY = useTransform(smoothProgress, [0.54, 0.78], [58, 294]);
  const s3Scale = useTransform(smoothProgress, [0.50, 0.62], [0.92, 1]);

  // Stage 4: 2D 柱状图从底线 y=280 向上生长 + 跃升折线绘制
  const s4Opacity = useTransform(smoothProgress, [0.76, 0.84, 1], [0, 1, 1]);
  const s4Bar1H = useTransform(smoothProgress, [0.78, 0.91], [0, 108]);
  const s4Bar1Y = useTransform(smoothProgress, [0.78, 0.91], [280, 172]);
  const s4Bar2H = useTransform(smoothProgress, [0.80, 0.93], [0, 146]);
  const s4Bar2Y = useTransform(smoothProgress, [0.80, 0.93], [280, 134]);
  const s4Bar3H = useTransform(smoothProgress, [0.82, 0.95], [0, 198]);
  const s4Bar3Y = useTransform(smoothProgress, [0.82, 0.95], [280, 82]);
  const s4Curve = useTransform(smoothProgress, [0.82, 0.98], [0, 1]);

  return (
    <section className="relative border-t border-white/10 bg-black">
      {/* 桌面端 Sticky 2D 滚动叙事剧场 */}
      <div ref={containerRef} className="hidden lg:block relative h-[280vh]">
        <div className="sticky top-0 flex h-screen items-center px-12 lg:px-32 overflow-hidden">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-12">
            {/* 左侧：纵向进度轴 + 4 幕叙事 */}
            <div className="col-span-5 relative pl-8">
              <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-white/10" aria-hidden="true" />
              <motion.div
                aria-hidden="true"
                className="absolute left-0 top-2 bottom-2 w-[2px] origin-top bg-[#DBFE02]"
                style={{ scaleY: smoothProgress }}
              />

              <div className="mb-6 font-meta text-xs uppercase tracking-[0.22em] text-[#DBFE02]">
                {isZh ? 'HOW I WORK · 滚动查看我的交付链路' : 'HOW I WORK · SCROLL TO TRACE THE METHOD'}
              </div>

              <div className="space-y-7">
                {chapters.map((ch, idx) => (
                  <motion.div key={ch.num} style={{ opacity: chOpacities[idx] }}>
                    <div className="mb-1 flex items-center gap-2.5 font-meta text-[11px] tracking-wider text-[#DBFE02]">
                      <span>{ch.num}</span>
                      <span className="text-white/45">{ch.tag}</span>
                    </div>
                    <h3 className="mb-1.5 text-xl font-bold text-white leading-snug">{ch.title}</h3>
                    <p className="text-sm leading-relaxed text-white/65">{ch.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 右侧：2D 矢量变形舞台 */}
            <div className="col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/15 bg-zinc-950/90 p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />

                {/* Stage 1: 散乱痛点收敛为结构化诊断矩阵 */}
                <motion.svg
                  viewBox="0 0 560 340"
                  className="absolute inset-0 h-full w-full p-6"
                  style={{ opacity: s1Opacity }}
                >
                  <text x="24" y="32" fill="#DBFE02" fontSize="12" fontFamily="monospace" letterSpacing="2">
                    01 / AS-IS PROBLEM CONVERGENCE
                  </text>
                  <rect x="80" y="76" width="400" height="200" rx="16" fill="none" stroke="rgba(255,255,255,0.12)" strokeDasharray="6 6" />
                  <line x1="280" y1="76" x2="280" y2="276" stroke="rgba(255,255,255,0.1)" />
                  <line x1="80" y1="176" x2="480" y2="176" stroke="rgba(255,255,255,0.1)" />

                  <motion.g style={{ x: nodeA_X, y: nodeA_Y }}>
                    <rect x="104" y="96" width="152" height="60" rx="12" fill="#18181B" stroke="#DBFE02" strokeWidth="1.5" />
                    <text x="180" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
                      {isZh ? '用户访谈洞察' : 'User Interviews'}
                    </text>
                  </motion.g>
                  <motion.g style={{ x: nodeB_X, y: nodeB_Y }}>
                    <rect x="304" y="96" width="152" height="60" rx="12" fill="#18181B" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
                    <text x="380" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
                      {isZh ? '真实岗位 JD 拆解' : 'Live JD Signals'}
                    </text>
                  </motion.g>
                  <motion.g style={{ x: nodeC_X, y: nodeC_Y }}>
                    <rect x="104" y="196" width="152" height="60" rx="12" fill="#18181B" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
                    <text x="180" y="231" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
                      {isZh ? '流程断点诊断' : 'Journey Bottlenecks'}
                    </text>
                  </motion.g>
                  <motion.g style={{ x: nodeD_X, y: nodeD_Y }}>
                    <rect x="304" y="196" width="152" height="60" rx="12" fill="#18181B" stroke="#38BDF8" strokeWidth="1.5" />
                    <text x="380" y="231" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
                      {isZh ? '数据质量口径' : 'Data Quality Audit'}
                    </text>
                  </motion.g>
                </motion.svg>

                {/* Stage 2: 2D 流程图连线绘制 */}
                <motion.svg
                  viewBox="0 0 560 340"
                  className="absolute inset-0 h-full w-full p-6"
                  style={{ opacity: s2Opacity }}
                >
                  <text x="24" y="32" fill="#DBFE02" fontSize="12" fontFamily="monospace" letterSpacing="2">
                    02 / TO-BE ARCHITECTURE &amp; MOSCOW SCOPE
                  </text>
                  <motion.path
                    d="M 136 170 L 214 170 M 346 170 L 424 170 M 280 132 L 280 96 L 456 96 L 456 132"
                    fill="none"
                    stroke="#DBFE02"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    style={{ pathLength: s2LineDraw }}
                  />
                  <motion.path
                    d="M 280 208 L 280 256 L 456 256 L 456 208"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    style={{ pathLength: s2LineDraw }}
                  />

                  <rect x="28" y="134" width="108" height="72" rx="14" fill="#18181B" stroke="rgba(255,255,255,0.25)" />
                  <text x="82" y="166" textAnchor="middle" fill="#DBFE02" fontSize="11" fontFamily="monospace">INPUT</text>
                  <text x="82" y="186" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">{isZh ? '核心痛点' : 'JTBD Need'}</text>

                  <rect x="214" y="134" width="132" height="72" rx="14" fill="#18181B" stroke="#DBFE02" strokeWidth="2" />
                  <text x="280" y="166" textAnchor="middle" fill="#DBFE02" fontSize="11" fontFamily="monospace">PRIORITISE</text>
                  <text x="280" y="186" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">{isZh ? 'MoSCoW 取舍' : 'MoSCoW Scope'}</text>

                  <rect x="424" y="134" width="108" height="72" rx="14" fill="#18181B" stroke="#38BDF8" strokeWidth="1.5" />
                  <text x="478" y="166" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="monospace">SPEC</text>
                  <text x="478" y="186" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">{isZh ? '系统蓝图' : 'To-Be Spec'}</text>

                  <text x="368" y="86" textAnchor="middle" fill="#DBFE02" fontSize="11" fontFamily="monospace">MUST HAVE (MVP)</text>
                  <text x="368" y="278" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="monospace">PHASE 2 · B2B2C SAAS</text>
                </motion.svg>

                {/* Stage 3: 2D Live PoC 界面线框 + 扫描激光线 */}
                <motion.svg
                  viewBox="0 0 560 340"
                  className="absolute inset-0 h-full w-full p-6"
                  style={{ opacity: s3Opacity, scale: s3Scale }}
                >
                  <text x="24" y="32" fill="#34D399" fontSize="12" fontFamily="monospace" letterSpacing="2">
                    03 / INTERACTIVE LIVE POC · ZERO FRICTION
                  </text>
                  <rect x="44" y="54" width="472" height="248" rx="18" fill="#09090B" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
                  <circle cx="68" cy="74" r="4" fill="rgba(255,255,255,0.25)" />
                  <circle cx="84" cy="74" r="4" fill="rgba(255,255,255,0.25)" />
                  <circle cx="100" cy="74" r="4" fill="rgba(255,255,255,0.25)" />
                  <line x1="44" y1="92" x2="516" y2="92" stroke="rgba(255,255,255,0.1)" />

                  <rect x="68" y="112" width="128" height="36" rx="10" fill="rgba(219,254,2,0.14)" stroke="#DBFE02" />
                  <text x="132" y="135" textAnchor="middle" fill="#DBFE02" fontSize="12" fontWeight="600">{isZh ? '01 模糊搜岗' : '01 Fuzzy Search'}</text>

                  <rect x="214" y="112" width="128" height="36" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
                  <text x="278" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="12">{isZh ? '02 粘贴 JD' : '02 Paste JD'}</text>

                  <rect x="360" y="112" width="128" height="36" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
                  <text x="424" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="12">{isZh ? '03 上传 CV' : '03 Upload CV'}</text>

                  <rect x="68" y="168" width="260" height="108" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
                  <rect x="86" y="188" width="150" height="10" rx="5" fill="rgba(255,255,255,0.35)" />
                  <rect x="86" y="210" width="210" height="8" rx="4" fill="rgba(255,255,255,0.18)" />
                  <rect x="86" y="230" width="180" height="8" rx="4" fill="rgba(52,211,153,0.45)" />
                  <rect x="86" y="250" width="120" height="8" rx="4" fill="rgba(219,254,2,0.5)" />

                  <rect x="346" y="168" width="142" height="108" rx="12" fill="rgba(52,211,153,0.1)" stroke="#34D399" />
                  <text x="417" y="206" textAnchor="middle" fill="#34D399" fontSize="11" fontFamily="monospace">AI GAP DIAGNOSIS</text>
                  <text x="417" y="242" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="700">LIVE</text>

                  <motion.line
                    x1="48"
                    x2="512"
                    stroke="#DBFE02"
                    strokeWidth="2"
                    strokeOpacity="0.85"
                    style={{ y1: s3ScanY, y2: s3ScanY }}
                  />
                </motion.svg>

                {/* Stage 4: 2D 柱状图向上生长 + 68 -> 92 跃升曲线 */}
                <motion.svg
                  viewBox="0 0 560 340"
                  className="absolute inset-0 h-full w-full p-6"
                  style={{ opacity: s4Opacity }}
                >
                  <text x="24" y="32" fill="#DBFE02" fontSize="12" fontFamily="monospace" letterSpacing="2">
                    04 / MEASURED OUTCOME · MATCH SCORE UPLIFT
                  </text>
                  <line x1="60" y1="280" x2="500" y2="280" stroke="rgba(255,255,255,0.25)" />

                  <motion.rect x="108" width="64" rx="8" fill="rgba(255,255,255,0.18)" style={{ y: s4Bar1Y, height: s4Bar1H }} />
                  <text x="140" y="302" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="12">As-Is (68)</text>

                  <motion.rect x="248" width="64" rx="8" fill="#38BDF8" fillOpacity="0.75" style={{ y: s4Bar2Y, height: s4Bar2H }} />
                  <text x="280" y="302" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="12">{isZh ? '微课对齐' : 'Micro-Lesson'}</text>

                  <motion.rect x="388" width="64" rx="8" fill="#DBFE02" style={{ y: s4Bar3Y, height: s4Bar3H }} />
                  <text x="420" y="302" textAnchor="middle" fill="#DBFE02" fontSize="12" fontWeight="700">To-Be (92)</text>

                  <motion.path
                    d="M 140 162 Q 240 130 280 124 T 420 72"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    style={{ pathLength: s4Curve }}
                  />
                  <text x="420" y="60" textAnchor="middle" fill="#DBFE02" fontSize="18" fontWeight="700">+24 pts</text>
                </motion.svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 移动端紧凑 2D 叙事视图 */}
      <div className="lg:hidden px-6 md:px-12 py-14">
        <div className="mb-6 font-meta text-xs uppercase tracking-[0.2em] text-[#DBFE02]">
          {isZh ? 'HOW I WORK · 我的交付链路' : 'HOW I WORK · DELIVERY METHOD'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {chapters.map((ch, idx) => (
            <motion.div
              key={ch.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl border border-white/10 bg-zinc-950/85 p-5"
            >
              <div className="mb-2 font-meta text-[11px] text-[#DBFE02]">{ch.num} · {ch.tag}</div>
              <h3 className="mb-1.5 text-lg font-bold text-white">{ch.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{ch.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
