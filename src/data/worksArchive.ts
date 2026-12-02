export type WorkTagGroup = 'all' | 'exhibition' | 'design' | 'art';

export interface WorkCategoryTag {
  id: string;
  label: string;
  color: string;
  group: WorkTagGroup;
  isParent?: boolean;
}

export type WorkMediaKind = 'image' | 'gif' | 'video';

export interface WorkMediaItem {
  url: string;
  kind: WorkMediaKind;
  /** 宽高比（width / height），用于智能排版 */
  aspectRatio?: number;
}

export interface WorkExternalLink {
  label: string;
  url: string;
}

export interface WorkProject {
  id: string;
  title: string;
  /** 原始项目类型标签（保留文档原始字段） */
  rawTypes: string[];
  /** 归一化后的筛选标签（用于标签系统匹配与归属大类） */
  tags: string[];
  /** 项目时间，格式 YYYY.MM 或 '暂无' */
  date: string;
  /** 客户/委托方 */
  client: string;
  /** 技术栈 */
  techStack: string;
  /** 荣誉 */
  honors: string;
  /** 合作方 */
  partners: string;
  /** 项目简介 */
  summary: string;
  /** 头图 URL（编号为 1 的文件） */
  imageUrl: string;
  /** 头图宽高比（用于超长竖版头图自动顶部对齐裁切） */
  heroAspectRatio?: number;
  /** 详情页下方媒体资源（图片 / GIF / 视频） */
  detailMedia: WorkMediaItem[];
  /** 详情页最下方外部跳转链接条 */
  links?: WorkExternalLink[];
}

const COS_WORKS_BASE =
  'https://eco-commercial-1401308004.cos.ap-guangzhou.myqcloud.com/Works';

function cosMedia(
  folder: string,
  file: string,
  aspectRatio?: number,
): WorkMediaItem {
  const ext = file.split('.').pop()?.toLowerCase() ?? '';
  const kind: WorkMediaKind =
    ext === 'mp4' || ext === 'mov'
      ? 'video'
      : ext === 'gif'
        ? 'gif'
        : 'image';
  return {
    url: `${COS_WORKS_BASE}/${folder}/${file}`,
    kind,
    aspectRatio,
  };
}

/**
 * 作品分类标签系统（共 4 行，严格对应设计稿）
 */
export const WORK_TAG_ROWS: WorkCategoryTag[][] = [
  [
    {
      id: 'all',
      label: '全部-按时间排序',
      color: '#5E5E5E',
      group: 'all',
      isParent: true,
    },
  ],
  [
    { id: '展出', label: '展出', color: '#CC0000', group: 'exhibition', isParent: true },
    { id: '艺术展览', label: '艺术展览', color: '#FA3E6B', group: 'exhibition' },
    { id: '活动策划', label: '活动策划', color: '#FF7396', group: 'exhibition' },
    { id: '展陈设计', label: '展陈设计', color: '#FA9EA4', group: 'exhibition' },
    { id: '舞台美术', label: '舞台美术', color: '#C4699E', group: 'exhibition' },
    { id: '光影秀', label: '光影秀', color: '#B93DF2', group: 'exhibition' },
  ],
  [
    { id: '设计', label: '设计', color: '#3CC6F8', group: 'design', isParent: true },
    { id: '视觉设计', label: '视觉设计', color: '#6595F7', group: 'design' },
    { id: '应用设计', label: '应用设计', color: '#27B9FA', group: 'design' },
    { id: '网页设计', label: '网页设计', color: '#7DFDC7', group: 'design' },
    { id: '书籍设计', label: '书籍设计', color: '#5CD68D', group: 'design' },
    { id: 'CG动画', label: 'CG动画', color: '#566FF6', group: 'design' },
    { id: '游戏设计', label: '游戏设计', color: '#6038F6', group: 'design' },
  ],
  [
    { id: '艺术', label: '艺术', color: '#FFD500', group: 'art', isParent: true },
    { id: '数字艺术', label: '数字艺术', color: '#F7F11B', group: 'art' },
    { id: '装置艺术', label: '装置艺术', color: '#C89B62', group: 'art' },
    { id: '实验艺术', label: '实验艺术', color: '#FFC966', group: 'art' },
  ],
];

/**
 * 同义类型归并映射（如：光影节 -> 光影秀、艺术装置 -> 装置艺术）
 */
const TAG_ALIASES: Record<string, string> = {
  光影节: '光影秀',
  艺术装置: '装置艺术',
};

function normalizeTags(rawTypes: string[]): string[] {
  return Array.from(
    new Set(rawTypes.map((type) => TAG_ALIASES[type] ?? type)),
  );
}

/**
 * 全部 32 个项目完整文字档案与腾讯云 COS 真实媒体资源
 */
