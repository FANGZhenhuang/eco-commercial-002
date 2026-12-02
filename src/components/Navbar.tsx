import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LockedImage } from './LockedImage';

export type PageRoute = 'home' | 'works' | 'about' | 'contact';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  isDetailView?: boolean;
  onBackFromDetail?: () => void;
}

const NAV_ITEMS: Array<{
  id: Exclude<PageRoute, 'home'>;
  label: string;
  src: string;
}> = [
  {
    id: 'works',
    label: 'WORKS',
    src: '/assets/aistudio/navbar-works_8b4d1476.png',
  },
  {
    id: 'about',
    label: 'ABOUT',
    src: '/assets/aistudio/navbar-about_5879533a.png',
  },
  {
    id: 'contact',
    label: 'CONTACT',
    src: '/assets/aistudio/navbar-contact_1c416139.png',
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  isDetailView = false,
  onBackFromDetail,
}) => {
  const showTopLeftSlot = activePage === 'works' || isDetailView;

  return (
    <header className="sticky top-0 z-30 w-full bg-white/70 backdrop-blur-lg backdrop-saturate-150 transition-colors">
      <div
        className={`w-full max-w-[1360px] mx-auto px-5 pt-4 pb-2.5 sm:px-8 sm:pt-6 sm:pb-3 md:px-12 md:pt-7 md:pb-3 flex items-center ${
          showTopLeftSlot ? 'justify-between gap-4' : 'justify-end'
        }`}
      >
        {showTopLeftSlot && (
          <div className="flex items-center min-h-[44px] shrink-0">
            <AnimatePresence mode="wait" initial={false}>
              {isDetailView ? (
                <motion.button
                  key="detail-back-arrow"
                  type="button"
                  onClick={onBackFromDetail}
                  aria-label="返回上一页"
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center justify-start min-w-[44px] min-h-[44px] text-black hover:opacity-60 transition-opacity bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  <ArrowLeft className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.85} />
                </motion.button>
              ) : (
                <motion.button
                  key="navbar-eco-logo"
                  layoutId="eco-studio-logo"
                  layout
                  type="button"
                  onClick={() => onNavigate('home')}
                  onContextMenu={(e) => e.preventDefault()}
                  aria-label="eco studio homepage"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    layout: {
                      duration: 0.48,
                      ease: [0.16, 1, 0.3, 1],
                    },
                    opacity: { duration: 0.18 },
                  }}
                  className="w-[72px] sm:w-[88px] md:w-[100px] flex items-center justify-start bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-black shrink-0"
                >
                  <LockedImage
                    src="/assets/aistudio/homepagelogo_2851f74a.png"
                    alt="eco studio"
                    className="w-full"
                    imgClassName="w-full h-auto object-contain"
                  />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        )}

        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-5 sm:gap-9 md:gap-12 shrink-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                onContextMenu={(e) => e.preventDefault()}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className="group relative inline-flex flex-col items-center justify-center min-h-[44px] py-2 cursor-pointer bg-transparent border-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black whitespace-nowrap shrink-0"
              >
                <span className="relative inline-block pb-1.5">
                  <LockedImage
                    src={item.src}
                    alt={item.label}
                    imgClassName="h-[13px] sm:h-[15px] md:h-[17px] w-auto object-contain"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-black origin-left transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
