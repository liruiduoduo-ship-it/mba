
import { CourseType, Course } from './types';

export const COLORS = {
  [CourseType.COMPULSORY]: '#ef4444', // Red
  [CourseType.CORE]: '#f59e0b',       // Amber
  [CourseType.PROFESSIONAL]: '#3b82f6', // Blue
  [CourseType.ELECTIVE]: '#8b5cf6',     // Purple
};

export const HOLIDAYS = [
  "2026-04-04", "2026-04-05", "2026-04-06",
  "2026-05-01", "2026-05-02", "2026-05-03", "2026-05-04", "2026-05-05", "2026-05-09", "2026-05-10",
  "2026-06-19", "2026-06-20", "2026-06-21"
];

export const ALL_COURSES: Course[] = [
  { id: 'MB001Z', name: '新时代中国特色社会主义理论与实践', type: CourseType.COMPULSORY, credit: '2/36', time: '13:30-17:00', day: 6, start: '2026-03-07', end: '2026-05-16', color: COLORS[CourseType.COMPULSORY] },
  { id: 'PB002Z', name: '学术道德与学术写作规范(专硕版)', type: CourseType.COMPULSORY, credit: '1/20', dates: ['2026-03-26'], time: '14:00-16:00', color: COLORS[CourseType.COMPULSORY] },
  { id: 'M1002Z', name: '商务英语 B', type: CourseType.CORE, credit: '2/32', time: '18:30-21:00', day: 6, start: '2026-03-07', end: '2026-06-06', color: COLORS[CourseType.CORE] },
  { id: 'M1009Z', name: '运营管理', type: CourseType.CORE, credit: '2/32', time: '08:30-12:00', day: 6, start: '2026-05-23', end: '2026-07-18', color: COLORS[CourseType.CORE] },
  { id: 'M1010Z', name: '市场营销', type: CourseType.CORE, credit: '2/32', time: '13:30-17:00', day: 6, start: '2026-05-23', end: '2026-07-18', color: COLORS[CourseType.CORE] },
  { id: 'M1008Z', name: '管理信息系统', type: CourseType.CORE, credit: '2/32', time: '08:30-12:00', day: 0, start: '2026-03-08', end: '2026-05-17', color: COLORS[CourseType.CORE] },
  { id: 'M1007Z', name: '战略管理', type: CourseType.CORE, credit: '2/32', time: '08:30-12:00', day: 0, start: '2026-05-24', end: '2026-07-19', color: COLORS[CourseType.CORE] },
  { id: 'M1011Z', name: '公司理财', type: CourseType.CORE, credit: '2/32', time: '13:30-17:00', day: 0, start: '2026-05-24', end: '2026-07-19', color: COLORS[CourseType.CORE] },
  { id: 'M1003Z', name: '组织行为学', type: CourseType.CORE, credit: '2/32', dates: ['2026-07-25', '2026-08-01', '2026-07-26', '2026-08-02'], time: '08:30-17:00', color: COLORS[CourseType.CORE] },
  { id: 'M3041Z', name: '机器学习(下)', type: CourseType.PROFESSIONAL, credit: '2/32', time: '08:30-12:00', day: 6, start: '2026-03-07', end: '2026-05-16', color: COLORS[CourseType.PROFESSIONAL] },
  { id: 'M3046Z', name: '深度学习与应用', type: CourseType.PROFESSIONAL, credit: '2/32', time: '13:30-17:00', day: 0, start: '2026-03-08', end: '2026-05-17', color: COLORS[CourseType.PROFESSIONAL] },
  { id: 'M3044Z', name: '数据结构', type: CourseType.PROFESSIONAL, credit: '2/32', dates: ['2026-08-15', '2026-08-22', '2026-08-16', '2026-08-23'], time: '08:30-17:00', color: COLORS[CourseType.PROFESSIONAL] },
  { id: 'M6002Z', name: '人工智能企业参访', type: CourseType.PROFESSIONAL, credit: '1/16', dates: ['2026-08-29', '2026-08-30'], time: '08:30-17:00', color: COLORS[CourseType.PROFESSIONAL] },
  { id: 'M3019Y', name: '投资学', type: CourseType.ELECTIVE, credit: '2/32', time: '19:20-21:50', day: 2, start: '2026-03-10', end: '2026-05-26', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3035Z', name: '互联网产品设计实务', type: CourseType.ELECTIVE, credit: '1/16', time: '19:20-21:50', day: 2, start: '2026-03-10', end: '2026-04-07', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3011Z', name: '信息检索与利用技巧', type: CourseType.ELECTIVE, credit: '1/16', time: '19:20-21:50', day: 2, start: '2026-03-10', end: '2026-04-07', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3060Z', name: '创新型人力资源开发与管理', type: CourseType.ELECTIVE, credit: '1/16', time: '19:20-21:50', day: 2, start: '2026-03-10', end: '2026-04-07', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3079Z', name: '宏观经济学', type: CourseType.ELECTIVE, credit: '2/32', time: '19:20-21:50', day: 2, start: '2026-04-21', end: '2026-07-07', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3014Z', name: '金融中的优化与模拟方法', type: CourseType.ELECTIVE, credit: '2/32', time: '19:20-21:50', day: 2, start: '2026-04-21', end: '2026-07-07', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3056Y', name: '知识管理', type: CourseType.ELECTIVE, credit: '1/16', time: '19:20-21:50', day: 2, start: '2026-06-09', end: '2026-07-07', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3025Z', name: '技术创业', type: CourseType.ELECTIVE, credit: '2/32', time: '19:20-21:50', day: 3, start: '2026-03-11', end: '2026-05-20', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3064Z', name: '投入产出技术及其应用', type: CourseType.ELECTIVE, credit: '2/32', time: '19:20-21:50', day: 3, start: '2026-03-11', end: '2026-05-20', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3063Z', name: '公司合规管理', type: CourseType.ELECTIVE, credit: '1/16', time: '19:20-21:50', day: 3, start: '2026-06-03', end: '2026-07-01', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3034Z', name: '创新发展', type: CourseType.ELECTIVE, credit: '1/16', time: '19:20-21:50', day: 3, start: '2026-06-03', end: '2026-07-01', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3086Z', name: '数字经济发展与治理理论块', type: CourseType.ELECTIVE, credit: '2/32', time: '19:20-21:50', day: 4, start: '2026-03-12', end: '2026-07-02', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3001Z', name: '战略科学家系列讲座', type: CourseType.ELECTIVE, credit: '2/32', time: '19:20-21:50', day: 5, start: '2026-03-13', end: '2026-07-03', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3009Z', name: '经济预测', type: CourseType.ELECTIVE, credit: '1/16', dates: ['2026-07-25', '2026-08-01', '2026-08-15', '2026-08-22'], time: '18:30-21:50', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3092Z', name: '大模型技术与应用', type: CourseType.ELECTIVE, credit: '1/16', dates: ['2026-08-08', '2026-08-09'], time: '08:30-17:00', color: COLORS[CourseType.ELECTIVE] },
  { id: 'M3072Z', name: '体育赛事运营理论与实践', type: CourseType.ELECTIVE, credit: '2/32', dates: ['2026-04-12'], time: '08:30-17:00', color: COLORS[CourseType.ELECTIVE] },
];
