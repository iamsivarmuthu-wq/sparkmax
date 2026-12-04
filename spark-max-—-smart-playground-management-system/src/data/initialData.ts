import {
  AllocationEntry,
  ClassSportBatch,
  DayOfWeek,
  PeriodId,
  PlaygroundName,
  SparkEquipmentItem,
} from '../types/timetable';

export const DAYS: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
];

export const ALL_PERIODS: PeriodId[] = [
  'Period 1',
  'Period 2',
  'Period 3',
  'Period 4',
  'Period 5',
  'Period 6',
  'Period 7',
  'Period 8',
  'Period 9',
];

export const FREE_TIME_PERIODS: PeriodId[] = ['Period 3', 'Period 9'];

export const DEFAULT_ACTIVE_PERIODS: PeriodId[] = [
  'Period 1',
  'Period 2',
  'Period 4',
  'Period 5',
  'Period 6',
  'Period 7',
  'Period 8',
];

export interface SportSlotSpec {
  id: string;
  name: string;
  playground: PlaygroundName;
  capacity: number;
  includedInBaseSix: boolean;
}

export const SPARK_SPORTS: SportSlotSpec[] = [
  { id: 'sp-fb', name: 'Football', playground: 'Football', capacity: 13, includedInBaseSix: true },
  { id: 'sp-bb', name: 'Basketball', playground: 'Basketball', capacity: 13, includedInBaseSix: true },
  { id: 'sp-hb', name: 'Handball', playground: 'Hand ball', capacity: 16, includedInBaseSix: true },
  { id: 'sp-tb', name: 'Throwball', playground: 'Throwball', capacity: 8, includedInBaseSix: true },
  { id: 'sp-vb', name: 'Volleyball', playground: 'Volleyball', capacity: 7, includedInBaseSix: true },
  { id: 'sp-tk', name: 'Tennikoit', playground: 'Tennikoit', capacity: 14, includedInBaseSix: true },
  { id: 'sp-kk', name: 'Kho-Kho', playground: 'Kho kho', capacity: 6, includedInBaseSix: false },
];

export const INITIAL_SPARK_EQUIPMENT: SparkEquipmentItem[] = [
  { id: 'eq-fb', sport: 'Football', playground: 'Football', total: 13, damaged: 6, inUse: 3 },
  { id: 'eq-bb', sport: 'Basketball', playground: 'Basketball', total: 13, damaged: 5, inUse: 5 },
  { id: 'eq-hb', sport: 'Handball', playground: 'Hand ball', total: 16, damaged: 4, inUse: 5 },
  { id: 'eq-tb', sport: 'Throwball', playground: 'Throwball', total: 8, damaged: 0, inUse: 3 },
  { id: 'eq-vb', sport: 'Volleyball', playground: 'Volleyball', total: 7, damaged: 1, inUse: 2 },
  { id: 'eq-tk', sport: 'Tennikoit', playground: 'Tennikoit', total: 14, damaged: 0, inUse: 4 },
  { id: 'eq-kk', sport: 'Kho-Kho', playground: 'Kho kho', total: 6, damaged: 0, inUse: 2 },
];

