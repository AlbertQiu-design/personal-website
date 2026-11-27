import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Copy, Download, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from './LanguageContext';
import { useLensT, LENS_RESUME } from './LensContext';
import { SOLUTION_PROJECTS, SolutionId, ProjectCover, CAREEREDU_SITE } from './solutionProjects';
import { CONTACT_EMAIL, LINKEDIN_URL, downloadResume } from './resume';
import { SpringText } from './SpringText';
import { SpotlightCard } from './SpotlightCard';

interface SolutionCaseDetailProps {
  projectId: SolutionId;
  onNavigate?: (sectionId: string) => void;
  /** 案例主体展示内容（Executive Brief、演示视频或 Deck） */
  leading?: ReactNode;
}

const SECTIONS = ['context', 'requirements', 'workflow', 'architecture', 'validation', 'outcome', 'next'];

/**
 * 案例详情页模板：仅渲染已有实质内容的章节（隐藏未完成的 Drafting 占位），
 * 并在底部提供「当前视角推荐简历下载 + 一键复制邮箱 + LinkedIn」求职转化条。
 */
export function SolutionCaseDetail({ projectId, onNavigate, leading }: SolutionCaseDetailProps) {
  const { t, raw, language } = useLanguage();
  const { tl, lens } = useLensT();
  const isZh = language === 'zh';
  const project = SOLUTION_PROJECTS[projectId];
  const base = `project.${projectId}`;
  const planned = project.status === 'planned';
  const resumeId = LENS_RESUME[lens];

  const meta = [
    { label: t('card.role'), value: t(`${base}.role`) },
    { label: t('card.stage'), value: t(`${base}.stage`) },
    { label: t('card.period'), value: t(`${base}.period`) },
  ];

  const populatedSections = SECTIONS.map((key) => ({
    key,
    content: raw(`case.${projectId}.${key}`),
  })).filter((item) => Boolean(item.content));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      toast.success(isZh ? `已复制邮箱：${CONTACT_EMAIL}` : `Copied email: ${CONTACT_EMAIL}`);
    } catch {
      toast.info(CONTACT_EMAIL);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-28 md:pt-32 px-6 md:px-12 lg:px-32 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <ProjectCover
              project={project}
              large
              overlay={projectId !== 'careeredu'}
              imagePosition={project.cover ? 'object-center' : undefined}
              className={`rounded-3xl ${project.cover ? 'aspect-video' : 'aspect-[4/3] md:aspect-[21/9]'}`}
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mt-10 md:mt-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <div className="flex flex-wrap gap-2 mb-6">
                {t(`${base}.category`).split(' & ').map((tag) => (
                  <span key={tag} className={`px-4 py-1.5 rounded-xl text-sm font-medium ${project.tagClass}`}>
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl md:text-5xl leading-tight mb-6" style={{ fontWeight: 700 }}>
                <SpringText text={t(`${base}.title`)} />
              </h1>
              <p className={`text-white/70 text-base md:text-lg leading-relaxed ${projectId === 'careeredu' ? 'mb-5' : 'mb-8'}`}>
                {tl(`${base}.description`)}
              </p>
              {projectId === 'careeredu' && (
                <a
                  href={CAREEREDU_SITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-8 inline-flex items-center gap-2 rounded-full bg-[#DBFE02] px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105 hover:bg-[#b8d402]"
                  data-interactive="true"
                >
                  {isZh ? '打开 Live PoC 体验' : 'Launch Live PoC'}
                  <ExternalLink size={15} />
                </a>
              )}
              <dl className="divide-y divide-white/10 border-y border-white/10 font-meta text-sm">
                {meta.map((m) => (
                  <div key={m.label} className="flex justify-between gap-4 py-3">
                    <dt className="text-white/40">{m.label}</dt>
                    <dd className="text-white/80 text-right">{m.value}</dd>
                  </div>
                ))}
              </dl>

              {planned && (
                <div className="mt-8 rounded-2xl border border-white/15 bg-white/[0.04] p-6">
                  <div className="flex items-center gap-2 text-white mb-2">
                    <Clock size={16} />
                    <span className="font-medium">{t('case.planned')}</span>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed">{t('case.comingSoonDesc')}</p>
                </div>
              )}
            </motion.div>

            <div className="lg:col-span-7">
              <ol className="space-y-3">
                {populatedSections.map((item, i) => (
                  <motion.li
                    key={item.key}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.05 }}
                    className="grid grid-cols-[2.5rem_1fr] items-start gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-5 md:p-6 transition-colors hover:border-white/25"
                  >
                    <span className="font-meta text-sm text-[#DBFE02]/70 pt-0.5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-lg md:text-xl text-white mb-1.5 font-semibold">{t(`case.${item.key}`)}</h3>
                      <p className="text-white/80 text-sm md:text-base leading-relaxed">{item.content}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>

          {leading && <div className="mt-16 md:mt-20">{leading}</div>}

          {/* 求职转化闭环条：按当前视角一键下载推荐简历 + 复制邮箱 + LinkedIn */}
          <SpotlightCard
            tilt={false}
            spotlightColor="rgba(219, 254, 2, 0.14)"
            className="mt-16 rounded-3xl border border-white/15 bg-zinc-950/90 p-6 md:p-8"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-meta text-xs uppercase tracking-wider text-[#DBFE02]">
                  {isZh ? 'NEXT STEP · 快速联系与简历' : 'NEXT STEP · RESUME & DIRECT CONTACT'}
                </p>
                <h3 className="mt-2 text-xl font-bold text-white md:text-2xl">
                  {isZh
                    ? '想进一步了解这个案例或探讨岗位匹配？'
                    : 'Interested in discussing this case or role fit?'}
                </h3>
                <p className="mt-1 text-sm text-white/60">
                  {isZh
                    ? `已为你匹配当前视角（${t(`lens.short.${lens}`)}）对应的简历版本。`
                    : `Matched CV ready for your current track (${t(`lens.short.${lens}`)}).`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => downloadResume(resumeId)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#DBFE02] px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105 hover:bg-[#b8d402]"
                  data-interactive="true"
                >
                  <Download size={16} />
                  {isZh ? `下载 ${t(`lens.short.${lens}`)} 简历` : `Download ${t(`lens.short.${lens}`)} CV`}
                </button>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:border-white/40 hover:bg-white/10"
                  data-interactive="true"
                >
                  <Copy size={15} />
                  {isZh ? '复制邮箱' : 'Copy Email'}
                </button>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:border-white/40 hover:bg-white/10"
                  data-interactive="true"
                >
                  LinkedIn
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </SpotlightCard>

          <div className="flex justify-center pt-12">
            <button
              onClick={() => onNavigate && onNavigate('works')}
              className="group flex items-center gap-3 px-8 py-4 border border-white/20 bg-white/5 text-white rounded-full transition-all duration-300 hover:border-[#DBFE02] hover:bg-[#DBFE02] hover:text-black"
              data-interactive="true"
            >
              <ArrowLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" />
              <span className="text-base font-semibold">{t('case.back')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
