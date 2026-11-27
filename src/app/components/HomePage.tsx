import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import neuroDriveImage from "figma:asset/66ee4590d81c99021579070db57242a695c17d06.jpg";
import huiRobotImage from "figma:asset/5d0cc51ab0372a92718c2f4fceb73616ea5bce93.jpg";
import project3Image from "figma:asset/01bff6e7095856d511866bba62dc688b3f40335a.jpg";
import project4Image from "figma:asset/3b53c3ac521b779f6ab723325dd1aa64a9c376d6.jpg";
import otherWorkImage1 from "figma:asset/61a7259bb71be2d3cb9914090819b87ef392df6b.jpg";
import otherWorkImage2 from "figma:asset/a3bef07b5dc1325323c3efafb5d90113a9e7dbcd.jpg";
import { ContactDialog } from "./ContactDialog";
import { useLensT } from "./LensContext";
import { useLanguage } from "./LanguageContext";
import { SpringText } from "./SpringText";
import { SOLUTION_PROJECTS, SOLUTION_ORDER, ProjectCover, CAREEREDU_SITE } from "./solutionProjects";
import { ResumeMenu } from "./ResumeMenu";
import { capsuleCta } from "./capsuleCta";
import { SpotlightCard } from "./SpotlightCard";
import { CountUpMetric } from "./CountUpMetric";
import { ScrollNarrative } from "./ScrollNarrative";
import { KineticMarquee } from "./KineticMarquee";
import { ArrowDown, ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";

interface Foundation {
  id: string;
  image: string;
  year: string;
  tagClass: string;
}

interface HomePageProps {
  onProjectClick: (projectId: string) => void;
  onNavigateToAbout?: () => void;
  onNavigateToContact?: () => void;
}

const FOUNDATIONS: Foundation[] = [
  { id: "project3", image: project3Image, year: "2024", tagClass: "bg-purple-200 text-purple-900" },
  { id: "neurodrive", image: neuroDriveImage, year: "2025", tagClass: "bg-[#DBFE02] text-black" },
  { id: "hui", image: huiRobotImage, year: "2025", tagClass: "bg-sky-200 text-sky-900" },
  { id: "project4", image: project4Image, year: "2024", tagClass: "bg-orange-300 text-orange-950" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const JOB_HUNT_ORDER: Record<string, ('careeredu' | 'mochi' | 'vanta')[]> = {
  all: ['careeredu', 'mochi', 'vanta'],
  ba: ['careeredu', 'mochi', 'vanta'],
  dse: ['vanta', 'careeredu', 'mochi'],
  aipm: ['careeredu', 'mochi', 'vanta'],
};

export function HomePage({ onProjectClick, onNavigateToAbout, onNavigateToContact }: HomePageProps) {
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const [showOtherWork, setShowOtherWork] = useState(false);
  const { t, tl, lens } = useLensT();
  const { language } = useLanguage();
  const order = JOB_HUNT_ORDER[lens] ?? SOLUTION_ORDER[lens];

  return (
    <motion.div
      className="min-h-screen bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {/* Hero with animated aurora glow & cyber grid */}
      <section className="relative px-6 md:px-12 lg:px-32 pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden">
        {/* 科技感网格背景 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 65% at 50% 25%, black 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 65% at 50% 25%, black 30%, transparent 100%)",
          }}
        />
        {/* 动态极光漂浮球 */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-8%] w-[620px] h-[620px] rounded-full bg-[#DBFE02]/[0.09] blur-[120px]"
          animate={{ x: [0, -36, 24, 0], y: [0, 28, -18, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-[-12%] w-[440px] h-[440px] rounded-full bg-cyan-400/[0.07] blur-[120px]"
          animate={{ x: [0, 32, -20, 0], y: [0, -24, 20, 0], scale: [1, 0.94, 1.08, 1] }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={lens} {...fadeUp} transition={{ duration: 0.4 }}>
              <h1
                className="text-white text-[2.6rem] leading-[1.03] sm:text-6xl md:text-7xl lg:text-[6rem] tracking-tight max-w-6xl"
                style={{ fontWeight: 700 }}
              >
                <SpringText text={tl("hero.title")} />
              </h1>
              <p className="mt-6 md:mt-8 max-w-2xl text-white/65 text-base md:text-xl leading-relaxed">
                {tl("hero.subtitle")}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-8 md:mt-10 flex flex-wrap gap-3"
          >
            <motion.button
              onClick={() => document.getElementById("works")?.scrollIntoView({ behavior: "smooth" })}
              className={`${capsuleCta} gap-2 bg-[#DBFE02] px-6 md:px-7 font-semibold text-black hover:bg-[#b8d402] transition-colors`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              data-interactive="true"
            >
              {t("hero.viewWork")}
              <ArrowDown size={18} />
            </motion.button>
            <ResumeMenu variant="outline" />
          </motion.div>

          <dl className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-3 border-t border-white/10">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`flex sm:flex-col items-baseline sm:items-start gap-4 sm:gap-2 py-5 sm:pt-6 sm:pb-0 border-b sm:border-b-0 border-white/10 ${
                  n > 1 ? "sm:border-l sm:pl-6 md:pl-8" : ""
                }`}
              >
                <dt className="order-2 font-meta text-xs md:text-sm text-white/50 leading-snug">
                  {tl(`hero.stat${n}.label`)}
                </dt>
                <AnimatePresence mode="wait">
                  <motion.dd
                    key={`${lens}-v${n}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, delay: n * 0.05 }}
                    className="order-1 text-white text-3xl md:text-5xl tracking-tight whitespace-nowrap"
                    style={{ fontWeight: 700 }}
                  >
                    <CountUpMetric value={tl(`hero.stat${n}.value`)} />
                  </motion.dd>
                </AnimatePresence>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 双向滚动驱动 2D 字体丝带 + 4 幕 Sticky 2D 矢量滚动叙事剧场 */}
      <KineticMarquee />
      <ScrollNarrative />

      <div id="works">
        {/* Solutions in Practice — 3D Spotlight Cards */}
        <section className="px-6 md:px-12 lg:px-32 pt-12 md:pt-20 pb-12 md:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-white mb-4" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.05 }}>
                  <SpringText text={t("home.solutions")} />
                </h2>
                <p className="text-white/60 text-base md:text-lg max-w-xl">{t("home.solutionsDesc")}</p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7 lg:grid-cols-3">
              {order.map((id, index) => {
                const p = SOLUTION_PROJECTS[id];
                const planned = p.status === "planned";
                const isLivePoc = id === "careeredu";
                return (
                  <motion.div
                    key={id}
                    layout
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.08,
                      layout: { type: "spring", stiffness: 280, damping: 28 },
                    }}
                    className="h-full"
                  >
                    <SpotlightCard
                      onClick={() => onProjectClick(id)}
                      spotlightColor={
                        isLivePoc
                          ? "rgba(52, 211, 153, 0.2)"
                          : id === "vanta"
                            ? "rgba(56, 189, 248, 0.2)"
                            : "rgba(219, 254, 2, 0.18)"
                      }
                      className={`flex h-full min-w-0 cursor-pointer flex-col rounded-3xl border border-white/10 bg-zinc-950/90 p-4 transition-colors duration-300 hover:border-white/25 ${
                        planned ? "opacity-80 hover:opacity-100" : ""
                      }`}
                    >
                      <div className="relative mb-4 overflow-hidden rounded-2xl">
                        <ProjectCover
                          project={p}
                          overlay={false}
                          className="aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        {isLivePoc && (
                          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 font-meta text-[11px] font-semibold text-[#DBFE02] backdrop-blur-md border border-[#DBFE02]/40">
                            <span className="h-2 w-2 rounded-full bg-[#DBFE02] animate-pulse" />
                            LIVE POC
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col px-1">
                        <div className="mb-3 flex items-start justify-between gap-2">
                          <h3 className="text-xl text-white md:text-2xl" style={{ fontWeight: 700 }}>
                            {t(`project.${id}.title`)}
                          </h3>
                          <ArrowUpRight
                            size={18}
                            className="mt-1 shrink-0 text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DBFE02]"
                          />
                        </div>

                        <div className="mb-3 flex flex-wrap content-start items-start gap-2">
                          {t(`project.${id}.category`)
                            .split(" & ")
                            .map((tag) => (
                              <span
                                key={tag}
                                className={`inline-block rounded-xl px-3 py-1 text-xs font-medium ${p.tagClass}`}
                              >
                                {tag}
                              </span>
                            ))}
                        </div>

                        <p className="flex-1 text-sm leading-relaxed text-white/65 md:text-base">
                          {tl(`project.${id}.description`)}
                        </p>

                        {isLivePoc && (
                          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                            <a
                              href={CAREEREDU_SITE}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(event) => event.stopPropagation()}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#DBFE02] px-4 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-[#b8d402]"
                              data-interactive="true"
                            >
                              {language === "zh" ? "体验 Live PoC" : "Launch Live PoC"}
                              <ExternalLink size={13} />
                            </a>
                            <span className="font-meta text-[11px] text-emerald-300/90">
                              68 → 92 Match
                            </span>
                          </div>
                        )}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Design Foundations — Compact 4-Column Grid */}
        <section className="px-6 md:px-12 lg:px-32 pt-10 md:pt-16 pb-12 md:pb-20 border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-8 md:mb-10"
            >
              <h2 className="text-white mb-3 text-2xl md:text-4xl" style={{ fontWeight: 700, lineHeight: 1.1 }}>
                <SpringText text={t("home.foundations")} />
              </h2>
              <p className="text-white/55 text-sm md:text-base max-w-3xl">
                {language === "zh"
                  ? "跨学科原型与研究基础：在转向商业分析与 AI 产品前，通过软硬件交互与科研原型建立的以人为本拆解与验证能力。"
                  : "Interdisciplinary prototyping & research foundations built across hardware, HCI, and lab systems prior to pivoting into BA and AI products."}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FOUNDATIONS.map((f, index) => (
                <motion.div
                  key={f.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                >
                  <SpotlightCard
                    onClick={() => onProjectClick(f.id)}
                    tilt={false}
                    className="flex h-full cursor-pointer flex-col rounded-2xl border border-white/10 bg-zinc-950/80 p-3 transition-colors hover:border-white/25"
                  >
                    <div className="relative overflow-hidden bg-zinc-900 rounded-xl aspect-[16/10] mb-3">
                      <img
                        src={f.image}
                        alt={t(`project.${f.id}.title`)}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 mb-1.5 px-1">
                      <h3 className="text-white text-base font-semibold truncate">{t(`project.${f.id}.title`)}</h3>
                      <span className="font-meta text-xs text-white/45 shrink-0">{f.year}</span>
                    </div>
                    <p className="px-1 text-xs leading-relaxed text-white/55 line-clamp-3">
                      {t(`project.${f.id}.outcome`)}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>

            {/* Other Work — Collapsible Archive */}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setShowOtherWork((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/75 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                data-interactive="true"
                aria-expanded={showOtherWork}
              >
                <span>
                  {showOtherWork
                    ? language === "zh"
                      ? "收起其他原型与视觉存档"
                      : "Hide Prototyping & Visual Archive"
                    : language === "zh"
                      ? "展开其他原型与视觉存档 (2023–2024)"
                      : "View Prototyping & Visual Archive (2023–2024)"}
                </span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${showOtherWork ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence initial={false}>
                {showOtherWork && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6">
                      <div className="bg-zinc-900 rounded-2xl overflow-hidden mb-4">
                        <img
                          src={otherWorkImage1}
                          alt="Other Work - Part 1"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto object-cover"
                        />
                        <img
                          src={otherWorkImage2}
                          alt="Other Work - Part 2"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <h3 className="text-white text-lg md:text-2xl flex-1 min-w-0">
                          {t("project.otherwork.title")}
                        </h3>
                        <span className="font-meta text-xs md:text-sm text-white/50 flex-shrink-0">2023–2024</span>
                      </div>
                      <p className="text-white/60 text-sm md:text-base max-w-3xl">
                        {t("project.otherwork.description")}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>

      {/* About preview */}
      <section id="about" className="px-6 md:px-12 lg:px-32 py-12 md:py-20 bg-zinc-900/80 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 md:mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-white text-3xl md:text-4xl" style={{ fontWeight: 700 }}>
                <SpringText text={t("home.aboutMe")} />
              </h2>
            </motion.div>
            <motion.button
              onClick={onNavigateToAbout}
              className="text-[#DBFE02] hover:text-[#b8d402] transition-colors flex items-center gap-2 group text-base md:text-lg"
              whileHover={{ x: 5 }}
              data-interactive="true"
            >
              <span>{t("home.learnMore")}</span>
              <ArrowUpRight size={18} />
            </motion.button>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="space-y-4 text-white/70 text-base md:text-lg leading-relaxed"
          >
            <p>{t("home.aboutIntro")}</p>
            <p>{t("home.aboutIntro2")}</p>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 md:px-12 lg:px-32 py-12 md:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-white mb-6 md:mb-8 text-3xl md:text-4xl" style={{ fontWeight: 700 }}>
              <SpringText text={t("home.letsConnect")} />
            </h2>
          </motion.div>
          <p className="text-white/60 mb-6 md:mb-8 text-base md:text-lg">{t("home.contactDescription")}</p>
          <motion.button
            onClick={onNavigateToContact}
            className={`${capsuleCta} border-2 border-[#DBFE02] px-6 md:px-8 text-[#DBFE02] hover:bg-[#DBFE02] hover:text-black transition-all duration-300`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-interactive="true"
          >
            {t("home.getInTouch")}
          </motion.button>
        </div>
      </section>

      <ContactDialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen} />
    </motion.div>
  );
}
