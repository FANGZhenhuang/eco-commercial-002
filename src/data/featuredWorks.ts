export interface FeaturedWork {
  id: string;
  title: string;
  category: string;
  year: string;
  imageUrl: string;
}

const COS_WORKS_BASE =
  'https://eco-commercial-1401308004.cos.ap-guangzhou.myqcloud.com/Works';

/**
 * 首页底部精选滚动作品（共 9 张，按指定顺序使用对应项目头图）
 */
export const FEATURED_WORKS: FeaturedWork[] = [
  {
    id: 'featured-01',
    title: '油罐艺术不眠夜——kARToke TANK Club',
    category: '艺术展览 · 数字艺术',
    year: '2026',
    imageUrl: `${COS_WORKS_BASE}/tank2/1.jpg`,
  },
  {
    id: 'featured-02',
    title: '转塘爱你2.0',
    category: '艺术展览 · 活动策划',
    year: '2025',
    imageUrl: `${COS_WORKS_BASE}/LoveinZhuantang/1.png`,
  },
  {
    id: 'featured-03',
    title: '油罐玩家艺术节——卡拉艺术OK',
    category: '艺术展览 · 舞台美术',
    year: '2025',
    imageUrl: `${COS_WORKS_BASE}/tank1/1.jpg`,
  },
  {
    id: 'featured-04',
    title: '酉时有鬼 银夜降临',
    category: '艺术展览 · 活动策划',
    year: '2025',
    imageUrl: `${COS_WORKS_BASE}/BAC/1.jpg`,
  },
  {
    id: 'featured-05',
    title: '华晨宇火星演唱会“虚境：现场”装置艺术展',
    category: '装置艺术',
    year: '2024',
    imageUrl: `${COS_WORKS_BASE}/huachenyu/1.jpg`,
  },
  {
    id: 'featured-06',
    title: 'RCA OPEN END',
    category: '网页设计 · 视觉设计',
    year: 'eco',
    imageUrl: `${COS_WORKS_BASE}/RCAOPENEND/1.png`,
  },
  {
    id: 'featured-07',
    title: 'The Third Nature: Tree of Life',
    category: '装置艺术',
    year: '2026',
    imageUrl: `${COS_WORKS_BASE}/TreeofLife/1.png`,
  },
  {
    id: 'featured-08',
    title: '墟幻光谱',
    category: '光影秀 · 数字艺术',
    year: '2024',
    imageUrl: `${COS_WORKS_BASE}/guanlanguxu/1.png`,
  },
  {
    id: 'featured-09',
    title: 'The Robbery',
    category: 'CG动画',
    year: '2026',
    imageUrl: `${COS_WORKS_BASE}/TheRobbery/1.png`,
  },
];
