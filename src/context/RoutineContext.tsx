import { useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile as updateFirebaseProfile,
  type User as FirebaseUser
} from 'firebase/auth';
import { auth, db, googleProvider } from '../firebase';
import {
  DAYS_OF_WEEK,
  DEFAULT_SUBJECTS,
  DEFAULT_WEEKLY_ROUTINE
} from '../data/defaultData';
import {
  buildPresetsForDepartment,
  buildStarterTasksForDepartment,
  buildWeeklyRoutineForDepartment,
  getDepartmentById
} from '../data/departments';
import {
  fetchCloudDailyProgress,
  fetchCloudUserDocument,
  patchCloudUserDocument,
  saveCloudDailyProgress,
  saveCloudUserDocument,
  subscribeCloudDailyProgress,
  subscribeCloudUserDocument,
  type CloudUserDocument,
  type CloudUserPatch
} from '../services/firestoreSync';
import {
  SLOT_COMPLETE_XP,
  calculateLevelProgress,
  computeNextStreak,
  getFocusXpReward,
  getTaskXpReward
} from '../utils/progression';
import { RoutineContext } from './RoutineContextInstance';
import type {
  AuthResult,
  BackupPayload,
  CampusShift,
  DailyProgressRecord,
  DayKey,
  DayPresetType,
  LevelUpCelebration,
  OnboardingPayload,
  RoutineSlot,
  SignupPayload,
  StudentProfile,
  StudentProgression,
  StudyTask,
  Subject,
  ThemeMode,
  ToastItem,
  ToastKind,
  UserAccount,
  ViewMode,
  WeeklyRoutine
} from '../types/routine';

const DEFAULT_DEPT = getDepartmentById('cst');

const DEFAULT_PROFILE: StudentProfile = {
  name: 'Polytechnic Student',
  departmentId: DEFAULT_DEPT.id,
  department: DEFAULT_DEPT.name,
  semester: '4th Semester',
  shift: '2nd',
  polytechnic: 'Dhaka Polytechnic Institute',
  targetGpa: '3.85',
  dailyGoalMinutes: 300,
  profileLocked: false
};

const DEFAULT_PROGRESSION: StudentProgression = {
  xp: 0,
  level: 1,
  completedTasksTotal: 0,
  completedSlotsTotal: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: ''
};

const DEFAULT_TASKS: StudyTask[] = buildStarterTasksForDepartment(DEFAULT_DEPT.id);
const SESSION_STORAGE_KEY = 'poly_current_user';
const PROGRESSION_STORAGE_KEY = 'poly_progression';
const VALID_CLOUD_PROVIDERS = new Set<UserAccount['authProvider']>([
  'firebase-google',
  'firebase-email'
]);
const VALID_HASH_TABS = new Set(['dashboard', 'routine', 'tasks', 'subjects', 'profile']);

function getTodayKey(): DayKey {
  const dayMap: DayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  return dayMap[new Date().getDay()] || 'sat';
}

function getLocalDateStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function normalizeStoredProfile(raw: Partial<StudentProfile> | null | undefined): StudentProfile {
  const dept = getDepartmentById(raw?.departmentId);
  const shift: CampusShift = raw?.shift === '1st' ? '1st' : '2nd';
  return {
    name: raw?.name?.trim() || DEFAULT_PROFILE.name,
    departmentId: dept.id,
    department: raw?.department?.trim() || dept.name,
    semester: raw?.semester?.trim() || DEFAULT_PROFILE.semester,
    shift,
    polytechnic: raw?.polytechnic?.trim() || DEFAULT_PROFILE.polytechnic,
    targetGpa: raw?.targetGpa?.trim() || DEFAULT_PROFILE.targetGpa,
    dailyGoalMinutes:
      typeof raw?.dailyGoalMinutes === 'number' && raw.dailyGoalMinutes > 0
        ? raw.dailyGoalMinutes
        : 300,
    profileLocked: Boolean(raw?.profileLocked)
  };
}

function normalizeProgression(raw: Partial<StudentProgression> | null | undefined): StudentProgression {
  const xp = typeof raw?.xp === 'number' && Number.isFinite(raw.xp) ? Math.max(0, Math.round(raw.xp)) : 0;
  const computed = calculateLevelProgress(xp);
  return {
    xp,
    level: computed.level,
    completedTasksTotal:
      typeof raw?.completedTasksTotal === 'number' && Number.isFinite(raw.completedTasksTotal)
        ? Math.max(0, Math.round(raw.completedTasksTotal))
        : 0,
    completedSlotsTotal:
      typeof raw?.completedSlotsTotal === 'number' && Number.isFinite(raw.completedSlotsTotal)
        ? Math.max(0, Math.round(raw.completedSlotsTotal))
        : 0,
    currentStreak:
      typeof raw?.currentStreak === 'number' && Number.isFinite(raw.currentStreak)
        ? Math.max(0, Math.round(raw.currentStreak))
        : 0,
    longestStreak:
      typeof raw?.longestStreak === 'number' && Number.isFinite(raw.longestStreak)
        ? Math.max(0, Math.round(raw.longestStreak))
        : 0,
    lastActiveDate: typeof raw?.lastActiveDate === 'string' ? raw.lastActiveDate.trim() : ''
  };
}

function readPersistedUser(): UserAccount | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserAccount & { isDemo?: boolean; isGoogle?: boolean };
    if (
      !parsed ||
      !parsed.email ||
      parsed.isDemo ||
      parsed.isGoogle ||
      parsed.id === 'usr-demo-01' ||
      (typeof parsed.id === 'string' && parsed.id.startsWith('usr-google-')) ||
      !VALID_CLOUD_PROVIDERS.has(parsed.authProvider)
    ) {
      localStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }

    const normalized = normalizeStoredProfile(parsed);
    return {
      ...normalized,
      id: parsed.id,
      email: parsed.email,
      avatar: parsed.avatar ?? null,
      authProvider: parsed.authProvider,
      needsOnboarding: Boolean(parsed.needsOnboarding),
      createdAt: parsed.createdAt
    };
  } catch {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    return null;
  }
}

function mapFirebaseError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before finishing.';
    case 'auth/cancelled-popup-request':
      return 'Another sign-in window is already open. Finish or close it first.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google sign-in popup. Allow popups for this site and try again.';
    case 'auth/unauthorized-domain':
      return 'This host is not listed under Firebase Authorized Domains yet. Add it in Firebase Console.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email address or password is incorrect.';
    case 'auth/email-already-in-use':
      return 'An account already exists with this email address. Switch to Sign in instead.';
    case 'auth/weak-password':
      return 'Choose a password with at least 6 characters.';
    case 'auth/invalid-email':
      return 'Enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Internet connection is required to reach Firebase Authentication. Check your connection and try again.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled in Firebase Authentication yet.';
    default:
      return 'Could not complete sign in right now. Check your internet connection and try again.';
  }
}

function buildAccountFromFirebase(
  fbUser: FirebaseUser,
  saved: StudentProfile | null,
  needsOnboardingOverride?: boolean
): UserAccount {
  const isGoogle = fbUser.providerData.some((p) => p.providerId === 'google.com');
  const preferredName =
    saved?.name && saved.name !== 'Polytechnic Student'
      ? saved.name
      : fbUser.displayName || saved?.name || fbUser.email?.split('@')[0] || 'Polytechnic Student';
  const baseProfile = saved
    ? normalizeStoredProfile({
      ...saved,
      name: preferredName
    })
    : {
      ...DEFAULT_PROFILE,
      name: preferredName
    };

  return {
    ...baseProfile,
    id: fbUser.uid,
    email: fbUser.email || '',
    avatar: fbUser.photoURL || null,
    authProvider: isGoogle ? 'firebase-google' : 'firebase-email',
    needsOnboarding: needsOnboardingOverride !== undefined ? needsOnboardingOverride : !saved,
    createdAt: fbUser.metadata.creationTime || new Date().toISOString()
  };
}

