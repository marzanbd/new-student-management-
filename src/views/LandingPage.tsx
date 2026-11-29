import { useMemo, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform
} from 'motion/react';
import { useRoutine } from '../context/useRoutine';
import {
  Sun,
  Moon,
  Check,
  Clock,
  ChevronDown,
  Menu,
  X,
  Calendar,
  Search,
  ShieldCheck,
  ArrowRight,
  Loader2,
  Award,
  Lock,
  Unlock,
  Layers,
  CheckSquare,
  Timer,
  Flame,
  Sparkles,
  Cloud
} from 'lucide-react';
import { DAYS_OF_WEEK } from '../data/defaultData';
import {
  POLYTECHNIC_DEPARTMENTS,
  buildPresetsForDepartment,
  getDepartmentById
} from '../data/departments';
import { LEVEL_TIERS, calculateLevelProgress } from '../utils/progression';
import { DUSK_EASE } from '../utils/motion';
import {
  DuskReveal,
  DuskStaggerList,
  DuskStaggerItem,
  DuskWeekBar,
  ScrollProgressLine
} from '../components/MotionPrimitives';
import type { AuthModalOptions } from '../components/AuthModal';
import type { CampusShift, DayKey, DepartmentCluster } from '../types/routine';

interface LandingPageProps {
  onOpenAuth: (options?: AuthModalOptions) => void;
}

const FEATURED_HERO_DEPT_IDS = ['cst', 'civil', 'electrical', 'mechanical', 'architecture'] as const;

const CLUSTER_TABS: { id: 'all' | DepartmentCluster; label: string }[] = [
  { id: 'all', label: 'All 17' },
  { id: 'computing', label: 'Computing and IT' },
  { id: 'core', label: 'Core Engineering' },
  { id: 'industrial', label: 'Industrial and Lab' }
];

const SHIFT_TABS: { id: CampusShift; label: string; hours: string }[] = [
  { id: '1st', label: '1st Shift', hours: '(08:00 to 13:15)' },
  { id: '2nd', label: '2nd Shift', hours: '(13:30 to 18:00)' }
];

const PLATFORM_CAPABILITIES = [
  {
    id: 'cap-depts',
    icon: Layers,
    title: 'All 17 BTEB Engineering Departments',
    detail:
      'Dedicated 8-course catalogs with real syllabus topics for every Bangladesh Polytechnic technology across semesters 1 through 8, plus a custom Subjects Manager.',
    href: '#departments'
  },
  {
    id: 'cap-shifts',
    icon: Calendar,
    title: '1st and 2nd Shift 7-Day Timetables',
    detail:
      'Morning (08:00 to 13:15) and Afternoon (13:30 to 18:00) templates with one-click College, Normal, and Weekend presets plus full add, edit, and delete slot controls.',
    href: '#schedule'
  },
  {
    id: 'cap-live',
    icon: Clock,
    title: 'Live Active Session Countdown',
    detail:
      'See your current study block, remaining minutes, next upcoming session, and instant Morning, Afternoon, Night, or Study-only schedule filters.',
    href: '#features'
  },
  {
    id: 'cap-pomodoro',
    icon: Timer,
    title: 'Pomodoro Focus Clock and 300m Goal',
    detail:
      'Launch 25m Focus, 5m Short Break, or 15m Long Break directly from any slot or task, logging daily focus bars and cumulative all-time study minutes.',
    href: '#features'
  },
  {
    id: 'cap-tasks',
    icon: CheckSquare,
    title: 'Priority Study Task Backlog',
    detail:
      'Organize lab sheets, CAD drawings, and exam exercises with Urgent to Low priorities, linked subject codes, Pomodoro estimates, and status filters.',
    href: '#features'
  },
  {
    id: 'cap-ranks',
    icon: Award,
    title: 'XP Score, 10 Ranks and Study Streaks',
    detail:
      'Earn +20 XP per session, +30 to +60 XP per task, and +35 XP per 25m focus block to climb 10 engineering ranks with level-up celebration modals.',
    href: '#ranks'
  },
  {
    id: 'cap-lock',
    icon: Lock,
    title: 'Academic Track Lock and Safeguards',
    detail:
      'Lock your department, semester, shift, and baseline schedule against accidental taps, backed by before-and-after confirmation dialogs before saving changes.',
    href: '#platforms'
  },
  {
    id: 'cap-sync',
    icon: Cloud,
    title: 'Automatic Live Cloud Sync and Themes',
    detail:
      'Protected behind Firebase Google Sign-In or Email Auth so every edit, task, score, and streak syncs live across phones and laptops in Dark or Bone Light mode.',
    href: '#platforms'
  }
] as const;

const TOUR_ITEMS = [
  {
    id: 'routine',
    label: '7-day timetable editor',
    summary:
      'Switch any day between College Day, Normal Study Day, and Weekend Sprint tuned for your 1st or 2nd Shift campus hours.'
  },
  {
    id: 'focus',
    label: 'Pomodoro focus clock',
    summary:
      'Run 25-minute deep work blocks linked directly to department subjects, earning +35 XP and logging toward your 300-minute daily goal.'
  },
  {
    id: 'tasks',
    label: 'Task backlog with XP rewards',
    summary:
      'Queue lab sheets and midterm exercises with Urgent (+60 XP) to Low (+30 XP) priorities and launch Pomodoro timers in one tap.'
  },
  {
    id: 'security',
    label: 'Academic track lock and live sync',
    summary:
      'Lock your department and shift in Settings to prevent accidental overwrites while Cloud Firestore syncs every change automatically.'
  }
] as const;

type TourId = (typeof TOUR_ITEMS)[number]['id'];

const WEEKLY_LOAD = [
  { day: 'Sat', label: 'Weekend', hours: 5.5, percent: 92, isCollege: false },
  { day: 'Sun', label: 'College', hours: 4.5, percent: 76, isCollege: true },
  { day: 'Mon', label: 'College', hours: 4.5, percent: 76, isCollege: true },
  { day: 'Tue', label: 'College', hours: 4.5, percent: 76, isCollege: true },
  { day: 'Wed', label: 'Normal', hours: 5.8, percent: 98, isCollege: false },
  { day: 'Thu', label: 'College', hours: 4.5, percent: 76, isCollege: true },
  { day: 'Fri', label: 'Weekend', hours: 5.5, percent: 92, isCollege: false }
];

const PREVIEW_TIMERS = {
  focus: {
    label: 'Focus 25m',
    time: '25:00',
    progress: 0.72,
    caption: 'Deep study sprint adding +25 min and +35 XP on completion'
  },
  short: {
    label: 'Short 5m',
    time: '05:00',
    progress: 0.4,
    caption: 'Brief eye reset between core theory and workshop preparation'
  },
  long: {
    label: 'Long 15m',
    time: '15:00',
    progress: 0.6,
    caption: 'Extended break after finishing four focused study sessions'
  }
} as const;

type PreviewTimerKey = keyof typeof PREVIEW_TIMERS;

