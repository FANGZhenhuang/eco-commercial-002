import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { WorkMediaItem, WorkProject } from '../data/worksArchive';

interface WorkDetailPageProps {
  project: WorkProject;
  isExiting: boolean;
}

function isPresent(value?: string): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed !== '暂无';
}

function formatDelimitedList(value: string): string {
  return value
    .split(/[、,，]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .join(' | ');
}

type MediaBucket = 'landscape' | 'square' | 'portrait' | 'tall-scroll';

interface IndexedMediaItem extends WorkMediaItem {
  originalIndex: number;
  resolvedRatio: number;
  bucket: MediaBucket;
}

type LayoutRow =
  | { type: 'full'; item: IndexedMediaItem }
  | { type: 'pair'; items: [IndexedMediaItem, IndexedMediaItem] }
  | { type: 'centered-portrait'; item: IndexedMediaItem };

function classifyRatio(ratio: number, isVideo: boolean): MediaBucket {
  if (isVideo) {
    return ratio < 0.9 ? 'portrait' : 'landscape';
  }
  if (ratio < 0.45) return 'tall-scroll';
  if (ratio < 0.9) return 'portrait';
  if (ratio <= 1.12) return 'square';
  return 'landscape';
}

/**
 * 根据画幅比例智能编排详情媒体：
 * - 横幅（landscape）、超长竖版展板（tall-scroll）与横屏视频：通栏完整比例展示
 * - 连续竖版（portrait）或连续方形（square）：自动两两并列排成双列网格
 * - 单独夹在横幅之间的竖版图片/GIF：居中以适中宽度呈现，避免画面过长
 */
function buildAdaptiveGalleryRows(
  media: WorkMediaItem[],
  measuredRatios: Record<string, number>,
): LayoutRow[] {
  const indexed: IndexedMediaItem[] = media.map((item, idx) => {
    const resolvedRatio =
      measuredRatios[item.url] ?? item.aspectRatio ?? 1.5;
    const bucket = classifyRatio(resolvedRatio, item.kind === 'video');
    return {
      ...item,
      originalIndex: idx,
      resolvedRatio,
      bucket,
    };
  });

  const rows: LayoutRow[] = [];
  let i = 0;

  while (i < indexed.length) {
    const current = indexed[i];
    const next = indexed[i + 1];

    if (current.bucket === 'portrait' || current.bucket === 'square') {
      if (next && next.bucket === current.bucket) {
        rows.push({ type: 'pair', items: [current, next] });
        i += 2;
        continue;
      }

      if (current.bucket === 'portrait') {
        rows.push({ type: 'centered-portrait', item: current });
        i += 1;
        continue;
      }

      rows.push({ type: 'full', item: current });
      i += 1;
      continue;
    }

    rows.push({ type: 'full', item: current });
    i += 1;
  }

  return rows;
}

interface MediaRendererProps {
  item: IndexedMediaItem;
  projectTitle: string;
  isPaired?: boolean;
  onMeasuredRatio: (url: string, ratio: number) => void;
}

const MediaRenderer: React.FC<MediaRendererProps> = ({
  item,
  projectTitle,
  isPaired = false,
  onMeasuredRatio,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full aspect-[16/10] bg-neutral-100 flex items-center justify-center text-xs text-neutral-500 p-4">
        {projectTitle} · {item.originalIndex + 2}
      </div>
    );
  }

  if (item.kind === 'video') {
    return (
      <div className="w-full bg-black overflow-hidden">
        <video
          src={item.url}
          controls
          playsInline
          preload="metadata"
          onLoadedMetadata={(e) => {
            const video = e.currentTarget;
            if (video.videoWidth > 0 && video.videoHeight > 0) {
              onMeasuredRatio(
                item.url,
                video.videoWidth / video.videoHeight,
              );
            }
          }}
          onError={() => setHasError(true)}
          className="w-full h-auto block max-h-[85vh]"
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full bg-neutral-100 overflow-hidden ${
        isPaired
          ? item.bucket === 'square'
            ? 'aspect-square'
            : 'aspect-[3/4]'
          : ''
      }`}
    >
      <img
        src={item.url}
        alt={`${projectTitle} ${item.originalIndex + 2}`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          const img = e.currentTarget;
          if (img.naturalWidth > 0 && img.naturalHeight > 0) {
            onMeasuredRatio(
              item.url,
              img.naturalWidth / img.naturalHeight,
            );
          }
        }}
        onError={() => setHasError(true)}
        className={
          isPaired
            ? 'w-full h-full object-cover block'
            : 'w-full h-auto block'
        }
      />
    </div>
  );
};

export const WorkDetailPage: React.FC<WorkDetailPageProps> = ({
  project,
  isExiting,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [needsReadMore, setNeedsReadMore] = useState(false);
  const [heroError, setHeroError] = useState(false);
  const [measuredRatios, setMeasuredRatios] = useState<Record<string, number>>(
    {},
  );
  const summaryRef = useRef<HTMLParagraphElement | null>(null);

  const hasSummary = isPresent(project.summary);

  useEffect(() => {
    setIsExpanded(false);
    setHeroError(false);
    setMeasuredRatios({});
  }, [project.id]);

  // 检测简介是否超过 6 行（响应视口宽度变化）
  useEffect(() => {
    if (!hasSummary) {
      setNeedsReadMore(false);
      return;
    }

    const measureOverflow = () => {
      const el = summaryRef.current;
      if (!el) return;

      const computed = window.getComputedStyle(el);
      const lineHeight = parseFloat(computed.lineHeight);
      if (!lineHeight || Number.isNaN(lineHeight)) return;

      const maxSixLinesHeight = lineHeight * 6 + 2;
      setNeedsReadMore(el.scrollHeight > maxSixLinesHeight);
    };

    measureOverflow();

    const observer = new ResizeObserver(measureOverflow);
    if (summaryRef.current) {
      observer.observe(summaryRef.current);
    }
    window.addEventListener('resize', measureOverflow);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureOverflow);
    };
  }, [hasSummary, project.id, project.summary]);

  const handleMeasuredRatio = (url: string, ratio: number) => {
    setMeasuredRatios((prev) => {
      const existing = prev[url];
      if (existing !== undefined && Math.abs(existing - ratio) < 0.03) {
        return prev;
      }
      return { ...prev, [url]: ratio };
    });
  };

  const galleryRows = useMemo(
    () => buildAdaptiveGalleryRows(project.detailMedia, measuredRatios),
    [project.detailMedia, measuredRatios],
  );

  const metadataRows: Array<{
    label: string;
    value: string;
    tabular?: boolean;
  }> = [];

  if (project.rawTypes.length > 0) {
    metadataRows.push({
      label: 'PROGRAM',
      value: project.rawTypes.join(' | '),
    });
  }
  if (isPresent(project.date)) {
    metadataRows.push({
      label: 'DATE',
      value: project.date,
      tabular: true,
    });
  }
  if (isPresent(project.client)) {
    metadataRows.push({
      label: 'CLIENT',
      value: formatDelimitedList(project.client),
    });
  }
  if (isPresent(project.partners)) {
    metadataRows.push({
      label: 'COLLABORATORS',
      value: formatDelimitedList(project.partners),
    });
  }
  if (isPresent(project.techStack)) {
    metadataRows.push({
      label: 'MEDIA',
      value: formatDelimitedList(project.techStack),
    });
  }
  if (isPresent(project.honors)) {
    metadataRows.push({
      label: 'AWARD',
      value: formatDelimitedList(project.honors),
    });
  }

  const isTallHero =
    project.heroAspectRatio !== undefined && project.heroAspectRatio < 0.5;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={isExiting ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1 w-full bg-white pb-20 sm:pb-28"
    >
      {/* 1. 全屏横屏头图（放大至当前屏幕尺寸，呈现原图彩色） */}
      <motion.div
        layoutId={`work-hero-${project.id}`}
        transition={{
          layout: {
            duration: 0.48,
            ease: [0.16, 1, 0.3, 1],
          },
        }}
        className="w-full h-[54vh] min-h-[300px] sm:h-[calc(100dvh-76px)] md:h-[calc(100dvh-84px)] bg-[#666666] overflow-hidden"
      >
        {!heroError ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHeroError(true)}
            className={`w-full h-full object-cover ${
              isTallHero ? 'object-top' : 'object-center'
            } block`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-neutral-200 text-neutral-600 text-base sm:text-lg font-medium">
            {project.title}
          </div>
        )}
      </motion.div>

      {/* 2. 作品文字信息与自适应画幅排版详情区 */}
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        animate={isExiting ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
        transition={
          isExiting
            ? { duration: 0.16, ease: [0.16, 1, 0.3, 1] }
            : { duration: 0.36, delay: 0.18, ease: [0.16, 1, 0.3, 1] }
        }
        className="w-full max-w-[860px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 md:pt-16"
      >
        {/* 作品名称 */}
        <h1 className="text-2xl sm:text-3xl md:text-[34px] font-bold tracking-tight text-black leading-tight text-balance">
          {project.title}
        </h1>

        {/* 作品简介（超过 6 行时折叠并显示居中带下划线 Read More） */}
        {hasSummary && (
          <div className="mt-4 sm:mt-5">
            <p
              ref={summaryRef}
              className={`text-sm sm:text-[15px] md:text-base font-semibold text-black leading-[1.7] whitespace-pre-line ${
                !isExpanded && needsReadMore ? 'line-clamp-6' : ''
              }`}
            >
              {project.summary}
            </p>

            {needsReadMore && (
              <div className="mt-3 flex justify-center">
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  aria-expanded={isExpanded}
                  className="min-h-[36px] px-2 py-1 text-sm sm:text-base font-semibold text-black underline underline-offset-4 decoration-[1.5px] hover:opacity-60 transition-opacity bg-transparent border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  {isExpanded ? 'Show Less' : 'Read More'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* 元数据表格（严格按 PROGRAM / DATE / CLIENT / COLLABORATORS / MEDIA / AWARD 顺序，暂无项不渲染） */}
        {metadataRows.length > 0 && (
          <dl className="mt-8 sm:mt-10 border-t border-black/85">
            {metadataRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-2.5 sm:py-3 border-b border-black/85"
              >
                <dt className="sm:w-[155px] md:w-[175px] shrink-0 text-[11px] sm:text-xs font-semibold tracking-wide text-black uppercase">
                  {row.label}
                </dt>
                <dd
                  className={`flex-1 text-xs sm:text-[13px] md:text-sm font-medium text-black leading-relaxed ${
                    row.tabular ? 'tabular-nums' : ''
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* 项目详情媒体（依据各自真实画幅比例自适应排版：横幅/长展板通栏，竖版/方形双列配对，孤立竖版居中） */}
        {galleryRows.length > 0 && (
          <section
            aria-label="项目详情图集"
            className="mt-10 sm:mt-14 flex flex-col gap-5 sm:gap-6"
          >
            {galleryRows.map((row, rowIdx) => {
              if (row.type === 'pair') {
                return (
                  <div
                    key={`pair-${rowIdx}`}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 items-stretch"
                  >
                    <MediaRenderer
                      item={row.items[0]}
                      projectTitle={project.title}
                      isPaired
                      onMeasuredRatio={handleMeasuredRatio}
                    />
                    <MediaRenderer
                      item={row.items[1]}
                      projectTitle={project.title}
                      isPaired
                      onMeasuredRatio={handleMeasuredRatio}
                    />
                  </div>
                );
              }

              if (row.type === 'centered-portrait') {
                return (
                  <div
                    key={`portrait-${row.item.originalIndex}`}
                    className="w-full max-w-[480px] mx-auto"
                  >
                    <MediaRenderer
                      item={row.item}
                      projectTitle={project.title}
                      onMeasuredRatio={handleMeasuredRatio}
                    />
                  </div>
                );
              }

              return (
                <div key={`full-${row.item.originalIndex}`} className="w-full">
                  <MediaRenderer
                    item={row.item}
                    projectTitle={project.title}
                    onMeasuredRatio={handleMeasuredRatio}
                  />
                </div>
              );
            })}
          </section>
        )}

        {/* 外部跳转链接条 */}
        {project.links && project.links.length > 0 && (
          <section
            aria-label="相关链接"
            className="mt-12 sm:mt-16 border-t border-black/85"
          >
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-3.5 sm:py-4 border-b border-black/85 text-black transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                <span className="relative inline-block pb-0.5 text-sm sm:text-[15px] md:text-base font-medium leading-snug">
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-black origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </span>
                <ArrowUpRight
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0 text-black transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            ))}
          </section>
        )}
      </motion.article>
    </motion.main>
  );
};
