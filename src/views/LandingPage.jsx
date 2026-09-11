import { useState, useEffect } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  Calendar,
  Clock,
  ArrowRight,
  Zap,
  ShieldCheck,
  Sun,
  Moon,
  School,
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Cpu
} from 'lucide-react';

export default function LandingPage({ onOpenAuth }) {
  const { theme, setTheme, currentUser, switchViewMode, demoLogin } = useRoutine();
  const [activeSlide, setActiveSlide] = useState(0);

  // Interactive slider slides showcasing features
  const featureSlides = [
    {
      id: 'routine',
      tag: 'Curriculum-Mapped Timetable',
      title: 'Smart 7-Day Polytechnic Schedule Engine',
      description:
        'Tailored with 1-click templates for College Days (Classes 1:30 PM - 6:00 PM), Normal Study Days, and Weekend Coding Sprints. Automatically tracks what class is on right now.',
      icon: Calendar,
      stats: '8 Subjects Configured',
      preview: {
        headline: 'College Day vs Normal Day Presets',
        items: [
          '05:30 – 06:15 AM: Math 2 (Referred & Calculus)',
          '06:45 – 07:45 AM: Java Programming (Academic Core)',
          '07:45 – 08:30 AM: OS Power User / IT Support Skills',
          '08:30 – 09:15 AM: n8n Automation Workflows'
        ]
      }
    },
    {
      id: 'focus',
      tag: 'Deep Work Accelerator',
      title: 'Integrated Pomodoro Focus Timer',
      description:
        'Eliminate procrastination with a distraction-free circular countdown timer. Tracks daily focus minutes towards your 5-Hour Daily Study Goal.',
      icon: Clock,
      stats: '5 Hours Daily Target',
      preview: {
        headline: 'Distraction-Free Focus Engine',
        items: [
          '25m Deep Work / 5m Short Break Cycles',
          'Direct linkage with CST Study Tasks',
          'Live streak and completion analytics',
          'Audio chimes and completion alerts'
        ]
      }
    },
    {
      id: 'offline',
      tag: 'Zero Cloud Dependency',
      title: '100% Offline-First & Private Data Storage',
      description:
        'All your schedule adjustments, custom subjects, and task notes are stored securely in your browser. Download 1-click JSON backups anytime.',
      icon: ShieldCheck,
      stats: 'Zero-Latency Persistence',
      preview: {
        headline: 'Instant Backup & Portability',
        items: [
          'Works without internet during campus classes',
          '1-Click Export to JSON backup file',
          'Instant Restore on any mobile or desktop device',
          'No tracking, no subscriptions, completely free'
        ]
      }
    },
    {
      id: 'multidept',
      tag: 'Universal Polytechnic Platform',
      title: 'Adaptable for All Engineering Technologies',
      description:
        'Pre-configured for CST 4th Semester, and flexible for all Polytechnic departments (Computer, Civil, Electrical, Mechanical, Electronics) from 1st to 8th Semester.',
      icon: School,
      stats: '1st – 8th Semester Ready',
      preview: {
        headline: 'Department Versatility',
        items: [
          'Computer Science & Technology (CST)',
          'Civil & Architecture Technology',
          'Electrical & Electronics Technology',
          'Mechanical & Automobile Engineering'
        ]
      }
    }
  ];

  // Auto-advance slider every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featureSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [featureSlides.length]);

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-main)] flex flex-col antialiased">
      {/* 1. Public Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[var(--bg-base)]/90 backdrop-blur-md border-b border-[var(--surface-border)] px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-bold text-xs flex items-center justify-center">
              PR
            </div>
            <div>
              <span className="font-heading font-bold text-sm tracking-tight text-[var(--text-main)]">
                PolyRoutine
              </span>
              <span className="hidden sm:inline-block ml-2 badge-minimal text-[10px]">
                Polytechnic OS
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs text-[var(--text-muted)] font-medium">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#schedule" className="hover:text-white transition-colors">Daily Schedule</a>
            <a href="#curriculum" className="hover:text-white transition-colors">Curriculum</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Theme toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {currentUser ? (
              <button
                onClick={() => switchViewMode('app')}
                className="btn-primary text-xs py-2 px-3.5"
              >
                <span>Enter Workstation</span>
                <ArrowRight size={13} />
              </button>
            ) : (
              <>
                <button
                  onClick={() => onOpenAuth()}
                  className="btn-secondary text-xs py-2 px-3"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    demoLogin();
                    switchViewMode('app');
                  }}
                  className="btn-primary text-xs py-2 px-3.5 hidden sm:inline-flex"
                >
                  <Zap size={13} fill="currentColor" />
                  <span>Explore Demo</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--surface-border-strong)] bg-[var(--surface-card)] text-xs text-[var(--text-muted)]">
          <Sparkles size={12} className="text-white" />
          <span>Designed specifically for Polytechnic Engineering Students</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-main)] max-w-4xl mx-auto leading-tight">
          The Study & Timetable Operating System for Polytechnic Excellence
        </h1>

        <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
          Master your semester curriculum with automated College Day presets, track 5 hours of daily focused study with Pomodoro, and organize lab tasks — all in a blisteringly fast, distraction-free environment.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => {
              demoLogin();
              switchViewMode('app');
            }}
            className="btn-primary text-sm py-3 px-6 w-full sm:w-auto font-semibold shadow-lg"
          >
            <Zap size={15} fill="currentColor" />
            <span>Launch Live Interactive Workstation</span>
          </button>

          <button
            onClick={() => onOpenAuth()}
            className="btn-secondary text-sm py-3 px-6 w-full sm:w-auto font-semibold"
          >
            <span>Create Free Student Account</span>
            <ChevronRight size={15} />
          </button>
        </div>

        <div className="flex items-center justify-center gap-6 pt-4 text-xs text-[var(--text-subtle)] font-mono flex-wrap">
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-white" /> 100% Offline & Private
          </span>
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-white" /> 4th Semester CST Configured
          </span>
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-white" /> Zero Cloud Dependency
          </span>
        </div>
      </section>

      {/* 3. Interactive Feature Showcase Slider */}
      <section id="features" className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-6">
        <div className="text-center space-y-2 mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-main)]">
            Everything You Need to Ace Your Board Exams
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Explore the core pillars built into the PolyRoutine study workstation
          </p>
        </div>

        {/* Slider Navigation Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
          {featureSlides.map((slide, idx) => {
            const Icon = slide.icon;
            const isActive = activeSlide === idx;
            return (
              <button
                key={slide.id}
                onClick={() => setActiveSlide(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                    : 'bg-[var(--surface-card)] text-[var(--text-muted)] border border-[var(--surface-border)] hover:text-white'
                }`}
              >
                <Icon size={14} />
                <span>{slide.tag}</span>
              </button>
            );
          })}
        </div>

        {/* Active Slide Display Card */}
        {(() => {
          const slide = featureSlides[activeSlide];
          const Icon = slide.icon;
          return (
            <div className="clean-card p-6 sm:p-8 border-[var(--surface-border-strong)] transition-all duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div className="badge-minimal">
                    <Icon size={12} />
                    <span>{slide.tag}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[var(--text-main)] leading-snug">
                    {slide.title}
                  </h3>

                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {slide.description}
                  </p>

                  <div className="pt-2 flex items-center gap-4">
                    <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-white">
                      {slide.stats}
                    </div>
                    <button
                      onClick={() => {
                        demoLogin();
                        switchViewMode('app');
                      }}
                      className="text-xs font-semibold text-white hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Try in Workstation</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>

                {/* Preview Box */}
                <div className="p-5 rounded-xl border border-white/10 bg-[var(--bg-base)] space-y-3 font-mono text-xs shadow-inner">
                  <div className="flex items-center justify-between border-b border-[var(--surface-border)] pb-2 text-[var(--text-subtle)] text-[11px]">
                    <span>{slide.preview.headline}</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="space-y-2 pt-1 text-[var(--text-muted)]">
                    {slide.preview.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-white">•</span>
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Slide controls */}
              <div className="flex items-center justify-between pt-6 mt-6 border-t border-[var(--surface-border)]">
                <button
                  onClick={() => setActiveSlide((prev) => (prev - 1 + featureSlides.length) % featureSlides.length)}
                  className="p-2 rounded-lg border border-[var(--surface-border)] hover:border-white/30 text-[var(--text-muted)] hover:text-white cursor-pointer"
                  title="Previous slide"
                >
                  <ChevronLeft size={16} />
                </button>

                <div className="flex items-center gap-1.5">
                  {featureSlides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveSlide(i)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        activeSlide === i ? 'w-6 bg-white' : 'w-2 bg-white/20'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setActiveSlide((prev) => (prev + 1) % featureSlides.length)}
                  className="p-2 rounded-lg border border-[var(--surface-border)] hover:border-white/30 text-[var(--text-muted)] hover:text-white cursor-pointer"
                  title="Next slide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          );
        })()}
      </section>

      {/* 4. Curriculum & Department Grid */}
      <section id="curriculum" className="py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-main)]">
            Polytechnic Computer Technology (CST) 4th Semester Ready
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Full subject codes and dedicated daily allocations pre-loaded
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { code: 'MATH-2', name: 'Math 2 (Referred)', sub: 'Calculus & Integration' },
            { code: 'JAVA', name: 'Java Programming', sub: 'OOP, Methods & Classes' },
            { code: 'OS-IT', name: 'OS Power User', sub: 'Linux, Shell & IT Support' },
            { code: 'N8N', name: 'n8n Automation', sub: 'Low-Code & AI Workflows' },
            { code: 'DSA-DE', name: 'DSA / Digital Electronics', sub: 'Data Structures & Logic' },
            { code: 'WEB-DEV', name: 'Web Development I', sub: 'Frontend & Responsive UI' },
            { code: 'CP-EVS', name: 'Computer Peripherals', sub: 'Hardware & Communication' },
            { code: 'PYTHON', name: 'Python Practice', sub: 'Weekend Coding Challenges' }
          ].map((item) => (
            <div key={item.code} className="clean-card p-3.5 space-y-1.5 border-[var(--surface-border)]">
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white/10 text-white border border-white/15">
                {item.code}
              </span>
              <div className="font-bold text-xs text-[var(--text-main)] truncate mt-1">
                {item.name}
              </div>
              <div className="text-[10px] text-[var(--text-muted)] truncate">
                {item.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Future expansion note */}
        <div className="p-4 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <Cpu size={18} className="text-white shrink-0" />
            <div>
              <span className="font-semibold text-[var(--text-main)]">Adaptable to All Polytechnic Technologies</span>
              <p className="text-[11px] text-[var(--text-muted)]">
                Civil, Electrical, Mechanical, and Electronics students can customize subjects and daily routines seamlessly.
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenAuth()}
            className="btn-secondary text-xs shrink-0"
          >
            Create Custom Hub
          </button>
        </div>
      </section>

      {/* 5. FAQ Accordion */}
      <section id="faq" className="py-14 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-main)]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {[
            {
              q: 'Does PolyRoutine work without an active internet connection?',
              a: 'Yes, 100%! PolyRoutine is built offline-first. Your daily routine, task backlog, and study records are stored directly on your computer or phone browser. You can study in campus hostels or lecture halls without worrying about connectivity.'
            },
            {
              q: 'Can I export or backup my routine to another computer?',
              a: 'Yes. In the Settings view, you can click "Download Backup (JSON)" at any time. You can import this single backup file on any other laptop or mobile browser in 1 click.'
            },
            {
              q: 'How does the 1-Click Demo Login work?',
              a: 'You can test the entire workstation immediately by clicking "Explore Demo" or "1-Click Demo Login" in the Sign In modal. No email verification or credit card required.'
            },
            {
              q: 'Can other Polytechnic departments use this?',
              a: 'Absolutely. While pre-loaded with the CST 4th Semester curriculum, you can add, rename, and customize subjects for Civil, Electrical, Mechanical, or any other department and semester.'
            }
          ].map((item, idx) => (
            <div key={idx} className="clean-card p-4 space-y-1.5">
              <h3 className="text-xs font-bold text-[var(--text-main)] flex items-center gap-2">
                <span className="text-white/50">Q:</span> {item.q}
              </h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed pl-5">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Comprehensive Footer */}
      <footer className="mt-auto border-t border-[var(--surface-border)] bg-[var(--surface-card)] py-12 px-4 sm:px-8 text-xs text-[var(--text-muted)]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-white text-black font-bold text-xs flex items-center justify-center">
                PR
              </div>
              <span className="font-heading font-bold text-sm text-[var(--text-main)]">
                PolyRoutine
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)] max-w-sm leading-relaxed">
              The premier timetable, routine management, and focus acceleration workstation engineered for Polytechnic Engineering students.
            </p>
            <div className="text-[11px] text-[var(--text-subtle)] font-mono">
              Designed for Board Exam Excellence • Version 2.0
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-semibold text-[var(--text-main)] mb-1">Navigation</div>
            <div><a href="#features" className="hover:text-white transition-colors">Core Features</a></div>
            <div><a href="#curriculum" className="hover:text-white transition-colors">CST Curriculum</a></div>
            <div><a href="#faq" className="hover:text-white transition-colors">FAQ & Privacy</a></div>
            <div>
              <button
                onClick={() => {
                  demoLogin();
                  switchViewMode('app');
                }}
                className="hover:text-white text-left transition-colors cursor-pointer"
              >
                Launch Workstation
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-semibold text-[var(--text-main)] mb-1">Contact & Support</div>
            <div>Email: <span className="font-mono text-white">support@polyroutine.edu</span></div>
            <div>Department: CST 4th Semester Hub</div>
            <div>Location: Dhaka Polytechnic Institute</div>
            <div className="pt-2">
              <button
                onClick={() => onOpenAuth()}
                className="btn-primary text-xs py-1.5 px-3"
              >
                Sign In / Sign Up
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-[var(--surface-border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[var(--text-subtle)]">
          <div>© 2026 PolyRoutine. All rights reserved. 100% Offline-First Student OS.</div>
          <div className="flex items-center gap-4">
            <span>Terms</span>
            <span>Privacy</span>
            <span>Polytechnic Education</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
