import { useState, useEffect, useCallback } from "react";
import { SimpleCursor } from "./components/SimpleCursor";
import { StudentHeader } from "./components/StudentHeader";
import { SplashScreen } from "./components/SplashScreen";
import { HomePage } from "./components/HomePage";
import { ProjectDetail } from "./components/ProjectDetail";
import { AboutMePage } from "./components/AboutMePage";
import { ContactPage } from "./components/ContactPage";
import { StudentFooter } from "./components/StudentFooter";
import { Toaster } from "./components/ui/sonner";
import { LanguageProvider } from "./components/LanguageContext";
import { AnimatePresence, motion } from "motion/react";
import { DocumentMeta } from "./components/DocumentMeta";
import {
  LensProvider,
  useLens,
  Lens,
  readLensFromUrl,
} from "./components/LensContext";

type PageKey = "home" | "project" | "about-me" | "contact-page";

interface RouteState {
  page: PageKey;
  projectId: string;
}

const VALID_PROJECTS = new Set([
  "mochi",
  "vanta",
  "careeredu",
  "neurodrive",
  "hui",
  "project3",
  "project4",
]);

function parseHashRoute(): RouteState {
  try {
    const rawHash = window.location.hash.replace(/^#/, "");
    const [rawPath = "/"] = rawHash.split("?");
    const path = rawPath.replace(/\/+$/, "") || "/";
    if (path === "/about") return { page: "about-me", projectId: "" };
    if (path === "/contact") return { page: "contact-page", projectId: "" };
    if (path.startsWith("/project/")) {
      const id = decodeURIComponent(path.slice("/project/".length));
      if (VALID_PROJECTS.has(id)) {
        return { page: "project", projectId: id };
      }
    }
  } catch {
    /* ignore */
  }
  return { page: "home", projectId: "" };
}

function buildHashUrl(route: RouteState, lens: Lens): string {
  let path = "/";
  if (route.page === "about-me") path = "/about";
  else if (route.page === "contact-page") path = "/contact";
  else if (route.page === "project" && route.projectId) {
    path = `/project/${encodeURIComponent(route.projectId)}`;
  }
  const params = new URLSearchParams();
  if (lens !== "all") params.set("lens", lens);
  const qs = params.toString();
  return `#${path}${qs ? `?${qs}` : ""}`;
}

// 同一会话内选过一次岗位后，刷新不再重复弹出开屏；想切换视角可直接点击顶栏菜单。
// 从主域名首次进入时保留开屏三岗位分流；从定制简历深链（?lens= 或单项目链接）进入时直接直达目标内容。
const SPLASH_KEY = "aq_splash_seen";
const hasSeenSplash = () => {
  try {
    return sessionStorage.getItem(SPLASH_KEY) === "1";
  } catch {
    return false;
  }
};
const markSplashSeen = () => {
  try {
    sessionStorage.setItem(SPLASH_KEY, "1");
  } catch {
    /* 隐私模式等情况下忽略 */
  }
};

function AppContent() {
  const initialRoute = parseHashRoute();
  const hasDeepLink =
    initialRoute.page !== "home" || readLensFromUrl() !== null;

  const [showSplash, setShowSplash] = useState(
    () => !hasDeepLink && !hasSeenSplash(),
  );
  const [currentPage, setCurrentPage] = useState<PageKey>(initialRoute.page);
  const [currentProject, setCurrentProject] = useState<string>(
    initialRoute.projectId,
  );
  const [pendingScroll, setPendingScroll] = useState<string>("");
  const { lens, setLens } = useLens();

  const pushRoute = useCallback(
    (next: RouteState, nextLens: Lens = lens) => {
      setCurrentPage(next.page);
      setCurrentProject(next.projectId);
      try {
        const nextHash = buildHashUrl(next, nextLens);
        if (window.location.hash !== nextHash) {
          window.history.pushState(
            null,
            "",
            `${window.location.pathname}${window.location.search}${nextHash}`,
          );
        }
      } catch {
        /* ignore */
      }
    },
    [lens],
  );

  // 监听浏览器前进 / 后退
  useEffect(() => {
    const syncFromLocation = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      setCurrentProject(next.projectId);
      const urlLens = readLensFromUrl();
      if (urlLens) {
        setLens(urlLens);
      }
      if (next.page !== "home" || urlLens) {
        setShowSplash(false);
      }
    };
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);
    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
    };
  }, [setLens]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, currentProject]);

  useEffect(() => {
    if (pendingScroll && currentPage === "home") {
      setTimeout(() => {
        const element = document.getElementById(pendingScroll);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
        setPendingScroll("");
      }, 100);
    }
  }, [pendingScroll, currentPage]);

  const handleProjectClick = (projectId: string) => {
    pushRoute({ page: "project", projectId });
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    markSplashSeen();
    pushRoute({ page: "home", projectId: "" });
    window.scrollTo(0, 0);
  };

  const handleEnterSite = (chosenLens: Lens) => {
    markSplashSeen();
    setShowSplash(false);
    setLens(chosenLens);
    pushRoute({ page: "home", projectId: "" }, chosenLens);
  };

  const handleNavigateToSection = (sectionId: string) => {
    if (sectionId === "about") {
      markSplashSeen();
      pushRoute({ page: "about-me", projectId: "" });
      return;
    }

    if (sectionId === "contact") {
      markSplashSeen();
      pushRoute({ page: "contact-page", projectId: "" });
      return;
    }

    if (currentPage === "home") {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setPendingScroll(sectionId);
      pushRoute({ page: "home", projectId: "" });
    }
  };

  const handleNavigateToAboutPage = () => {
    pushRoute({ page: "about-me", projectId: "" });
  };

  const handleNavigateToContactPage = () => {
    pushRoute({ page: "contact-page", projectId: "" });
  };

  return (
    <div className="min-h-screen bg-black">
      <SimpleCursor />
      <StudentHeader
        onLogoClick={handleBackToHome}
        onNavigate={handleNavigateToSection}
        isHomePage={
          currentPage === "home" || currentPage === "contact-page"
        }
        currentPage={currentPage}
      />

      <AnimatePresence mode="wait">
        {currentPage === "home" ? (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <HomePage
              onProjectClick={handleProjectClick}
              onNavigateToAbout={handleNavigateToAboutPage}
              onNavigateToContact={handleNavigateToContactPage}
            />
          </motion.div>
        ) : currentPage === "about-me" ? (
          <motion.div
            key="about-me"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <AboutMePage
              onNavigateToContact={handleNavigateToContactPage}
            />
          </motion.div>
        ) : currentPage === "contact-page" ? (
          <motion.div
            key="contact-page"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <ContactPage />
          </motion.div>
        ) : currentPage === "project" ? (
          <motion.div
            key={`project-${currentProject}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <ProjectDetail
              projectId={currentProject}
              onProjectClick={handleProjectClick}
              onLogoClick={handleBackToHome}
              onNavigate={handleNavigateToSection}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <StudentFooter onNavigate={handleNavigateToSection} />
      {showSplash && <SplashScreen onEnter={handleEnterSite} />}
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <LensProvider>
        <DocumentMeta />
        <AppContent />
      </LensProvider>
    </LanguageProvider>
  );
}
