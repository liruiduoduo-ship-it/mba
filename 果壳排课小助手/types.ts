
export enum CourseType {
  COMPULSORY = '必修',
  CORE = '核心',
  PROFESSIONAL = '专业',
  ELECTIVE = '选修'
}

export interface Course {
  id: string;
  name: string;
  type: CourseType;
  credit: string;
  time: string;
  day?: number; // 0 for Sunday, 6 for Saturday
  start?: string; // YYYY-MM-DD
  end?: string;   // YYYY-MM-DD
  dates?: string[]; // Specific dates if not a range
  color: string;
}

export interface AppState {
  user: { uid: string } | null;
  userName: string;
  selectedIds: string[];
  isViewerMode: boolean;
  viewerTargetName: string;
}

export interface CalendarDay {
  date: Date;
  dateStr: string;
  isHoliday: boolean;
  isCurrentMonth: boolean;
}
