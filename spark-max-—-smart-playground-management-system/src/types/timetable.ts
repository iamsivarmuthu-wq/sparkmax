export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';

export type PeriodId =
  | 'Period 1'
  | 'Period 2'
  | 'Period 3'
  | 'Period 4'
  | 'Period 5'
  | 'Period 6'
  | 'Period 7'
  | 'Period 8'
  | 'Period 9';

export type GroupCategory = 'Combined' | 'Boys' | 'Girls';

export type PlaygroundName =
  | 'Football'
  | 'Basketball'
  | 'Volleyball'
  | 'Hand ball'
  | 'Kho kho'
  | 'Tennikoit'
  | 'Throwball';

export interface AllocationEntry {
  id: string;
  day: DayOfWeek;
  period: PeriodId;
  className: string;
  group: GroupCategory;
  studentCount: number;
  playground: PlaygroundName;
  game: string;
  sourceRosterId?: string;
}

export interface ClassSportBatch {
  id: string;
  className: string;
  group: GroupCategory;
  sport: string;
  playground: PlaygroundName;
  studentCount: number;
  periodsPerWeek: number;
  sourceNote?: string;
}

export interface SparkEquipmentItem {
  id: string;
  sport: string;
  playground: PlaygroundName;
  total: number;
  damaged: number;
  inUse: number;
}

export interface ConflictItem {
  id: string;
  day: DayOfWeek;
  period: PeriodId;
  type: 'playground' | 'class';
  resourceName: string;
  entryIds: string[];
  message: string;
}
