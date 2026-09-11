import { useState, useId } from 'react';
import { useRoutine } from '../context/useRoutine';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  BookOpen,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Search,
  X
} from 'lucide-react';
import {
  POLYTECHNIC_INSTITUTES,
  POLYTECHNIC_TECHNOLOGIES,
  SEMESTERS,
  SHIFTS
} from '../data/polytechnicData';
import { getRecommendedSubjects } from '../data/btebCurriculumData';

export default function AcademicOnboardingModal({ isOpen, onClose }) {
  const { currentUser, profile, completeOnboarding, showToast } = useRoutine();

  // Primary wizard state: 'profile' -> 'subjects' -> 'loading'
  const [stage, setStage] = useState('profile');

  // Form State
  const [studentName, setStudentName] = useState(
    currentUser?.name || profile?.name || 'Polytechnic Student'
  );
  const [polytechnic, setPolytechnic] = useState(
    profile?.polytechnic || 'Dhaka Polytechnic Institute'
  );
  const [departmentId, setDepartmentId] = useState('cst');
  const [semester, setSemester] = useState(profile?.semester || '4th Semester');
  const [shift, setShift] = useState(profile?.shift || 'morning');
  const [studentStatus, setStudentStatus] = useState(profile?.studentStatus || 'regular'); // 'regular' or 'irregular'
  const [polySearch, setPolySearch] = useState('');

  // Custom Subjects State (User-defined, editable, supporting Referred subjects)
  const [subjectsList, setSubjectsList] = useState(() => {
    return getRecommendedSubjects('cst', '4th Semester');
  });
  const [newSubjectInput, setNewSubjectInput] = useState('');
  const [isReferredCheckbox, setIsReferredCheckbox] = useState(false);

  // Loading Screen Step Tracker
  const [loadingStep, setLoadingStep] = useState(1);
  const [loadingProgress, setLoadingProgress] = useState(15);

  const polyInputId = useId();
  const newSubInputId = useId();

  if (!isOpen) return null;

  // Filter polytechnics based on search
  const filteredInstitutes = POLYTECHNIC_INSTITUTES.filter((inst) =>
    inst.toLowerCase().includes(polySearch.toLowerCase())
  );

  // When user changes department or semester in profile stage, reload recommended subjects
  const handleDepartmentChange = (techId) => {
    setDepartmentId(techId);
    const rec = getRecommendedSubjects(techId, semester);
    setSubjectsList(rec);
  };

  const handleSemesterChange = (sem) => {
    setSemester(sem);
    const rec = getRecommendedSubjects(departmentId, sem);
    setSubjectsList(rec);
  };

  // Add custom or referred subject manually
  const handleAddCustomSubject = (e) => {
    e?.preventDefault?.();
    const cleanName = newSubjectInput.trim();
    if (!cleanName) {
      showToast('অনুগ্রহ করে বিষয়ের নাম লিখুন (Please enter subject name)', 'error');
      return;
    }

    // BTEB rule: Regular students can have at most 3 referred subjects. 4+ makes them irregular.
    if (isReferredCheckbox && studentStatus === 'regular') {
      const currentReferred = subjectsList.filter((s) => s.isReferred).length;
      if (currentReferred >= 3) {
        showToast(
          'কারিগরি বোর্ডের (BTEB) নিয়ম অনুযায়ী রেগুলার শিক্ষার্থীর সর্বোচ্চ ৩টি রেফার্ড থাকতে পারে। ৪ বা ততোধিক রেফার্ড থাকলে দয়া করে "ইরেগুলার শিক্ষার্থী" সিলেক্ট করুন।',
          'error'
        );
        return;
      }
    }

    const PALETTE = ['#8b5cf6', '#06b6d4', '#f97316', '#3b82f6', '#10b981', '#f43f5e', '#a855f7'];
    const color = isReferredCheckbox ? '#f43f5e' : PALETTE[subjectsList.length % PALETTE.length];
    const icon = isReferredCheckbox ? '⚠️' : '📖';
    const code = cleanName.length > 4 ? cleanName.slice(0, 4).toUpperCase() : cleanName.toUpperCase();

    const newSub = {
      id: `sub-custom-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: cleanName,
      code,
      color,
      icon,
      isReferred: isReferredCheckbox
    };

    setSubjectsList((prev) => [...prev, newSub]);
    setNewSubjectInput('');
    setIsReferredCheckbox(false);
    showToast(
      isReferredCheckbox
        ? `⚠️ রেফার্ড বিষয় "${cleanName}" যুক্ত করা হয়েছে!`
        : `"${cleanName}" বিষয় যুক্ত করা হয়েছে!`,
      'success'
    );
  };

  const handleRemoveSubject = (id) => {
    if (subjectsList.length <= 1) {
      showToast('কমপক্ষে একটি বিষয় রাখা আবশ্যক (Keep at least 1 subject)', 'error');
      return;
    }
    setSubjectsList((prev) => prev.filter((s) => s.id !== id));
  };

  // Transition to animated loading screen and synthesize routine
  const handleStartSynthesis = async () => {
    if (subjectsList.length === 0) {
      showToast('কমপক্ষে ২-৩ টি বিষয় সিলেক্ট বা লিখুন (Add at least 2-3 subjects)', 'error');
      return;
    }

    setStage('loading');
    setLoadingStep(1);
    setLoadingProgress(25);

    // Step 1: Analyzing curriculum
    await new Promise((r) => setTimeout(r, 450));
    setLoadingStep(2);
    setLoadingProgress(55);

    // Step 2: Loading theory & lab periods
    await new Promise((r) => setTimeout(r, 500));
    setLoadingStep(3);
    setLoadingProgress(80);

    // Step 3: Aligning shift & saving to Firestore
    await new Promise((r) => setTimeout(r, 550));
    setLoadingStep(4);
    setLoadingProgress(100);

    await new Promise((r) => setTimeout(r, 400));

    // Execute completion in context & Firebase
    const selectedTechObj = POLYTECHNIC_TECHNOLOGIES.find((t) => t.id === departmentId);
    const departmentName = selectedTechObj?.name || 'Computer Science & Technology (CST)';

    try {
      await completeOnboarding({
        name: studentName.trim() || 'Polytechnic Student',
        polytechnic,
        department: departmentName,
        departmentId,
        semester,
        shift,
        studentStatus,
        subjects: subjectsList
      });

      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('[Onboarding Complete Error]', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[var(--surface-card)] border border-[var(--surface-border)] rounded-2xl shadow-2xl overflow-hidden my-auto">
        
        {/* Top Header Glow Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-blue-500 to-indigo-500" />

        {/* Close / Skip button */}
        {stage !== 'loading' && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-border)]/50 transition-all cursor-pointer z-10"
            title="বন্ধ করুন"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* STAGE 1: ACADEMIC PROFILE DISCOVERY */}
        {stage === 'profile' && (
          <div className="p-5 sm:p-7 space-y-6">
            <div className="text-center space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>প্রথম ধাপ: শিক্ষার্থী তথ্য ও শিফট নির্বাচন</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                আপনার একাডেমিক প্রোফাইল সেটআপ করুন
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md mx-auto">
                গুগল বা ফায়ারবেসে আপনার নাম এসেছে, এবার আপনার পলিটেকনিক, ডিপার্টমেন্ট ও শিফট নির্বাচন করুন।
              </p>
            </div>

            <div className="space-y-4">
              {/* Student Name */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                  আপনার নাম (Student Name)
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-sm text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:border-[var(--accent-primary)] transition-all"
                  placeholder="আপনার নাম লিখুন"
                />
              </div>

              {/* Polytechnic Institute Searchable Selection */}
              <div>
                <label htmlFor={polyInputId} className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                  পলিটেকনিক ইনস্টিটিউট (Polytechnic Institute)
                </label>
                <div className="relative mb-2">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                  <input
                    id={polyInputId}
                    type="text"
                    value={polySearch}
                    onChange={(e) => setPolySearch(e.target.value)}
                    placeholder="পলিটেকনিকের নাম খুঁজুন (যেমন: Dhaka, Chittagong...)"
                    className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] focus:ring-1 focus:ring-[var(--accent-primary)]"
                  />
                </div>
                <select
                  value={polytechnic}
                  onChange={(e) => setPolytechnic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:border-[var(--accent-primary)] transition-all cursor-pointer"
                >
                  {filteredInstitutes.map((inst) => (
                    <option key={inst} value={inst}>
                      {inst}
                    </option>
                  ))}
                </select>
              </div>

              {/* Department & Semester Grids */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                    ডিপার্টমেন্ট / টেকনোলজি
                  </label>
                  <select
                    value={departmentId}
                    onChange={(e) => handleDepartmentChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:border-[var(--accent-primary)] transition-all cursor-pointer"
                  >
                    {POLYTECHNIC_TECHNOLOGIES.map((tech) => (
                      <option key={tech.id} value={tech.id}>
                        {tech.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                    বর্তমান সেমিস্টার
                  </label>
                  <select
                    value={semester}
                    onChange={(e) => handleSemesterChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:border-[var(--accent-primary)] transition-all cursor-pointer"
                  >
                    {SEMESTERS.map((sem) => (
                      <option key={sem} value={sem}>
                        {sem}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Student Status: Regular vs Irregular (BTEB Rules) */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-2">
                  শিক্ষার্থীর ধরন (BTEB Status)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setStudentStatus('regular');
                      const rec = getRecommendedSubjects(departmentId, semester);
                      setSubjectsList(rec);
                    }}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      studentStatus === 'regular'
                        ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/30'
                        : 'border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base">🎓</span>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          studentStatus === 'regular' ? 'border-emerald-500 bg-emerald-500' : 'border-[var(--surface-border)]'
                        }`}
                      >
                        {studentStatus === 'regular' && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                      </span>
                    </div>
                    <p className="font-bold text-xs sm:text-sm text-[var(--text-main)] mt-2">
                      রেগুলার শিক্ষার্থী (Regular)
                    </p>
                    <p className="text-[10px] text-emerald-400 mt-0.5 font-medium">
                      বর্তমান সেমিস্টার + সর্বোচ্চ ৩টি রেফার্ড
                    </p>
                    <p className="text-[10px] text-[var(--text-muted)] mt-1">
                      বর্তমান সেমিস্টারের সকল ক্লাসে অংশ নেয়। প্রয়োজনে সর্বোচ্চ ৩টি বিষয়ে রেফার্ড থাকতে পারে।
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setStudentStatus('irregular');
                    }}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      studentStatus === 'irregular'
                        ? 'border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/30'
                        : 'border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base">⚠️</span>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          studentStatus === 'irregular' ? 'border-amber-500 bg-amber-500' : 'border-[var(--surface-border)]'
                        }`}
                      >
                        {studentStatus === 'irregular' && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                      </span>
                    </div>
                    <p className="font-bold text-xs sm:text-sm text-[var(--text-main)] mt-2">
                      ইরেগুলার শিক্ষার্থী (Irregular)
                    </p>
                    <p className="text-[10px] text-amber-400 mt-0.5 font-medium">
                      ৪ বা ততোধিক রেফার্ড / সেমিস্টার ড্রপ
                    </p>
                    <p className="text-[10px] text-[var(--text-muted)] mt-1">
                      ৪টির বেশি রেফার্ড বা নির্দিষ্ট বিষয়সমূহ পড়ার ক্ষেত্রে। বিষয় সংখ্যা কম-বেশি হতে পারে।
                    </p>
                  </button>
                </div>
              </div>

              {/* Shift Selector (1st Shift Morning vs 2nd Shift Day) */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-2">
                  আপনার শিফট নির্বাচন করুন (Official College Shift)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SHIFTS.map((s) => {
                    const isSelected = shift === s.id;
                    const isMorning = s.id === 'morning';
                    return (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => setShift(s.id)}
                        className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/30'
                            : 'border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-base">{isMorning ? '🌅' : '☀️'}</span>
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-emerald-500 bg-emerald-500' : 'border-[var(--surface-border)]'
                            }`}
                          >
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                          </span>
                        </div>
                        <p className="font-bold text-xs sm:text-sm text-[var(--text-main)] mt-2">
                          {s.name}
                        </p>
                        <p className="text-[11px] font-semibold text-emerald-400 mt-0.5">
                          {s.classTimeRange}
                        </p>
                        <p className="text-[10px] text-[var(--text-muted)] mt-1 line-clamp-2">
                          {isMorning
                            ? 'সকালে কলেজ ও ল্যাব। বিকাল ও সন্ধ্যায় সেলফ স্টাডি ও স্কিল প্র্যাকটিস।'
                            : 'সকালে সেলফ স্টাডি। দুপুর ও বিকেলে কলেজ এবং সন্ধ্যায় রিভিশন।'}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setStage('subjects')}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <span>পরবর্তী ধাপ: বিষয় ও রেফার্ড বিষয় ইনপুট দিন</span>
                <span className="text-base">➔</span>
              </button>
            </div>
          </div>
        )}

        {/* STAGE 2: SUBJECTS INPUT, CUSTOM WRITING & REFERRED TAGS */}
        {stage === 'subjects' && (
          <div className="p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>দ্বিতীয় ধাপ: বিষয় নির্বাচন ও রেফার্ড যুক্তকরণ</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[var(--text-main)] mt-1.5">
                  আপনার সাবজেক্টসমূহ নিশ্চিত করুন
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  আমরা সিলেবাস থেকে কিছু সাবজেক্ট দিয়েছি। আপনি চাইলে লিখে নতুন বিষয় বা রেফার্ড বিষয় যুক্ত করতে পারেন।
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStage('profile')}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] underline cursor-pointer"
              >
                পিছনে যান
              </button>
            </div>

            {/* BTEB Status Indicator Banner */}
            <div className={`p-3 rounded-xl border flex items-center justify-between gap-3 text-xs ${
              studentStatus === 'regular'
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                : 'bg-amber-500/10 border-amber-500/20 text-amber-300'
            }`}>
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base shrink-0">{studentStatus === 'regular' ? '🎓' : '⚠️'}</span>
                <div>
                  <p className="font-bold text-xs text-[var(--text-main)]">
                    {studentStatus === 'regular' ? 'রেগুলার শিক্ষার্থী (Regular)' : 'ইরেগুলার শিক্ষার্থী (Irregular)'}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {studentStatus === 'regular'
                      ? `বর্তমান সেমিস্টারের বিষয়সমূহ। সর্বোচ্চ ৩টি রেফার্ড বিষয় যুক্ত করা যাবে (বর্তমানে রেফার্ড: ${subjectsList.filter(s => s.isReferred).length}/৩ টি)।`
                      : `৪ বা ততোধিক বিষয়ে রেফার্ড রয়েছে। আপনার প্রয়োজনীয় নির্দিষ্ট বিষয়সমূহ সিলেক্ট বা লিখে যুক্ত করুন (মোট বিষয়: ${subjectsList.length} টি)।`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStage('profile')}
                className="text-[11px] font-semibold text-[var(--text-main)] underline shrink-0 cursor-pointer"
              >
                ধরণ পরিবর্তন
              </button>
            </div>

            {/* Manual Subject & Referred Subject Input Form */}
            <form onSubmit={handleAddCustomSubject} className="p-3.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] space-y-3">
              <label htmlFor={newSubInputId} className="block text-xs font-semibold text-[var(--text-muted)]">
                হাতে লিখে বিষয় যুক্ত করুন (Add Custom or Referred Subject)
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id={newSubInputId}
                  type="text"
                  value={newSubjectInput}
                  onChange={(e) => setNewSubjectInput(e.target.value)}
                  placeholder="যেমন: Math 2 (Referred), Microprocessor, Surveying..."
                  className="flex-1 px-3 py-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs sm:text-sm text-[var(--text-main)] focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>যুক্ত করুন</span>
                </button>
              </div>

              {/* Referred Tag Checkbox */}
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-[var(--text-muted)]">
                <input
                  type="checkbox"
                  checked={isReferredCheckbox}
                  onChange={(e) => setIsReferredCheckbox(e.target.checked)}
                  className="rounded border-[var(--surface-border)] text-rose-500 focus:ring-rose-500 w-3.5 h-3.5"
                />
                <span className="flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                  <span>এটি আমার রেফার্ড সাবজেক্ট (Mark as Referred Subject)</span>
                </span>
              </label>
            </form>

            {/* Subject Count & Badge Summary */}
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-1">
              <span>মোট নির্বাচিত বিষয়: <strong className="text-[var(--text-main)]">{subjectsList.length}</strong> টি</span>
              <span className="text-[11px]">ক্রস (✕) চিহ্নে ক্লিক করে বাদ দেওয়া যাবে</span>
            </div>

            {/* Selected Subjects List (Scrollable Cards) */}
            <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
              {subjectsList.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center justify-between p-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/40 transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-base shrink-0">{sub.icon || '📖'}</span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs sm:text-sm font-semibold text-[var(--text-main)] truncate">
                          {sub.name}
                        </span>
                        {sub.isReferred && (
                          <span className="px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold">
                            ⚠️ রেফার্ড (Referred)
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-[var(--text-muted)] font-mono">
                        Code: {sub.code || 'BTEB'}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveSubject(sub.id)}
                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                    title="রিমুভ করুন"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStage('profile')}
                className="w-full sm:w-auto px-4 py-2 rounded-xl border border-[var(--surface-border)] text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              >
                ← তথ্য পরিবর্তন করুন
              </button>
              <button
                type="button"
                onClick={handleStartSynthesis}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>রুটিন তৈরি করুন ও ড্যাশবোর্ডে প্রবেশ করুন</span>
              </button>
            </div>
          </div>
        )}

        {/* STAGE 3: ANIMATED ROUTINE SYNTHESIS LOADING SCREEN ("হালকা একটা লোডিং স্ক্রিন") */}
        {stage === 'loading' && (
          <div className="p-8 sm:p-12 text-center space-y-6 flex flex-col items-center justify-center">
            {/* Spinning Radar Orbit Animation */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-500/40 animate-spin" style={{ animationDuration: '3s' }} />
              <div className="absolute inset-2 rounded-full border-2 border-dashed border-blue-500/40 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '4s' }} />
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg shadow-emerald-500/25 animate-pulse">
                <Cpu className="w-7 h-7 text-black" />
              </div>
            </div>

            <div className="space-y-2 max-w-sm">
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text-main)]">
                স্মার্ট রুটিন তৈরি হচ্ছে...
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                আপনার ডিপার্টমেন্ট ও শিফট অনুযায়ী সম্পূর্ণ ব্যালেন্সড ও কনফ্লিক্ট-ফ্রি শিডিউল সাজানো হচ্ছে।
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full max-w-md bg-[var(--surface-border)] rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 via-blue-500 to-teal-400 transition-all duration-300 rounded-full"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>

            {/* Dynamic Step Ticks */}
            <div className="space-y-2 text-left w-full max-w-sm text-xs">
              <div className={`flex items-center gap-2 ${loadingStep >= 1 ? 'text-emerald-400 font-semibold' : 'text-[var(--text-muted)]'}`}>
                {loadingStep > 1 ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping ml-1 mr-1" />}
                <span>পলিটেকনিক কারিকুলাম ও শিফট বিশ্লেষণ সম্পন্ন</span>
              </div>
              <div className={`flex items-center gap-2 ${loadingStep >= 2 ? 'text-emerald-400 font-semibold' : 'text-[var(--text-muted)]'}`}>
                {loadingStep > 2 ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping ml-1 mr-1" />}
                <span>{subjectsList.length} টি থিওরি, প্র্যাক্টিক্যাল ও রেফার্ড বিষয় সমন্বয় করা হয়েছে</span>
              </div>
              <div className={`flex items-center gap-2 ${loadingStep >= 3 ? 'text-emerald-400 font-semibold' : 'text-[var(--text-muted)]'}`}>
                {loadingStep > 3 ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <div className="w-2 h-2 rounded-full bg-indigo-400 animate-ping ml-1 mr-1" />}
                <span>{shift === 'morning' ? '১ম শিফট (সকাল ৮:০০ - ১:১৫)' : '২য় শিফট (দুপুর ১:৩০ - ৬:০০)'} শিডিউল ম্যাপিং সম্পন্ন</span>
              </div>
              <div className={`flex items-center gap-2 ${loadingStep >= 4 ? 'text-emerald-400 font-semibold' : 'text-[var(--text-muted)]'}`}>
                {loadingStep >= 4 ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <div className="w-2 h-2 rounded-full bg-teal-400 ml-1 mr-1" />}
                <span>ফায়ারবেস ক্লাউড ডাটাবেসে প্রোফাইল সংরক্ষিত হচ্ছে</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
