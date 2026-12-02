import React, { useState } from 'react';
import { X } from 'lucide-react';
import { FEATURED_WORKS, FeaturedWork } from '../data/featuredWorks';

interface WorksMarqueeProps {
  works?: FeaturedWork[];
}

export const WorksMarquee: React.FC<WorksMarqueeProps> = ({
  works = FEATURED_WORKS,
}) => {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedWork, setSelectedWork] = useState<FeaturedWork | null>(null);

  const isPaused = hoveredKey !== null || selectedWork !== null;

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <>
      <section
        aria-label="精选作品图片"
        className="w-full overflow-x-clip pt-7 pb-3 sm:pt-8 sm:pb-4 md:pb-5"
      >
        <div
          className="eco-marquee-track"
          data-paused={isPaused ? 'true' : 'false'}
        >
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex === 1 ? true : undefined}
              className="flex items-end gap-2.5 sm:gap-3.5 md:gap-4 pr-2.5 sm:pr-3.5 md:pr-4 shrink-0"
            >
              {works.map((work) => {
                const itemKey = `${copyIndex}-${work.id}`;
                const isHovered = hoveredKey === itemKey;
                const hasFailed = failedImages[work.id];

                return (
                  <button
                    key={itemKey}
                    type="button"
                    tabIndex={copyIndex === 1 ? -1 : 0}
                    onMouseEnter={() => setHoveredKey(itemKey)}
                    onMouseLeave={() =>
                      setHoveredKey((prev) => (prev === itemKey ? null : prev))
                    }
                    onFocus={() => setHoveredKey(itemKey)}
                    onBlur={() =>
                      setHoveredKey((prev) => (prev === itemKey ? null : prev))
                    }
                    onClick={() => setSelectedWork(work)}
                    aria-label={`${work.title} (${work.category})`}
                    style={{
                      transitionTimingFunction:
                        'cubic-bezier(0.22, 1.28, 0.36, 1)',
                    }}
                    className={`group relative shrink-0 w-[62vw] sm:w-[38vw] md:w-[27vw] lg:w-[23.5vw] aspect-[16/10] bg-[#666666] overflow-hidden cursor-pointer border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black transition-transform duration-250 will-change-transform ${
                      isHovered ? '-translate-y-3.5' : 'translate-y-0'
                    }`}
                  >
                    {!hasFailed ? (
                      <img
                        src={work.imageUrl}
                        alt={work.title}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(work.id)}
                        className="w-full h-full object-cover block"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-start justify-end p-4 bg-gradient-to-br from-neutral-200 to-neutral-300 text-neutral-800 text-left">
                        <span className="text-xs font-medium tracking-tight">
                          {work.title}
                        </span>
                        <span className="text-[11px] text-neutral-600 mt-0.5">
                          {work.category} · {work.year}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedWork.title}
          onClick={() => setSelectedWork(null)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setSelectedWork(null);
            }
          }}
          className="fixed inset-0 z-50 bg-white/95 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8 md:p-12"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-600">
                <span className="font-medium text-black">
                  {selectedWork.title}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedWork.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedWork.year}</span>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedWork(null)}
                aria-label="Close preview"
                className="inline-flex items-center justify-center w-10 h-10 text-black hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="w-full aspect-[16/10] bg-neutral-100 overflow-hidden">
              {!failedImages[selectedWork.id] ? (
                <img
                  src={selectedWork.imageUrl}
                  alt={selectedWork.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-neutral-500">
                  {selectedWork.title}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
