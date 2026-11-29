export type ThemeMode = 'dark' | 'light';
export type ViewMode = 'landing' | 'app';
export type AppTab = 'dashboard' | 'routine' | 'tasks' | 'subjects' | 'profile';
export type DayKey = 'sat' | 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri';
export type DayPresetType = 'college' | 'normal' | 'weekend';
export type CampusShift = '1st' | '2nd';
export type SlotCategory = 'study' | 'skill' | 'college' | 'commute' | 'meal' | 'break' | 'personal' | 'sleep';
export type TaskPriority = 'urgent' | 'high' | 'medium' | 'low';
export type TaskStatus = 'pending' | 'completed';
export type ToastKind = 'info' | 'success' | 'error' | 'danger';
export type DepartmentCluster = 'computing' | 'core' | 'industrial';
export type CloudSyncStatus = 'idle' | 'loading' | 'synced' | 'syncing' | 'offline' | 'error';

export interface DailyProgressRecord {
  date: string;
  completedSlots: string[];
  focusMinutes: number;
  sessionsCompleted: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  color: string;
  topics?: string;
}

export interface DepartmentDefinition {
  id: string;
  shortCode: string;
  btebCode: string;
  name: string;
  cluster: DepartmentCluster;
  summary: string;
  subjects: Subject[];
}

export interface RoutineSlot {
  id: string;
  start: string;
  end: string;
  title: string;
  category: SlotCategory;
  subjectId: string | null;
}

export type WeeklyRoutine = Record<DayKey, RoutineSlot[]>;

export interface DayInfo {
  id: DayKey;
  shortName: string;
  name: string;
  defaultType: DayPresetType;
}

export interface StudyTask {
  id: string;
  title: string;
  subjectId: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  pomodorosCompleted: number;
  pomodorosEstimated: number;
  xpAwarded?: boolean;
  createdAt?: string;
}

export interface StudentProgression {
  xp: number;
  level: number;
  completedTasksTotal: number;
  completedSlotsTotal: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
}

export interface LevelUpCelebration {
  previousLevel: number;
  newLevel: number;
  newTitle: string;
  xp: number;
  reason: string;
}

export interface StudentProfile {
  name: string;
  departmentId: string;
  department: string;
  semester: string;
  shift: CampusShift;
  polytechnic: string;
  targetGpa: string;
  dailyGoalMinutes?: number;
  profileLocked?: boolean;
}

export interface UserAccount extends StudentProfile {
  id: string;
  email: string;
  avatar: string | null;
  authProvider: 'firebase-google' | 'firebase-email' | 'local';
  needsOnboarding?: boolean;
  createdAt?: string;
}

export interface ToastItem {
  id: number;
  message: string;
  type: ToastKind;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  needsOnboarding?: boolean;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  departmentId: string;
  semester: string;
  shift: CampusShift;
  polytechnic: string;
  targetGpa?: string;
}

export interface OnboardingPayload {
  departmentId: string;
  semester: string;
  shift: CampusShift;
  polytechnic: string;
  targetGpa?: string;
}

export interface BackupPayload {
  version?: string;
  exportDate?: string;
  currentUser?: UserAccount | null;
  profile?: StudentProfile;
  subjects?: Subject[];
  weeklyRoutine?: WeeklyRoutine;
  tasks?: StudyTask[];
}

export interface RoutineContextValue {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  viewMode: ViewMode;
  switchViewMode: (mode: ViewMode) => void;
  currentUser: UserAccount | null;
  authReady: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  googleLogin: () => Promise<AuthResult>;
  signup: (userData: SignupPayload) => Promise<AuthResult>;
  completeOnboarding: (data: OnboardingPayload) => Promise<boolean>;
  logout: () => Promise<void>;
  activeDay: DayKey;
  setActiveDay: (day: DayKey) => void;
  profile: StudentProfile;
  updateProfile: (updatedFields: Partial<StudentProfile>, reseedDepartment?: boolean) => void;
  toggleProfileLock: (locked?: boolean) => void;
  subjects: Subject[];
  addSubject: (newSub: Omit<Subject, 'id'>) => void;
  updateSubject: (id: string, updatedFields: Partial<Omit<Subject, 'id'>>) => void;
  deleteSubject: (id: string) => void;
  weeklyRoutine: WeeklyRoutine;
  addRoutineSlot: (dayKey: DayKey, slot: Omit<RoutineSlot, 'id'>) => void;
  updateRoutineSlot: (dayKey: DayKey, slotId: string, updatedFields: Partial<Omit<RoutineSlot, 'id'>>) => void;
  deleteRoutineSlot: (dayKey: DayKey, slotId: string) => void;
  completedSlots: string[];
  toggleSlotCompleted: (slotId: string) => void;
  applyPresetToDay: (dayKey: DayKey, presetType: DayPresetType) => void;
  resetToDefaultRoutine: (deptId?: string, shift?: CampusShift) => void;
  tasks: StudyTask[];
  addTask: (taskData: {
    title: string;
    subjectId?: string | null;
    priority?: TaskPriority;
    dueDate?: string;
    pomodorosEstimated?: number;
  }) => void;
  updateTask: (taskId: string, updatedFields: Partial<Omit<StudyTask, 'id'>>) => void;
  deleteTask: (taskId: string) => void;
  toggleTaskStatus: (taskId: string) => void;
  todayFocusMinutes: number;
  totalFocusMinutes: number;
  addFocusMinutes: (mins: number) => void;
  progression: StudentProgression;
  levelUpEvent: LevelUpCelebration | null;
  dismissLevelUp: () => void;
  isOnline: boolean;
  toasts: ToastItem[];
  showToast: (message: string, type?: ToastKind) => void;
  removeToast: (id: number) => void;
  exportRoutineBackup: () => void;
  importRoutineBackup: (jsonData: unknown) => boolean;
  DAYS_OF_WEEK: DayInfo[];
}
