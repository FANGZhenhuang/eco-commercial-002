import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';

interface ContactInfoProps {
  isExiting: boolean;
  onCopy: (value: string, label: string) => void;
  className?: string;
}

export const ContactInfo: React.FC<ContactInfoProps> = ({
  isExiting,
  onCopy,
  className = '',
}) => {
  const phoneDisplay = '(+86)17606535251';
  const phoneHref = 'tel:+8617606535251';
  const emailDisplay = '2916082776@qq.com';
  const emailHref = 'mailto:2916082776@qq.com';

  return (
    <motion.section
      aria-label="与我们联系"
      initial={{ opacity: 0, x: -20 }}
      animate={
        isExiting
          ? { opacity: 0, x: -20 }
          : { opacity: 1, x: 0 }
      }
      transition={
        isExiting
          ? { duration: 0.18, ease: [0.16, 1, 0.3, 1] }
          : { duration: 0.36, delay: 0.28, ease: [0.16, 1, 0.3, 1] }
      }
      className={`flex flex-col items-start text-left text-black shrink-0 ${className}`}
    >
      <h1 className="text-2xl sm:text-3xl md:text-[34px] font-bold tracking-tight text-black leading-tight">
        与我们联系
      </h1>

      <p className="mt-2 sm:mt-2.5 text-lg sm:text-xl md:text-[22px] font-semibold text-black leading-snug">
        [肖先生]
      </p>

      <div className="mt-4 sm:mt-5 flex flex-col gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2.5 text-base sm:text-lg md:text-[20px] font-medium text-black">
          <Phone
            className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-black shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="shrink-0">电话：</span>
          <a
            href={phoneHref}
            onClick={() => onCopy(phoneDisplay, '电话已复制到剪贴板')}
            className="group relative inline-flex items-center min-h-[40px] sm:min-h-[36px] text-black tabular-nums whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            <span className="relative inline-block pb-0.5">
              <span>{phoneDisplay}</span>
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-black origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </span>
          </a>
        </div>

        <div className="flex items-center gap-2.5 text-base sm:text-lg md:text-[20px] font-medium text-black">
          <Mail
            className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-black shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="shrink-0">邮箱：</span>
          <a
            href={emailHref}
            onClick={() => onCopy(emailDisplay, '邮箱已复制到剪贴板')}
            className="group relative inline-flex items-center min-h-[40px] sm:min-h-[36px] text-black whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            <span className="relative inline-block pb-0.5">
              <span>{emailDisplay}</span>
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-black origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </span>
          </a>
        </div>
      </div>
    </motion.section>
  );
};
