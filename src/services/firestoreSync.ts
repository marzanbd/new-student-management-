import {
  Timestamp,
  doc,
  getDoc,
  getDocFromServer,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Unsubscribe
} from 'firebase/firestore';
import { db } from '../firebase';
import type {
  CampusShift,
  DailyProgressRecord,
  DayKey,
  RoutineSlot,
  StudyTask,
  Subject,
  ThemeMode,
  WeeklyRoutine
} from '../types/routine';

const DAY_KEYS: readonly DayKey[] = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];
const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export interface CloudUserDocument {
  uid: string;
  email: string;
  name: string;
  departmentId: string;
  department: string;
  semester: string;
  shift: CampusShift;
  polytechnic: string;
  targetGpa: string;
  dailyGoalMinutes: number;
  profileLocked?: boolean;
  theme: ThemeMode;
  subjects: Subject[];
  weeklyRoutine: WeeklyRoutine;
  tasks: StudyTask[];
  onboardingComplete: boolean;
  totalFocusMinutes: number;
  xp?: number;
  level?: number;
  completedTasksTotal?: number;
  completedSlotsTotal?: number;
  currentStreak?: number;
  longestStreak?: number;
  lastActiveDate?: string;
  schemaVersion: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type CloudUserPatch = Partial<
  Omit<CloudUserDocument, 'uid' | 'schemaVersion' | 'createdAt' | 'updatedAt'>
>;

export interface CloudWriteResult {
  ok: boolean;
  code?: string;
  message?: string;
}

function extractFirestoreError(err: unknown): { code: string; message: string } {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || 'unknown')
      : 'unknown';
  const message =
    err instanceof Error
      ? err.message
      : typeof err === 'object' && err !== null && 'message' in err
        ? String((err as { message?: unknown }).message || 'Write failed')
        : 'Write failed';
  return { code, message };
}

function isUsableCreatedAt(val: unknown): boolean {
  if (val instanceof Timestamp) return true;
  if (typeof val === 'string') {
    const trimmed = val.trim();
    return trimmed.length >= 1 && trimmed.length <= 64;
  }
  if (
    typeof val === 'object' &&
    val !== null &&
    'seconds' in val &&
    'nanoseconds' in val &&
    typeof (val as { seconds?: unknown }).seconds === 'number'
  ) {
    return true;
  }
  return false;
}

function clampInt(val: unknown, min: number, max: number, fallback: number): number {
  const num = typeof val === 'number' && Number.isFinite(val) ? Math.round(val) : fallback;
  return Math.min(max, Math.max(min, num));
}

function clampString(val: unknown, maxLen: number, fallback = ''): string {
  const raw = typeof val === 'string' ? val.trim() : fallback;
  return raw.slice(0, maxLen);
}

export function sanitizeSubjects(list: Subject[]): Subject[] {
  return (Array.isArray(list) ? list : []).slice(0, 50).map((sub, idx) => {
    const clean: Subject = {
      id: clampString(sub.id, 64, `sub-${idx + 1}`),
      name: clampString(sub.name, 120, 'Untitled Subject') || 'Untitled Subject',
      code: clampString(sub.code, 32, 'SUB') || 'SUB',
      color: clampString(sub.color, 32, 'periwinkle') || 'periwinkle'
    };
    const cleanTopics = clampString(sub.topics, 200);
    if (cleanTopics) {
      clean.topics = cleanTopics;
    }
    return clean;
  });
}

function sanitizeSlot(slot: RoutineSlot, idx: number): RoutineSlot {
  return {
    id: clampString(slot.id, 64, `slot-${idx + 1}`),
    start: clampString(slot.start, 10, '08:00') || '08:00',
    end: clampString(slot.end, 10, '09:00') || '09:00',
    title: clampString(slot.title, 140, 'Study session') || 'Study session',
    category: slot.category || 'study',
    subjectId:
      typeof slot.subjectId === 'string' && slot.subjectId.trim()
        ? slot.subjectId.trim().slice(0, 64)
        : null
  };
}

export function sanitizeWeeklyRoutine(routine: WeeklyRoutine): WeeklyRoutine {
  const clean = {} as WeeklyRoutine;
  for (const day of DAY_KEYS) {
    const rawSlots = Array.isArray(routine?.[day]) ? routine[day] : [];
    clean[day] = rawSlots.slice(0, 40).map(sanitizeSlot);
  }
  return clean;
}

