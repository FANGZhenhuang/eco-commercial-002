import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  WORK_TAG_ROWS,
  WORKS_ARCHIVE,
  WorkProject,
  filterAndSortWorks,
} from '../data/worksArchive';

interface WorksSectionProps {
  isExiting: boolean;
  selectedTag: string;
  onSelectTag: (tagId: string) => void;
  onOpenProject: (project: WorkProject) => void;
}

export const WorksSection: React.FC<WorksSectionProps> = ({
  isExiting,
  selectedTag,
  onSelectTag,
  onOpenProject,
}) => {
  const [hoveredWorkId, setHoveredWorkId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleWorks = useMemo(
    () => filterAndSortWorks(WORKS_ARCHIVE, selectedTag),
    [selectedTag],
  );

  const handleTagClick = (tagId: string) => {
    if (tagId === 'all') {
      onSelectTag('all');
      return;
    }
    onSelectTag(selectedTag === tagId ? 'all' : tagId);
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 14 }}
      animate={isExiting ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
      transition={
        isExiting
          ? { duration: 0.16, ease: [0.16, 1, 0.3, 1] }
          : { duration: 0.34, delay: 0.22, ease: [0.16, 1, 0.3, 1] }
      }
      className="flex-1 w-full px-5 sm:px-8 md:px-12 pt-2 sm:pt-5 md:pt-6 pb-20 sm:pb-24"
    >
      <div className="w-full max-w-[1360px] mx-auto">
        {/* 分类标签系统（移动端极致紧致排版，桌面端还原设计稿尺度） */}
        <section
          aria-label="作品分类筛选"
          className="flex flex-col gap-1 sm:gap-2 md:gap-3 mb-5 sm:mb-8 md:mb-12"
        >
          {WORK_TAG_ROWS.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 sm:gap-x-4 sm:gap-y-1.5 md:gap-x-5 md:gap-y-2"
            >
              {row.map((tag) => {
                const isActive = selectedTag === tag.id;
                const isDimmed = selectedTag !== 'all' && !isActive;

                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => handleTagClick(tag.id)}
                    aria-pressed={isActive}
                    className={`group inline-flex items-center gap-1 sm:gap-1.5 md:gap-2 min-h-[24px] sm:min-h-[30px] md:min-h-[34px] py-0.5 md:py-1 bg-transparent border-0 cursor-pointer text-left transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black whitespace-nowrap shrink-0 ${
                      isDimmed
                        ? 'opacity-45 hover:opacity-100'
                        : 'opacity-100'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full shrink-0 transition-transform duration-200 ${
                        isActive ? 'scale-115' : 'group-hover:scale-105'
                      }`}
                      style={{ backgroundColor: tag.color }}
                    />
                    <span className="relative inline-block pb-[1px] md:pb-0.5 text-[11.5px] sm:text-sm md:text-base leading-tight text-black font-normal">
                      <span className={isActive ? 'font-semibold' : ''}>
                        {tag.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 bottom-0 h-[1.25px] md:h-[1.5px] bg-black origin-left transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </section>

        {/* 作品网格（两列排版，支持悬停黑白转彩色与名称左侧箭头推出） */}
        <section aria-label="作品列表">
          {visibleWorks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-8 sm:gap-y-10 md:gap-y-12">
              {visibleWorks.map((work) => {
                const isHovered = hoveredWorkId === work.id;
                const hasFailed = !!failedImages[work.id];

                return (
                  <article key={work.id} className="w-full">
                    <button
                      type="button"
                      onClick={() => onOpenProject(work)}
                      onMouseEnter={() => setHoveredWorkId(work.id)}
                      onMouseLeave={() =>
                        setHoveredWorkId((prev) =>
                          prev === work.id ? null : prev,
                        )
                      }
                      onFocus={() => setHoveredWorkId(work.id)}
                      onBlur={() =>
                        setHoveredWorkId((prev) =>
                          prev === work.id ? null : prev,
                        )
                      }
                      aria-label={`${work.title} — 进入作品详情页`}
                      className="group w-full text-left bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-black block"
                    >
                      <motion.div
                        layoutId={`work-hero-${work.id}`}
                        transition={{
                          layout: {
                            duration: 0.48,
                            ease: [0.16, 1, 0.3, 1],
                          },
                        }}
                        className="w-full aspect-[16/10] bg-[#666666] overflow-hidden"
                      >
                        {!hasFailed ? (
                          <img
                            src={work.imageUrl}
                            alt={work.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() => handleImageError(work.id)}
                            className={`w-full h-full object-cover ${
                              work.heroAspectRatio !== undefined &&
                              work.heroAspectRatio < 0.5
                                ? 'object-top'
                                : 'object-center'
                            } block transition-[filter] duration-300 ease-out ${
                              isHovered
                                ? 'grayscale-0'
                                : 'grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0'
                            }`}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-start justify-end p-5 bg-gradient-to-br from-neutral-200 to-neutral-300 text-neutral-800">
                            <span className="text-base font-medium">
                              {work.title}
                            </span>
                            <span className="text-xs text-neutral-600 mt-1">
                              {work.rawTypes.join(' · ')}
                            </span>
                          </div>
                        )}
                      </motion.div>

                      <div className="mt-2 sm:mt-3 flex items-center min-h-[28px] sm:min-h-[32px]">
                        <motion.span
                          aria-hidden="true"
                          initial={false}
                          animate={{
                            width: isHovered ? 24 : 0,
                            marginRight: isHovered ? 8 : 0,
                            opacity: isHovered ? 1 : 0,
                          }}
                          transition={{
                            duration: 0.22,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="inline-flex items-center overflow-hidden shrink-0"
                        >
                          <motion.span
                            initial={false}
                            animate={{ x: isHovered ? 0 : -10 }}
                            transition={{
                              duration: 0.22,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="inline-flex items-center text-black"
                          >
                            <ArrowRight
                              className="w-4 h-4 sm:w-5 sm:h-5 md:w-[22px] md:h-[22px]"
                              strokeWidth={1.85}
                            />
                          </motion.span>
                        </motion.span>

                        <h2 className="text-lg sm:text-xl md:text-[24px] font-medium tracking-tight text-black leading-snug">
                          {work.title}
                        </h2>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="py-20 text-center text-neutral-500 text-sm sm:text-base">
              当前分类暂无作品，可点击其他标签或返回「全部-按时间排序」。
            </div>
          )}
        </section>
      </div>
    </motion.main>
  );
};