export const WORKS_ARCHIVE: WorkProject[] = [
  {
    id: 'work-yuzhou-liming',
    title: '宇宙黎明',
    rawTypes: ['数字艺术'],
    tags: normalizeTags(['数字艺术']),
    date: '2024.06',
    client: '暂无',
    techStack: 'UE，Vibe Design',
    honors: '第十四届全国美术作品展览，首届中国数字艺术大展',
    partners: '暂无',
    summary:
      '在一切可能性的混沌之中，存在尚未存在，意义无可赋予。两条向着无数坐标方向延伸的线在某一瞬间相遇，一片光亮，宇宙黎明。自137亿年前奇点大爆炸宇宙诞生，漫漫星辰大海的每一次涌动都以亿年计时。物质以各种形态弥散在太空之中，熠熠氤氲。从点开始，相离相交相生，秩序与生命开始奏响序曲。',
    imageUrl: `${COS_WORKS_BASE}/yuzhou/1.jpg`,
    heroAspectRatio: 1.5,
    detailMedia: [
      cosMedia('yuzhou', '2.png', 1.78),
      cosMedia('yuzhou', '3.png', 1.5),
      cosMedia('yuzhou', '4.jpg', 1.5),
      cosMedia('yuzhou', '5.gif', 1.78),
      cosMedia('yuzhou', '6.gif', 1.78),
      cosMedia('yuzhou', '7.mp4', 1.78),
    ],
  },
  {
    id: 'work-lieguang-yuxiang',
    title: '列光喻象',
    rawTypes: ['装置艺术'],
    tags: normalizeTags(['装置艺术']),
    date: '2025.06',
    client: '暂无',
    techStack: '不锈钢、亚克力、电子元件、Unity',
    honors: '首届中国数字艺术大展，中国（杭州）艺术与科技国际双年展',
    partners: '中国科学院上海高等研究院',
    summary:
      '作品通过基于第五代同步辐射光源研发现状创作的科学艺术装置，对新一代光源的工作原理与应用前景展开构建，并创新性结合时间晶体”这一前沿研究成果，将科学假设转化为科幻图景，引领观众在多维度互动中探索光源及其未来应用。',
    imageUrl: `${COS_WORKS_BASE}/lieguangyuxiang/1.jpg`,
    heroAspectRatio: 1.33,
    detailMedia: [
      cosMedia('lieguangyuxiang', '2.jpg', 0.75),
      cosMedia('lieguangyuxiang', '3.jpg', 1.33),
      cosMedia('lieguangyuxiang', '4.JPG', 1.5),
      cosMedia('lieguangyuxiang', '5.JPG', 1.5),
      cosMedia('lieguangyuxiang', '6.jpg', 1.33),
      cosMedia('lieguangyuxiang', '7.JPG', 1.5),
      cosMedia('lieguangyuxiang', '8.jpg'),
      cosMedia('lieguangyuxiang', '9.png', 1.6),
    ],
  },
  {
    id: 'work-ai-uuv',
    title: '深海无人智能潜航器AI-UUV',
    rawTypes: ['装置艺术'],
    tags: normalizeTags(['装置艺术']),
    date: '2025.01',
    client: '暂无',
    techStack: 'CNC雕刻、UE、数字孪生、电子元件、机械臂',
    honors: '中国（杭州）艺术与科技国际双年展、大学望境——中国美术学院建设世界一流大学二十周年',
    partners: '中国科学院深海科学与工程研究所',
    summary:
      '本项目设计了一种集机动性、多功能性与广阔机动范围于一体的深海科学考察智能装备，能为深海科考提供坚实支撑。主要呈现的是基于深海自主机器人工作平台设计的多功能工作平台概念方案，旨在生动模拟未来深海科考工作场景，向大众充分展现深海科学的独特魅力，激发人们对深海探索的向往与热情。',
    imageUrl: `${COS_WORKS_BASE}/shenhaiwuren/1.png`,
    heroAspectRatio: 1.5,
    detailMedia: [
      cosMedia('shenhaiwuren', '2.jpg', 1.5),
      cosMedia('shenhaiwuren', '3.jpg', 1.5),
      cosMedia('shenhaiwuren', '4.jpg', 1.5),
      cosMedia('shenhaiwuren', '5.jpg', 1.5),
      cosMedia('shenhaiwuren', '6.jpg', 0.67),
    ],
  },
  {
    id: 'work-higgs-prison',
    title: '希格斯之囚',
    rawTypes: ['装置艺术'],
    tags: normalizeTags(['装置艺术']),
    date: '2024.04',
    client: '暂无',
    techStack: '不锈钢、亚克力、PLA、Web交互',
    honors: '大地之歌·2024美丽中国纪事、第十届深港城市\\建筑双城双年展',
    partners: '中国科学院上海高等研究院',
    summary:
      '作品依托希格斯玻色子研究及相关理论，构想了一种用于探索真空衰变原理的大型科学装置。通过分析现有对撞机形态推演了部署于近地轨道的大型强子对撞机核心反应区的未来形态。作品对前沿科学装置展开构想，借此展现科学研究者以严谨的探索直面宇宙的深邃奥秘，以非凡的智慧尝试触碰“毁灭”的边界，为人类理解自身在宇宙中的位置、乃至把握可能的未来命运照亮前行的方向。',
    imageUrl: `${COS_WORKS_BASE}/xigesi/1.jpg`,
    heroAspectRatio: 1.5,
    detailMedia: [
      cosMedia('xigesi', '2.jpg', 1.5),
      cosMedia('xigesi', '3.jpg', 0.75),
      cosMedia('xigesi', '4.jpg', 1.5),
      cosMedia('xigesi', '5.jpg', 1.5),
      cosMedia('xigesi', '6.jpeg', 1.78),
    ],
  },
  {
    id: 'work-space-poet',
    title: '太空诗人（衍象编码系列）',
    rawTypes: ['数字艺术'],
    tags: normalizeTags(['数字艺术']),
    date: '2026.05',
    client: '暂无',
    techStack: 'Vibe Design',
    honors:
      '第二届CCF人文智能大会艺术设计展、世界艺术与科技对话-智能与智识（数字时代的可持续发展与文化未来）、D20全球院长设计论坛“Go Vibe Designing!”设计展',
    partners: '阿里云设计中心',
    summary:
      '作品在算法艺术与Vibe Designing的新范式下，借助这一方法溯源中国传统宇宙观与天文学中的星官体系与古星图测绘，与中国现代天体物理研究的科学研究结合。通过生成式对抗网络、扩散模型及风格迁移算法，将星云光谱数据、古籍星图、诗词关键词等多模态数据信息，转化为动态粒子系统、信息可视化体验与沉浸式漫游等一系列科普艺术数字交互作品。',
    imageUrl: `${COS_WORKS_BASE}/taikongshiren/1.png`,
    heroAspectRatio: 1.78,
    detailMedia: [
      cosMedia('taikongshiren', '2.png', 1.77),
      cosMedia('taikongshiren', '3.png', 1.78),
      cosMedia('taikongshiren', '4.png', 1.78),
      cosMedia('taikongshiren', '5.png', 1.78),
      cosMedia('taikongshiren', '6.jpg', 2.0),
      cosMedia('taikongshiren', '7.png', 2.25),
    ],
  },
  {
    id: 'work-zhejiang-clean-map',
    title: '浙江省廉洁文化地图',
    rawTypes: ['视觉设计', '应用设计', '网页设计', '数字艺术'],
    tags: normalizeTags(['视觉设计', '应用设计', '网页设计', '数字艺术']),
    date: '2025.11',
    client: '浙江省教育厅',
    techStack: 'ComfyUI、AIGC、Ps、Ai、Web',
    honors: '暂无',
    partners: '暂无',
    summary:
      '本项目通过将地理信息与廉洁文化深度融合，构建一个既具传统美学韵味又富含时代精神的廉洁教育可视化平台,设计并制作“浙江省廉洁地图”。本项目不仅是对省内廉洁实践的罗列，更是通过艺术化手段和AI技术应用相结合，将生动的廉洁事件具象化为可感知的视觉符号，旨在弘扬清风正气，强化社会公众的廉洁意识。',
    imageUrl: `${COS_WORKS_BASE}/zhejiangsheng/1.png`,
    heroAspectRatio: 1.78,
    detailMedia: [
      cosMedia('zhejiangsheng', '2.png', 1.41),
      cosMedia('zhejiangsheng', '3.png', 1.41),
      cosMedia('zhejiangsheng', '4.png', 1.41),
      cosMedia('zhejiangsheng', '5.png', 1.78),
      cosMedia('zhejiangsheng', '6.png', 1.41),
    ],
  },
  {
    id: 'work-mars-concert',
    title: '华晨宇火星演唱会“虚境：现场”装置艺术展',
    rawTypes: ['装置艺术'],
    tags: normalizeTags(['装置艺术']),
    date: '2024.05',
    client: '华晨宇工作室、火星演唱会',
    techStack: '不锈钢、电子元件、泡沫雕刻、UE、数字孪生',
    honors: '暂无',
    partners: '暂无',
    summary:
      '项目以“火星家园”为灵感要素，永远的年轻力和永恒的新秩序为逻辑线索，落点于音画通感的联想，利用丰富的跨媒介材质，融合光学、材料科学和编码程控等技术手段，用多件（组）形态迥异、流光溢彩的艺术装置，集体奉献一场虚幻与现实之间的超感互联，来回应华晨宇的音乐理想。',
    imageUrl: `${COS_WORKS_BASE}/huachenyu/1.jpg`,
    heroAspectRatio: 0.75,
    detailMedia: [
      cosMedia('huachenyu', '2.png', 1.48),
      cosMedia('huachenyu', '3.jpg', 1.59),
      cosMedia('huachenyu', '4.jpg', 1.5),
      cosMedia('huachenyu', '5.png', 1.5),
      cosMedia('huachenyu', '6.png', 2.06),
      cosMedia('huachenyu', '7.jpg', 0.75),
      cosMedia('huachenyu', '8.jpg', 0.75),
      cosMedia('huachenyu', '9.jpg', 0.75),
      cosMedia('huachenyu', '10.jpg', 0.75),
      cosMedia('huachenyu', '11.jpg', 0.75),
      cosMedia('huachenyu', '12.jpg', 0.75),
      cosMedia('huachenyu', '13.jpg', 0.75),
    ],
  },
  {
    id: 'work-compass-manual',
    title: '一颗美育系列·指南针计划手册',
    rawTypes: ['书籍设计'],
    tags: normalizeTags(['书籍设计']),
    date: '2026.09',
    client: '苏州工业园区星湾学校',
    techStack: 'Adobe AI、ID',
    honors: '暂无',
    partners: '暂无',
    summary:
      '课程依托中国美术学院创新设计学院艺术与科技学科高地，聚焦"青少年艺术与科技美育课程"的设计研发与落地实践。以"格物致美，科技美"为理念，构建“艺术+N+技”的跨学科课程系，引导青少年在跨学科创作中培育审美素养与创新思维。同时推动搭建校地协同、小初高全阶段衔接的青少年美育实践平台，探索艺术与科技融合育人的新范式。',
    imageUrl: `${COS_WORKS_BASE}/yikemeiyu/1.png`,
    heroAspectRatio: 1.78,
    detailMedia: [
      cosMedia('yikemeiyu', '2.png', 1.77),
      cosMedia('yikemeiyu', '3.png', 1.77),
      cosMedia('yikemeiyu', '4.png', 1.78),
      cosMedia('yikemeiyu', '5.png', 1.78),
      cosMedia('yikemeiyu', '6.png', 1.78),
      cosMedia('yikemeiyu', '7.png', 1.78),
      cosMedia('yikemeiyu', '8.png', 1.78),
      cosMedia('yikemeiyu', '9.png', 1.78),
      cosMedia('yikemeiyu', '10.png', 1.78),
      cosMedia('yikemeiyu', '12.png', 1.78),
    ],
  },
  {
    id: 'work-cloud-not-exist',
    title: "云不存在 Why Cloud Don't Exist",
    rawTypes: ['装置艺术'],
    tags: normalizeTags(['装置艺术']),
    date: '暂无',
    client: '暂无',
    techStack: '暂无',
    honors: '暂无',
    partners: '暂无',
    summary: '暂无',
    imageUrl: `${COS_WORKS_BASE}/Cloud/1.png`,
    heroAspectRatio: 1.85,
    detailMedia: [
      cosMedia('Cloud', '2.png', 1.78),
      cosMedia('Cloud', '3.png', 1.0),
      cosMedia('Cloud', '4.png', 1.0),
      cosMedia('Cloud', '5.png', 1.0),
      cosMedia('Cloud', '6.png', 1.0),
    ],
  },
  {
    id: 'work-dust-remembers',
    title: '尘埃会记得 Sand Remember',
    rawTypes: ['实验艺术'],
    tags: normalizeTags(['实验艺术']),
    date: '暂无',
    client: '暂无',
    techStack: '暂无',
    honors: '暂无',
    partners: '暂无',
    summary: '暂无',
    imageUrl: `${COS_WORKS_BASE}/SandRemember/1.png`,
    heroAspectRatio: 1.67,
    detailMedia: [
      cosMedia('SandRemember', '2.png', 2.0),
      cosMedia('SandRemember', '3.png', 1.21),
      cosMedia('SandRemember', '4.png', 2.0),
    ],
  },
  {
    id: 'work-how-to-keep-you',
    title: '我用什么把你留住 What Can I Do to Keep You',
    rawTypes: ['实验艺术'],
    tags: normalizeTags(['实验艺术']),
    date: '暂无',
    client: '暂无',
    techStack: '暂无',
    honors: '暂无',
    partners: '暂无',
    summary: '暂无',
    imageUrl: `${COS_WORKS_BASE}/Keep/1.png`,
    heroAspectRatio: 1.23,
    detailMedia: [
      cosMedia('Keep', '2.png', 0.67),
      cosMedia('Keep', '3.png', 0.71),
    ],
  },
  {
    id: 'work-moderate-nature',
    title: '适度自然 Green-itself',
    rawTypes: ['装置艺术'],
    tags: normalizeTags(['装置艺术']),
    date: '暂无',
    client: '暂无',
    techStack: '暂无',
    honors: '暂无',
    partners: '暂无',
    summary: '暂无',
    imageUrl: `${COS_WORKS_BASE}/Green-itself/1.png`,
    heroAspectRatio: 1.67,
    detailMedia: [cosMedia('Green-itself', '2.png', 1.67)],
  },
  {
    id: 'work-caotai-a-play',
    title: '草台 A Play',
    rawTypes: ['实验艺术'],
    tags: normalizeTags(['实验艺术']),
    date: '暂无',
    client: '暂无',
    techStack: '暂无',
    honors: '暂无',
    partners: '暂无',
    summary: '暂无',
    imageUrl: `${COS_WORKS_BASE}/APlay/1.png`,
    heroAspectRatio: 1.67,
    detailMedia: [cosMedia('APlay', '2.png', 1.67)],
  },
  {
    id: 'work-rca-open-end',
    title: 'RCA OPEN END',
    rawTypes: ['网页设计', '视觉设计'],
    tags: normalizeTags(['网页设计', '视觉设计']),
    date: '暂无',
    client: '暂无',
    techStack: '暂无',
    honors: '暂无',
    partners: '暂无',
    summary: '暂无',
    imageUrl: `${COS_WORKS_BASE}/RCAOPENEND/1.png`,
    heroAspectRatio: 1.91,
    detailMedia: [
      cosMedia('RCAOPENEND', '2.png', 1.92),
      cosMedia('RCAOPENEND', '3.png', 1.77),
      cosMedia('RCAOPENEND', '4.png', 1.66),
      cosMedia('RCAOPENEND', '5.png', 1.64),
    ],
  },
  {
    id: 'work-masked-rainforest',
    title: 'Masked Rainforest',
    rawTypes: ['游戏设计'],
    tags: normalizeTags(['游戏设计']),
    date: '2025.11',
    client: '暂无',
    techStack: 'MAYA、UE5、Premiere',
    honors: 'Global Game Jam-2025',
    partners: '暂无',
    summary:
      '这是一款俯视角吸血鬼生存游戏，包含多种视角切换。玩家通过佩戴不同的动物面具获得独特的灵能能力，并需策略性地运用这些力量，在危机四伏的热带雨林中尽可能长久地生存下去。',
    imageUrl: `${COS_WORKS_BASE}/MaskedRainforest/1.png`,
    heroAspectRatio: 1.79,
    detailMedia: [
      cosMedia('MaskedRainforest', '2.png', 1.63),
      cosMedia('MaskedRainforest', '3.png', 1.81),
      cosMedia('MaskedRainforest', '4.png', 1.92),
    ],
  },
  {
    id: 'work-edge-of-grip',
    title: 'Edge of Grip',
    rawTypes: ['CG动画'],
    tags: normalizeTags(['CG动画']),
    date: '2026.09',
    client: '暂无',
    techStack: 'MAYA，UE5，Premiere',
    honors: '暂无',
    partners: '暂无',
    summary:
      '本项目搭建并验证了Maya到UE5的混合管线:在Maya中制作车辆动画(侧重重量转移、悬挂与漂移)，经Alembic缓存解绑定后导入UE5，再用 Lumen、Niagara与Sequencer 完成电影级车辆镜头，兼顾物理真实感与实时渲染效率。',
    imageUrl: `${COS_WORKS_BASE}/Edgeofgrip/1.png`,
    heroAspectRatio: 1.78,
    detailMedia: [
      cosMedia('Edgeofgrip', '2.png', 1.78),
      cosMedia('Edgeofgrip', '3.png', 1.78),
      cosMedia('Edgeofgrip', '4.png', 1.78),
    ],
  },
  {
    id: 'work-crowd-echo',
    title: '人潮回声',
    rawTypes: ['游戏设计'],
    tags: normalizeTags(['游戏设计']),
    date: '2026.01',
    client: '暂无',
    techStack: 'Blender，Codex，Claude，Premiere',
    honors: 'TapTap聚光灯Game Jam 2026年21天游戏创作挑战作品',
    partners: '暂无',
    summary:
      '《人潮回声》是一款3D人群动作游戏。你将扮演伪装成人类的外星人，招募路人、拆除建筑，争夺资源，运用每局随机抽取的能力突破围堵，将人群传送到UFO。小心，你过去的行动将化作影子队伍，成为下一轮的对手。',
    imageUrl: `${COS_WORKS_BASE}/renchao/1.png`,
    heroAspectRatio: 1.5,
    detailMedia: [
      cosMedia('renchao', '2.png', 1.84),
      cosMedia('renchao', '3.png', 1.49),
      cosMedia('renchao', '4.png', 1.49),
    ],
  },
  {
    id: 'work-the-robbery',
    title: 'The Robbery',
    rawTypes: ['CG动画'],
    tags: normalizeTags(['CG动画']),
    date: '2026.05',
    client: '暂无',
    techStack: 'MAYA，Premiere',
    honors: '暂无',
    partners: '暂无',
    summary:
      '该作品以迈克尔·克莱顿的《西部世界》中的主题对比，以动态、连续的长镜头开场，跟随一只鹰穿越外部景观，旨在迅速将观众沉浸于氛围感十足的场景中。作品聚焦于电影中自然与人工机械之间的潜在冲突，以此推动动画的节奏和基调。为了将这一抽象概念具象化为可识别的视觉美学，建立真实的环境布局和镜头构图，将克莱顿的科幻张力与传统西部动作完美融合。',
    imageUrl: `${COS_WORKS_BASE}/TheRobbery/1.png`,
    heroAspectRatio: 1.77,
    detailMedia: [
      cosMedia('TheRobbery', '2.png', 2.83),
      cosMedia('TheRobbery', '3.png', 2.23),
      cosMedia('TheRobbery', '4.png', 2.23),
    ],
  },
  {
    id: 'work-tank-karaoke',
    title: '油罐玩家艺术节——卡拉艺术OK',
    rawTypes: ['艺术展览', '活动策划', '舞台美术', '展陈设计', '光影节', '数字艺术'],
    tags: normalizeTags(['艺术展览', '活动策划', '舞台美术', '展陈设计', '光影节', '数字艺术']),
    date: '2025.10',
    client: '上海油罐艺术中心',
    techStack: 'Adobe AI，AR，Mapping，OBS Studio，Arena，TouchDesigner',
    honors: '暂无',
    partners: 'BOSE',
    summary:
      '今年十月，在上海油罐艺术中心玩家艺术节，将营业一家为期七天的KTV——\nKTV作为无论任何年代都火热的娱乐社交场所，在当代大众生活中不断渗透和更新。如今有这样一群人：结合艺术与生活，试图入侵一片空间生产出一些新奇的玩意儿。\n“Karaoke1号厅”公开招募艺术家成为员工，前台迎宾小姐，安保，服务员，店长经理，后勤保洁阿姨，“少爷”“公主”们...当你和任意一个员工对谈都可能开启一段奇妙的经历。无论你是钟情于经典金曲的品味之士，还是热衷潮流音乐的时尚达人，是期待一展歌喉的社交高手还是只想在旋律中放松身心的灵魂旅人；都可以在karaoke1号找到属于你的位置。\n还有更多流动惊喜等你发现...',
    imageUrl: `${COS_WORKS_BASE}/tank1/1.jpg`,
    heroAspectRatio: 1.78,
    detailMedia: [
      cosMedia('tank1', '2.jpg', 1.78),
      cosMedia('tank1', '3.jpg', 1.83),
      cosMedia('tank1', '4.jpg', 1.8),
      cosMedia('tank1', '5.jpg', 1.49),
      cosMedia('tank1', '6.jpg', 0.75),
      cosMedia('tank1', '7.jpg', 0.75),
      cosMedia('tank1', '8.jpg', 0.75),
      cosMedia('tank1', '9.jpg', 1.78),
      cosMedia('tank1', '10.jpg', 0.5),
    ],
    links: [
      {
        label: '油罐玩家艺术节2025｜油罐卡拉OK',
        url: 'https://mp.weixin.qq.com/s/JwP0FDS9_H7D4Sw2mUpQEA',
      },
    ],
  },
  {
    id: 'work-kartoke-tank-club',
    title: '油罐艺术不眠夜——kARToke TANK Club',
    rawTypes: ['艺术展览', '活动策划', '舞台美术', '展陈设计', '光影节', '数字艺术'],
    tags: normalizeTags(['艺术展览', '活动策划', '舞台美术', '展陈设计', '光影节', '数字艺术']),
    date: '2026.01',
    client: '上海油罐艺术中心',
    techStack: 'Adobe AI，AIGC，Mapping，OBS Studio，Arena，TouchDesigner',
    honors: '暂无',
    partners: '上海金普顿前滩酒店，BOSE',
    summary:
      'kARToke TANK Club是一项与AI共同创作的空间互动展览。\n项目旨在打破人们对虚拟与真实的固有认知，消解舞台与生活的二元边界，探讨数字时代下个体表达、集体狂欢与虚拟共生的深层关系。作品以儿童视角回归人类创造的“游戏本能”。\n12月31号，我们于上海油罐艺术中心U罐-KARToke TANK CLUB再现AI数字人导师—奇迹 & VOC-E & Zeeta，邀请大家一起享受k歌狂欢、音乐美食，犒劳2025的自己，共同迎接2026的钟声。\n项目围绕“15分钟定律”在当下的游戏化变型，传递对注意力经济的轻盈反思和时代性调侃，并将其延伸至短视频时代的大众狂欢语境———请注意：虚拟与现实的界限。',
    imageUrl: `${COS_WORKS_BASE}/tank2/1.jpg`,
    heroAspectRatio: 1.5,
    detailMedia: [
      cosMedia('tank2', '2.jpg', 1.5),
      cosMedia('tank2', '3.JPG', 1.5),
      cosMedia('tank2', '4.JPG', 1.5),
      cosMedia('tank2', '5.jpg', 1.5),
      cosMedia('tank2', '6.JPG', 1.5),
    ],
    links: [
      {
        label: '油罐艺术不眠夜2026｜油罐中的俱乐部',
        url: 'https://mp.weixin.qq.com/s/CZGG7iuduOafvEvVYSwqmg',
      },
    ],
  },
  {
    id: 'work-fishidex',
    title: 'Fishidex',
    rawTypes: ['应用设计'],
    tags: normalizeTags(['应用设计']),
    date: '2025.11',
    client: '暂无',
    techStack: 'AR，VR，Blender，Unity',
    honors: 'Spatial Joy 2025 Rokid全球AR&AI开发大赛铜奖',
    partners: '暂无',
    summary:
      'Fishidex是路亚钓爱好者的作钓记录平台。\n应用致力于将AR与路亚钓运动融合，使其为一种数字化、个性化的创新生活方式，让每一次抛竿收杆都成为有价值的情绪出口与文化表达。在这里，每一条鱼都值得被记录和炫耀！\n应用核心功能围绕路亚钓的完整体验设计：通过智能化的渔获记录与图鉴，珍藏每一条鱼的故事；同时，构建高黏性的社群空间，满足用户在钓后欣赏、分享、寻求文化认同的需求。\n不论是经验丰富，还是刚刚解锁路亚乐趣的用户，平台都能提供清晰、有趣的指引和交流空间。应用积极倡导绿色路亚精神，陪伴用户将这份热爱活成一种独特的生活哲学，让路亚不止于水边，更成为一种可以被珍藏、分享和持续探索的新空间体验。',
    imageUrl: `${COS_WORKS_BASE}/Fishidex/1.png`,
    heroAspectRatio: 1.78,
    detailMedia: [
      cosMedia('Fishidex', '2.png', 1.78),
      cosMedia('Fishidex', '3.png', 1.78),
      cosMedia('Fishidex', '4.png', 1.78),
      cosMedia('Fishidex', '5.png', 1.78),
      cosMedia('Fishidex', '6.png', 1.78),
      cosMedia('Fishidex', '7.png', 1.78),
      cosMedia('Fishidex', '8.png', 1.78),
    ],
  },
  {
    id: 'work-zhuantang-2',
    title: '转塘爱你2.0',
    rawTypes: ['艺术展览', '活动策划', '展陈设计'],
    tags: normalizeTags(['艺术展览', '活动策划', '展陈设计']),
    date: '2025.12',
    client: 'BAC社区，塘人街市',
    techStack: 'AIGC，OBS Studio，TouchDesigner，Adobe AI',
    honors: '暂无',
    partners: 'made美德',
    summary:
      '时隔四年，转塘再爱你。\n若说第一期的爱是投入池塘的一颗石子激越而悲壮,那么第二期便是要奋身跳入池塘并不断激起涟漪。我们试图将「爱」从一个瞬间的戏剧动作延伸为一段持续的、被包裹的实践。\n“转塘爱你2.0”试图追问：\n当爱走向公共的场域，它如何避免成为一种新的仪式?在意义的真空里，我们能否通过一次又一次具体的、微小的交换与互动，共同编织一种抵抗盘无的“现在进行时的意义”?当简化字抽去了“愛”之中的“心”，我们是否能在共同的行动与回响中，为它重新植入一颗集体的跳动的心脏 ?这一次，“爱你”不再是悲剧的起点或终点。这是场发生于此地、此时的实验——在塘人街市，留存在转塘“垃圾街”之上的社区。那条會充满烟火气与混乱生命力的街道虽已消逝，但生活并未离场。我们在此聚集，既非单纯的怀旧，也非浪漫的重建，而是以艺术行动追问：在这变迁之地上构建的社区，究竟是对已逝之物的慰藉，还是清醒的祭奠?\n我们在此跳入池塘，并期待“谁”的回应，能在我们共同的池中，激起涟漪。\n———————————————————————————————————\n转塘爱你2结束了，短短15天，29位艺术家，6场公共行动，几十万的浏览，无数的来访，共同构成了这场名为“转身跳入池塘再爱你”的集体实践。\n感谢所有参与的艺术家，感谢塘人街市、各位合作伙伴提供的实践场域，尤其感谢每一位走入现场的观众——你们的行动与反馈，让这次实验得以完整。\n行动虽暂歇，实验未终止。谨此致谢，并保持前行。',
    imageUrl: `${COS_WORKS_BASE}/LoveinZhuantang/1.png`,
    heroAspectRatio: 2.35,
    detailMedia: [
      cosMedia('LoveinZhuantang', '2.jpg', 1.33),
      cosMedia('LoveinZhuantang', '3.jpg', 1.33),
      cosMedia('LoveinZhuantang', '4.jpg', 1.33),
      cosMedia('LoveinZhuantang', '5.jpg', 1.33),
      cosMedia('LoveinZhuantang', '6.jpg', 1.33),
      cosMedia('LoveinZhuantang', '7.jpg', 1.33),
      cosMedia('LoveinZhuantang', '8.jpg', 1.33),
      cosMedia('LoveinZhuantang', '9.gif', 0.57),
      cosMedia('LoveinZhuantang', '10.jpg', 1.33),
      cosMedia('LoveinZhuantang', '12.jpg', 0.67),
      cosMedia('LoveinZhuantang', '13.jpg', 0.75),
      cosMedia('LoveinZhuantang', '14.jpg', 1.33),
    ],
    links: [
      {
        label: '转塘爱你2.0全回顾｜展览现场&公共活动',
        url: 'https://mp.weixin.qq.com/s/SEYWAZJ8u_xyn_rC2ammZQ',
      },
      {
        label: '「转塘天地书」奥马Omar｜转塘爱你2.0 公共活动单元',
        url: 'https://mp.weixin.qq.com/s/UTrUdlU-8NWSBlyp04V4fA',
      },
      {
        label: '「跳入」社交联谊圣诞特别活动｜转塘爱你2.0 公共活动单元',
        url: 'https://mp.weixin.qq.com/s/XkKuSbCnNXEbSCLwuxglyQ',
      },
      {
        label: '「百人投票」社交策略游戏｜转塘爱你2.0 公共活动单元',
        url: 'https://mp.weixin.qq.com/s/plXRZWj5sSXH0CoZx3pTDw',
      },
      {
        label: '弦乐、冷焰、走秀、篝火｜转塘爱你2.0 公共活动单元',
        url: 'https://mp.weixin.qq.com/s/g_oC_cW1--G30k5Djd5Iwg',
      },
      {
        label: '闭幕夜实验艺术剧场｜转塘爱你2.0 公共活动单元',
        url: 'https://mp.weixin.qq.com/s/K5OIysfdZtGoFXreurLryA',
      },
    ],
  },
  {
    id: 'work-object-assembly-line',
    title: '客体流水线',
    rawTypes: ['艺术展览', '活动策划', '展陈设计', '艺术装置'],
    tags: normalizeTags(['艺术展览', '活动策划', '展陈设计', '艺术装置']),
    date: '2025.11',
    client: '上海SYSTEM',
    techStack: '暂无',
    honors: '暂无',
    partners: 'made美德，Found Object',
    summary:
      'made美德 x Found Object，System四周年艺术装置现场。项目以缝纫机构建了现代性隐喻的「流水线」，即我们同时是驱动生产的主体，亦是最终被系统所编织的「客体」————“世界是肉身性的，而我们是其褶皱。”',
    imageUrl: `${COS_WORKS_BASE}/System/1.jpg`,
    heroAspectRatio: 1.5,
    detailMedia: [
      cosMedia('System', '2.jpg', 1.5),
      cosMedia('System', '3.jpg', 0.67),
      cosMedia('System', '4.jpg', 1.5),
      cosMedia('System', '5.jpg', 1.5),
      cosMedia('System', '6.jpg', 1.33),
      cosMedia('System', '7.jpg', 1.5),
    ],
    links: [
      {
        label: 'WE ARE THE SYSTEM四周年影像展&现场艺术装置',
        url: 'https://mp.weixin.qq.com/s/LF0peTB3WJ4_jPGnIOMuOw',
      },
    ],
  },
  {
    id: 'work-silver-night',
    title: '酉时有鬼 银夜降临',
    rawTypes: ['艺术展览', '活动策划'],
    tags: normalizeTags(['艺术展览', '活动策划']),
    date: '2025.10',
    client: 'BAC社区',
    techStack: 'Adobe AI，Adobe ID',
    honors: '暂无',
    partners: 'made美德',
    summary:
      'BAC社区 x made美德，特别活动策划。\n各位鬼友注意⚡️：10月31日晚，BAC艺术社区北广场——「酉时有鬼 银夜降临」特别活动！',
    imageUrl: `${COS_WORKS_BASE}/BAC/1.jpg`,
    heroAspectRatio: 1.34,
    detailMedia: [
      cosMedia('BAC', '2.png', 0.75),
      cosMedia('BAC', '3.jpg', 1.34),
      cosMedia('BAC', '4.jpg', 1.34),
      cosMedia('BAC', '5.png', 0.75),
      cosMedia('BAC', '6.png', 0.75),
      cosMedia('BAC', '7.jpeg', 0.75),
      cosMedia('BAC', '8.png', 0.75),
      cosMedia('BAC', '9.jpg', 0.75),
      cosMedia('BAC', '10.jpg', 1.34),
      cosMedia('BAC', '11.jpg', 1.34),
      cosMedia('BAC', '12.jpg', 0.75),
      cosMedia('BAC', '13.jpg', 0.75),
      cosMedia('BAC', '14.jpg', 1.34),
    ],
    links: [
      {
        label: 'Yoohoo～ghost酉时有鬼｜made.in BAC',
        url: 'https://mp.weixin.qq.com/s/bjLcix4wOJUVwASUnBO9YA',
      },
      {
        label: '活动预告｜10月31日 BAC社区「酉时有鬼 银夜降临」特别呈现',
        url: 'https://mp.weixin.qq.com/s/kWRPRI5uXmDxQOxZSEqpMw',
      },
    ],
  },
  {
    id: 'work-shiwuyiju',
    title: '示物以居',
    rawTypes: ['展陈设计', '书籍设计'],
    tags: normalizeTags(['展陈设计', '书籍设计']),
    date: '2023.01',
    client: '暂无',
    techStack: 'Adobe ID，Sketch Up，Lumion',
    honors: '暂无',
    partners: '暂无',
    summary:
      '展具是器具的一种，但与其它器具的最大区别在于展具并非直接展现自身的主体，而是通过有效和有趣地展现“他者”获得主体性。从介质上看，小到一颗钉，大到一座山，万物都可以成为展具，但从主体性看，大部分展具都是工具性的，即仅仅作为不相关或弱相关的展界面，而并非在“化被动为主动”的过程中，与被展示物在观念上相呼应的内容主体。究其本质，是“人”赋予了万物可“展”的功用，从人出发，我们将展具的边界定义为三个层次：“目见：人通介而以眼观之”；“物示：示物之主客、辨其原异”；“具变：具之型易”。三者中以“目见”为原点，从主体的观法变化和主客转化切入展具设计，进而展开“物示”中“展”与“被展”的辨证，以及“具变”中展具与人、事、物、场的相对关系。\n作品以三者的交互推导作为展具本体的扩延逻辑，进而引发多样性、连续性和无限性的设计推导，实践“由物及我，感同身受”的方法。',
    imageUrl: `${COS_WORKS_BASE}/shiwuyiju/1.png`,
    heroAspectRatio: 0.18,
    detailMedia: [cosMedia('shiwuyiju', '2.png', 0.18)],
  },
  {
    id: 'work-xuhuan-spectrum',
    title: '墟幻光谱',
    rawTypes: ['光影节', '数字艺术'],
    tags: normalizeTags(['光影节', '数字艺术']),
    date: '2024.12',
    client: '暂无',
    techStack: 'Adobe AE，AIGC，Blender，OBS Studio，TouchDesigner',
    honors: '参展2023深圳光影艺术节',
    partners: '暂无',
    summary:
      '《墟幻光谱》是发生在深圳光影艺术季中的一件视听作品，围绕“太阳系”这一主题，五组艺术作品犹如五个飞往不同星球的“探测器”，基于观澜古墟借助技术与科幻的方式向我们展现了“可见光”之外的“不可见”的虚幻世界。',
    imageUrl: `${COS_WORKS_BASE}/guanlanguxu/1.png`,
    heroAspectRatio: 2.06,
    detailMedia: [cosMedia('guanlanguxu', '2.mov', 1.78)],
  },
  {
    id: 'work-shared-memory-sz',
    title: '共同记忆-深圳',
    rawTypes: ['数字艺术', '光影节'],
    tags: normalizeTags(['数字艺术', '光影节']),
    date: '2024.07',
    client: '暂无',
    techStack: 'Adobe AE，AIGC，Comfy UI，Lora，Blender，OBS Studio，TouchDesigner',
    honors: '入选2024深圳光影艺术节',
    partners: '暂无',
    summary:
      '人们总对未来保有空虚，对过去抱有晕染。一个看似不起眼的事实：2024年12月31号一过，相较于2050年，我们离2000年已更为遥远。《共同记忆-深圳》是一项融合AI技术与算法转译数据的作品。为了使深圳海滨广场成为“共同回忆”，作品利用AI和算法构筑的“大脑”来模仿人类的回忆印象——通过处理记忆来形成新图像和后续变化的新组合。为了实现这一目标，作品将Lora模型与AI技术应用于深圳街景的档案，这些档案被用于生成新的共同记忆图像，而后通过自定义算法将数据与图像的各种变换对应，算法系统既能产生深圳的“共同记忆”，又能在其之上与数据、观众之间产生新的联系。《共同记忆-深圳》通过唤醒“深圳共同记忆”，与观众共同创新，并探索艺术与技术、建筑与机器之间的协同作用。',
    imageUrl: `${COS_WORKS_BASE}/shenzhen/1.png`,
    heroAspectRatio: 1.73,
    detailMedia: [cosMedia('shenzhen', '2.mp4', 1.78)],
  },
  {
    id: 'work-sun-july-7',
    title: '七月七号的太阳',
    rawTypes: ['装置艺术', '实验艺术'],
    tags: normalizeTags(['装置艺术', '实验艺术']),
    date: '2023.06',
    client: '暂无',
    techStack: 'Arduino，TouchDesigner，Adobe Pr',
    honors: '暂无',
    partners: '暂无',
    summary:
      '当我们去初步认识自然时， 我们意识到除去第一次抱有目的看待它， 其实大部分的自然行为会联系到情绪上， 想一想我们为何会行走在大地上， 而不是瘫做一团， 抱着现有的电子产品，在自然里撒泼， 这无疑是我们对情绪的需求。 我们将情绪带入自然时， 旁观者见到的也即是带有情绪的自然。 在人类世初步开始之时， 我们所见的是更接近的温情， 而现在多是情绪后的宣泄。\n为此， 我们将从人类世开始， 通过对个体的认知到工具技术的介入， 探索其与自然对立统一的一面， 即自然与工具形式之上的情绪。 我们将植物与太阳之间的联系放大， 通过人工的手段构建起一处属于自然的场所， 再次演绎出现代社会下的温情画面， 试图唤醒人与自然之间的情绪链接。\n作品以太阳能为能源驱动， Arduino 编程控制气泵始停， 依照太阳光度强弱以及时间变化开始或暂停充气， 致使气球臌胀或瘪。 通过新能源和新媒介展示人与自然、 绿植之间的呼吸和相互作用。',
    imageUrl: `${COS_WORKS_BASE}/TheSUN/1.jpg`,
    heroAspectRatio: 1.5,
    detailMedia: [
      cosMedia('TheSUN', '2.jpg', 1.45),
      cosMedia('TheSUN', '3.jpg', 1.78),
      cosMedia('TheSUN', '4.jpg', 1.5),
      cosMedia('TheSUN', '6.jpg', 2.23),
    ],
  },
  {
    id: 'work-she-unbinds',
    title: 'She-Unbinds Official Website',
    rawTypes: ['网页设计', '视觉设计'],
    tags: normalizeTags(['网页设计', '视觉设计']),
    date: '2025.07',
    client: 'SheUnbinds｜姝然新身亚洲慈善基金',
    techStack: 'Figma，HTML',
    honors: '暂无',
    partners: '暂无',
    summary:
      '本项目为「SheUnbinds｜姝然新身亚洲慈善基金」提供品牌视觉识别系统设计，以及官方网站的全栈式设计和搭建。「SheUnbinds｜姝然新身亚洲慈善基金」是一个非营利组织，致力于关注隐形现实——先天性女性生殖道畸形（CAFRT）患者所面临的系统性忽视问题，其中涵盖影响全球近百万女性的MRKH综合征（阴道与子宫先天性缺失或发育不全）。秉持这一使命，我们融合医疗创新与社会支持，陪伴女性经历私密身体的重建与全面疗愈——培育其完整性、自主权与生命满足感。通过打破围绕这些病症的医疗、社会与文化禁忌，我们致力于确保平等获取医疗资源的权利，并捍卫身体自主权、性尊严与性愉悦作为基本人权。',
    imageUrl: `${COS_WORKS_BASE}/SheUnbinds/1.png`,
    heroAspectRatio: 2.25,
    detailMedia: [],
    links: [
      {
        label: 'She-Unbinds Official Website',
        url: 'https://she-unbinds.org',
      },
    ],
  },
  {
    id: 'work-flea-market-001',
    title: 'Flea-Market-001 Official Website',
    rawTypes: ['网页设计', '视觉设计'],
    tags: normalizeTags(['网页设计', '视觉设计']),
    date: '2026.05',
    client: '暂无',
    techStack: 'Figma，WebGL，HTML',
    honors: '暂无',
    partners: '暂无',
    summary:
      'Flea-Market-001是由策展人茅婧雯和艺术家方圳煌于2026起逐步构建的艺术生态平台，致力于“收纳”多样的艺术创造者及其创作路径，并实时产出和更新以空间项目、艺术创作、媒介实验、文本与出版实践为主的档案。Flea-Market-001关注过程性的艺术创作价值，批判结果化、工具化的导向以及劳动和媒介异化。',
    imageUrl: `${COS_WORKS_BASE}/FleaMarket/1.png`,
    heroAspectRatio: 1.78,
    detailMedia: [cosMedia('FleaMarket', '2.mov', 1.78)],
    links: [
      {
        label: 'Flea-Market-001 Official Website',
        url: 'https://flea-market-001.com',
      },
    ],
  },
  {
    id: 'work-third-nature-tree',
    title: 'The Third Nature: Tree of Life',
    rawTypes: ['装置艺术'],
    tags: normalizeTags(['装置艺术']),
    date: '2026.12',
    client: '美科乐（Mycolla）',
    techStack: 'AIGC，Rhino',
    honors: '暂无',
    partners: '暂无',
    summary:
      '「第三自然：生命树」是一件以菌丝体生物制造为线索展开的空间装置作品。作品以美科乐对菌丝体材料的研发与应用为背景，尝试将原本发生于培养基质、实验环境与生产流程中的生命转化，转译为一种可进入、可观看、可触摸并可使用的空间经验。',
    imageUrl: `${COS_WORKS_BASE}/TreeofLife/1.png`,
    heroAspectRatio: 1.78,
    detailMedia: [
      cosMedia('TreeofLife', '2.png', 1.78),
      cosMedia('TreeofLife', '3.png', 1.78),
      cosMedia('TreeofLife', '4.png', 1.78),
      cosMedia('TreeofLife', '5.png', 1.78),
      cosMedia('TreeofLife', '6.png', 1.78),
      cosMedia('TreeofLife', '7.png', 1.78),
      cosMedia('TreeofLife', '8.png', 1.78),
      cosMedia('TreeofLife', '9.png', 1.78),
    ],
  },
  {
    id: 'work-autumn-leaf-festival',
    title: '“一叶织秋”秋叶艺术节',
    rawTypes: ['活动策划', '视觉设计'],
    tags: normalizeTags(['活动策划', '视觉设计']),
    date: '2024.11',
    client: '中国绿发集团',
    techStack: 'Adobe AI，Adobe ID',
    honors: '暂无',
    partners: '暂无',
    summary:
      '五彩斑斓的山峦林海是专属九寨的秋日浪漫“一叶织秋”美丽行动是秋叶筑造的精神行旅当二者相逢，会创造出什么样的独特体验？10月30日，从氤氲江南到山谷奇境横跨2670公里的“一叶织秋”秋叶艺术节，在九寨华美胜地绚烂绽放。收集多彩秋色凝汇一场自然与艺术的浪漫对话，展现华美胜地文化艺术之美共绘“美丽中国”画卷。',
    imageUrl: `${COS_WORKS_BASE}/fengye/1.png`,
    heroAspectRatio: 1.6,
    detailMedia: [
      cosMedia('fengye', '2.png', 1.6),
      cosMedia('fengye', '3.png', 1.6),
    ],
  },
];