export function sanitizeTasks(list: StudyTask[]): StudyTask[] {
  return (Array.isArray(list) ? list : []).slice(0, 250).map((task, idx) => {
    const clean: StudyTask = {
      id: clampString(task.id, 64, `task-${idx + 1}`),
      title: clampString(task.title, 180, 'Study task') || 'Study task',
      subjectId:
        typeof task.subjectId === 'string' && task.subjectId.trim()
          ? task.subjectId.trim().slice(0, 64)
          : null,
      priority: task.priority || 'medium',
      status: task.status === 'completed' ? 'completed' : 'pending',
      dueDate: clampString(task.dueDate, 40, 'Today') || 'Today',
      pomodorosCompleted: clampInt(task.pomodorosCompleted, 0, 100, 0),
      pomodorosEstimated: clampInt(task.pomodorosEstimated, 1, 50, 2)
    };
    if (task.xpAwarded) {
      clean.xpAwarded = true;
    }
    if (typeof task.createdAt === 'string' && task.createdAt.trim()) {
      clean.createdAt = task.createdAt.trim().slice(0, 64);
    }
    return clean;
  });
}

export function sanitizeCompletedSlots(list: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of Array.isArray(list) ? list : []) {
    if (typeof item === 'string' && item.trim() && !seen.has(item.trim())) {
      seen.add(item.trim());
      out.push(item.trim().slice(0, 64));
      if (out.length >= 100) break;
    }
  }
  return out;
}

function sanitizePatch(patch: CloudUserPatch): Record<string, unknown> {
  const out: Record<string, unknown> = {
    updatedAt: serverTimestamp()
  };
  if (patch.email !== undefined) out.email = clampString(patch.email, 254);
  if (patch.name !== undefined)
    out.name = clampString(patch.name, 120, 'Polytechnic Student') || 'Polytechnic Student';
  if (patch.departmentId !== undefined)
    out.departmentId = clampString(patch.departmentId, 40, 'cst') || 'cst';
  if (patch.department !== undefined)
    out.department =
      clampString(patch.department, 120, 'Computer Science and Technology') ||
      'Computer Science and Technology';
  if (patch.semester !== undefined)
    out.semester = clampString(patch.semester, 40, '4th Semester') || '4th Semester';
  if (patch.shift !== undefined) out.shift = patch.shift === '1st' ? '1st' : '2nd';
  if (patch.polytechnic !== undefined)
    out.polytechnic =
      clampString(patch.polytechnic, 160, 'Dhaka Polytechnic Institute') ||
      'Dhaka Polytechnic Institute';
  if (patch.targetGpa !== undefined) out.targetGpa = clampString(patch.targetGpa, 16, '3.85') || '3.85';
  if (patch.dailyGoalMinutes !== undefined)
    out.dailyGoalMinutes = clampInt(patch.dailyGoalMinutes, 15, 1440, 300);
  if (patch.profileLocked !== undefined) out.profileLocked = Boolean(patch.profileLocked);
  if (patch.theme !== undefined) out.theme = patch.theme === 'light' ? 'light' : 'dark';
  if (patch.subjects !== undefined) out.subjects = sanitizeSubjects(patch.subjects);
  if (patch.weeklyRoutine !== undefined)
    out.weeklyRoutine = sanitizeWeeklyRoutine(patch.weeklyRoutine);
  if (patch.tasks !== undefined) out.tasks = sanitizeTasks(patch.tasks);
  if (patch.onboardingComplete !== undefined)
    out.onboardingComplete = Boolean(patch.onboardingComplete);
  if (patch.totalFocusMinutes !== undefined)
    out.totalFocusMinutes = clampInt(patch.totalFocusMinutes, 0, 1000000, 0);
  if (patch.xp !== undefined) out.xp = clampInt(patch.xp, 0, 10000000, 0);
  if (patch.level !== undefined) out.level = clampInt(patch.level, 1, 999, 1);
  if (patch.completedTasksTotal !== undefined)
    out.completedTasksTotal = clampInt(patch.completedTasksTotal, 0, 100000, 0);
  if (patch.completedSlotsTotal !== undefined)
    out.completedSlotsTotal = clampInt(patch.completedSlotsTotal, 0, 500000, 0);
  if (patch.currentStreak !== undefined)
    out.currentStreak = clampInt(patch.currentStreak, 0, 3650, 0);
  if (patch.longestStreak !== undefined)
    out.longestStreak = clampInt(patch.longestStreak, 0, 3650, 0);
  if (patch.lastActiveDate !== undefined) {
    const raw = typeof patch.lastActiveDate === 'string' ? patch.lastActiveDate.trim() : '';
    out.lastActiveDate = DATE_KEY_PATTERN.test(raw) ? raw : '';
  }
  return out;
}

