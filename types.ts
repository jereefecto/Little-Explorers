
export interface LessonItem {
  id: string;
  english: string;
  spanish: string;
  imageUrl: string;
  category: string;
}

export interface Module {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: LessonItem[];
}

export enum AppState {
  DASHBOARD = 'DASHBOARD',
  MODULE_DETAIL = 'MODULE_DETAIL',
  QUIZ = 'QUIZ'
}
