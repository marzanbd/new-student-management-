import {
  buildPresetsForDepartment,
  buildWeeklyRoutineForDepartment,
  getDepartmentById
} from './departments';
import type { DayInfo, SlotCategory } from '../types/routine';

const defaultDept = getDepartmentById('cst');
const defaultPresets = buildPresetsForDepartment('cst', '2nd');

export const DEFAULT_SUBJECTS = defaultDept.subjects;
export const COLLEGE_DAY_SLOTS = defaultPresets.college;
export const NORMAL_DAY_SLOTS = defaultPresets.normal;
export const WEEKEND_DAY_SLOTS = defaultPresets.weekend;

export const CATEGORY_LABELS: Record<SlotCategory, string> = {
  study: 'Academic study',
  skill: 'Practical skill',
  college: 'College and lab',
  commute: 'Transit buffer',
  meal: 'Meal',
  break: 'Rest break',
  personal: 'Personal',
  sleep: 'Sleep'
};

export const DAYS_OF_WEEK: DayInfo[] = [
  { id: 'sat', shortName: 'Sat', name: 'Saturday', defaultType: 'weekend' },
  { id: 'sun', shortName: 'Sun', name: 'Sunday', defaultType: 'college' },
  { id: 'mon', shortName: 'Mon', name: 'Monday', defaultType: 'college' },
  { id: 'tue', shortName: 'Tue', name: 'Tuesday', defaultType: 'college' },
  { id: 'wed', shortName: 'Wed', name: 'Wednesday', defaultType: 'normal' },
  { id: 'thu', shortName: 'Thu', name: 'Thursday', defaultType: 'college' },
  { id: 'fri', shortName: 'Fri', name: 'Friday', defaultType: 'weekend' }
];

export const DEFAULT_WEEKLY_ROUTINE = buildWeeklyRoutineForDepartment('cst', '2nd');