export async function fetchCloudUserDocument(
  uid: string,
  preferServer = false
): Promise<{
  exists: boolean;
  data: CloudUserDocument | null;
  rawCreatedAt?: unknown;
  ok: boolean;
}> {
  if (!db || !uid) {
    return { exists: false, data: null, ok: false };
  }
  try {
    const ref = doc(db, 'users', uid);
    const snap = preferServer
      ? await getDocFromServer(ref).catch(() => getDoc(ref))
      : await getDoc(ref);
    if (!snap.exists()) {
      return { exists: false, data: null, ok: true };
    }
    const raw = snap.data();
    return {
      exists: true,
      data: raw as CloudUserDocument,
      rawCreatedAt: raw?.createdAt,
      ok: true
    };
  } catch (err) {
    console.warn('[PolyRoutine Firestore fetchUser]', err);
    return { exists: false, data: null, ok: false };
  }
}

export async function saveCloudUserDocument(
  uid: string,
  payload: Omit<CloudUserDocument, 'uid' | 'schemaVersion' | 'updatedAt'>,
  options?: {
    docAlreadyExists?: boolean;
    existingCreatedAt?: unknown;
  }
): Promise<CloudWriteResult> {
  if (!db || !uid) return { ok: false, code: 'unavailable', message: 'Firestore unavailable' };
  try {
    const rawLastActive = typeof payload.lastActiveDate === 'string' ? payload.lastActiveDate.trim() : '';
    const safeLastActive = DATE_KEY_PATTERN.test(rawLastActive) ? rawLastActive : '';

    const docData: Record<string, unknown> = {
      uid,
      email: clampString(payload.email, 254),
      name: clampString(payload.name, 120, 'Polytechnic Student') || 'Polytechnic Student',
      departmentId: clampString(payload.departmentId, 40, 'cst') || 'cst',
      department:
        clampString(payload.department, 120, 'Computer Science and Technology') ||
        'Computer Science and Technology',
      semester: clampString(payload.semester, 40, '4th Semester') || '4th Semester',
      shift: payload.shift === '1st' ? '1st' : '2nd',
      polytechnic:
        clampString(payload.polytechnic, 160, 'Dhaka Polytechnic Institute') ||
        'Dhaka Polytechnic Institute',
      targetGpa: clampString(payload.targetGpa, 16, '3.85') || '3.85',
      dailyGoalMinutes: clampInt(payload.dailyGoalMinutes, 15, 1440, 300),
      profileLocked: Boolean(payload.profileLocked),
      theme: payload.theme === 'light' ? 'light' : 'dark',
      subjects: sanitizeSubjects(payload.subjects),
      weeklyRoutine: sanitizeWeeklyRoutine(payload.weeklyRoutine),
      tasks: sanitizeTasks(payload.tasks),
      onboardingComplete: Boolean(payload.onboardingComplete),
      totalFocusMinutes: clampInt(payload.totalFocusMinutes, 0, 1000000, 0),
      xp: clampInt(payload.xp, 0, 10000000, 0),
      level: clampInt(payload.level, 1, 999, 1),
      completedTasksTotal: clampInt(payload.completedTasksTotal, 0, 100000, 0),
      completedSlotsTotal: clampInt(payload.completedSlotsTotal, 0, 500000, 0),
      currentStreak: clampInt(payload.currentStreak, 0, 3650, 0),
      longestStreak: clampInt(payload.longestStreak, 0, 3650, 0),
      lastActiveDate: safeLastActive,
      schemaVersion: 1,
      updatedAt: serverTimestamp()
    };

    if (isUsableCreatedAt(options?.existingCreatedAt)) {
      docData.createdAt = options?.existingCreatedAt;
    } else if (!options?.docAlreadyExists) {
      docData.createdAt =
        typeof payload.createdAt === 'string' && payload.createdAt.trim()
          ? payload.createdAt.trim().slice(0, 64)
          : serverTimestamp();
    }

    await setDoc(doc(db, 'users', uid), docData);
    return { ok: true };
  } catch (err) {
    const info = extractFirestoreError(err);
    console.error('[PolyRoutine Firestore saveUser failed]', info.code, info.message, err);
    return { ok: false, code: info.code, message: info.message };
  }
}

/**
 * Partial update using `updateDoc` so immutable fields (`uid`, `createdAt`) are never touched
 * or desynced across Vite HMR or concurrent tabs. Falls back cleanly to a fresh server read +
 * full `setDoc` only if the document does not exist yet or contains legacy/unmigrated fields.
 */
