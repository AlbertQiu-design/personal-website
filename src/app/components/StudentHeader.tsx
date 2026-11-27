import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { LensDropdown } from './LensSwitch';

interface StudentHeaderProps {
  onLogoClick?: () => void;
  onNavigate?: (sectionId: string) => void;
  isHomePage?: boolean;
  currentPage?: 'splash' | 'home' | 'project' | 'about-me' | 'contact-page';
}

export function StudentHeader({ onLogoClick, onNavigate, isHomePage = false, currentPage }: StudentHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { language, setLanguage, t } = useLanguage();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const navItems = [
    { labelKey: 'nav.work', id: 'works' },
    { labelKey: 'nav.about', id: 'about' },
    { labelKey: 'nav.contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    }
    setIsMenuOpen(false);
  };

  const showNav = isHomePage || currentPage === 'project' || currentPage === 'about-me' || currentPage === 'contact-page';

  const handleLogoClick = () => {
    if (onLogoClick) {
      onLogoClick();
    }
  };

  useEffect(() => {
    if (currentPage === 'about-me') {
      setActiveSection('about');
      return;
    }
    if (currentPage === 'contact-page') {
      setActiveSection('contact');
      return;
    }
    if (currentPage === 'project') {
      setActiveSection('works');
      return;
    }
    if (currentPage !== 'home') {
      setActiveSection('');
      return;
    }

    const handleScroll = () => {
      const sections = ['works', 'about', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            return;
          }
        }
      }

      if (window.scrollY < 200) {
        setActiveSection('works');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-black/65 backdrop-blur-md border-b border-white/10"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          {/* 左侧：Logo */}
          <motion.button
            onClick={handleLogoClick}
            className="text-white text-3xl cursor-pointer bg-transparent border-0 p-0 font-bold tracking-wider"
            whileHover={{ scale: 1.04 }}
            data-interactive="true"
          >
            <span className="font-bold not-italic no-underline text-[24px] text-[#DBFE02]">
              {language === 'zh' ? '邱皓惟' : 'Albert Qiu'}
            </span>
          </motion.button>

          {/* 中间：导航菜单 */}
          {showNav && (
            <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
              <div className="flex items-center gap-1 overflow-hidden rounded-full border border-white/20 bg-white/5 p-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`relative rounded-full px-4 py-2 text-lg font-semibold transition-colors ${
                        isActive ? 'text-black' : 'text-white/60 hover:text-white/90'
                      }`}
                      data-interactive="true"
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-[#DBFE02]"
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{t(item.labelKey)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 右侧：视角切换 + 语言切换 */}
          {showNav && (
            <div className="hidden md:flex items-center gap-2.5">
              <LensDropdown />
              <motion.button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white/80 hover:text-white border border-white/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-interactive="true"
                aria-label="Toggle language"
              >
                <Globe size={18} />
                <span style={{ fontSize: '1rem' }}>
                  {language === 'en' ? '中' : 'EN'}
                </span>
              </motion.button>
            </div>
          )}

          {showNav && (
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-interactive="true"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>

        {showNav && isMenuOpen && (
          <motion.div
            className="md:hidden mt-6 space-y-4 max-h-[calc(100vh-6rem)] overflow-y-auto pb-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left text-lg px-4 py-2 rounded-full transition-all font-semibold ${
                  activeSection === item.id
                    ? 'text-black bg-[#DBFE02]'
                    : 'text-white/60 hover:text-white/90 hover:bg-white/10'
                }`}
                data-interactive="true"
              >
                {t(item.labelKey)}
              </button>
            ))}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <LensDropdown />
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-white/80"
                data-interactive="true"
                aria-label="Toggle language"
              >
                <Globe size={16} />
                {language === 'en' ? '中文' : 'English'}
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* 顶部滚动阅读进度激光条 */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#DBFE02] via-emerald-300 to-cyan-300"
        style={{ scaleX }}
      />
    </motion.header>
  );
}
