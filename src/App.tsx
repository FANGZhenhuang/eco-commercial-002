/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar, PageRoute } from './components/Navbar';
import { LockedImage } from './components/LockedImage';
import { WorksMarquee } from './components/WorksMarquee';
import { ContactInfo } from './components/ContactInfo';
import { AboutHeroText, AboutTeamSection } from './components/AboutSection';
import { WorksSection } from './components/WorksSection';
import { WorkDetailPage } from './components/WorkDetailPage';
import { WorkProject } from './data/worksArchive';

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [exitingPage, setExitingPage] = useState<
    'contact' | 'about' | 'works' | null
  >(null);

  const [worksSelectedTag, setWorksSelectedTag] = useState<string>('all');
  const [selectedWork, setSelectedWork] = useState<WorkProject | null>(null);
  const [isDetailExiting, setIsDetailExiting] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const navTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const worksScrollYRef = useRef<number>(0);

  const clearNavTimer = () => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
  };

  const handleOpenProject = useCallback((project: WorkProject) => {
    clearNavTimer();
    worksScrollYRef.current = window.scrollY;
    setIsDetailExiting(false);
    setSelectedWork(project);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleBackFromDetail = useCallback(() => {
    if (!selectedWork || isDetailExiting) return;

    clearNavTimer();
    setIsDetailExiting(true);
    const restoreScrollY = worksScrollYRef.current;

    navTimerRef.current = window.setTimeout(() => {
      setSelectedWork(null);
      setIsDetailExiting(false);
      navTimerRef.current = null;

      window.requestAnimationFrame(() => {
        window.scrollTo({
          top: restoreScrollY,
          behavior: 'instant' as ScrollBehavior,
        });
      });
    }, 170);
  }, [selectedWork, isDetailExiting]);

  const handleNavigate = useCallback(
    (targetPage: PageRoute) => {
      // 若当前在作品详情子页，点击导航栏项时直接切换至目标页面
      if (selectedWork) {
        clearNavTimer();
        setIsDetailExiting(true);
        navTimerRef.current = window.setTimeout(() => {
          setSelectedWork(null);
          setIsDetailExiting(false);
          setActivePage(targetPage);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          navTimerRef.current = null;
        }, 170);
        return;
      }

      if (targetPage === activePage && exitingPage === null) {
        if (window.scrollY > 0) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      clearNavTimer();

      if (
        activePage === 'contact' ||
        activePage === 'about' ||
        activePage === 'works'
      ) {
        const currentExiting = activePage;
        const needsScrollReset = window.scrollY > 12;

        if (needsScrollReset) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        setExitingPage(currentExiting);
        navTimerRef.current = window.setTimeout(
          () => {
            if (window.scrollY > 0) {
              window.scrollTo({
                top: 0,
                behavior: 'instant' as ScrollBehavior,
              });
            }
            setActivePage(targetPage);
            setExitingPage(null);
            navTimerRef.current = null;
          },
          needsScrollReset ? 240 : 180,
        );
        return;
      }

      setExitingPage(null);
      setActivePage(targetPage);
    },
    [activePage, exitingPage, selectedWork],
  );

  const handleCopy = useCallback(async (value: string, label: string) => {
    let copied = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }

    setToastMessage(
      copied ? `${label}：${value}` : `请手动复制：${value}`,
    );

    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedWork) {
          handleBackFromDetail();
        } else if (activePage !== 'home') {
          handleNavigate('home');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePage, selectedWork, handleBackFromDetail, handleNavigate]);

  useEffect(() => {
    return () => {
      clearNavTimer();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const isStagePage =
    activePage === 'home' || activePage === 'contact' || activePage === 'about';
  const isHome = activePage === 'home';
  const isContact = activePage === 'contact';
  const isAbout = activePage === 'about';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full bg-white text-black flex flex-col justify-between overflow-x-clip">
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          isDetailView={selectedWork !== null}
          onBackFromDetail={handleBackFromDetail}
        />

        {selectedWork ? (
          <WorkDetailPage
            project={selectedWork}
            isExiting={isDetailExiting}
          />
        ) : isStagePage ? (
          <>
            <main className="flex-1 w-full flex flex-col">
              {/* 首屏核心舞台：Home（居中）、Contact（右）、About（左）共享同一个 eco Logo */}
              <section
                className={`w-full flex items-center justify-center px-6 sm:px-10 md:px-12 ${
                  isHome
                    ? 'min-h-[calc(100dvh-76px)] pt-6 pb-[calc(62vw*0.625+0.75rem)] sm:pt-10 sm:pb-[calc(38vw*0.625+1rem)] md:pt-12 md:pb-[calc(27vw*0.625+1.25rem)] lg:pb-[calc(23.5vw*0.625+1.25rem)]'
                    : 'min-h-[calc(100dvh-76px)] py-10 md:py-12'
                }`}
              >
                <div
                  className={`w-full max-w-[1320px] mx-auto flex flex-col md:flex-row ${
                    isAbout
                      ? 'items-center md:items-start justify-center md:justify-between gap-10 sm:gap-12 md:gap-12'
                      : isContact
                        ? 'items-center justify-center md:justify-between gap-10 sm:gap-12 md:gap-12'
                        : 'items-center justify-center'
                  }`}
                >
                  {isContact && (
                    <ContactInfo
                      isExiting={exitingPage === 'contact'}
                      onCopy={handleCopy}
                      className="order-2 md:order-1"
                    />
                  )}

                  <motion.button
                    layoutId="eco-studio-logo"
                    layout
                    type="button"
                    onClick={() => handleNavigate('home')}
                    onContextMenu={(e) => e.preventDefault()}
                    aria-label="eco studio homepage"
                    transition={{
                      layout: {
                        duration: 0.48,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    }}
                    className={`flex items-center justify-center bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-black shrink-0 ${
                      isContact
                        ? 'order-1 md:order-2 w-[60vw] sm:w-[46vw] md:w-[41vw] lg:w-[39vw] max-w-[560px]'
                        : isAbout
                          ? 'order-1 w-[60vw] sm:w-[46vw] md:w-[41vw] lg:w-[39vw] max-w-[560px]'
                          : 'order-1 w-[62vw] sm:w-[46vw] md:w-[39vw] lg:w-[36vw] max-w-[540px]'
                    }`}
                  >
                    <LockedImage
                      src="/assets/aistudio/homepagelogo_2851f74a.png"
                      alt="eco studio"
                      className="w-full"
                      imgClassName="w-full h-auto object-contain"
                    />
                  </motion.button>

                  {isAbout && (
                    <AboutHeroText
                      isExiting={exitingPage === 'about'}
                      className="order-2"
                    />
                  )}
                </div>
              </section>

              {/* About 页面下滑区域：团队成员（1 + 4） */}
              {isAbout && (
                <AboutTeamSection isExiting={exitingPage === 'about'} />
              )}
            </main>

            <AnimatePresence>
              {isHome && (
                <motion.div
                  key="home-marquee"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.34,
                      delay: 0.24,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  }}
                  exit={{
                    opacity: 0,
                    y: 16,
                    transition: {
                      duration: 0.18,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  }}
                  className="absolute bottom-0 left-0 right-0 z-10"
                >
                  <WorksMarquee />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <WorksSection
            isExiting={exitingPage === 'works'}
            selectedTag={worksSelectedTag}
            onSelectTag={setWorksSelectedTag}
            onOpenProject={handleOpenProject}
          />
        )}

        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 bg-black text-white px-4 py-2.5 text-xs sm:text-sm whitespace-nowrap shadow-sm"
            >
              <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