const FAQ_ITEMS = [
  {
    q: 'Are all 17 Bangladesh Polytechnic departments really included?',
    a: 'Yes. PolyRoutine ships with dedicated BTEB technology codes and 8 core subjects for all 17 Diploma-in-Engineering technologies: CST, Civil, Electrical, Electronics, Mechanical, Power, Architecture, Automobile, Chemical, Food, Environmental, RAC, Telecommunication, Textile, IPCT, Mechatronics, and Electro-Medical across semesters 1 through 8.'
  },
  {
    q: 'How do the student XP score, 10 rank levels, and celebrations work?',
    a: 'You earn +20 XP for finishing a scheduled study block, +30 to +60 XP for completing a task (depending on Low to Urgent priority), and +35 XP per 25-minute Pomodoro session. Each task grants XP once to keep scores fair, your daily study streak tracks consecutive active days, and reaching a new level triggers a congratulations modal.'
  },
  {
    q: 'How does Academic Track Lock protect my department and routine?',
    a: 'Inside Settings, you can lock your academic track in one click so department, semester, shift, and baseline reset controls stay disabled against accidental edits. Whenever you do edit and save your track, a confirmation dialog shows your old and new selection before changing your timetable.'
  },
  {
    q: 'Does my progress sync automatically if I sign in on another phone or laptop?',
    a: 'Yes. PolyRoutine runs online with Firebase Authentication and automatic Cloud Firestore sync. Sign in with the same Google or email account on any phone, tablet, or computer and your exact timetable, tasks, XP score, level, streak, and lock preference appear immediately.'
  }
];

function GoogleBadgeIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.1 9 5 12 5zm11.5 7.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9zM5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9zm6.4 8.7c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.1-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z"
      />
    </svg>
  );
}

