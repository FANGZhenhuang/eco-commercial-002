import React, { useState } from 'react';
import { Users } from 'lucide-react';
import { motion } from 'motion/react';
import { TEAM_MEMBERS, TeamMember } from '../data/teamMembers';

interface AboutHeroTextProps {
  isExiting: boolean;
  className?: string;
}

export const AboutHeroText: React.FC<AboutHeroTextProps> = ({
  isExiting,
  className = '',
}) => {
  return (
    <motion.section
      aria-label="关于 eco"
      initial={{ opacity: 0, x: 20 }}
      animate={isExiting ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
      transition={
        isExiting
          ? { duration: 0.18, ease: [0.16, 1, 0.3, 1] }
          : { duration: 0.36, delay: 0.28, ease: [0.16, 1, 0.3, 1] }
      }
      className={`flex flex-col items-end text-right text-black max-w-[400px] sm:max-w-[430px] w-full md:w-auto shrink-0 ${className}`}
    >
      <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-black leading-[0.92] -mt-[2px]">
        关于eco
      </h1>

      <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-[17px] font-semibold leading-relaxed text-black text-right">
        eco工作室以跨学科为内核，实验与实践、艺术与落地双线并行，专注数字艺术、展览设计、体验与交互、装置与游戏等领域。我们与科研机构、美术馆、艺术节及品牌协作，将前沿艺术与科技转化为可体验的空间、视觉与交互叙事。
      </p>
    </motion.section>
  );
};

interface MemberCardProps {
  member: TeamMember;
  hasFailed: boolean;
  onError: (id: string) => void;
}

const MemberCard: React.FC<MemberCardProps> = ({
  member,
  hasFailed,
  onError,
}) => {
  return (
    <article className="flex flex-row items-start gap-4 sm:gap-6">
      <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-[144px] md:h-[144px] lg:w-[156px] lg:h-[156px] shrink-0 bg-[#666666] overflow-hidden">
        {!hasFailed ? (
          <img
            src={member.avatarUrl}
            alt={member.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => onError(member.id)}
            className="w-full h-full object-cover block"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-neutral-200 text-neutral-600 text-sm font-medium">
            {member.name}
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 pt-0.5 text-left">
        <h3 className="text-lg sm:text-xl md:text-[22px] font-bold tracking-tight text-black leading-snug">
          {member.name}
        </h3>
        <p className="mt-0.5 text-xs sm:text-sm md:text-[15px] font-semibold text-black leading-snug">
          {member.roles}
        </p>
        <p className="mt-2 text-xs sm:text-[13px] md:text-sm text-neutral-800 leading-relaxed">
          {member.bio}
        </p>
      </div>
    </article>
  );
};

interface AboutTeamSectionProps {
  isExiting: boolean;
}

export const AboutTeamSection: React.FC<AboutTeamSectionProps> = ({
  isExiting,
}) => {
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>(
    {},
  );

  const leadMember =
    TEAM_MEMBERS.find((member) => member.isLead) ?? TEAM_MEMBERS[0];
  const otherMembers = TEAM_MEMBERS.filter(
    (member) => member.id !== leadMember.id,
  );

  const handleAvatarError = (id: string) => {
    setFailedAvatars((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <motion.section
      aria-label="团队成员"
      initial={{ opacity: 0, y: 20 }}
      animate={isExiting ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
      transition={
        isExiting
          ? { duration: 0.16, ease: [0.16, 1, 0.3, 1] }
          : { duration: 0.4, delay: 0.32, ease: [0.16, 1, 0.3, 1] }
      }
      className="w-full px-6 sm:px-10 md:px-12 pb-20 sm:pb-24 md:pb-28 pt-6 sm:pt-10"
    >
      <div className="w-full max-w-[1320px] mx-auto">
        <div className="flex items-center gap-3 sm:gap-3.5 mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-[36px] font-bold tracking-tight text-black leading-none">
            团队成员
          </h2>
          <Users
            className="w-6 h-6 sm:w-8 sm:h-8 text-black shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
        </div>

        {/* 置顶成员（1 人单独位于上方，与下方双列左列垂直对齐） */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 mb-10 sm:mb-12 md:mb-14">
          <MemberCard
            member={leadMember}
            hasFailed={!!failedAvatars[leadMember.id]}
            onError={handleAvatarError}
          />
        </div>

        {/* 其余 4 名成员（双列两行排版） */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-10 sm:gap-y-12 md:gap-y-14">
          {otherMembers.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              hasFailed={!!failedAvatars[member.id]}
              onError={handleAvatarError}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};