export function RoutineProvider({ children }: { children: ReactNode }) {
  const pendingSignupProfileRef = useRef<StudentProfile | null>(null);
  const authActionInFlightRef = useRef<boolean>(false);
  const cloudDocExistsRef = useRef<boolean>(false);
  const cloudCreatedAtRef = useRef<unknown>(undefined);
  const inFlightUserWritesRef = useRef<number>(0);
  const inFlightProgressWritesRef = useRef<number>(0);
  const userWriteQueueRef = useRef<Promise<void>>(Promise.resolve());
  const progressWriteQueueRef = useRef<Promise<void>>(Promise.resolve());

  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('routine_theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => readPersistedUser());
  const [authReady, setAuthReady] = useState<boolean>(() => auth === null);

  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const initialUser = readPersistedUser();
    if (!initialUser || initialUser.needsOnboarding) {
      return 'landing';
    }
    const rawHash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
    if (VALID_HASH_TABS.has(rawHash)) {
      return 'app';
    }
    try {
      const saved = localStorage.getItem('poly_view_mode');
      return saved === 'app' ? 'app' : 'landing';
    } catch {
      return 'landing';
    }
  });

  const [activeDay, setActiveDay] = useState<DayKey>(() => getTodayKey());

  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const cached = localStorage.getItem('student_profile');
      if (cached) {
        return normalizeStoredProfile(JSON.parse(cached) as Partial<StudentProfile>);
      }
    } catch {
      localStorage.removeItem('student_profile');
    }
    return DEFAULT_PROFILE;
  });

  const [subjects, setSubjects] = useState<Subject[]>(() => {
    try {
      const cached = localStorage.getItem('cached_subjects');
      if (cached) {
        const parsed = JSON.parse(cached) as Subject[];
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0]?.name) {
          return parsed;
        }
      }
    } catch {
      localStorage.removeItem('cached_subjects');
    }
    return DEFAULT_SUBJECTS;
  });

  const [weeklyRoutine, setWeeklyRoutine] = useState<WeeklyRoutine>(() => {
    try {
      const cached = localStorage.getItem('cached_routine');
      if (cached) {
        const parsed = JSON.parse(cached) as WeeklyRoutine;
        if (parsed && parsed.sat && Array.isArray(parsed.sat) && parsed.sat.length > 0) {
          return parsed;
        }
      }
    } catch {
      localStorage.removeItem('cached_routine');
    }
    return DEFAULT_WEEKLY_ROUTINE;
  });

  const [tasks, setTasks] = useState<StudyTask[]>(() => {
    try {
      const cached = localStorage.getItem('cached_tasks');
      if (cached) return JSON.parse(cached) as StudyTask[];
    } catch {
      localStorage.removeItem('cached_tasks');
    }
    return DEFAULT_TASKS;
  });

  const todayDateStr = getLocalDateStr();

  const [completedSlots, setCompletedSlots] = useState<string[]>(() => {
    try {
      const cached = localStorage.getItem(`cached_completed_${todayDateStr}`);
      if (cached) return JSON.parse(cached) as string[];
    } catch {
      localStorage.removeItem(`cached_completed_${todayDateStr}`);
    }
    return [];
  });

  const [todayFocusMinutes, setTodayFocusMinutes] = useState<number>(() => {
    try {
      const cached = localStorage.getItem(`cached_focus_${todayDateStr}`);
      return cached ? parseInt(cached, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [todaySessionsCompleted, setTodaySessionsCompleted] = useState<number>(() => {
    try {
      const cached = localStorage.getItem(`cached_sessions_${todayDateStr}`);
      return cached ? parseInt(cached, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [totalFocusMinutes, setTotalFocusMinutes] = useState<number>(() => {
    try {
      const cached = localStorage.getItem('cached_total_focus');
      return cached ? parseInt(cached, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [progression, setProgression] = useState<StudentProgression>(() => {
    try {
      const cached = localStorage.getItem(PROGRESSION_STORAGE_KEY);
      if (cached) return normalizeProgression(JSON.parse(cached) as Partial<StudentProgression>);
    } catch {
      localStorage.removeItem(PROGRESSION_STORAGE_KEY);
    }
    return DEFAULT_PROGRESSION;
  });

  const [levelUpEvent, setLevelUpEvent] = useState<LevelUpCelebration | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissLevelUp = useCallback(() => {
    setLevelUpEvent(null);
  }, []);

  const latestRef = useRef({
    currentUser,
    profile,
    subjects,
    weeklyRoutine,
    tasks,
    theme,
    completedSlots,
    todayFocusMinutes,
    todaySessionsCompleted,
    totalFocusMinutes,
    progression
  });

  useEffect(() => {
    latestRef.current = {
      currentUser,
      profile,
      subjects,
      weeklyRoutine,
      tasks,
      theme,
      completedSlots,
      todayFocusMinutes,
      todaySessionsCompleted,
      totalFocusMinutes,
      progression
    };
  }, [
    currentUser,
    profile,
    subjects,
    weeklyRoutine,
    tasks,
    theme,
    completedSlots,
    todayFocusMinutes,
    todaySessionsCompleted,
    totalFocusMinutes,
    progression
  ]);

  const showToast = useCallback((message: string, type: ToastKind = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-mode', theme);
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
    localStorage.setItem('routine_theme', theme);
  }, [theme]);

  const isCloudEligibleUser = useCallback((user: UserAccount | null | undefined): boolean => {
    if (!user || !db || !auth?.currentUser) return false;
    return auth.currentUser.uid === user.id;
  }, []);

  const pushUserDocToCloud = useCallback(
    async (overrides?: {
      user?: UserAccount | null;
      profile?: StudentProfile;
      profileLocked?: boolean;
      subjects?: Subject[];
      weeklyRoutine?: WeeklyRoutine;
      tasks?: StudyTask[];
      theme?: ThemeMode;
      totalFocusMinutes?: number;
      progression?: StudentProgression;
      onboardingComplete?: boolean;
      forceFullWrite?: boolean;
      silentError?: boolean;
    }): Promise<boolean> => {
      const snap = latestRef.current;
      const targetUser = overrides?.user !== undefined ? overrides.user : snap.currentUser;
      if (!targetUser || !isCloudEligibleUser(targetUser)) return false;

      const baseProfile = overrides?.profile ?? snap.profile;
      const targetProfile: StudentProfile =
        overrides?.profileLocked !== undefined
          ? { ...baseProfile, profileLocked: overrides.profileLocked }
          : baseProfile;
      const targetSubjects = overrides?.subjects ?? snap.subjects;
      const targetRoutine = overrides?.weeklyRoutine ?? snap.weeklyRoutine;
      const targetTasks = overrides?.tasks ?? snap.tasks;
      const targetTheme = overrides?.theme ?? snap.theme;
      const targetTotalFocus = overrides?.totalFocusMinutes ?? snap.totalFocusMinutes;
      const targetProg = overrides?.progression ?? snap.progression;
      const onboardingComplete =
        overrides?.onboardingComplete ?? !targetUser.needsOnboarding;

      const fullPayload = {
        email: targetUser.email,
        name: targetProfile.name,
        departmentId: targetProfile.departmentId,
        department: targetProfile.department,
        semester: targetProfile.semester,
        shift: targetProfile.shift,
        polytechnic: targetProfile.polytechnic,
        targetGpa: targetProfile.targetGpa,
        dailyGoalMinutes: targetProfile.dailyGoalMinutes || 300,
        profileLocked: Boolean(targetProfile.profileLocked),
        theme: targetTheme,
        subjects: targetSubjects,
        weeklyRoutine: targetRoutine,
        tasks: targetTasks,
        onboardingComplete,
        totalFocusMinutes: targetTotalFocus,
        xp: targetProg.xp,
        level: targetProg.level,
        completedTasksTotal: targetProg.completedTasksTotal,
        completedSlotsTotal: targetProg.completedSlotsTotal,
        currentStreak: targetProg.currentStreak,
        longestStreak: targetProg.longestStreak,
        lastActiveDate: targetProg.lastActiveDate,
        createdAt: targetUser.createdAt
      };

      const patch: CloudUserPatch = {};
      if (overrides?.profile) {
        patch.name = targetProfile.name;
        patch.departmentId = targetProfile.departmentId;
        patch.department = targetProfile.department;
        patch.semester = targetProfile.semester;
        patch.shift = targetProfile.shift;
        patch.polytechnic = targetProfile.polytechnic;
        patch.targetGpa = targetProfile.targetGpa;
        patch.dailyGoalMinutes = targetProfile.dailyGoalMinutes || 300;
        patch.profileLocked = Boolean(targetProfile.profileLocked);
      } else if (overrides?.profileLocked !== undefined) {
        patch.profileLocked = Boolean(overrides.profileLocked);
      }
      if (overrides?.subjects) patch.subjects = targetSubjects;
      if (overrides?.weeklyRoutine) patch.weeklyRoutine = targetRoutine;
      if (overrides?.tasks) patch.tasks = targetTasks;
      if (overrides?.theme) patch.theme = targetTheme;
      if (overrides?.totalFocusMinutes !== undefined)
        patch.totalFocusMinutes = targetTotalFocus;
      if (overrides?.progression) {
        patch.xp = targetProg.xp;
        patch.level = targetProg.level;
        patch.completedTasksTotal = targetProg.completedTasksTotal;
        patch.completedSlotsTotal = targetProg.completedSlotsTotal;
        patch.currentStreak = targetProg.currentStreak;
        patch.longestStreak = targetProg.longestStreak;
        patch.lastActiveDate = targetProg.lastActiveDate;
      }
      if (overrides?.onboardingComplete !== undefined) {
        patch.onboardingComplete = onboardingComplete;
      }

      const executeWrite = async (): Promise<boolean> => {
        if (overrides?.forceFullWrite) {
          const res = await saveCloudUserDocument(targetUser.id, fullPayload, {
            docAlreadyExists: cloudDocExistsRef.current,
            existingCreatedAt: cloudCreatedAtRef.current
          });
          if (res.ok) {
            cloudDocExistsRef.current = true;
            if (cloudCreatedAtRef.current === undefined && targetUser.createdAt) {
              cloudCreatedAtRef.current = targetUser.createdAt;
            }
            return true;
          }
          if (!overrides?.silentError) {
            showToast(
              `Could not save to cloud (${res.code || 'sync-error'}). Check connection or refresh.`,
              'error'
            );
          }
          return false;
        }

        const res = await patchCloudUserDocument(targetUser.id, patch, fullPayload);
        if (res.ok) {
          cloudDocExistsRef.current = true;
          return true;
        }
        if (!overrides?.silentError) {
          showToast(
            `Could not save to cloud (${res.code || 'sync-error'}). Check connection or refresh.`,
            'error'
          );
        }
        return false;
      };

      inFlightUserWritesRef.current += 1;
      const queued = userWriteQueueRef.current.then(executeWrite, executeWrite);
      userWriteQueueRef.current = queued.then(
        () => undefined,
        () => undefined
      );
      try {
        return await queued;
      } finally {
        inFlightUserWritesRef.current = Math.max(0, inFlightUserWritesRef.current - 1);
      }
    },
    [isCloudEligibleUser, showToast]
  );

  const pushDailyProgressToCloud = useCallback(
    async (overrides?: {
      user?: UserAccount | null;
      completedSlots?: string[];
      focusMinutes?: number;
      sessionsCompleted?: number;
    }): Promise<boolean> => {
      const snap = latestRef.current;
      const targetUser = overrides?.user !== undefined ? overrides.user : snap.currentUser;
      if (!targetUser || !isCloudEligibleUser(targetUser)) return false;

      const record: DailyProgressRecord = {
        date: todayDateStr,
        completedSlots: overrides?.completedSlots ?? snap.completedSlots,
        focusMinutes: overrides?.focusMinutes ?? snap.todayFocusMinutes,
        sessionsCompleted: overrides?.sessionsCompleted ?? snap.todaySessionsCompleted
      };

      const executeWrite = async (): Promise<boolean> => {
        const res = await saveCloudDailyProgress(targetUser.id, record);
        if (!res.ok) {
          showToast(
            `Could not sync daily progress (${res.code || 'sync-error'}).`,
            'error'
          );
        }
        return res.ok;
      };

      inFlightProgressWritesRef.current += 1;
      const queued = progressWriteQueueRef.current.then(executeWrite, executeWrite);
      progressWriteQueueRef.current = queued.then(
        () => undefined,
        () => undefined
      );
      try {
        return await queued;
      } finally {
        inFlightProgressWritesRef.current = Math.max(0, inFlightProgressWritesRef.current - 1);
      }
    },
    [isCloudEligibleUser, showToast, todayDateStr]
  );

  const applyCloudUserDoc = useCallback(
    (cloudDoc: CloudUserDocument, fbUser: FirebaseUser | null): UserAccount => {
      cloudDocExistsRef.current = true;
      if (cloudDoc.createdAt !== undefined) {
        cloudCreatedAtRef.current = cloudDoc.createdAt;
      }

      const normalized = normalizeStoredProfile({
        name: cloudDoc.name,
        departmentId: cloudDoc.departmentId,
        department: cloudDoc.department,
        semester: cloudDoc.semester,
        shift: cloudDoc.shift,
        polytechnic: cloudDoc.polytechnic,
        targetGpa: cloudDoc.targetGpa,
        dailyGoalMinutes: cloudDoc.dailyGoalMinutes,
        profileLocked: cloudDoc.profileLocked
      });

      const dept = getDepartmentById(normalized.departmentId);
      const nextSubjects =
        Array.isArray(cloudDoc.subjects) && cloudDoc.subjects.length > 0
          ? cloudDoc.subjects
          : dept.subjects;
      const nextRoutine =
        cloudDoc.weeklyRoutine && Array.isArray(cloudDoc.weeklyRoutine.sat)
          ? cloudDoc.weeklyRoutine
          : buildWeeklyRoutineForDepartment(dept.id, normalized.shift);
      const nextTasks = Array.isArray(cloudDoc.tasks) ? cloudDoc.tasks : [];
      const nextTotalFocus =
        typeof cloudDoc.totalFocusMinutes === 'number' && cloudDoc.totalFocusMinutes >= 0
          ? cloudDoc.totalFocusMinutes
          : 0;
      const nextProg = normalizeProgression({
        xp: cloudDoc.xp,
        level: cloudDoc.level,
        completedTasksTotal: cloudDoc.completedTasksTotal,
        completedSlotsTotal: cloudDoc.completedSlotsTotal,
        currentStreak: cloudDoc.currentStreak,
        longestStreak: cloudDoc.longestStreak,
        lastActiveDate: cloudDoc.lastActiveDate
      });

      const account: UserAccount = fbUser
        ? buildAccountFromFirebase(fbUser, normalized, !cloudDoc.onboardingComplete)
        : {
          ...normalized,
          id: cloudDoc.uid,
          email: cloudDoc.email,
          avatar: latestRef.current.currentUser?.avatar ?? null,
          authProvider: latestRef.current.currentUser?.authProvider || 'firebase-email',
          needsOnboarding: !cloudDoc.onboardingComplete,
          createdAt:
            typeof cloudDoc.createdAt === 'string'
              ? cloudDoc.createdAt
              : latestRef.current.currentUser?.createdAt
        };

      const nextTheme =
        cloudDoc.theme === 'dark' || cloudDoc.theme === 'light'
          ? cloudDoc.theme
          : latestRef.current.theme;

      latestRef.current = {
        ...latestRef.current,
        profile: normalized,
        subjects: nextSubjects,
        weeklyRoutine: nextRoutine,
        tasks: nextTasks,
        totalFocusMinutes: nextTotalFocus,
        progression: nextProg,
        currentUser: account,
        theme: nextTheme
      };

      setProfile(normalized);
      setSubjects(nextSubjects);
      setWeeklyRoutine(nextRoutine);
      setTasks(nextTasks);
      setTotalFocusMinutes(nextTotalFocus);
      setProgression(nextProg);
      setCurrentUser(account);

      if (cloudDoc.theme === 'dark' || cloudDoc.theme === 'light') {
        setThemeState(cloudDoc.theme);
      }

      localStorage.setItem('student_profile', JSON.stringify(normalized));
      localStorage.setItem('cached_subjects', JSON.stringify(nextSubjects));
      localStorage.setItem('cached_routine', JSON.stringify(nextRoutine));
      localStorage.setItem('cached_tasks', JSON.stringify(nextTasks));
      localStorage.setItem('cached_total_focus', String(nextTotalFocus));
      localStorage.setItem(PROGRESSION_STORAGE_KEY, JSON.stringify(nextProg));
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(account));

      return account;
    },
    []
  );

  const applyCloudDailyProgress = useCallback(
    (record: DailyProgressRecord) => {
      latestRef.current = {
        ...latestRef.current,
        completedSlots: record.completedSlots,
        todayFocusMinutes: record.focusMinutes,
        todaySessionsCompleted: record.sessionsCompleted
      };
      setCompletedSlots(record.completedSlots);
      setTodayFocusMinutes(record.focusMinutes);
      setTodaySessionsCompleted(record.sessionsCompleted);
      localStorage.setItem(`cached_completed_${todayDateStr}`, JSON.stringify(record.completedSlots));
      localStorage.setItem(`cached_focus_${todayDateStr}`, String(record.focusMinutes));
      localStorage.setItem(`cached_sessions_${todayDateStr}`, String(record.sessionsCompleted));
    },
    [todayDateStr]
  );

  const persistLocalWorkspace = useCallback(
    (nextSubjects: Subject[], nextRoutine: WeeklyRoutine, nextTasks: StudyTask[]) => {
      localStorage.setItem('cached_subjects', JSON.stringify(nextSubjects));
      localStorage.setItem('cached_routine', JSON.stringify(nextRoutine));
      localStorage.setItem('cached_tasks', JSON.stringify(nextTasks));
    },
    []
  );

  const applyXpUpdate = useCallback(
    (
      deltaXp: number,
      deltas: { tasksDelta?: number; slotsDelta?: number },
      reason: string
    ): StudentProgression => {
      const prev = latestRef.current.progression;
      const prevInfo = calculateLevelProgress(prev.xp);
      const nextXp = Math.max(0, prev.xp + deltaXp);
      const nextInfo = calculateLevelProgress(nextXp);

      const streakInfo =
        deltaXp > 0
          ? computeNextStreak(prev.lastActiveDate, todayDateStr, prev.currentStreak, prev.longestStreak)
          : {
            currentStreak: prev.currentStreak,
            longestStreak: prev.longestStreak,
            lastActiveDate: prev.lastActiveDate
          };

      const nextProg: StudentProgression = {
        xp: nextXp,
        level: nextInfo.level,
        completedTasksTotal: Math.max(0, prev.completedTasksTotal + (deltas.tasksDelta || 0)),
        completedSlotsTotal: Math.max(0, prev.completedSlotsTotal + (deltas.slotsDelta || 0)),
        currentStreak: streakInfo.currentStreak,
        longestStreak: streakInfo.longestStreak,
        lastActiveDate: streakInfo.lastActiveDate
      };

      latestRef.current = { ...latestRef.current, progression: nextProg };
      setProgression(nextProg);
      localStorage.setItem(PROGRESSION_STORAGE_KEY, JSON.stringify(nextProg));

      if (nextInfo.level > prevInfo.level) {
        setLevelUpEvent({
          previousLevel: prevInfo.level,
          newLevel: nextInfo.level,
          newTitle: nextInfo.title,
          xp: nextXp,
          reason
        });
      }

      return nextProg;
    },
    [todayDateStr]
  );

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      latestRef.current = { ...latestRef.current, theme: mode };
      setThemeState(mode);
      void pushUserDocToCloud({ theme: mode });
    },
    [pushUserDocToCloud]
  );

  // Sync Firebase Auth observer + hydrate Cloud Firestore automatically on reload
  useEffect(() => {
    if (!auth) return;
    let active = true;

    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      void (async () => {
        if (!active) return;

        if (!fbUser) {
          cloudDocExistsRef.current = false;
          cloudCreatedAtRef.current = undefined;
          localStorage.removeItem(SESSION_STORAGE_KEY);
          setCurrentUser(null);
          setAuthReady(true);
          return;
        }

        if (authActionInFlightRef.current || pendingSignupProfileRef.current) {
          const pending = pendingSignupProfileRef.current;
          if (pending) {
            const account = buildAccountFromFirebase(fbUser, pending, false);
            setCurrentUser(account);
            localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(account));
          }
          setAuthReady(true);
          return;
        }

        const [userRes, progressRes] = await Promise.all([
          fetchCloudUserDocument(fbUser.uid),
          fetchCloudDailyProgress(fbUser.uid, todayDateStr)
        ]);
        if (!active) return;

        if (userRes.exists) {
          cloudDocExistsRef.current = true;
          cloudCreatedAtRef.current = userRes.rawCreatedAt;
        } else {
          cloudDocExistsRef.current = false;
          cloudCreatedAtRef.current = undefined;
        }

        if (userRes.exists && userRes.data && userRes.data.onboardingComplete) {
          applyCloudUserDoc(userRes.data, fbUser);
          if (progressRes.exists && progressRes.data) {
            applyCloudDailyProgress(progressRes.data);
          } else {
            applyCloudDailyProgress({
              date: todayDateStr,
              completedSlots: [],
              focusMinutes: 0,
              sessionsCompleted: 0
            });
          }
        } else {
          const account = buildAccountFromFirebase(fbUser, null, true);
          setCurrentUser(account);
          localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(account));
        }

        setAuthReady(true);
      })();
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [applyCloudDailyProgress, applyCloudUserDoc, todayDateStr]);

  // Automatic real-time Firestore sync across all open devices
  const activeCloudUid =
    currentUser && !currentUser.needsOnboarding ? currentUser.id : null;

  useEffect(() => {
    if (!activeCloudUid || !db) return;

    const unsubUser = subscribeCloudUserDocument(activeCloudUid, (cloudDoc) => {
      if (inFlightUserWritesRef.current > 0) return;
      if (!cloudDoc || !cloudDoc.onboardingComplete) return;
      applyCloudUserDoc(cloudDoc, auth?.currentUser ?? null);
    });

    const unsubProgress = subscribeCloudDailyProgress(activeCloudUid, todayDateStr, (record) => {
      if (inFlightProgressWritesRef.current > 0) return;
      if (!record) return;
      applyCloudDailyProgress(record);
    });

    return () => {
      unsubUser();
      unsubProgress();
    };
  }, [activeCloudUid, applyCloudDailyProgress, applyCloudUserDoc, todayDateStr]);

  const switchViewMode = useCallback(
    (mode: ViewMode) => {
      if (mode === 'app' && (!currentUser || currentUser.needsOnboarding)) {
        setViewMode('landing');
        localStorage.setItem('poly_view_mode', 'landing');
        return;
      }
      setViewMode(mode);
      localStorage.setItem('poly_view_mode', mode);
    },
    [currentUser]
  );

  const hydrateAfterFirebaseAuth = useCallback(
    async (fbUser: FirebaseUser, toastPrefix: string): Promise<AuthResult> => {
      const [userRes, progressRes] = await Promise.all([
        fetchCloudUserDocument(fbUser.uid),
        fetchCloudDailyProgress(fbUser.uid, todayDateStr)
      ]);

      if (userRes.exists) {
        cloudDocExistsRef.current = true;
        cloudCreatedAtRef.current = userRes.rawCreatedAt;
      } else {
        cloudDocExistsRef.current = false;
        cloudCreatedAtRef.current = undefined;
      }

      if (userRes.exists && userRes.data && userRes.data.onboardingComplete) {
        const account = applyCloudUserDoc(userRes.data, fbUser);
        if (progressRes.exists && progressRes.data) {
          applyCloudDailyProgress(progressRes.data);
        } else {
          applyCloudDailyProgress({
            date: todayDateStr,
            completedSlots: [],
            focusMinutes: 0,
            sessionsCompleted: 0
          });
        }
        setViewMode('app');
        localStorage.setItem('poly_view_mode', 'app');
        showToast(`${toastPrefix} ${account.name}`, 'success');
        return { ok: true, needsOnboarding: false };
      }

      const account = buildAccountFromFirebase(fbUser, null, true);
      setCurrentUser(account);
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(account));
      showToast('Account verified. Pick your department and shift.', 'success');
      return { ok: true, needsOnboarding: true };
    },
    [applyCloudDailyProgress, applyCloudUserDoc, showToast, todayDateStr]
  );

  const login = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        return {
          ok: false,
          error: 'Internet connection is required to sign in to PolyRoutine.'
        };
      }
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail || !password) {
        return { ok: false, error: 'Enter both your email address and password.' };
      }
      if (!auth) {
        return { ok: false, error: 'Firebase Authentication is unavailable right now.' };
      }

      authActionInFlightRef.current = true;
      try {
        const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
        return await hydrateAfterFirebaseAuth(cred.user, 'Welcome back,');
      } catch (err) {
        return { ok: false, error: mapFirebaseError(err) };
      } finally {
        authActionInFlightRef.current = false;
      }
    },
    [hydrateAfterFirebaseAuth]
  );

  const googleLogin = useCallback(async (): Promise<AuthResult> => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return {
        ok: false,
        error: 'Internet connection is required to sign in with Google.'
      };
    }
    if (!auth || !googleProvider) {
      return { ok: false, error: 'Google Sign-In is unavailable right now.' };
    }

    authActionInFlightRef.current = true;
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return await hydrateAfterFirebaseAuth(result.user, 'Signed in with Google as');
    } catch (err) {
      return { ok: false, error: mapFirebaseError(err) };
    } finally {
      authActionInFlightRef.current = false;
    }
  }, [hydrateAfterFirebaseAuth]);

  const signup = useCallback(
    async (userData: SignupPayload): Promise<AuthResult> => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        return {
          ok: false,
          error: 'Internet connection is required to create your PolyRoutine account.'
        };
      }
      const cleanName = userData.name.trim();
      const cleanEmail = userData.email.trim().toLowerCase();
      if (!cleanName || !cleanEmail || !userData.password) {
        return { ok: false, error: 'Enter your full name, email address, and password.' };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: 'Enter a valid email address.' };
      }
      if (userData.password.length < 6) {
        return { ok: false, error: 'Password must be at least 6 characters long.' };
      }
      if (!auth) {
        return { ok: false, error: 'Firebase Authentication is unavailable right now.' };
      }

      const dept = getDepartmentById(userData.departmentId);
      const shift: CampusShift = userData.shift === '1st' ? '1st' : '2nd';
      const studentProfile: StudentProfile = {
        name: cleanName,
        departmentId: dept.id,
        department: dept.name,
        semester: userData.semester || '4th Semester',
        shift,
        polytechnic: userData.polytechnic.trim() || 'Dhaka Polytechnic Institute',
        targetGpa: userData.targetGpa?.trim() || '3.85',
        dailyGoalMinutes: 300,
        profileLocked: false
      };

      pendingSignupProfileRef.current = studentProfile;
      authActionInFlightRef.current = true;
      try {
        const cred = await createUserWithEmailAndPassword(auth, cleanEmail, userData.password);
        const uid = cred.user.uid;
        await updateFirebaseProfile(cred.user, { displayName: cleanName }).catch(() => undefined);

        const sessionUser: UserAccount = {
          ...studentProfile,
          id: uid,
          email: cleanEmail,
          avatar: null,
          authProvider: 'firebase-email',
          needsOnboarding: false,
          createdAt: cred.user.metadata.creationTime || new Date().toISOString()
        };

        const nextSubjects = dept.subjects;
        const nextRoutine = buildWeeklyRoutineForDepartment(dept.id, shift);
        const nextTasks = buildStarterTasksForDepartment(dept.id);

        setProfile(studentProfile);
        setSubjects(nextSubjects);
        setWeeklyRoutine(nextRoutine);
        setTasks(nextTasks);
        setProgression(DEFAULT_PROGRESSION);
        setTotalFocusMinutes(0);
        applyCloudDailyProgress({
          date: todayDateStr,
          completedSlots: [],
          focusMinutes: 0,
          sessionsCompleted: 0
        });
        persistLocalWorkspace(nextSubjects, nextRoutine, nextTasks);
        localStorage.setItem('student_profile', JSON.stringify(studentProfile));
        localStorage.setItem('cached_total_focus', '0');
        localStorage.setItem(PROGRESSION_STORAGE_KEY, JSON.stringify(DEFAULT_PROGRESSION));

        cloudDocExistsRef.current = false;
        cloudCreatedAtRef.current = undefined;

        await Promise.all([
          pushUserDocToCloud({
            user: sessionUser,
            profile: studentProfile,
            subjects: nextSubjects,
            weeklyRoutine: nextRoutine,
            tasks: nextTasks,
            totalFocusMinutes: 0,
            progression: DEFAULT_PROGRESSION,
            onboardingComplete: true,
            forceFullWrite: true
          }),
          pushDailyProgressToCloud({
            user: sessionUser,
            completedSlots: [],
            focusMinutes: 0,
            sessionsCompleted: 0
          })
        ]);

        setCurrentUser(sessionUser);
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
        setViewMode('app');
        localStorage.setItem('poly_view_mode', 'app');
        showToast(`Account created for ${dept.shortCode} (${shift} Shift)`, 'success');
        return { ok: true, needsOnboarding: false };
      } catch (err) {
        return { ok: false, error: mapFirebaseError(err) };
      } finally {
        pendingSignupProfileRef.current = null;
        authActionInFlightRef.current = false;
      }
    },
    [
      applyCloudDailyProgress,
      persistLocalWorkspace,
      pushDailyProgressToCloud,
      pushUserDocToCloud,
      showToast,
      todayDateStr
    ]
  );

  const completeOnboarding = useCallback(
    async (data: OnboardingPayload): Promise<boolean> => {
      if (!currentUser) return false;
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        showToast('Connect to the internet to finish setting up your account', 'error');
        return false;
      }
      const dept = getDepartmentById(data.departmentId);
      const shift: CampusShift = data.shift === '1st' ? '1st' : '2nd';
      const resolvedName =
        currentUser.name && currentUser.name !== 'Polytechnic Student'
          ? currentUser.name
          : auth?.currentUser?.displayName ||
          currentUser.email.split('@')[0] ||
          'Polytechnic Student';

      const nextProfile: StudentProfile = {
        name: resolvedName,
        departmentId: dept.id,
        department: dept.name,
        semester: data.semester || '4th Semester',
        shift,
        polytechnic: data.polytechnic.trim() || 'Dhaka Polytechnic Institute',
        targetGpa: data.targetGpa?.trim() || '3.85',
        dailyGoalMinutes: 300,
        profileLocked: false
      };

      const nextUser: UserAccount = {
        ...currentUser,
        ...nextProfile,
        needsOnboarding: false
      };

      const nextSubjects = dept.subjects;
      const nextRoutine = buildWeeklyRoutineForDepartment(dept.id, shift);
      const nextTasks = buildStarterTasksForDepartment(dept.id);

      latestRef.current = {
        ...latestRef.current,
        profile: nextProfile,
        subjects: nextSubjects,
        weeklyRoutine: nextRoutine,
        tasks: nextTasks,
        progression: DEFAULT_PROGRESSION,
        totalFocusMinutes: 0
      };
      setProfile(nextProfile);
      setSubjects(nextSubjects);
      setWeeklyRoutine(nextRoutine);
      setTasks(nextTasks);
      setProgression(DEFAULT_PROGRESSION);
      setTotalFocusMinutes(0);
      applyCloudDailyProgress({
        date: todayDateStr,
        completedSlots: [],
        focusMinutes: 0,
        sessionsCompleted: 0
      });
      persistLocalWorkspace(nextSubjects, nextRoutine, nextTasks);
      localStorage.setItem('student_profile', JSON.stringify(nextProfile));
      localStorage.setItem('cached_total_focus', '0');
      localStorage.setItem(PROGRESSION_STORAGE_KEY, JSON.stringify(DEFAULT_PROGRESSION));

      authActionInFlightRef.current = true;
      let cloudOk: boolean;
      try {
        const [userSaved] = await Promise.all([
          pushUserDocToCloud({
            user: nextUser,
            profile: nextProfile,
            subjects: nextSubjects,
            weeklyRoutine: nextRoutine,
            tasks: nextTasks,
            totalFocusMinutes: 0,
            progression: DEFAULT_PROGRESSION,
            onboardingComplete: true,
            forceFullWrite: true,
            silentError: true
          }),
          pushDailyProgressToCloud({
            user: nextUser,
            completedSlots: [],
            focusMinutes: 0,
            sessionsCompleted: 0
          })
        ]);
        cloudOk = userSaved;
      } catch {
        cloudOk = false;
      } finally {
        authActionInFlightRef.current = false;
      }

      if (!cloudOk) {
        showToast('Could not save setup to Firebase. Check your connection and try again.', 'error');
        return false;
      }

      latestRef.current = { ...latestRef.current, currentUser: nextUser };
      setCurrentUser(nextUser);
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextUser));
      setViewMode('app');
      localStorage.setItem('poly_view_mode', 'app');
      showToast(`Workstation ready for ${dept.shortCode} (${shift} Shift)`, 'success');
      return true;
    },
    [
      applyCloudDailyProgress,
      currentUser,
      persistLocalWorkspace,
      pushDailyProgressToCloud,
      pushUserDocToCloud,
      showToast,
      todayDateStr
    ]
  );

  const logout = useCallback(async () => {
    if (auth && auth.currentUser) {
      await signOut(auth).catch(() => undefined);
    }
    cloudDocExistsRef.current = false;
    cloudCreatedAtRef.current = undefined;
    setCurrentUser(null);
    setCompletedSlots([]);
    setTodayFocusMinutes(0);
    setTodaySessionsCompleted(0);
    setTotalFocusMinutes(0);
    setProgression(DEFAULT_PROGRESSION);
    setLevelUpEvent(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setViewMode('landing');
    localStorage.setItem('poly_view_mode', 'landing');
    showToast('Signed out of PolyRoutine', 'info');
  }, [showToast]);

  const toggleProfileLock = useCallback(
    (explicitLocked?: boolean) => {
      const currentProfile = latestRef.current.profile;
      const currentUsr = latestRef.current.currentUser;
      const nextLocked =
        explicitLocked !== undefined ? explicitLocked : !currentProfile.profileLocked;
      const nextProfile: StudentProfile = { ...currentProfile, profileLocked: nextLocked };

      latestRef.current = { ...latestRef.current, profile: nextProfile };
      setProfile(nextProfile);
      localStorage.setItem('student_profile', JSON.stringify(nextProfile));

      let nextUser = currentUsr;
      if (currentUsr) {
        nextUser = { ...currentUsr, profileLocked: nextLocked };
        latestRef.current = { ...latestRef.current, currentUser: nextUser };
        setCurrentUser(nextUser);
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextUser));
      }

      void pushUserDocToCloud({ user: nextUser, profileLocked: nextLocked });
      showToast(
        nextLocked
          ? 'Academic track locked to prevent accidental changes'
          : 'Academic track open for editing',
        'info'
      );
    },
    [pushUserDocToCloud, showToast]
  );

  const updateProfile = useCallback(
    (updatedFields: Partial<StudentProfile>, reseedDepartment = false) => {
      const currentProfile = latestRef.current.profile;
      const currentUsr = latestRef.current.currentUser;
      const mergedRaw: Partial<StudentProfile> = { ...currentProfile, ...updatedFields };
      if (updatedFields.departmentId) {
        const nextDept = getDepartmentById(updatedFields.departmentId);
        mergedRaw.departmentId = nextDept.id;
        mergedRaw.department = nextDept.name;
      }
      const next = normalizeStoredProfile(mergedRaw);
      latestRef.current = { ...latestRef.current, profile: next };
      setProfile(next);
      localStorage.setItem('student_profile', JSON.stringify(next));

      let nextUser: UserAccount | null = currentUsr;
      if (currentUsr) {
        nextUser = { ...currentUsr, ...next, needsOnboarding: false };
        latestRef.current = { ...latestRef.current, currentUser: nextUser };
        setCurrentUser(nextUser);
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextUser));
      }

      if (reseedDepartment) {
        const dept = getDepartmentById(next.departmentId);
        const nextSubjects = dept.subjects;
        const nextRoutine = buildWeeklyRoutineForDepartment(dept.id, next.shift);
        latestRef.current = {
          ...latestRef.current,
          subjects: nextSubjects,
          weeklyRoutine: nextRoutine
        };
        setSubjects(nextSubjects);
        setWeeklyRoutine(nextRoutine);
        persistLocalWorkspace(nextSubjects, nextRoutine, latestRef.current.tasks);
        void pushUserDocToCloud({
          user: nextUser,
          profile: next,
          subjects: nextSubjects,
          weeklyRoutine: nextRoutine
        });
        showToast(
          `Updated to ${dept.shortCode} subjects and ${next.shift} Shift timetable`,
          'success'
        );
      } else {
        void pushUserDocToCloud({ user: nextUser, profile: next });
        showToast('Profile settings saved', 'success');
      }
    },
    [persistLocalWorkspace, pushUserDocToCloud, showToast]
  );

  const addSubject = (newSub: Omit<Subject, 'id'>) => {
    const snap = latestRef.current;
    const dept = getDepartmentById(snap.profile.departmentId);
    const item: Subject = {
      id: `sub-${Date.now()}`,
      name: newSub.name.trim(),
      code: (newSub.code || dept.shortCode).toUpperCase().trim(),
      color: newSub.color || 'periwinkle',
      topics: newSub.topics?.trim()
    };
    const updated = [...snap.subjects, item];
    latestRef.current = { ...latestRef.current, subjects: updated };
    setSubjects(updated);
    persistLocalWorkspace(updated, snap.weeklyRoutine, snap.tasks);
    void pushUserDocToCloud({ subjects: updated });
    showToast(`Subject “${item.name}” created`, 'success');
  };

  const updateSubject = (id: string, updatedFields: Partial<Omit<Subject, 'id'>>) => {
    const snap = latestRef.current;
    const updated = snap.subjects.map((sub) => (sub.id === id ? { ...sub, ...updatedFields } : sub));
    latestRef.current = { ...latestRef.current, subjects: updated };
    setSubjects(updated);
    persistLocalWorkspace(updated, snap.weeklyRoutine, snap.tasks);
    void pushUserDocToCloud({ subjects: updated });
    showToast('Subject updated', 'success');
  };

  const deleteSubject = (id: string) => {
    const snap = latestRef.current;
    const updated = snap.subjects.filter((sub) => sub.id !== id);
    latestRef.current = { ...latestRef.current, subjects: updated };
    setSubjects(updated);
    persistLocalWorkspace(updated, snap.weeklyRoutine, snap.tasks);
    void pushUserDocToCloud({ subjects: updated });
    showToast('Subject removed', 'info');
  };

  const addRoutineSlot = (dayKey: DayKey, slot: Omit<RoutineSlot, 'id'>) => {
    const snap = latestRef.current;
    const newSlot: RoutineSlot = {
      ...slot,
      id: `slot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    };
    const currentList = snap.weeklyRoutine[dayKey] || [];
    const updatedDayList = [...currentList, newSlot].sort((a, b) =>
      (a.start || '00:00').localeCompare(b.start || '00:00')
    );

    const updatedRoutine: WeeklyRoutine = {
      ...snap.weeklyRoutine,
      [dayKey]: updatedDayList
    };

    latestRef.current = { ...latestRef.current, weeklyRoutine: updatedRoutine };
    setWeeklyRoutine(updatedRoutine);
    persistLocalWorkspace(snap.subjects, updatedRoutine, snap.tasks);
    void pushUserDocToCloud({ weeklyRoutine: updatedRoutine });
    showToast('Schedule slot added', 'success');
  };

  const updateRoutineSlot = (
    dayKey: DayKey,
    slotId: string,
    updatedFields: Partial<Omit<RoutineSlot, 'id'>>
  ) => {
    const snap = latestRef.current;
    const currentList = snap.weeklyRoutine[dayKey] || [];
    const updatedDayList = currentList
      .map((slot) => (slot.id === slotId ? { ...slot, ...updatedFields } : slot))
      .sort((a, b) => (a.start || '00:00').localeCompare(b.start || '00:00'));

    const updatedRoutine: WeeklyRoutine = {
      ...snap.weeklyRoutine,
      [dayKey]: updatedDayList
    };

    latestRef.current = { ...latestRef.current, weeklyRoutine: updatedRoutine };
    setWeeklyRoutine(updatedRoutine);
    persistLocalWorkspace(snap.subjects, updatedRoutine, snap.tasks);
    void pushUserDocToCloud({ weeklyRoutine: updatedRoutine });
    showToast('Slot updated', 'success');
  };

  const deleteRoutineSlot = (dayKey: DayKey, slotId: string) => {
    const snap = latestRef.current;
    const currentList = snap.weeklyRoutine[dayKey] || [];
    const updatedRoutine: WeeklyRoutine = {
      ...snap.weeklyRoutine,
      [dayKey]: currentList.filter((slot) => slot.id !== slotId)
    };
    latestRef.current = { ...latestRef.current, weeklyRoutine: updatedRoutine };
    setWeeklyRoutine(updatedRoutine);
    persistLocalWorkspace(snap.subjects, updatedRoutine, snap.tasks);
    void pushUserDocToCloud({ weeklyRoutine: updatedRoutine });
  };

  const toggleSlotCompleted = (slotId: string) => {
    const currentCompleted = latestRef.current.completedSlots;
    const isCompleted = currentCompleted.includes(slotId);
    const updated = isCompleted
      ? currentCompleted.filter((id) => id !== slotId)
      : [...currentCompleted, slotId];
    latestRef.current = { ...latestRef.current, completedSlots: updated };
    setCompletedSlots(updated);
    localStorage.setItem(`cached_completed_${todayDateStr}`, JSON.stringify(updated));

    const nextProg = applyXpUpdate(
      isCompleted ? -SLOT_COMPLETE_XP : SLOT_COMPLETE_XP,
      { slotsDelta: isCompleted ? -1 : 1 },
      'Completing a scheduled study session'
    );

    void pushDailyProgressToCloud({ completedSlots: updated });
    void pushUserDocToCloud({ progression: nextProg });

    if (!isCompleted) {
      showToast(`Nice work! Session completed (+${SLOT_COMPLETE_XP} XP)`, 'success');
    }
  };

  const applyPresetToDay = (dayKey: DayKey, presetType: DayPresetType) => {
    const snap = latestRef.current;
    const presets = buildPresetsForDepartment(snap.profile.departmentId, snap.profile.shift);
    const templateSlots = presets[presetType];

    const updatedRoutine: WeeklyRoutine = {
      ...snap.weeklyRoutine,
      [dayKey]: templateSlots
    };

    latestRef.current = { ...latestRef.current, weeklyRoutine: updatedRoutine };
    setWeeklyRoutine(updatedRoutine);
    persistLocalWorkspace(snap.subjects, updatedRoutine, snap.tasks);
    void pushUserDocToCloud({ weeklyRoutine: updatedRoutine });
    showToast(
      `Applied ${presetType} preset (${snap.profile.shift} Shift) to ${dayKey.toUpperCase()}`,
      'success'
    );
  };

  const resetToDefaultRoutine = (deptId?: string, shift?: CampusShift) => {
    const snap = latestRef.current;
    if (snap.profile.profileLocked) {
      showToast('Allow edits on your academic track in Settings before resetting your schedule', 'info');
      return;
    }
    const targetDeptId = deptId || snap.profile.departmentId;
    const targetShift = shift || snap.profile.shift;
    const dept = getDepartmentById(targetDeptId);
    const nextSubjects = dept.subjects;
    const nextRoutine = buildWeeklyRoutineForDepartment(dept.id, targetShift);
    latestRef.current = {
      ...latestRef.current,
      subjects: nextSubjects,
      weeklyRoutine: nextRoutine
    };
    setSubjects(nextSubjects);
    setWeeklyRoutine(nextRoutine);
    persistLocalWorkspace(nextSubjects, nextRoutine, snap.tasks);
    void pushUserDocToCloud({
      subjects: nextSubjects,
      weeklyRoutine: nextRoutine
    });
    showToast(
      `Schedule restored to ${dept.shortCode} ${targetShift} Shift baseline`,
      'info'
    );
  };

  const addTask = (taskData: {
    title: string;
    subjectId?: string | null;
    priority?: StudyTask['priority'];
    dueDate?: string;
    pomodorosEstimated?: number;
  }) => {
    const snap = latestRef.current;
    const newTask: StudyTask = {
      id: `task-${Date.now()}`,
      title: taskData.title.trim(),
      subjectId: taskData.subjectId || null,
      priority: taskData.priority || 'medium',
      status: 'pending',
      dueDate: taskData.dueDate || 'Today',
      pomodorosCompleted: 0,
      pomodorosEstimated: Number(taskData.pomodorosEstimated) || 2,
      createdAt: new Date().toISOString()
    };
    const updated = [newTask, ...snap.tasks];
    latestRef.current = { ...latestRef.current, tasks: updated };
    setTasks(updated);
    persistLocalWorkspace(snap.subjects, snap.weeklyRoutine, updated);
    void pushUserDocToCloud({ tasks: updated });
    showToast('Task added', 'success');
  };

  const updateTask = (taskId: string, updatedFields: Partial<Omit<StudyTask, 'id'>>) => {
    const snap = latestRef.current;
    const updated = snap.tasks.map((t) => (t.id === taskId ? { ...t, ...updatedFields } : t));
    latestRef.current = { ...latestRef.current, tasks: updated };
    setTasks(updated);
    persistLocalWorkspace(snap.subjects, snap.weeklyRoutine, updated);
    void pushUserDocToCloud({ tasks: updated });
  };

  const deleteTask = (taskId: string) => {
    const snap = latestRef.current;
    const updated = snap.tasks.filter((t) => t.id !== taskId);
    latestRef.current = { ...latestRef.current, tasks: updated };
    setTasks(updated);
    persistLocalWorkspace(snap.subjects, snap.weeklyRoutine, updated);
    void pushUserDocToCloud({ tasks: updated });
  };

  const toggleTaskStatus = (taskId: string) => {
    const snap = latestRef.current;
    const task = snap.tasks.find((t) => t.id === taskId);
    if (!task) return;
    const isNowCompleting = task.status !== 'completed';
    const shouldAwardXp = isNowCompleting && !task.xpAwarded;
    const xpGain = shouldAwardXp ? getTaskXpReward(task.priority) : 0;

    const updatedTasks = snap.tasks.map((t) =>
      t.id === taskId
        ? {
          ...t,
          status: isNowCompleting ? ('completed' as const) : ('pending' as const),
          xpAwarded: t.xpAwarded || isNowCompleting
        }
        : t
    );

    latestRef.current = { ...latestRef.current, tasks: updatedTasks };
    setTasks(updatedTasks);
    persistLocalWorkspace(snap.subjects, snap.weeklyRoutine, updatedTasks);

    let nextProg = latestRef.current.progression;
    if (shouldAwardXp) {
      nextProg = applyXpUpdate(xpGain, { tasksDelta: 1 }, `Completing “${task.title}”`);
      showToast(`Congratulations! Task completed (+${xpGain} XP)`, 'success');
    } else if (isNowCompleting) {
      showToast('Task marked completed', 'success');
    }

    void pushUserDocToCloud({ tasks: updatedTasks, progression: nextProg });
  };

  const addFocusMinutes = useCallback(
    (mins: number) => {
      const nextToday = latestRef.current.todayFocusMinutes + mins;
      const nextSessions = latestRef.current.todaySessionsCompleted + 1;
      const nextTotal = latestRef.current.totalFocusMinutes + mins;
      const xpGain = getFocusXpReward(mins);

      latestRef.current = {
        ...latestRef.current,
        todayFocusMinutes: nextToday,
        todaySessionsCompleted: nextSessions,
        totalFocusMinutes: nextTotal
      };
      setTodayFocusMinutes(nextToday);
      setTodaySessionsCompleted(nextSessions);
      setTotalFocusMinutes(nextTotal);

      localStorage.setItem(`cached_focus_${todayDateStr}`, String(nextToday));
      localStorage.setItem(`cached_sessions_${todayDateStr}`, String(nextSessions));
      localStorage.setItem('cached_total_focus', String(nextTotal));

      const nextProg = applyXpUpdate(xpGain, {}, `Finishing a ${mins}-minute Pomodoro focus block`);

      void pushDailyProgressToCloud({
        focusMinutes: nextToday,
        sessionsCompleted: nextSessions
      });
      void pushUserDocToCloud({
        totalFocusMinutes: nextTotal,
        progression: nextProg
      });

      showToast(`Well done! +${mins} min focus earned (+${xpGain} XP)`, 'success');
    },
    [applyXpUpdate, pushDailyProgressToCloud, pushUserDocToCloud, showToast, todayDateStr]
  );

  const exportRoutineBackup = () => {
    const data: BackupPayload = {
      version: '3.0-polytechnic-17dept',
      exportDate: new Date().toISOString(),
      currentUser,
      profile,
      subjects,
      weeklyRoutine,
      tasks
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PolyRoutine-${getDepartmentById(profile.departmentId).shortCode}-${todayDateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Backup JSON downloaded', 'success');
  };

  const importRoutineBackup = (jsonData: unknown) => {
    try {
      const snap = latestRef.current;
      if (snap.profile.profileLocked) {
        showToast('Allow edits on your academic track first before restoring a backup', 'info');
        return false;
      }
      if (!jsonData || typeof jsonData !== 'object') {
        throw new Error('Invalid backup file');
      }
      const parsed = jsonData as BackupPayload;
      const nextSubjects =
        parsed.subjects && Array.isArray(parsed.subjects) ? parsed.subjects : snap.subjects;
      const nextRoutine =
        parsed.weeklyRoutine && parsed.weeklyRoutine.sat
          ? parsed.weeklyRoutine
          : snap.weeklyRoutine;
      const nextTasks = parsed.tasks && Array.isArray(parsed.tasks) ? parsed.tasks : snap.tasks;

      let nextProfile = snap.profile;
      let nextUser = snap.currentUser;
      if (parsed.profile) {
        nextProfile = normalizeStoredProfile(parsed.profile);
        localStorage.setItem('student_profile', JSON.stringify(nextProfile));
        if (snap.currentUser) {
          nextUser = { ...snap.currentUser, ...nextProfile, needsOnboarding: false };
          localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextUser));
        }
      }

      latestRef.current = {
        ...latestRef.current,
        subjects: nextSubjects,
        weeklyRoutine: nextRoutine,
        tasks: nextTasks,
        profile: nextProfile,
        currentUser: nextUser
      };

      if (parsed.subjects && Array.isArray(parsed.subjects)) {
        setSubjects(nextSubjects);
      }
      if (parsed.weeklyRoutine && parsed.weeklyRoutine.sat) {
        setWeeklyRoutine(nextRoutine);
      }
      if (parsed.tasks && Array.isArray(parsed.tasks)) {
        setTasks(nextTasks);
      }
      if (parsed.profile) {
        setProfile(nextProfile);
        if (nextUser) setCurrentUser(nextUser);
      }
      persistLocalWorkspace(nextSubjects, nextRoutine, nextTasks);

      void pushUserDocToCloud({
        user: nextUser,
        profile: nextProfile,
        subjects: nextSubjects,
        weeklyRoutine: nextRoutine,
        tasks: nextTasks
      });

      showToast('Backup restored to your account', 'success');
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Invalid file';
      showToast(`Could not import backup: ${msg}`, 'error');
      return false;
    }
  };

  return (
    <RoutineContext.Provider
      value={{
        theme,
        setTheme,
        viewMode,
        switchViewMode,
        currentUser,
        authReady,
        login,
        googleLogin,
        signup,
        completeOnboarding,
        logout,
        activeDay,
        setActiveDay,
        profile,
        updateProfile,
        toggleProfileLock,
        subjects,
        addSubject,
        updateSubject,
        deleteSubject,
        weeklyRoutine,
        addRoutineSlot,
        updateRoutineSlot,
        deleteRoutineSlot,
        completedSlots,
        toggleSlotCompleted,
        applyPresetToDay,
        resetToDefaultRoutine,
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,
        todayFocusMinutes,
        totalFocusMinutes,
        addFocusMinutes,
        progression,
        levelUpEvent,
        dismissLevelUp,
        isOnline,
        toasts,
        showToast,
        removeToast,
        exportRoutineBackup,
        importRoutineBackup,
        DAYS_OF_WEEK
      }}
    >
      {children}
    </RoutineContext.Provider>
  );
}
