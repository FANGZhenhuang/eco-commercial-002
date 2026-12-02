export interface TeamMember {
  id: string;
  name: string;
  roles: string;
  bio: string;
  avatarUrl: string;
  isLead?: boolean;
}

/**
 * 团队成员列表（共 5 名：1 名置顶成员 + 4 名常规成员）
 * 将来可直接将 avatarUrl 替换为你们自己的头像图片 URL。
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'member-01',
    name: '肖 泽乾',
    roles: '项目策划 | AIGC',
    bio: '此人很神秘。',
    avatarUrl: 'https://eco-commercial-1401308004.cos.ap-guangzhou.myqcloud.com/Profiles/xiao.png',
    isLead: true,
  },
  {
    id: 'member-02',
    name: '陈 甲东',
    roles: '当代艺术｜体验设计｜实验影像',
    bio: '毕业于中国美术学院艺术与科技专业，现就读英国皇家艺术学院信息体验设计硕士。创作涉及当代艺术、AIGC影像与体验设计，持续关注青年、社区文化及参与式公共体验。',
    avatarUrl: 'https://eco-commercial-1401308004.cos.ap-guangzhou.myqcloud.com/Profiles/xi.png',
  },
  {
    id: 'member-03',
    name: '方 圳煌',
    roles: '创意策划 | 展示设计 | 视觉设计',
    bio: '本科毕业于中国美术学院创新设计学院艺术与科技。2025年起从事策展及策展执行、活动策划、新媒体艺术创作等。长期与上海油罐艺术中心、BAC社区等美术馆和艺术社区合作。',
    avatarUrl: 'https://eco-commercial-1401308004.cos.ap-guangzhou.myqcloud.com/Profiles/fang.png',
  },
  {
    id: 'member-04',
    name: '黄 冠',
    roles: '3D动画｜游戏动作｜动捕渲染',
    bio: '研究生毕业于提赛德大学（英国）3D动画专业。主要研究Maya 关键帧动画、角色绑定、动捕清理与UE5实时渲染全流程；独立完成跨软件三维短片的全流程制作。',
    avatarUrl: 'https://eco-commercial-1401308004.cos.ap-guangzhou.myqcloud.com/Profiles/huang.png',
  },
  {
    id: 'member-05',
    name: '朱 震岳',
    roles: '数字艺术｜装置艺术｜交互设计',
    bio: '本科毕业于中国美术学院创新设计学院工业设计。现于本院攻读艺术与科技硕士学位。主要研究方向为科学艺术装置设计，科学艺术展演策划以及科普策略研究。',
    avatarUrl: 'https://eco-commercial-1401308004.cos.ap-guangzhou.myqcloud.com/Profiles/zhu.png',
  },
];