export async function patchCloudUserDocument(
  uid: string,
  patch: CloudUserPatch,
  fullFallbackPayload: Omit<CloudUserDocument, 'uid' | 'schemaVersion' | 'updatedAt'>
): Promise<CloudWriteResult> {
  if (!db || !uid) return { ok: false, code: 'unavailable', message: 'Firestore unavailable' };
  try {
    await updateDoc(doc(db, 'users', uid), sanitizePatch(patch));
    return { ok: true };
  } catch (err) {
    const patchErr = extractFirestoreError(err);
    console.warn(
      '[PolyRoutine Firestore patchUser failed, retrying clean full sync]',
      patchErr.code,
      patchErr.message
    );
    const fresh = await fetchCloudUserDocument(uid, true);
    if (!fresh.ok) {
      return { ok: false, code: patchErr.code, message: patchErr.message };
    }
    return saveCloudUserDocument(uid, fullFallbackPayload, {
      docAlreadyExists: fresh.exists,
      existingCreatedAt: isUsableCreatedAt(fresh.rawCreatedAt) ? fresh.rawCreatedAt : undefined
    });
  }
}

export async function fetchCloudDailyProgress(
  uid: string,
  dateKey: string
): Promise<{
  exists: boolean;
  data: DailyProgressRecord | null;
  ok: boolean;
}> {
  if (!db || !uid || !DATE_KEY_PATTERN.test(dateKey)) {
    return { exists: false, data: null, ok: false };
  }
  try {
    const snap = await getDoc(doc(db, 'users', uid, 'dailyProgress', dateKey));
    if (!snap.exists()) {
      return { exists: false, data: null, ok: true };
    }
    const raw = snap.data() as Partial<DailyProgressRecord>;
    return {
      exists: true,
      data: {
        date: dateKey,
        completedSlots: sanitizeCompletedSlots(raw.completedSlots || []),
        focusMinutes: clampInt(raw.focusMinutes, 0, 1440, 0),
        sessionsCompleted: clampInt(raw.sessionsCompleted, 0, 100, 0)
      },
      ok: true
    };
  } catch (err) {
    console.warn('[PolyRoutine Firestore fetchProgress]', err);
    return { exists: false, data: null, ok: false };
  }
}

export async function saveCloudDailyProgress(
  uid: string,
  record: DailyProgressRecord
): Promise<CloudWriteResult> {
  if (!db || !uid || !DATE_KEY_PATTERN.test(record.date)) {
    return { ok: false, code: 'invalid-argument', message: 'Invalid daily progress key' };
  }
  try {
    await setDoc(doc(db, 'users', uid, 'dailyProgress', record.date), {
      date: record.date,
      completedSlots: sanitizeCompletedSlots(record.completedSlots),
      focusMinutes: clampInt(record.focusMinutes, 0, 1440, 0),
      sessionsCompleted: clampInt(record.sessionsCompleted, 0, 100, 0),
      updatedAt: serverTimestamp()
    });
    return { ok: true };
  } catch (err) {
    const info = extractFirestoreError(err);
    console.error('[PolyRoutine Firestore saveProgress failed]', info.code, info.message, err);
    return { ok: false, code: info.code, message: info.message };
  }
}

export function subscribeCloudUserDocument(
  uid: string,
  onData: (data: CloudUserDocument | null) => void
): Unsubscribe {
  if (!db || !uid) return () => undefined;
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      if (snap.metadata.hasPendingWrites || snap.metadata.fromCache) return;
      if (!snap.exists()) {
        onData(null);
        return;
      }
      onData(snap.data() as CloudUserDocument);
    },
    (err) => {
      console.warn('[PolyRoutine Firestore subUser]', err);
    }
  );
}

export function subscribeCloudDailyProgress(
  uid: string,
  dateKey: string,
  onData: (record: DailyProgressRecord | null) => void
): Unsubscribe {
  if (!db || !uid || !DATE_KEY_PATTERN.test(dateKey)) return () => undefined;
  return onSnapshot(
    doc(db, 'users', uid, 'dailyProgress', dateKey),
    (snap) => {
      if (snap.metadata.hasPendingWrites || snap.metadata.fromCache) return;
      if (!snap.exists()) {
        onData(null);
        return;
      }
      const raw = snap.data() as Partial<DailyProgressRecord>;
      onData({
        date: dateKey,
        completedSlots: sanitizeCompletedSlots(raw.completedSlots || []),
        focusMinutes: clampInt(raw.focusMinutes, 0, 1440, 0),
        sessionsCompleted: clampInt(raw.sessionsCompleted, 0, 100, 0)
      });
    },
    (err) => {
      console.warn('[PolyRoutine Firestore subProgress]', err);
    }
  );
}