export default function LandingPage({ onOpenAuth }: LandingPageProps) {
  const { theme, setTheme, currentUser, switchViewMode, googleLogin } = useRoutine();
  const prefersReduced = useReducedMotion();
  const isAuthorized = Boolean(currentUser && !currentUser.needsOnboarding);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const heroPhotoY = useTransform(heroScroll, [0, 1], ['0%', '14%']);

  // Interactive Hero state
  const [heroDeptId, setHeroDeptId] = useState<string>('cst');
  const [heroShift, setHeroShift] = useState<CampusShift>('2nd');
  const [googleBusy, setGoogleBusy] = useState(false);

  // Interactive 17-Department Explorer state
  const [clusterFilter, setClusterFilter] = useState<'all' | DepartmentCluster>('all');
  const [deptSearch, setDeptSearch] = useState('');
  const [selectedDeptId, setSelectedDeptId] = useState<string>('cst');

  // Interactive XP & Rank Simulator state
  const [demoXp, setDemoXp] = useState<number>(80);
  const [lastXpToast, setLastXpToast] = useState<string>('Try clicking an action below to level up');

  // Interactive Shift comparison & Tour state
  const [scheduleShift, setScheduleShift] = useState<CampusShift>('2nd');
  const [activeTour, setActiveTour] = useState<TourId>('routine');
  const [previewDay, setPreviewDay] = useState<DayKey>('sun');
  const [previewTimer, setPreviewTimer] = useState<PreviewTimerKey>('focus');
  const [sampleDoneIds, setSampleDoneIds] = useState<string[]>(['st-1']);
  const [previewLocked, setPreviewLocked] = useState<boolean>(true);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const heroDept = getDepartmentById(heroDeptId);
  const selectedDept = getDepartmentById(selectedDeptId);
  const demoRank = calculateLevelProgress(demoXp);

  const handleAddDemoXp = (amount: number, actionLabel: string) => {
    const prevLevel = calculateLevelProgress(demoXp).level;
    const nextXp = demoXp + amount;
    const nextInfo = calculateLevelProgress(nextXp);
    setDemoXp(nextXp);
    if (nextInfo.level > prevLevel) {
      setLastXpToast(`Congratulations! Reached Level ${nextInfo.level}: ${nextInfo.title}`);
    } else {
      setLastXpToast(`+${amount} XP from ${actionLabel}`);
    }
  };

  const heroPreviewSlots = useMemo(() => {
    const presets = buildPresetsForDepartment(heroDept.id, heroShift);
    const keySlots = presets.college.filter(
      (s) => s.category === 'study' || s.category === 'skill' || s.category === 'college'
    );
    const campusSlot = keySlots.find((s) => s.category === 'college');
    const studyOnly = keySlots.filter((s) => s.category !== 'college').slice(0, 4);
    const ordered = campusSlot ? [...studyOnly, campusSlot] : studyOnly;
    return ordered.sort((a, b) => a.start.localeCompare(b.start));
  }, [heroDept.id, heroShift]);

  const filteredDepartments = useMemo(() => {
    const q = deptSearch.trim().toLowerCase();
    return POLYTECHNIC_DEPARTMENTS.filter((dept) => {
      const matchesCluster = clusterFilter === 'all' || dept.cluster === clusterFilter;
      if (!matchesCluster) return false;
      if (!q) return true;
      return (
        dept.name.toLowerCase().includes(q) ||
        dept.shortCode.toLowerCase().includes(q) ||
        dept.btebCode.includes(q) ||
        dept.summary.toLowerCase().includes(q)
      );
    });
  }, [clusterFilter, deptSearch]);

  const scheduleComparison = useMemo(() => {
    const presets = buildPresetsForDepartment(selectedDept.id, scheduleShift);
    const collegeRows = presets.college.filter(
      (s) => s.category === 'commute' || s.category === 'college' || s.category === 'study'
    );
    const campusIndex = collegeRows.findIndex((s) => s.category === 'college');
    const collegeSlice =
      campusIndex >= 1
        ? collegeRows.slice(Math.max(0, campusIndex - 1), campusIndex + 3)
        : collegeRows.slice(0, 4);

    const normalRows = presets.normal.filter(
      (s) => s.category === 'study' || s.category === 'skill'
    );
    const normalSlice = normalRows.slice(1, 5);
    return {
      collegeCount: presets.college.length,
      normalCount: presets.normal.length,
      collegeSlice,
      normalSlice
    };
  }, [selectedDept.id, scheduleShift]);

  const activeDayInfo = DAYS_OF_WEEK.find((d) => d.id === previewDay) || DAYS_OF_WEEK[1];
  const activeTimerInfo = PREVIEW_TIMERS[previewTimer];

  const handleHeroGoogleClick = async () => {
    setGoogleBusy(true);
    const result = await googleLogin();
    setGoogleBusy(false);
    if (!result.ok) {
      onOpenAuth({
        tab: 'signin',
        departmentId: heroDept.id,
        shift: heroShift,
        notice: result.error
      });
      return;
    }
    if (result.needsOnboarding) {
      onOpenAuth({
        tab: 'signup',
        departmentId: heroDept.id,
        shift: heroShift
      });
    }
  };

  const toggleSampleTask = (id: string) => {
    setSampleDoneIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div id="top" className="min-h-screen bg-paper text-ink flex flex-col">
      <a className="dusk-skip" href="#main">
        Skip to content
      </a>

      {/* Dusk Sticky Masthead Navigation */}
      <header className="dusk-sticky-nav">
        <div className="container flex items-center justify-between gap-3 py-3">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 no-underline text-ink shrink-0"
            aria-label="PolyRoutine home"
          >
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent text-accent-ink font-semibold text-xs shrink-0"
              aria-hidden="true"
            >
              PR
            </span>
            <span className="font-display font-medium text-lg tracking-tight whitespace-nowrap">
              PolyRoutine
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-3.5 lg:gap-5 text-sm text-ink-2"
          >
            <a href="#platform-features" className="no-underline hover:text-ink transition-colors whitespace-nowrap">
              Features
            </a>
            <a href="#departments" className="no-underline hover:text-ink transition-colors whitespace-nowrap">
              17 Departments
            </a>
            <a href="#ranks" className="no-underline hover:text-ink transition-colors whitespace-nowrap">
              XP and Ranks
            </a>
            <a href="#schedule" className="no-underline hover:text-ink transition-colors whitespace-nowrap">
              Shifts
            </a>
            <a href="#faq" className="no-underline hover:text-ink transition-colors whitespace-nowrap">
              Questions
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-rule bg-paper-2 text-ink hover:bg-paper-3 transition-colors cursor-pointer"
              aria-label={theme === 'dark' ? 'Switch to bone light theme' : 'Switch to dusk dark theme'}
              title={theme === 'dark' ? 'Switch to bone light theme' : 'Switch to dusk dark theme'}
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>

            {isAuthorized ? (
              <button
                type="button"
                onClick={() => switchViewMode('app')}
                className="hidden sm:inline-flex dusk-btn dusk-btn--primary dusk-btn--app"
              >
                Open workstation
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onOpenAuth({ tab: 'signin' })}
                  className="hidden sm:inline-flex dusk-btn dusk-btn--app"
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth({ tab: 'signup', departmentId: selectedDept.id, shift: heroShift })}
                  className="hidden xl:inline-flex dusk-btn dusk-btn--primary dusk-btn--app"
                >
                  Create account
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="landing-mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex md:hidden items-center justify-center w-10 h-10 rounded-full border border-rule bg-paper-2 text-ink cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              id="landing-mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: DUSK_EASE }}
              className="md:hidden border-t border-rule bg-paper-2"
            >
              <div className="container py-4 space-y-4">
                <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-ink">
                  <a href="#platform-features" onClick={() => setIsMobileMenuOpen(false)} className="no-underline py-1">
                    Features
                  </a>
                  <a href="#departments" onClick={() => setIsMobileMenuOpen(false)} className="no-underline py-1">
                    17 Departments
                  </a>
                  <a href="#ranks" onClick={() => setIsMobileMenuOpen(false)} className="no-underline py-1">
                    XP and Ranks
                  </a>
                  <a href="#schedule" onClick={() => setIsMobileMenuOpen(false)} className="no-underline py-1">
                    Shifts
                  </a>
                  <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="no-underline py-1">
                    Questions
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-rule sm:hidden">
                  {isAuthorized ? (
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        switchViewMode('app');
                      }}
                      className="dusk-btn dusk-btn--primary dusk-btn--app flex-1"
                    >
                      Open workstation
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          onOpenAuth({ tab: 'signin' });
                        }}
                        className="dusk-btn dusk-btn--app flex-1"
                      >
                        Sign in
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          onOpenAuth({ tab: 'signup', departmentId: selectedDept.id, shift: heroShift });
                        }}
                        className="dusk-btn dusk-btn--primary dusk-btn--app flex-1"
                      >
                        Create account
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        <ScrollProgressLine />
      </header>

      <main id="main" className="flex-1">
        {/* 1. Atmospheric Dusk Hero (Settled over misty dawn photograph with smooth scroll depth) */}
        <section
          ref={heroRef}
          className="relative overflow-hidden min-h-[calc(100svh-72px)] flex items-center py-12 sm:py-16 lg:py-20"
          aria-labelledby="hero-heading"
        >
          <motion.div
            style={prefersReduced ? undefined : { y: heroPhotoY }}
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            <img
              src="/images/dulmen-umland-2014-7056-1920.jpg"
              width={1920}
              height={1280}
              alt=""
              fetchPriority="high"
              className="dusk-hero-photo"
            />
          </motion.div>
          <div className="dusk-hero-scrim" aria-hidden="true" />

          <div className="container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0.08, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: DUSK_EASE }}
                className="lg:col-span-6 space-y-5 sm:space-y-6 min-w-0"
              >
                <h1 id="hero-heading" className="text-day-ink">
                  Every polytechnic shift, already planned.
                </h1>

                <p className="lead text-day-muted">
                  17 polytechnic departments, 1st and 2nd shifts, Pomodoro focus, and XP ranks.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  {isAuthorized ? (
                    <>
                      <button
                        type="button"
                        onClick={() => switchViewMode('app')}
                        className="dusk-btn dusk-btn--primary"
                      >
                        <span>Open workstation</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                      <a href="#platform-features" className="dusk-btn dusk-btn--fog">
                        See all features
                      </a>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenAuth({
                            tab: 'signup',
                            departmentId: heroDept.id,
                            shift: heroShift
                          })
                        }
                        className="dusk-btn dusk-btn--primary"
                      >
                        <span>Create free account</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={handleHeroGoogleClick}
                        disabled={googleBusy}
                        aria-busy={googleBusy}
                        className="dusk-btn dusk-btn--fog"
                      >
                        {googleBusy ? (
                          <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                        ) : (
                          <GoogleBadgeIcon />
                        )}
                        <span>{googleBusy ? 'Connecting…' : 'Sign in with Google'}</span>
                      </button>
                    </>
                  )}
                </div>

                <p className="text-xs text-day-muted">
                  Automatic cloud sync across devices, 10 engineering rank levels, and track lock protection.
                </p>
              </motion.div>

              {/* Right 6 cols: Signature Smoked-Glass Live Department + Shift Study Run */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0.08, y: 22, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.62, delay: 0.08, ease: DUSK_EASE }}
                data-slot="hero"
                data-kind="product"
                data-alt="PolyRoutine smoked-glass daily study run panel switching live across polytechnic departments and shifts"
                className="lg:col-span-6 dusk-glass p-4 sm:p-6 min-w-0 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-glass-rule">
                  <div className="min-w-0">
                    <div className="text-md font-medium text-glass-ink truncate">
                      {heroDept.name}
                    </div>
                    <div className="text-xs text-glass-muted mt-0.5">
                      BTEB {heroDept.btebCode}, {heroShift} Shift College Day (+20 XP / session)
                    </div>
                  </div>

                  <div
                    className="inline-flex items-center self-start sm:self-auto p-1 rounded-full border border-glass-rule bg-shade/40 shrink-0"
                    role="tablist"
                    aria-label="Preview campus shift"
                  >
                    {(['1st', '2nd'] as CampusShift[]).map((shiftOption) => {
                      const isActive = heroShift === shiftOption;
                      return (
                        <button
                          key={shiftOption}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setHeroShift(shiftOption)}
                          className={`relative px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer border-0 bg-transparent transition-colors whitespace-nowrap ${
                            isActive ? 'text-glass-accent-ink' : 'text-glass-muted hover:text-glass-ink'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="heroShiftPill"
                              transition={{ duration: 0.24, ease: DUSK_EASE }}
                              className="absolute inset-0 rounded-full bg-glass-accent"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{shiftOption} Shift</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Sample polytechnic departments">
                  {FEATURED_HERO_DEPT_IDS.map((id) => {
                    const dept = getDepartmentById(id);
                    const isActive = heroDeptId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setHeroDeptId(id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                          isActive
                            ? 'border-glass-accent bg-glass-accent/20 text-glass-ink'
                            : 'border-glass-rule bg-transparent text-glass-muted hover:text-glass-ink'
                        }`}
                      >
                        {dept.shortCode}
                      </button>
                    );
                  })}
                  <a
                    href="#departments"
                    className="px-2.5 py-1 text-xs text-glass-accent hover:text-glass-ink no-underline font-medium"
                  >
                    +12 more
                  </a>
                </div>

                <AnimatePresence mode="wait">
                  <motion.ul
                    key={`${heroDept.id}-${heroShift}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: DUSK_EASE }}
                    className="list-none m-0 p-0 divide-y divide-glass-rule"
                  >
                    {heroPreviewSlots.map((slot) => {
                      const isCampus = slot.category === 'college';
                      const matchedSub = heroDept.subjects.find((s) => s.id === slot.subjectId);
                      return (
                        <li
                          key={slot.id}
                          className="py-3 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-full inline-flex items-center justify-center text-xs font-semibold shrink-0 border ${
                                isCampus
                                  ? 'border-glass-apricot/40 bg-glass-apricot-bg text-glass-apricot'
                                  : 'border-glass-rule bg-glass-ink/5 text-glass-ink'
                              }`}
                              aria-hidden="true"
                            >
                              {isCampus ? heroDept.shortCode.slice(0, 2) : (matchedSub?.code || 'ST').slice(0, 2)}
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-glass-ink truncate">
                                {slot.title}
                              </div>
                              <div className="text-xs text-glass-muted truncate">
                                {isCampus
                                  ? `${heroDept.name} workshop and lectures`
                                  : matchedSub?.topics || 'Structured self-study session'}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span
                              className={`hidden sm:inline-flex items-center gap-1 text-xs ${
                                isCampus ? 'text-glass-apricot' : 'text-glass-accent'
                              }`}
                            >
                              <Check size={12} aria-hidden="true" />
                              <span>{isCampus ? `${heroShift} Shift` : matchedSub?.code || 'Focus'}</span>
                            </span>
                            <span className="num text-xs sm:text-sm font-medium text-glass-ink">
                              {slot.start}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </motion.ul>
                </AnimatePresence>

                <div className="px-3.5 py-3 rounded-inner bg-glass-apricot-bg border border-glass-apricot/30 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-glass-apricot min-w-0">
                    <Clock size={14} className="shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {heroShift === '1st'
                        ? `${heroDept.shortCode} Morning Campus Shift with afternoon self-study`
                        : `${heroDept.shortCode} Afternoon Campus Shift with morning deep study`}
                    </span>
                  </div>
                  <span className="num text-xs font-semibold text-glass-apricot whitespace-nowrap">
                    {heroShift === '1st' ? '08:00 to 13:15' : '13:30 to 18:00'}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Complete Platform Capabilities Ledger (Everything We Provide!) */}
        <section
          id="platform-features"
          className="py-16 sm:py-24 lg:py-32 border-t border-rule"
          aria-labelledby="platform-features-heading"
        >
          <div className="container space-y-12">
            <DuskReveal className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
              <div className="lg:col-span-7">
                <h2 id="platform-features-heading">
                  What does PolyRoutine provide inside one student workstation?
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="lead text-ink-2">
                  Every tool below is active the moment you sign in, synced live across all your devices.
                </p>
              </div>
            </DuskReveal>

            <DuskStaggerList className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-rule">
              {PLATFORM_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <DuskStaggerItem
                    key={cap.id}
                    className="py-6 sm:py-7 border-b border-rule flex items-start gap-4 min-w-0"
                  >
                    <span
                      className="w-10 h-10 rounded-full border border-rule bg-paper-2 text-accent inline-flex items-center justify-center shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <Icon size={18} />
                    </span>
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-lg font-display font-medium text-ink">
                          {cap.title}
                        </h3>
                      </div>
                      <p className="text-sm text-ink-2 leading-relaxed">{cap.detail}</p>
                      <a
                        href={cap.href}
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-ink no-underline pt-0.5"
                      >
                        <span>Inspect below</span>
                        <ArrowRight size={12} aria-hidden="true" />
                      </a>
                    </div>
                  </DuskStaggerItem>
                );
              })}
            </DuskStaggerList>
          </div>
        </section>

        {/* 3. Interactive 17-Department Explorer (All Bangladesh Polytechnic BTEB Technologies) */}
        <section id="departments" className="py-16 sm:py-24 lg:py-32 border-t border-rule" aria-labelledby="departments-heading">
          <div className="container space-y-10">
            <DuskReveal className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
              <div className="lg:col-span-7 space-y-3">
                <h2 id="departments-heading">
                  Does it cover your polytechnic department?
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="lead text-ink-2">
                  Explore all 17 BTEB Diploma-in-Engineering technologies below and inspect the 8 preloaded courses ready for your account.
                </p>
              </div>
            </DuskReveal>

            <DuskReveal delay={0.05} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl sm:rounded-full border border-rule bg-paper-2 self-start"
                role="tablist"
                aria-label="Filter departments by engineering cluster"
              >
                {CLUSTER_TABS.map((tab) => {
                  const isActive = clusterFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setClusterFilter(tab.id)}
                      className={`relative px-3.5 py-2 rounded-full text-xs font-medium border-0 bg-transparent cursor-pointer transition-colors whitespace-nowrap ${
                        isActive ? 'text-accent-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="deptClusterPill"
                          transition={{ duration: 0.24, ease: DUSK_EASE }}
                          className="absolute inset-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-72">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={deptSearch}
                  onChange={(e) => setDeptSearch(e.target.value)}
                  placeholder="Search 17 departments or code…"
                  aria-label="Search polytechnic departments"
                  className="dusk-input pl-10"
                />
              </div>
            </DuskReveal>

            <div
              className="flex flex-wrap gap-2"
              role="listbox"
              aria-label="All 17 polytechnic engineering departments"
            >
              {filteredDepartments.map((dept) => {
                const isSelected = selectedDept.id === dept.id;
                return (
                  <motion.button
                    key={dept.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    whileHover={prefersReduced ? undefined : { y: -1 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    onClick={() => setSelectedDeptId(dept.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-accent text-accent-ink border-transparent'
                        : 'bg-paper-2 text-ink-2 border-rule hover:border-muted hover:text-ink'
                    }`}
                  >
                    <span className="num font-semibold">{dept.shortCode}</span>
                    <span className="hidden sm:inline">{dept.name}</span>
                  </motion.button>
                );
              })}

              {filteredDepartments.length === 0 && (
                <div className="py-4 text-sm text-muted">
                  No department matched “{deptSearch}”. Clear your search to view all 17 technologies.
                </div>
              )}
            </div>

            <div id="curriculum" className="dusk-glass p-5 sm:p-8 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDept.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: DUSK_EASE }}
                  className="space-y-6"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-glass-rule">
                    <div className="space-y-1.5 min-w-0">
                      <div className="text-xs font-medium text-glass-apricot num">
                        BTEB Technology Code {selectedDept.btebCode} ({selectedDept.shortCode})
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-display font-medium text-glass-ink">
                        {selectedDept.name}
                      </h3>
                      <p className="text-sm text-glass-muted max-w-2xl">
                        {selectedDept.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        isAuthorized
                          ? switchViewMode('app')
                          : onOpenAuth({
                              tab: 'signup',
                              departmentId: selectedDept.id,
                              shift: scheduleShift
                            })
                      }
                      className="dusk-btn dusk-btn--primary shrink-0 self-start md:self-auto"
                    >
                      <span>
                        {isAuthorized
                          ? 'Open my workstation'
                          : `Start with ${selectedDept.shortCode} routine`}
                      </span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-glass-rule md:divide-y-0">
                    {selectedDept.subjects.map((sub) => (
                      <div
                        key={sub.id}
                        className="py-3.5 md:border-b md:border-glass-rule flex items-start justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-glass-ink">{sub.name}</div>
                          <div className="text-xs text-glass-muted mt-0.5">
                            {sub.topics || 'Core lecture and lab coursework'}
                          </div>
                        </div>
                        <span
                          className={`num text-xs font-semibold shrink-0 ${
                            sub.color === 'apricot' ? 'text-glass-apricot' : 'text-glass-accent'
                          }`}
                        >
                          {sub.code}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 4. Interactive Student XP Score, 10 Ranks & Level-Up Preview */}
        <section id="ranks" className="py-16 sm:py-24 lg:py-32 border-t border-rule" aria-labelledby="ranks-heading">
          <div className="container space-y-10 sm:space-y-12">
            <DuskReveal className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
              <div className="lg:col-span-7">
                <h2 id="ranks-heading">
                  How do completed tasks and focus sessions raise your rank?
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="lead text-ink-2">
                  Test the live scoring system below to see how study consistency moves you through 10 polytechnic engineering levels.
                </p>
              </div>
            </DuskReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 6 cols: Interactive Smoked-Glass XP Simulator */}
              <DuskReveal className="lg:col-span-6 dusk-glass p-5 sm:p-7 space-y-6 min-w-0">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-glass-rule">
                  <div className="space-y-1 min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-glass-apricot">
                      <Award size={14} aria-hidden="true" />
                      <span>Live rank preview</span>
                    </div>
                    <div className="font-display text-2xl sm:text-3xl font-medium text-glass-ink">
                      Level {demoRank.level}: {demoRank.title}
                    </div>
                    <p className="text-xs text-glass-muted">{demoRank.summary}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs text-glass-muted">Score</div>
                    <div className="font-display text-2xl font-medium text-glass-accent num">
                      {demoRank.xp} XP
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <span className="text-glass-ink">
                      Next: {demoRank.nextLevelTitle}
                    </span>
                    <span className="text-glass-muted num">
                      {demoRank.xpNeededForNext} XP needed ({demoRank.progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-glass-rule overflow-hidden" aria-hidden="true">
                    <motion.div
                      animate={{ scaleX: Math.max(0.04, demoRank.progressRatio) }}
                      transition={{ duration: 0.4, ease: DUSK_EASE }}
                      className="h-full rounded-full bg-glass-apricot origin-left"
                    />
                  </div>
                </div>

                <div className="px-3.5 py-2.5 rounded-inner bg-glass-apricot-bg border border-glass-apricot/30 flex items-center justify-between gap-3 text-xs text-glass-apricot">
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Sparkles size={14} className="shrink-0" aria-hidden="true" />
                    <span className="truncate">{lastXpToast}</span>
                  </span>
                  {demoXp > 80 && (
                    <button
                      type="button"
                      onClick={() => {
                        setDemoXp(80);
                        setLastXpToast('Preview reset to Level 1');
                      }}
                      className="text-xs underline bg-transparent border-0 p-0 text-glass-ink cursor-pointer shrink-0"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs text-glass-muted">Click any study action to earn XP:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddDemoXp(60, 'an Urgent lab task')}
                      className="px-3.5 py-2.5 rounded-inner border border-glass-rule bg-glass-ink/5 hover:bg-glass-ink/10 text-left text-xs font-medium text-glass-ink flex items-center justify-between gap-2 cursor-pointer transition-colors"
                    >
                      <span>Urgent task</span>
                      <span className="num text-glass-apricot">+60 XP</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddDemoXp(40, 'a Study assignment')}
                      className="px-3.5 py-2.5 rounded-inner border border-glass-rule bg-glass-ink/5 hover:bg-glass-ink/10 text-left text-xs font-medium text-glass-ink flex items-center justify-between gap-2 cursor-pointer transition-colors"
                    >
                      <span>Study task</span>
                      <span className="num text-glass-accent">+40 XP</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddDemoXp(35, 'a 25m Pomodoro block')}
                      className="px-3.5 py-2.5 rounded-inner border border-glass-rule bg-glass-ink/5 hover:bg-glass-ink/10 text-left text-xs font-medium text-glass-ink flex items-center justify-between gap-2 cursor-pointer transition-colors"
                    >
                      <span>25m Pomodoro</span>
                      <span className="num text-glass-accent">+35 XP</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddDemoXp(20, 'a Timetable session')}
                      className="px-3.5 py-2.5 rounded-inner border border-glass-rule bg-glass-ink/5 hover:bg-glass-ink/10 text-left text-xs font-medium text-glass-ink flex items-center justify-between gap-2 cursor-pointer transition-colors"
                    >
                      <span>Timetable slot</span>
                      <span className="num text-glass-accent">+20 XP</span>
                    </button>
                  </div>
                </div>
              </DuskReveal>

              {/* Right 6 cols: Ruled 10-Level Polytechnic Rank Ladder */}
              <DuskReveal delay={0.08} className="lg:col-span-6 space-y-4 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                  <span>All 10 Polytechnic Engineering Rank Tiers</span>
                  <span className="inline-flex items-center gap-1.5 text-accent-2">
                    <Flame size={13} aria-hidden="true" />
                    <span>Daily streaks + level-up modal</span>
                  </span>
                </div>

                <div className="border-t border-rule divide-y divide-rule">
                  {LEVEL_TIERS.map((tier) => {
                    const reached = demoRank.level >= tier.level;
                    const isCurrent = demoRank.level === tier.level;
                    return (
                      <div
                        key={tier.level}
                        className={`py-3 flex items-center justify-between gap-4 text-sm ${
                          isCurrent
                            ? 'text-accent-2 font-medium'
                            : reached
                            ? 'text-ink'
                            : 'text-muted'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs border shrink-0 num ${
                              isCurrent
                                ? 'border-accent-2 bg-accent-2-tint text-accent-2'
                                : reached
                                ? 'border-accent bg-accent text-accent-ink'
                                : 'border-rule text-muted'
                            }`}
                            aria-hidden="true"
                          >
                            {reached ? <Check size={12} /> : tier.level}
                          </span>
                          <div className="min-w-0">
                            <div className="truncate">
                              Level {tier.level}: {tier.title}
                            </div>
                          </div>
                        </div>
                        <span className="num text-xs whitespace-nowrap shrink-0">
                          {tier.minXp} XP
                        </span>
                      </div>
                    );
                  })}
                </div>
              </DuskReveal>
            </div>
          </div>
        </section>

        {/* 5. Interactive Workstation Tour (Ruled List beside Cross-Fading Smoked-Glass Pane) */}
        <section id="features" className="py-16 sm:py-24 lg:py-32 border-t border-rule" aria-labelledby="features-heading">
          <div className="container space-y-10 sm:space-y-12">
            <DuskReveal className="max-w-2xl space-y-4">
              <h2 id="features-heading">What happens inside the workstation?</h2>
              <p className="lead text-ink-2">
                Click any module on the left to test the timetable editor, Pomodoro clock, XP task list, and academic track lock live.
              </p>
            </DuskReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-5 border-t border-rule" role="tablist" aria-label="Workstation modules">
                {TOUR_ITEMS.map((item) => {
                  const isActive = activeTour === item.id;
                  return (
                    <div key={item.id} className="border-b border-rule">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`tour-pane-${item.id}`}
                        onClick={() => setActiveTour(item.id)}
                        className="w-full py-5 bg-transparent border-0 text-left cursor-pointer flex items-center gap-3"
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors ${
                            isActive ? 'bg-accent' : 'bg-rule'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`text-lg font-display font-medium transition-colors ${
                            isActive ? 'text-ink' : 'text-muted hover:text-ink-2'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.24, ease: DUSK_EASE }}
                          >
                            <p className="pb-5 pl-5.5 text-sm text-ink-2">{item.summary}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div
                data-slot="feature-screen"
                data-kind="product"
                data-alt="Interactive Dusk smoked-glass workstation preview pane"
                className="lg:col-span-7 dusk-glass p-5 sm:p-8 min-h-[360px] flex flex-col justify-between min-w-0"
              >
                <AnimatePresence mode="wait">
                  {activeTour === 'routine' && (
                    <motion.div
                      key="pane-routine"
                      id="tour-pane-routine"
                      role="tabpanel"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: DUSK_EASE }}
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-glass-rule">
                        <div className="flex items-center gap-2 text-glass-ink font-medium">
                          <Calendar size={16} aria-hidden="true" />
                          <span>{selectedDept.shortCode} weekly matrix</span>
                        </div>
                        <span className="text-xs text-glass-apricot">
                          {activeDayInfo.name}, {activeDayInfo.defaultType} template
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {DAYS_OF_WEEK.map((day) => {
                          const selected = previewDay === day.id;
                          return (
                            <button
                              key={day.id}
                              type="button"
                              onClick={() => setPreviewDay(day.id)}
                              className={`px-3.5 py-2 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                                selected
                                  ? 'bg-glass-accent text-glass-accent-ink border-transparent'
                                  : 'bg-transparent text-glass-muted border-glass-rule hover:text-glass-ink'
                              }`}
                            >
                              {day.shortName}
                            </button>
                          );
                        })}
                      </div>

                      <div className="divide-y divide-glass-rule border-t border-glass-rule">
                        <div className="py-3 flex flex-wrap justify-between gap-2 text-sm">
                          <span className="text-glass-muted">Core priority subject</span>
                          <span className="text-glass-ink num">{selectedDept.subjects[1].name}</span>
                        </div>
                        <div className="py-3 flex flex-wrap justify-between gap-2 text-sm">
                          <span className="text-glass-muted">Key block</span>
                          <span className="text-glass-apricot num">
                            {activeDayInfo.defaultType === 'college'
                              ? scheduleShift === '1st'
                                ? `08:00 ${selectedDept.shortCode} 1st Shift Labs`
                                : `13:30 ${selectedDept.shortCode} 2nd Shift Labs`
                              : activeDayInfo.defaultType === 'weekend'
                              ? `15:30 ${selectedDept.subjects[7].name}`
                              : `15:30 ${selectedDept.subjects[4].name} Review`}
                          </span>
                        </div>
                        <div className="py-3 flex flex-wrap justify-between gap-2 text-sm">
                          <span className="text-glass-muted">Completion reward</span>
                          <span className="text-glass-accent num">+20 XP per timetable session</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTour === 'focus' && (
                    <motion.div
                      key="pane-focus"
                      id="tour-pane-focus"
                      role="tabpanel"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: DUSK_EASE }}
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-glass-rule">
                        <span className="text-glass-ink font-medium">Pomodoro focus clock</span>
                        <div className="flex flex-wrap gap-1.5">
                          {(Object.keys(PREVIEW_TIMERS) as PreviewTimerKey[]).map((key) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setPreviewTimer(key)}
                              className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                                previewTimer === key
                                  ? 'bg-glass-accent text-glass-accent-ink border-transparent'
                                  : 'bg-transparent text-glass-muted border-glass-rule hover:text-glass-ink'
                              }`}
                            >
                              {PREVIEW_TIMERS[key].label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-2">
                        <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                            <circle cx="50" cy="50" r="44" stroke="var(--color-glass-rule)" strokeWidth="4" fill="transparent" />
                            <motion.circle
                              cx="50"
                              cy="50"
                              r="44"
                              stroke="var(--color-glass-apricot)"
                              strokeWidth="4"
                              strokeLinecap="round"
                              fill="transparent"
                              strokeDasharray={2 * Math.PI * 44}
                              animate={{ strokeDashoffset: 2 * Math.PI * 44 * (1 - activeTimerInfo.progress) }}
                              transition={{ duration: 0.45, ease: DUSK_EASE }}
                            />
                          </svg>
                          <span className="absolute num text-2xl font-display font-medium text-glass-ink">
                            {activeTimerInfo.time}
                          </span>
                        </div>

                        <div className="space-y-3 flex-1 text-center sm:text-left">
                          <div className="text-lg font-display text-glass-ink">
                            {selectedDept.subjects[1].name}
                          </div>
                          <p className="text-xs text-glass-muted">{activeTimerInfo.caption}</p>
                          <div className="text-xs text-glass-apricot num">
                            Daily study goal: 300 minutes (All-time total synced)
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTour === 'tasks' && (
                    <motion.div
                      key="pane-tasks"
                      id="tour-pane-tasks"
                      role="tabpanel"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: DUSK_EASE }}
                      className="space-y-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-glass-rule">
                        <span className="text-glass-ink font-medium">
                          {selectedDept.shortCode} backlog with XP rewards
                        </span>
                        <span className="text-xs text-glass-muted">Tap any task to test</span>
                      </div>

                      <div className="divide-y divide-glass-rule">
                        {[
                          {
                            id: 'st-1',
                            title: `Complete ${selectedDept.subjects[0].name} problem set`,
                            code: selectedDept.subjects[0].code,
                            xp: '+60 XP'
                          },
                          {
                            id: 'st-2',
                            title: `Prepare ${selectedDept.subjects[1].name} lab sheet`,
                            code: selectedDept.subjects[1].code,
                            xp: '+50 XP'
                          },
                          {
                            id: 'st-3',
                            title: `Revise ${selectedDept.subjects[4].name} notes`,
                            code: selectedDept.subjects[4].code,
                            xp: '+40 XP'
                          }
                        ].map((item) => {
                          const done = sampleDoneIds.includes(item.id);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => toggleSampleTask(item.id)}
                              className="w-full py-3.5 bg-transparent border-0 flex items-center justify-between gap-3 text-left cursor-pointer"
                            >
                              <span className="flex items-center gap-3 min-w-0">
                                <span
                                  className={`w-5 h-5 rounded-full inline-flex items-center justify-center border shrink-0 ${
                                    done
                                      ? 'bg-glass-accent border-glass-accent text-glass-accent-ink'
                                      : 'border-glass-muted text-transparent'
                                  }`}
                                  aria-hidden="true"
                                >
                                  <Check size={12} />
                                </span>
                                <span
                                  className={`text-sm truncate ${
                                    done ? 'line-through text-glass-muted' : 'text-glass-ink'
                                  }`}
                                >
                                  {item.title}
                                </span>
                              </span>
                              <span className="num text-xs text-glass-apricot whitespace-nowrap">
                                {done ? 'Earned' : item.xp}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {activeTour === 'security' && (
                    <motion.div
                      key="pane-security"
                      id="tour-pane-security"
                      role="tabpanel"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: DUSK_EASE }}
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-glass-rule">
                        <div className="flex items-center gap-2 text-glass-ink font-medium">
                          <ShieldCheck size={16} aria-hidden="true" />
                          <span>Track lock and automatic sync</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPreviewLocked(!previewLocked)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-glass-rule bg-transparent text-xs font-medium text-glass-apricot cursor-pointer"
                        >
                          {previewLocked ? <Unlock size={12} aria-hidden="true" /> : <Lock size={12} aria-hidden="true" />}
                          <span>{previewLocked ? 'Allow edits' : 'Lock track'}</span>
                        </button>
                      </div>

                      <div className="divide-y divide-glass-rule">
                        <div className="py-3 flex flex-wrap justify-between gap-2 text-sm">
                          <span className="text-glass-muted">Department lock state</span>
                          <span className="text-glass-apricot">
                            {previewLocked ? 'Locked against accidental edits' : 'Open with save confirmation'}
                          </span>
                        </div>
                        <div className="py-3 flex flex-wrap justify-between gap-2 text-sm">
                          <span className="text-glass-muted">Cloud sync</span>
                          <span className="text-glass-ink">Automatic live Cloud Firestore</span>
                        </div>
                        <div className="py-3 flex flex-wrap justify-between gap-2 text-sm">
                          <span className="text-glass-muted">Account protection</span>
                          <span className="text-glass-ink">Firebase Google or Email sign-in</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-5 mt-6 border-t border-glass-rule flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-glass-muted">
                    Sign in once to personalize your department, shift, and score.
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      isAuthorized
                        ? switchViewMode('app')
                        : onOpenAuth({
                            tab: 'signup',
                            departmentId: selectedDept.id,
                            shift: scheduleShift
                          })
                    }
                    className="text-xs font-semibold text-glass-accent hover:text-glass-ink underline bg-transparent border-0 cursor-pointer whitespace-nowrap"
                  >
                    {isAuthorized ? 'Open workstation' : 'Create account to begin'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Interactive 1st vs 2nd Shift & College Day Comparison */}
        <section id="schedule" className="py-16 sm:py-24 lg:py-32 border-t border-rule" aria-labelledby="schedule-heading">
          <div className="container space-y-10 sm:space-y-12">
            <DuskReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <h2 id="schedule-heading">
                  How does your campus shift shape a college day?
                </h2>
                <p className="lead text-ink-2">
                  Toggle 1st Shift or 2nd Shift to see how {selectedDept.shortCode} moves your deep study blocks around campus lectures and labs.
                </p>
              </div>

              <div
                className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex items-center self-start lg:self-auto p-1 rounded-full border border-rule bg-paper-2 shrink-0"
                role="tablist"
                aria-label="Compare 1st and 2nd Shift timetables"
              >
                {SHIFT_TABS.map((shiftOption) => {
                  const isActive = scheduleShift === shiftOption.id;
                  return (
                    <button
                      key={shiftOption.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setScheduleShift(shiftOption.id)}
                      className={`relative px-3 sm:px-4 py-2 rounded-full text-xs font-medium border-0 bg-transparent cursor-pointer transition-colors whitespace-nowrap ${
                        isActive ? 'text-accent-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="scheduleShiftPill"
                          transition={{ duration: 0.24, ease: DUSK_EASE }}
                          className="absolute inset-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">
                        {shiftOption.label}{' '}
                        <span className="hidden sm:inline">{shiftOption.hours}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </DuskReveal>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedDept.id}-${scheduleShift}`}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: DUSK_EASE }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
              >
                <div className="dusk-panel p-5 sm:p-8 space-y-5 min-w-0">
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-rule">
                    <div>
                      <h3 className="text-ink">Normal study day</h3>
                      <p className="text-xs text-muted mt-1">
                        Self-paced {selectedDept.shortCode} revision and problem sets
                      </p>
                    </div>
                    <span className="num text-xs font-medium text-accent whitespace-nowrap">
                      {scheduleComparison.normalCount} slots
                    </span>
                  </div>

                  <div className="divide-y divide-rule">
                    {scheduleComparison.normalSlice.map((slot) => (
                      <div
                        key={slot.id}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                      >
                        <span className="text-sm text-ink">{slot.title}</span>
                        <span className="num text-xs text-muted whitespace-nowrap">
                          {slot.start} to {slot.end}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="dusk-panel p-5 sm:p-8 space-y-5 min-w-0">
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-rule">
                    <div>
                      <h3 className="text-ink">College day ({scheduleShift} Shift)</h3>
                      <p className="text-xs text-muted mt-1">
                        Campus lectures and labs locked into your schedule
                      </p>
                    </div>
                    <span className="num text-xs font-medium text-accent-2 whitespace-nowrap">
                      {scheduleComparison.collegeCount} slots
                    </span>
                  </div>

                  <div className="divide-y divide-rule">
                    {scheduleComparison.collegeSlice.map((slot) => {
                      const isCampus = slot.category === 'college';
                      return (
                        <div
                          key={slot.id}
                          className={`py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 ${
                            isCampus
                              ? 'px-3 -mx-3 rounded-inner bg-accent-2-tint text-accent-2 font-medium'
                              : ''
                          }`}
                        >
                          <span className={`text-sm ${isCampus ? 'text-accent-2' : 'text-ink'}`}>
                            {slot.title}
                          </span>
                          <span
                            className={`num text-xs whitespace-nowrap ${
                              isCampus ? 'text-accent-2' : 'text-muted'
                            }`}
                          >
                            {slot.start} to {slot.end}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 7. Weekly Study Rhythm + Ruled 4-Figure Tally */}
        <section id="rhythm" className="py-16 sm:py-24 lg:py-32 border-t border-rule" aria-labelledby="rhythm-heading">
          <div className="container space-y-10 sm:space-y-12">
            <DuskReveal className="max-w-2xl space-y-4">
              <h2 id="rhythm-heading">How do five study hours add up across a week?</h2>
              <p className="lead text-ink-2">
                College days anchor lectures into your morning or afternoon shift, while study and weekend days open extended workshop and midterm prep.
              </p>
            </DuskReveal>

            <DuskReveal className="dusk-panel p-5 sm:p-10 space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
                <span>Weekly study rhythm for Bangladesh Polytechnic schedules</span>
                <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-accent" aria-hidden="true" />
                    <span>Self-paced study day</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-accent-2" aria-hidden="true" />
                    <span>College shift day</span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 sm:gap-6 items-end h-48 sm:h-52 pt-6 border-b border-rule pb-4">
                {WEEKLY_LOAD.map((col, idx) => (
                  <div key={col.day} className="flex flex-col items-center justify-end h-full gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        col.isCollege ? 'bg-accent-2' : 'bg-transparent'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="w-full max-w-[44px] flex-1 flex items-end">
                      <DuskWeekBar
                        heightPercent={col.percent}
                        isHighlight={col.isCollege}
                        delay={idx * 0.06}
                      />
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-medium text-ink">{col.day}</div>
                      <div className="num text-xs text-muted hidden sm:block">{col.hours}h</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
                <div className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-medium text-ink num">
                    17 depts
                  </div>
                  <div className="text-xs text-muted">BTEB Diploma technologies</div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-medium text-ink num">
                    10 ranks
                  </div>
                  <div className="text-xs text-muted">Engineering XP level tiers</div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-medium text-ink num">
                    2 shifts
                  </div>
                  <div className="text-xs text-muted">1st Morning and 2nd Afternoon</div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-medium text-accent-2 num">
                    300 min
                  </div>
                  <div className="text-xs text-muted">Daily deep focus target</div>
                </div>
              </div>
            </DuskReveal>
          </div>
        </section>

        {/* 8. Automatic Cloud Sync, Track Lock & Themes (Split beside Dusk Bone Well) */}
        <section id="platforms" className="py-16 sm:py-24 lg:py-32 border-t border-rule" aria-labelledby="platforms-heading">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <DuskReveal className="lg:col-span-6 space-y-6 min-w-0">
                <h2 id="platforms-heading">
                  How do live cloud sync, track lock, and multi-device accounts work?
                </h2>
                <p className="lead text-ink-2">
                  Sign in with Google or email on any phone, tablet, or laptop and pick up from your exact session, XP score, and locked department setup.
                </p>

                <DuskStaggerList className="divide-y divide-rule border-t border-b border-rule">
                  <DuskStaggerItem className="py-4 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-ink">Google and Email Auth</span>
                    <span className="text-sm text-muted text-right">
                      Strict private access per student account
                    </span>
                  </DuskStaggerItem>
                  <DuskStaggerItem className="py-4 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-ink">Automatic Cloud Firestore</span>
                    <span className="text-sm text-muted text-right">
                      Real-time sync with zero manual buttons
                    </span>
                  </DuskStaggerItem>
                  <DuskStaggerItem className="py-4 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-ink">Academic track lock</span>
                    <span className="text-sm text-muted text-right">
                      Lock department + confirm before edits
                    </span>
                  </DuskStaggerItem>
                  <DuskStaggerItem className="py-4 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-ink">Dark and Light modes</span>
                    <span className="text-sm text-muted text-right">
                      Dusk dark slate and Bone light paper
                    </span>
                  </DuskStaggerItem>
                </DuskStaggerList>
              </DuskReveal>

              <DuskReveal delay={0.12} className="lg:col-span-6 min-w-0">
                <div className="dusk-well p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-well-rule">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-well-ink truncate">
                        Live Account Snapshot ({selectedDept.shortCode})
                      </div>
                      <div className="text-xs text-well-muted mt-0.5">
                        Synced automatically across phones, tablets, and laptops
                      </div>
                    </div>
                    <Cloud size={18} className="text-well-muted shrink-0" aria-hidden="true" />
                  </div>

                  <dl className="m-0 divide-y divide-well-rule text-sm">
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-well-muted shrink-0">Department</dt>
                      <dd className="m-0 font-medium text-well-ink text-right">{selectedDept.name}</dd>
                    </div>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-well-muted shrink-0">Campus shift</dt>
                      <dd className="m-0 num font-medium text-well-ink text-right">
                        {scheduleShift === '1st' ? '1st (08:00 to 13:15)' : '2nd (13:30 to 18:00)'}
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-well-muted shrink-0">Progression</dt>
                      <dd className="m-0 num font-medium text-well-ink text-right">
                        10 ranks, XP score, streaks
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-well-muted shrink-0">Safeguards</dt>
                      <dd className="m-0 font-medium text-well-ink text-right">
                        Track lock + save confirm
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-4 border-t border-well-rule text-xs text-well-muted">
                    Also includes portable JSON export and restore inside Settings whenever you want a personal archive.
                  </div>
                </div>
                <p className="text-sm text-muted mt-4">
                  Built with responsive layouts for phones (320px+), tablets (768px+), and desktop monitors.
                </p>
              </DuskReveal>
            </div>
          </div>
        </section>

        {/* 9. Conversational FAQ Disclosures */}
        <section id="faq" className="py-16 sm:py-24 lg:py-32 border-t border-rule" aria-labelledby="faq-heading">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <DuskReveal className="lg:col-span-4 space-y-3">
                <h2 id="faq-heading">What do students ask before signing up?</h2>
                <p className="text-sm text-muted">
                  Straight answers on all 17 departments, XP ranks, track lock, and live multi-device cloud sync.
                </p>
              </DuskReveal>

              <div className="lg:col-span-8 border-t border-rule min-w-0">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={item.q} className="border-b border-rule">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`landing-faq-${idx}`}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full py-5 sm:py-6 bg-transparent border-0 text-left cursor-pointer flex items-center justify-between gap-4"
                      >
                        <span className="font-display text-lg sm:text-xl font-medium text-ink">
                          {item.q}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.22, ease: DUSK_EASE }}
                          className="text-muted shrink-0"
                          aria-hidden="true"
                        >
                          <ChevronDown size={18} />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`landing-faq-${idx}`}
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.24, ease: DUSK_EASE }}
                          >
                            <p className="pb-6 text-sm text-ink-2 leading-relaxed">{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 10. Close Section: Sign Up beside Final Smoked-Glass Summary */}
        <section className="py-16 sm:py-24 lg:py-32 border-t border-rule" aria-labelledby="close-heading">
          <div className="container">
            <DuskReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5 min-w-0">
                <h2 id="close-heading">Ready to build your polytechnic timetable?</h2>
                <p className="lead text-ink-2">
                  Sign in with Google or register your institute, department, and shift to start earning XP inside your synced workstation.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  {isAuthorized ? (
                    <button
                      type="button"
                      onClick={() => switchViewMode('app')}
                      className="dusk-btn dusk-btn--primary"
                    >
                      Open workstation
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenAuth({
                            tab: 'signup',
                            departmentId: selectedDept.id,
                            shift: scheduleShift
                          })
                        }
                        className="dusk-btn dusk-btn--primary"
                      >
                        Create free account
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenAuth({ tab: 'signin' })}
                        className="dusk-btn"
                      >
                        Sign in
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 dusk-glass p-5 sm:p-6 space-y-4 min-w-0">
                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-glass-rule">
                  <span className="text-sm font-medium text-glass-ink">Included in every account</span>
                  <span className="text-xs text-glass-apricot num">Free forever</span>
                </div>
                <dl className="m-0 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-glass-muted">Departments</dt>
                    <dd className="m-0 text-glass-ink">All 17 BTEB technologies</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-glass-muted">Progress and ranks</dt>
                    <dd className="m-0 text-glass-ink">10 levels, XP score, streaks</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-glass-muted">Cloud sync</dt>
                    <dd className="m-0 text-glass-ink">Automatic live Firestore</dd>
                  </div>
                </dl>
              </div>
            </DuskReveal>
          </div>
        </section>
      </main>

      {/* Footer: 4-Column Responsive Index */}
      <footer className="border-t border-rule bg-paper-2 text-ink py-14 sm:py-16">
        <div className="container space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-accent text-accent-ink font-semibold text-xs"
                  aria-hidden="true"
                >
                  PR
                </span>
                <span className="font-display font-medium text-md text-ink">PolyRoutine</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Online timetable, 17-department subject ledger, Pomodoro clock, and XP rank workstation for Bangladesh Polytechnic students.
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="font-medium text-ink">Features</div>
              <ul className="list-none m-0 p-0 space-y-2 text-muted">
                <li>
                  <a href="#platform-features" className="no-underline hover:text-ink">
                    All capabilities
                  </a>
                </li>
                <li>
                  <a href="#departments" className="no-underline hover:text-ink">
                    All 17 departments
                  </a>
                </li>
                <li>
                  <a href="#curriculum" className="no-underline hover:text-ink">
                    8-subject syllabus
                  </a>
                </li>
                <li>
                  <a href="#ranks" className="no-underline hover:text-ink">
                    XP score and 10 ranks
                  </a>
                </li>
                <li>
                  <a href="#schedule" className="no-underline hover:text-ink">
                    1st and 2nd Shift presets
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="font-medium text-ink">Account</div>
              <ul className="list-none m-0 p-0 space-y-2 text-muted">
                <li>
                  <a href="#features" className="no-underline hover:text-ink">
                    Workstation tour
                  </a>
                </li>
                <li>
                  <a href="#platforms" className="no-underline hover:text-ink">
                    Live sync and track lock
                  </a>
                </li>
                <li>
                  <a href="#faq" className="no-underline hover:text-ink">
                    Student questions
                  </a>
                </li>
                {isAuthorized ? (
                  <li>
                    <button
                      type="button"
                      onClick={() => switchViewMode('app')}
                      className="bg-transparent border-0 p-0 text-muted hover:text-ink cursor-pointer text-left"
                    >
                      Open workstation
                    </button>
                  </li>
                ) : (
                  <>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenAuth({ tab: 'signin' })}
                        className="bg-transparent border-0 p-0 text-muted hover:text-ink cursor-pointer text-left"
                      >
                        Sign in to workstation
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenAuth({
                            tab: 'signup',
                            departmentId: selectedDept.id,
                            shift: scheduleShift
                          })
                        }
                        className="bg-transparent border-0 p-0 text-muted hover:text-ink cursor-pointer text-left"
                      >
                        Create free account
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="font-medium text-ink">Support</div>
              <ul className="list-none m-0 p-0 space-y-2 text-muted">
                <li>
                  <a
                    href="mailto:johnsmith68268@gmail.com?subject=PolyRoutine%20Support"
                    className="no-underline hover:text-ink break-all"
                  >
                    johnsmith68268@gmail.com
                  </a>
                </li>
                <li>BTEB Diploma-in-Engineering</li>
                <li>17 Technologies, 8 Semesters</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted">
            <div>© 2026 PolyRoutine, Bangladesh Polytechnic student workstation.</div>
            <div data-credits="true">
              Photographs:{' '}
              <a
                href="https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Umland_--_2014_--_7056.jpg"
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-ink"
              >
                Dietmar Rabich
              </a>{' '}
              (CC BY-SA 4.0, Wikimedia Commons)
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
