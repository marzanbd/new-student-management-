import type { TaskPriority } from '../types/routine';

export interface LevelTier {
  level: number;
  title: string;
  minXp: number;
  summary: string;
}

export const LEVEL_TIERS: readonly LevelTier[] = [
  { level: 1, title: 'Freshman Cadet', minXp: 0, summary: 'Starting your polytechnic study rhythm' },
  { level: 2, title: 'Lab Apprentice', minXp: 120, summary: 'Building consistent daily study blocks' },
  { level: 3, title: 'Workshop Builder', minXp: 280, summary: 'Completing tasks and timetable sessions' },
  { level: 4, title: 'Circuit Solver', minXp: 500, summary: 'Steady progress across core courses' },
  { level: 5, title: 'Shift Strategist', minXp: 800, summary: 'Balancing campus shift and deep study' },
  { level: 6, title: 'Semester Specialist', minXp: 1200, summary: 'Leading your semester workload' },
  { level: 7, title: 'Department Scholar', minXp: 1700, summary: 'Mastering lectures, labs, and reviews' },
  { level: 8, title: 'Honors Engineer', minXp: 2350, summary: 'High-discipline exam readiness' },
  { level: 9, title: 'Board Topper', minXp: 3150, summary: 'Top-tier BTEB board preparation' },
  { level: 10, title: 'Polytechnic Master', minXp: 4100, summary: 'Peak engineering consistency' }
];

export const SLOT_COMPLETE_XP = 20;
export const FOCUS_XP_PER_25M = 35;

export function getTaskXpReward(priority?: TaskPriority): number {
  switch (priority) {
    case 'urgent':
      return 60;
    case 'high':
      return 50;
    case 'low':
      return 30;
    case 'medium':
    default:
      return 40;
  }
}

export function getFocusXpReward(minutes: number): number {
  if (!Number.isFinite(minutes) || minutes <= 0) return 0;
  return Math.max(10, Math.round((minutes / 25) * FOCUS_XP_PER_25M));
}

export interface LevelProgressSnapshot {
  xp: number;
  level: number;
  title: string;
  summary: string;
  currentLevelMinXp: number;
  nextLevelMinXp: number;
  nextLevelTitle: string;
  xpIntoLevel: number;
  xpNeededForNext: number;
  progressRatio: number;
  progressPercent: number;
}

export function calculateLevelProgress(rawXp: number): LevelProgressSnapshot {
  const xp = Math.max(0, Math.round(Number.isFinite(rawXp) ? rawXp : 0));
  const lastTier = LEVEL_TIERS[LEVEL_TIERS.length - 1];

  if (xp >= lastTier.minXp) {
    const extraLevels = Math.floor((xp - lastTier.minXp) / 1000);
    const level = lastTier.level + extraLevels;
    const currentLevelMinXp = lastTier.minXp + extraLevels * 1000;
    const nextLevelMinXp = currentLevelMinXp + 1000;
    const xpIntoLevel = xp - currentLevelMinXp;
    const xpNeededForNext = nextLevelMinXp - xp;
    const progressRatio = Math.min(1, Math.max(0, xpIntoLevel / 1000));

    return {
      xp,
      level,
      title: level === lastTier.level ? lastTier.title : `Polytechnic Master Tier ${extraLevels + 1}`,
      summary: lastTier.summary,
      currentLevelMinXp,
      nextLevelMinXp,
      nextLevelTitle: `Polytechnic Master Tier ${extraLevels + 2}`,
      xpIntoLevel,
      xpNeededForNext,
      progressRatio,
      progressPercent: Math.round(progressRatio * 100)
    };
  }

  let current = LEVEL_TIERS[0];
  let next = LEVEL_TIERS[1];

  for (let i = 0; i < LEVEL_TIERS.length; i++) {
    if (xp >= LEVEL_TIERS[i].minXp) {
      current = LEVEL_TIERS[i];
      next = LEVEL_TIERS[i + 1] || LEVEL_TIERS[i];
    }
  }

  const span = Math.max(1, next.minXp - current.minXp);
  const xpIntoLevel = xp - current.minXp;
  const xpNeededForNext = Math.max(0, next.minXp - xp);
  const progressRatio = Math.min(1, Math.max(0, xpIntoLevel / span));

  return {
    xp,
    level: current.level,
    title: current.title,
    summary: current.summary,
    currentLevelMinXp: current.minXp,
    nextLevelMinXp: next.minXp,
    nextLevelTitle: next.title,
    xpIntoLevel,
    xpNeededForNext,
    progressRatio,
    progressPercent: Math.round(progressRatio * 100)
  };
}

export function computeNextStreak(
  lastActiveDate: string,
  todayDateStr: string,
  currentStreak: number,
  longestStreak: number
): { currentStreak: number; longestStreak: number; lastActiveDate: string } {
  if (!todayDateStr) {
    return { currentStreak, longestStreak, lastActiveDate };
  }
  if (lastActiveDate === todayDateStr) {
    const safeCurrent = Math.max(1, currentStreak);
    return {
      currentStreak: safeCurrent,
      longestStreak: Math.max(longestStreak, safeCurrent),
      lastActiveDate: todayDateStr
    };
  }

  // Check if lastActiveDate was yesterday (local YYYY-MM-DD)
  const [y, m, d] = todayDateStr.split('-').map(Number);
  const yesterday = new Date(y, (m || 1) - 1, (d || 1) - 1);
  const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

  const nextCurrent = lastActiveDate === yStr ? Math.max(1, currentStreak + 1) : 1;
  return {
    currentStreak: nextCurrent,
    longestStreak: Math.max(longestStreak, nextCurrent),
    lastActiveDate: todayDateStr
  };
}