const KNOWN_CATEGORY_IDS = new Set(
  WORK_TAG_ROWS.flat()
    .filter((tag) => tag.id !== 'all')
    .map((tag) => tag.id),
);

function parseSortTimestamp(dateStr: string): number | null {
  const match = /^(\d{4})\.(\d{2})$/.exec(dateStr.trim());
  if (!match) return null;
  return Number(match[1]) * 100 + Number(match[2]);
}

function isCategorizedProject(project: WorkProject): boolean {
  return project.tags.some((tag) => KNOWN_CATEGORY_IDS.has(tag));
}

export function filterAndSortWorks(
  works: WorkProject[],
  selectedTagId: string,
): WorkProject[] {
  // 排序规则：有明确时间的项目按时间倒序；时间暂无的置于后方；无法归入现有分类的项目置于最后
  const sorted = [...works].sort((a, b) => {
    const catA = isCategorizedProject(a);
    const catB = isCategorizedProject(b);
    if (catA !== catB) {
      return catA ? -1 : 1;
    }

    const timeA = parseSortTimestamp(a.date);
    const timeB = parseSortTimestamp(b.date);

    if (timeA !== null && timeB !== null) {
      return timeB - timeA;
    }
    if (timeA !== null) return -1;
    if (timeB !== null) return 1;
    return 0;
  });

  if (selectedTagId === 'all') {
    return sorted;
  }

  const allTags = WORK_TAG_ROWS.flat();
  const activeTag = allTags.find((tag) => tag.id === selectedTagId);

  // 点击大类标签（展出 / 设计 / 艺术）时，匹配任一属于该领域的项目（支持跨多领域）
  if (activeTag?.isParent) {
    const groupTagIds = new Set(
      allTags
        .filter((tag) => tag.group === activeTag.group)
        .map((tag) => tag.id),
    );
    return sorted.filter((work) =>
      work.tags.some((tag) => groupTagIds.has(tag)),
    );
  }

  return sorted.filter((work) => work.tags.includes(selectedTagId));
}