export const INITIAL_ALLOCATIONS: AllocationEntry[] = [
  // Period 1
  { id: 'pdf-1', day: 'Monday', period: 'Period 1', className: '4D', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-2', day: 'Monday', period: 'Period 1', className: '9A', group: 'Combined', studentCount: 28, playground: 'Kho kho', game: 'Kho-Kho' },
  { id: 'pdf-3', day: 'Tuesday', period: 'Period 1', className: '7B', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-4', day: 'Tuesday', period: 'Period 1', className: '6D', group: 'Combined', studentCount: 26, playground: 'Kho kho', game: 'Kho-Kho' },
  { id: 'pdf-5', day: 'Wednesday', period: 'Period 1', className: '7C', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-6', day: 'Thursday', period: 'Period 1', className: '8A', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-7', day: 'Friday', period: 'Period 1', className: '9B', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },

  // Period 2
  { id: 'pdf-8', day: 'Monday', period: 'Period 2', className: '7A', group: 'Combined', studentCount: 32, playground: 'Football', game: 'Football' },
  { id: 'pdf-9', day: 'Monday', period: 'Period 2', className: '11B', group: 'Combined', studentCount: 28, playground: 'Hand ball', game: 'Handball' },
  { id: 'pdf-10', day: 'Tuesday', period: 'Period 2', className: '8C', group: 'Combined', studentCount: 32, playground: 'Football', game: 'Football' },
  { id: 'pdf-11', day: 'Tuesday', period: 'Period 2', className: '6A', group: 'Combined', studentCount: 28, playground: 'Kho kho', game: 'Kho-Kho' },
  { id: 'pdf-12', day: 'Wednesday', period: 'Period 2', className: '8C', group: 'Combined', studentCount: 32, playground: 'Football', game: 'Football' },
  { id: 'pdf-13', day: 'Wednesday', period: 'Period 2', className: '6A', group: 'Combined', studentCount: 28, playground: 'Basketball', game: 'Basketball' },
  { id: 'pdf-14', day: 'Thursday', period: 'Period 2', className: '4B', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-15', day: 'Thursday', period: 'Period 2', className: '6B', group: 'Combined', studentCount: 28, playground: 'Basketball', game: 'Basketball' },
  { id: 'pdf-16', day: 'Friday', period: 'Period 2', className: '4B', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-17', day: 'Friday', period: 'Period 2', className: '6B', group: 'Combined', studentCount: 28, playground: 'Basketball', game: 'Basketball' },

  // Period 4
  { id: 'pdf-18', day: 'Monday', period: 'Period 4', className: '11C', group: 'Combined', studentCount: 35, playground: 'Football', game: 'Football' },
  { id: 'pdf-19', day: 'Monday', period: 'Period 4', className: '5D', group: 'Combined', studentCount: 30, playground: 'Hand ball', game: 'Handball' },
  { id: 'pdf-20', day: 'Tuesday', period: 'Period 4', className: '11C', group: 'Combined', studentCount: 35, playground: 'Football', game: 'Football' },
  { id: 'pdf-21', day: 'Tuesday', period: 'Period 4', className: '5D', group: 'Combined', studentCount: 30, playground: 'Hand ball', game: 'Handball' },
  { id: 'pdf-22', day: 'Wednesday', period: 'Period 4', className: '8B', group: 'Combined', studentCount: 33, playground: 'Football', game: 'Football' },
  { id: 'pdf-23', day: 'Wednesday', period: 'Period 4', className: '6C', group: 'Combined', studentCount: 30, playground: 'Basketball', game: 'Basketball' },
  { id: 'pdf-24', day: 'Thursday', period: 'Period 4', className: '8B', group: 'Combined', studentCount: 33, playground: 'Football', game: 'Football' },
  { id: 'pdf-25', day: 'Thursday', period: 'Period 4', className: '6C', group: 'Combined', studentCount: 30, playground: 'Volleyball', game: 'Volleyball' },
  { id: 'pdf-26', day: 'Friday', period: 'Period 4', className: '9C', group: 'Combined', studentCount: 33, playground: 'Football', game: 'Football' },
  { id: 'pdf-27', day: 'Friday', period: 'Period 4', className: '5C', group: 'Combined', studentCount: 29, playground: 'Hand ball', game: 'Handball' },

  // Period 5
  { id: 'pdf-28', day: 'Monday', period: 'Period 5', className: '9C', group: 'Combined', studentCount: 33, playground: 'Football', game: 'Football' },
  { id: 'pdf-29', day: 'Monday', period: 'Period 5', className: '5C', group: 'Combined', studentCount: 29, playground: 'Hand ball', game: 'Handball' },
  { id: 'pdf-30', day: 'Tuesday', period: 'Period 5', className: '4C', group: 'Combined', studentCount: 32, playground: 'Football', game: 'Football' },
  { id: 'pdf-31', day: 'Tuesday', period: 'Period 5', className: '11A', group: 'Combined', studentCount: 28, playground: 'Hand ball', game: 'Handball' },
  { id: 'pdf-32', day: 'Wednesday', period: 'Period 5', className: '4C', group: 'Combined', studentCount: 32, playground: 'Football', game: 'Football' },
  { id: 'pdf-33', day: 'Wednesday', period: 'Period 5', className: '11A', group: 'Combined', studentCount: 28, playground: 'Hand ball', game: 'Handball' },
  { id: 'pdf-34', day: 'Thursday', period: 'Period 5', className: '7A', group: 'Combined', studentCount: 32, playground: 'Football', game: 'Football' },
  { id: 'pdf-35', day: 'Thursday', period: 'Period 5', className: '11B', group: 'Combined', studentCount: 28, playground: 'Hand ball', game: 'Handball' },

  // Period 6
  { id: 'pdf-36', day: 'Friday', period: 'Period 6', className: '4D', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-37', day: 'Friday', period: 'Period 6', className: '9A', group: 'Combined', studentCount: 28, playground: 'Volleyball', game: 'Volleyball' },

  // Period 7
  { id: 'pdf-38', day: 'Monday', period: 'Period 7', className: '7B', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-39', day: 'Monday', period: 'Period 7', className: '6D', group: 'Combined', studentCount: 26, playground: 'Volleyball', game: 'Volleyball' },
  { id: 'pdf-40', day: 'Tuesday', period: 'Period 7', className: '7C', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-41', day: 'Wednesday', period: 'Period 7', className: '8A', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-42', day: 'Thursday', period: 'Period 7', className: '9B', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-43', day: 'Friday', period: 'Period 7', className: '4A', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },

  // Period 8
  { id: 'pdf-44', day: 'Monday', period: 'Period 8', className: '4A', group: 'Combined', studentCount: 31, playground: 'Football', game: 'Football' },
  { id: 'pdf-45', day: 'Tuesday', period: 'Period 8', className: '5A', group: 'Combined', studentCount: 30, playground: 'Hand ball', game: 'Handball' },
  { id: 'pdf-46', day: 'Wednesday', period: 'Period 8', className: '5A', group: 'Combined', studentCount: 30, playground: 'Basketball', game: 'Basketball' },
  { id: 'pdf-47', day: 'Thursday', period: 'Period 8', className: '5B', group: 'Combined', studentCount: 30, playground: 'Volleyball', game: 'Volleyball' },
  { id: 'pdf-48', day: 'Friday', period: 'Period 8', className: '5B', group: 'Combined', studentCount: 30, playground: 'Kho kho', game: 'Kho-Kho' },
];

// Ordered strictly from Grade 6 to Grade 12
export const INITIAL_SPORT_BATCHES: ClassSportBatch[] = [
  // Grade 6 separated into 4 sections (6A, 6B, 6C, 6D)
  // Sums match exact 6 Std totals: Boys (FB 49, BB 8, VB 8 = 65), Girls (BB 7, TK 10, KK 25, TB 4 = 46)
  // 6A (28 total: Boys 16, Girls 12)
  { id: 'batch-6a-boys-fb', className: '6A', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 12, periodsPerWeek: 1, sourceNote: '6A split from 6 Std Boys' },
  { id: 'batch-6a-boys-bb', className: '6A', group: 'Boys', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6A split from 6 Std Boys' },
  { id: 'batch-6a-boys-vb', className: '6A', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6A split from 6 Std Boys' },
  { id: 'batch-6a-girls-bb', className: '6A', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6A split from 6 Std Girls' },
  { id: 'batch-6a-girls-tk', className: '6A', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 3, periodsPerWeek: 1, sourceNote: '6A split from 6 Std Girls' },
  { id: 'batch-6a-girls-kk', className: '6A', group: 'Girls', sport: 'Kho-Kho', playground: 'Kho kho', studentCount: 6, periodsPerWeek: 1, sourceNote: '6A split from 6 Std Girls' },
  { id: 'batch-6a-girls-tb', className: '6A', group: 'Girls', sport: 'Throwball', playground: 'Throwball', studentCount: 1, periodsPerWeek: 1, sourceNote: '6A split from 6 Std Girls' },

  // 6B (28 total: Boys 16, Girls 12)
  { id: 'batch-6b-boys-fb', className: '6B', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 12, periodsPerWeek: 1, sourceNote: '6B split from 6 Std Boys' },
  { id: 'batch-6b-boys-bb', className: '6B', group: 'Boys', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6B split from 6 Std Boys' },
  { id: 'batch-6b-boys-vb', className: '6B', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6B split from 6 Std Boys' },
  { id: 'batch-6b-girls-bb', className: '6B', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6B split from 6 Std Girls' },
  { id: 'batch-6b-girls-tk', className: '6B', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 3, periodsPerWeek: 1, sourceNote: '6B split from 6 Std Girls' },
  { id: 'batch-6b-girls-kk', className: '6B', group: 'Girls', sport: 'Kho-Kho', playground: 'Kho kho', studentCount: 6, periodsPerWeek: 1, sourceNote: '6B split from 6 Std Girls' },
  { id: 'batch-6b-girls-tb', className: '6B', group: 'Girls', sport: 'Throwball', playground: 'Throwball', studentCount: 1, periodsPerWeek: 1, sourceNote: '6B split from 6 Std Girls' },

  // 6C (29 total: Boys 18, Girls 11)
  { id: 'batch-6c-boys-fb', className: '6C', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 14, periodsPerWeek: 1, sourceNote: '6C split from 6 Std Boys' },
  { id: 'batch-6c-boys-bb', className: '6C', group: 'Boys', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6C split from 6 Std Boys' },
  { id: 'batch-6c-boys-vb', className: '6C', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6C split from 6 Std Boys' },
  { id: 'batch-6c-girls-bb', className: '6C', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6C split from 6 Std Girls' },
  { id: 'batch-6c-girls-tk', className: '6C', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 2, periodsPerWeek: 1, sourceNote: '6C split from 6 Std Girls' },
  { id: 'batch-6c-girls-kk', className: '6C', group: 'Girls', sport: 'Kho-Kho', playground: 'Kho kho', studentCount: 6, periodsPerWeek: 1, sourceNote: '6C split from 6 Std Girls' },
  { id: 'batch-6c-girls-tb', className: '6C', group: 'Girls', sport: 'Throwball', playground: 'Throwball', studentCount: 1, periodsPerWeek: 1, sourceNote: '6C split from 6 Std Girls' },

  // 6D (26 total: Boys 15, Girls 11)
  { id: 'batch-6d-boys-fb', className: '6D', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 11, periodsPerWeek: 1, sourceNote: '6D split from 6 Std Boys' },
  { id: 'batch-6d-boys-bb', className: '6D', group: 'Boys', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6D split from 6 Std Boys' },
  { id: 'batch-6d-boys-vb', className: '6D', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 2, periodsPerWeek: 1, sourceNote: '6D split from 6 Std Boys' },
  { id: 'batch-6d-girls-bb', className: '6D', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 1, periodsPerWeek: 1, sourceNote: '6D split from 6 Std Girls' },
  { id: 'batch-6d-girls-tk', className: '6D', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 2, periodsPerWeek: 1, sourceNote: '6D split from 6 Std Girls' },
  { id: 'batch-6d-girls-kk', className: '6D', group: 'Girls', sport: 'Kho-Kho', playground: 'Kho kho', studentCount: 7, periodsPerWeek: 1, sourceNote: '6D split from 6 Std Girls' },
  { id: 'batch-6d-girls-tb', className: '6D', group: 'Girls', sport: 'Throwball', playground: 'Throwball', studentCount: 1, periodsPerWeek: 1, sourceNote: '6D split from 6 Std Girls' },

  // Grade 7 (7A: 32, 7B: 31, 7C: 31 from timetable)
  { id: 'batch-7a-boys-fb', className: '7A', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 10, periodsPerWeek: 1, sourceNote: '7A approx (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-7a-boys-vb', className: '7A', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 4, periodsPerWeek: 1, sourceNote: '7A approx (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-7a-boys-tb', className: '7A', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 3, periodsPerWeek: 1, sourceNote: '7A approx (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-7a-girls-tk', className: '7A', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 7, periodsPerWeek: 1, sourceNote: '7A approx (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-7a-girls-hb', className: '7A', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 5, periodsPerWeek: 1, sourceNote: '7A approx (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-7a-girls-bb', className: '7A', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 3, periodsPerWeek: 1, sourceNote: '7A approx (Strength 32: Boys 17, Girls 15)' },

  { id: 'batch-7b-boys-fb', className: '7B', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 10, periodsPerWeek: 1, sourceNote: '7B approx (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-7b-boys-vb', className: '7B', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 3, periodsPerWeek: 1, sourceNote: '7B approx (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-7b-boys-tb', className: '7B', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 3, periodsPerWeek: 1, sourceNote: '7B approx (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-7b-girls-tk', className: '7B', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 7, periodsPerWeek: 1, sourceNote: '7B approx (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-7b-girls-hb', className: '7B', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 5, periodsPerWeek: 1, sourceNote: '7B approx (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-7b-girls-bb', className: '7B', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 3, periodsPerWeek: 1, sourceNote: '7B approx (Strength 31: Boys 16, Girls 15)' },

  { id: 'batch-7c-boys-fb', className: '7C', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 9, periodsPerWeek: 1, sourceNote: '7C approx (Strength 31: Boys 17, Girls 14)' },
  { id: 'batch-7c-boys-vb', className: '7C', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 4, periodsPerWeek: 1, sourceNote: '7C approx (Strength 31: Boys 17, Girls 14)' },
  { id: 'batch-7c-boys-tb', className: '7C', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 4, periodsPerWeek: 1, sourceNote: '7C approx (Strength 31: Boys 17, Girls 14)' },
  { id: 'batch-7c-girls-tk', className: '7C', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 8, periodsPerWeek: 1, sourceNote: '7C approx (Strength 31: Boys 17, Girls 14)' },
  { id: 'batch-7c-girls-hb', className: '7C', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 4, periodsPerWeek: 1, sourceNote: '7C approx (Strength 31: Boys 17, Girls 14)' },
  { id: 'batch-7c-girls-bb', className: '7C', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '7C approx (Strength 31: Boys 17, Girls 14)' },

  // Grade 8 (8A: 31, 8B: 33, 8C: 32 from timetable)
  { id: 'batch-8a-boys-fb', className: '8A', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 10, periodsPerWeek: 1, sourceNote: '8A approx (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-8a-boys-vb', className: '8A', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 3, periodsPerWeek: 1, sourceNote: '8A approx (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-8a-boys-tb', className: '8A', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 3, periodsPerWeek: 1, sourceNote: '8A approx (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-8a-girls-tk', className: '8A', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 7, periodsPerWeek: 1, sourceNote: '8A approx (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-8a-girls-hb', className: '8A', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 5, periodsPerWeek: 1, sourceNote: '8A approx (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-8a-girls-bb', className: '8A', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 3, periodsPerWeek: 1, sourceNote: '8A approx (Strength 31: Boys 16, Girls 15)' },

  { id: 'batch-8b-boys-fb', className: '8B', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 11, periodsPerWeek: 1, sourceNote: '8B approx (Strength 33: Boys 18, Girls 15)' },
  { id: 'batch-8b-boys-vb', className: '8B', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 4, periodsPerWeek: 1, sourceNote: '8B approx (Strength 33: Boys 18, Girls 15)' },
  { id: 'batch-8b-boys-tb', className: '8B', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 3, periodsPerWeek: 1, sourceNote: '8B approx (Strength 33: Boys 18, Girls 15)' },
  { id: 'batch-8b-girls-tk', className: '8B', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 8, periodsPerWeek: 1, sourceNote: '8B approx (Strength 33: Boys 18, Girls 15)' },
  { id: 'batch-8b-girls-hb', className: '8B', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 4, periodsPerWeek: 1, sourceNote: '8B approx (Strength 33: Boys 18, Girls 15)' },
  { id: 'batch-8b-girls-bb', className: '8B', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 3, periodsPerWeek: 1, sourceNote: '8B approx (Strength 33: Boys 18, Girls 15)' },

  { id: 'batch-8c-boys-fb', className: '8C', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 10, periodsPerWeek: 1, sourceNote: '8C approx (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-8c-boys-vb', className: '8C', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 4, periodsPerWeek: 1, sourceNote: '8C approx (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-8c-boys-tb', className: '8C', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 3, periodsPerWeek: 1, sourceNote: '8C approx (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-8c-girls-tk', className: '8C', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 7, periodsPerWeek: 1, sourceNote: '8C approx (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-8c-girls-hb', className: '8C', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 5, periodsPerWeek: 1, sourceNote: '8C approx (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-8c-girls-bb', className: '8C', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 3, periodsPerWeek: 1, sourceNote: '8C approx (Strength 32: Boys 17, Girls 15)' },

  // Grade 9 (9A, 9B, 9C exact user tallies)
  { id: 'batch-9a-boys-fb', className: '9A', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 11, periodsPerWeek: 1, sourceNote: '9A counting (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-9a-boys-vb', className: '9A', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 5, periodsPerWeek: 1, sourceNote: '9A counting (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-9a-boys-tb', className: '9A', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 3, periodsPerWeek: 1, sourceNote: '9A counting (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-9a-girls-tk', className: '9A', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 7, periodsPerWeek: 1, sourceNote: '9A counting (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-9a-girls-hb', className: '9A', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 4, periodsPerWeek: 1, sourceNote: '9A counting (Strength 32: Boys 17, Girls 15)' },
  { id: 'batch-9a-girls-bb', className: '9A', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 4, periodsPerWeek: 1, sourceNote: '9A counting (Strength 32: Boys 17, Girls 15)' },

  { id: 'batch-9b-boys-fb', className: '9B', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 10, periodsPerWeek: 1, sourceNote: '9B counting (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-9b-boys-vb', className: '9B', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 3, periodsPerWeek: 1, sourceNote: '9B counting (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-9b-boys-tb', className: '9B', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 3, periodsPerWeek: 1, sourceNote: '9B counting (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-9b-girls-tk', className: '9B', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 8, periodsPerWeek: 1, sourceNote: '9B counting (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-9b-girls-hb', className: '9B', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 5, periodsPerWeek: 1, sourceNote: '9B counting (Strength 31: Boys 16, Girls 15)' },
  { id: 'batch-9b-girls-bb', className: '9B', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '9B counting (Strength 31: Boys 16, Girls 15)' },

  { id: 'batch-9c-boys-fb', className: '9C', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 9, periodsPerWeek: 1, sourceNote: '9C counting (Strength 31: Boys 17, Girls 14)' },
  { id: 'batch-9c-boys-vb', className: '9C', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 4, periodsPerWeek: 1, sourceNote: '9C counting (Strength 31: Boys 17, Girls 14)' },
  { id: 'batch-9c-boys-tb', className: '9C', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 4, periodsPerWeek: 1, sourceNote: '9C counting (Strength 31: Boys 17, Girls 14)' },
  { id: 'batch-9c-girls-tk', className: '9C', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 8, periodsPerWeek: 1, sourceNote: '9C counting (Strength 31: Boys 17, Girls 14)' },
  { id: 'batch-9c-girls-hb', className: '9C', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 4, periodsPerWeek: 1, sourceNote: '9C counting (Strength 31: Boys 17, Girls 14)' },
  { id: 'batch-9c-girls-bb', className: '9C', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '9C counting (Strength 31: Boys 17, Girls 14)' },

  // Grade 10 (10A, 10B, 10C from Class X A/B/C notebook sheet)
  { id: 'batch-10a-boys-hb', className: '10A', group: 'Boys', sport: 'Handball', playground: 'Hand ball', studentCount: 6, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X A)' },
  { id: 'batch-10a-boys-fb', className: '10A', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 6, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X A)' },
  { id: 'batch-10a-girls-kk', className: '10A', group: 'Girls', sport: 'Kho-Kho', playground: 'Kho kho', studentCount: 6, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X A)' },
  { id: 'batch-10a-girls-tb', className: '10A', group: 'Girls', sport: 'Throwball', playground: 'Throwball', studentCount: 7, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X A)' },

  { id: 'batch-10b-boys-hb', className: '10B', group: 'Boys', sport: 'Handball', playground: 'Hand ball', studentCount: 4, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X B)' },
  { id: 'batch-10b-boys-fb', className: '10B', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 9, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X B)' },
  { id: 'batch-10b-girls-tk', className: '10B', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 6, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X B)' },
  { id: 'batch-10b-girls-vb', className: '10B', group: 'Girls', sport: 'Volleyball', playground: 'Volleyball', studentCount: 5, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X B)' },

  { id: 'batch-10c-boys-hb', className: '10C', group: 'Boys', sport: 'Handball', playground: 'Hand ball', studentCount: 5, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X C)' },
  { id: 'batch-10c-boys-fb', className: '10C', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 9, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X C)' },
  { id: 'batch-10c-girls-bb', className: '10C', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 6, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X C)' },
  { id: 'batch-10c-girls-fb', className: '10C', group: 'Girls', sport: 'Football', playground: 'Football', studentCount: 6, periodsPerWeek: 1, sourceNote: 'Notebook sheet (Class X C)' },

  // Grade 11 (11A: 28, 11B: 28, 11C: 35 from timetable)
  { id: 'batch-11a-boys-fb', className: '11A', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 9, periodsPerWeek: 1, sourceNote: '11A approx (Strength 28: Boys 15, Girls 13)' },
  { id: 'batch-11a-boys-vb', className: '11A', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 3, periodsPerWeek: 1, sourceNote: '11A approx (Strength 28: Boys 15, Girls 13)' },
  { id: 'batch-11a-boys-tb', className: '11A', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 3, periodsPerWeek: 1, sourceNote: '11A approx (Strength 28: Boys 15, Girls 13)' },
  { id: 'batch-11a-girls-tk', className: '11A', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 6, periodsPerWeek: 1, sourceNote: '11A approx (Strength 28: Boys 15, Girls 13)' },
  { id: 'batch-11a-girls-hb', className: '11A', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 4, periodsPerWeek: 1, sourceNote: '11A approx (Strength 28: Boys 15, Girls 13)' },
  { id: 'batch-11a-girls-bb', className: '11A', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 3, periodsPerWeek: 1, sourceNote: '11A approx (Strength 28: Boys 15, Girls 13)' },

  { id: 'batch-11b-boys-fb', className: '11B', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 9, periodsPerWeek: 1, sourceNote: '11B approx (Strength 28: Boys 15, Girls 13)' },
  { id: 'batch-11b-boys-vb', className: '11B', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 4, periodsPerWeek: 1, sourceNote: '11B approx (Strength 28: Boys 15, Girls 13)' },
  { id: 'batch-11b-boys-tb', className: '11B', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 2, periodsPerWeek: 1, sourceNote: '11B approx (Strength 28: Boys 15, Girls 13)' },
  { id: 'batch-11b-girls-tk', className: '11B', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 6, periodsPerWeek: 1, sourceNote: '11B approx (Strength 28: Boys 15, Girls 13)' },
  { id: 'batch-11b-girls-hb', className: '11B', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 5, periodsPerWeek: 1, sourceNote: '11B approx (Strength 28: Boys 15, Girls 13)' },
  { id: 'batch-11b-girls-bb', className: '11B', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 2, periodsPerWeek: 1, sourceNote: '11B approx (Strength 28: Boys 15, Girls 13)' },

  { id: 'batch-11c-boys-fb', className: '11C', group: 'Boys', sport: 'Football', playground: 'Football', studentCount: 11, periodsPerWeek: 1, sourceNote: '11C approx (Strength 35: Boys 19, Girls 16)' },
  { id: 'batch-11c-boys-vb', className: '11C', group: 'Boys', sport: 'Volleyball', playground: 'Volleyball', studentCount: 5, periodsPerWeek: 1, sourceNote: '11C approx (Strength 35: Boys 19, Girls 16)' },
  { id: 'batch-11c-boys-tb', className: '11C', group: 'Boys', sport: 'Throwball', playground: 'Throwball', studentCount: 3, periodsPerWeek: 1, sourceNote: '11C approx (Strength 35: Boys 19, Girls 16)' },
  { id: 'batch-11c-girls-tk', className: '11C', group: 'Girls', sport: 'Tennikoit', playground: 'Tennikoit', studentCount: 8, periodsPerWeek: 1, sourceNote: '11C approx (Strength 35: Boys 19, Girls 16)' },
  { id: 'batch-11c-girls-hb', className: '11C', group: 'Girls', sport: 'Handball', playground: 'Hand ball', studentCount: 5, periodsPerWeek: 1, sourceNote: '11C approx (Strength 35: Boys 19, Girls 16)' },
  { id: 'batch-11c-girls-bb', className: '11C', group: 'Girls', sport: 'Basketball', playground: 'Basketball', studentCount: 3, periodsPerWeek: 1, sourceNote: '11C approx (Strength 35: Boys 19, Girls 16)' },
];
