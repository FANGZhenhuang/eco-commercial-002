import React from 'react';

interface LockedImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

/**
 * 锁定图片组件：禁止拖拽、右键保存、选中和长按呼出菜单，
 * 并在图片上方叠加透明防交互遮罩层。
 */
export const LockedImage: React.FC<LockedImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
}) => {
  const preventEvent = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  return (
    <span
      className={`relative inline-block select-none locked-asset ${className}`}
      onContextMenu={preventEvent}
      onDragStart={preventEvent}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        onContextMenu={preventEvent}
        onDragStart={preventEvent}
        referrerPolicy="no-referrer"
        className={`block pointer-events-none select-none locked-asset ${imgClassName}`}
      />
      <span
        aria-hidden="true"
        onContextMenu={preventEvent}
        onDragStart={preventEvent}
        className="absolute inset-0 z-10 bg-transparent select-none locked-asset"
      />
    </span>
  );
};
