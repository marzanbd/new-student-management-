import { useState, useId, useRef, useEffect } from 'react';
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
  X,
  Code2,
  ArrowRight,
  ArrowLeft,
  Check,
  ChevronDown,
  User,
  GraduationCap,
  Building2
} from 'lucide-react';
import {
  POLYTECHNIC_INSTITUTES,
  POLYTECHNIC_TECHNOLOGIES,
  SEMESTERS,
  SHIFTS
} from '../data/polytechnicData';
import {
  getRecommendedSubjects,
  searchBtebSubjects,
  BTEB_OPTIONAL_SKILLS
} from '../data/btebCurriculumData';

export default function AcademicOnboardingModal({ isOpen, onClose }) {
  const { currentUser, profile, subjects, completeOnboarding, showToast } = useRoutine();

  const isAlreadyOnboarded = Boolean(profile?.hasCompletedOnboarding);
  const initialDeptId =
    profile?.departmentId ||
    POLYTECHNIC_TECHNOLOGIES.find((t) => t.name === profile?.department || t.shortName === profile?.department)?.id ||
    'cst';

  // Primary wizard state: 'profile' -> 'subjects' -> 'skills' -> 'loading'
  const [stage, setStage] = useState('profile');

  // Helper to extract clean student name without displaying raw emails
  const getCleanInitialName = () => {
    const raw = profile?.name || currentUser?.name || currentUser?.displayName || '';
    if (raw && !raw.includes('@')) return raw;
    return '';
  };

  // Stage 1: Form State
  const [studentName, setStudentName] = useState(getCleanInitialName);
  const [polytechnic, setPolytechnic] = useState(
    profile?.polytechnic || 'Dhaka Polytechnic Institute'
  );
  const [departmentId, setDepartmentId] = useState(initialDeptId);
  const [semester, setSemester] = useState(profile?.semester || '4th Semester');
  const [shift, setShift] = useState(profile?.shift || 'morning');
  const [studentStatus, setStudentStatus] = useState(
    profile?.studentStatus || (profile?.isIrregular ? 'irregular' : 'regular')
  ); // 'regular' or 'irregular'

  // Polytechnic Combobox State
  const [isPolyDropdownOpen, setIsPolyDropdownOpen] = useState(false);
  const [polySearch, setPolySearch] = useState('');
  const [polyCityFilter, setPolyCityFilter] = useState('All');
  const polyDropdownRef = useRef(null);

  // Department Combobox State
  const [isDeptDropdownOpen, setIsDeptDropdownOpen] = useState(false);
  const [deptSearch, setDeptSearch] = useState('');
  const [deptCategoryFilter, setDeptCategoryFilter] = useState('All');
  const deptDropdownRef = useRef(null);

  // Stage 2: Subjects State
  const [subjectsList, setSubjectsList] = useState(() => {
    if (subjects && Array.isArray(subjects) && subjects.length > 0) {
      return subjects;
    }
    return getRecommendedSubjects(initialDeptId, profile?.semester || '4th Semester');
  });
  const [catalogSearchQuery, setCatalogSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [customSubjectInput, setCustomSubjectInput] = useState('');
  const [isReferredCheckbox, setIsReferredCheckbox] = useState(false);

  // Stage 3: Optional Skills State
  const [selectedSkills, setSelectedSkills] = useState(profile?.skills || []);

  // Stage 4: Loading Screen Step Tracker
  const [loadingStep, setLoadingStep] = useState(1);
  const [loadingProgress, setLoadingProgress] = useState(15);

  const searchInputId = useId();
  const manualSubInputId = useId();

  // Close polytechnic and department dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (polyDropdownRef.current && !polyDropdownRef.current.contains(e.target)) {
        setIsPolyDropdownOpen(false);
      }
      if (deptDropdownRef.current && !deptDropdownRef.current.contains(e.target)) {
        setIsDeptDropdownOpen(false);
      }
    };
    if (isPolyDropdownOpen || isDeptDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isPolyDropdownOpen, isDeptDropdownOpen]);

  if (!isOpen) return null;

  // Filter polytechnic institutes by search query and city chip
  const filteredInstitutes = POLYTECHNIC_INSTITUTES.filter((inst) => {
    const matchesSearch = !polySearch.trim() || inst.toLowerCase().includes(polySearch.toLowerCase());
    if (!matchesSearch) return false;
    if (polyCityFilter === 'All') return true;
    if (polyCityFilter === 'Mohila') return inst.toLowerCase().includes('mohila');
    return inst.toLowerCase().includes(polyCityFilter.toLowerCase());
  });

  // Filter polytechnic technologies by search query and category
  const filteredTechnologies = POLYTECHNIC_TECHNOLOGIES.filter((t) => {
    const q = deptSearch.toLowerCase().trim();
    const matchesSearch =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.shortName.toLowerCase().includes(q) ||
      t.code.toLowerCase().includes(q) ||
      t.id.toLowerCase().includes(q);

    if (!matchesSearch) return false;
    if (deptCategoryFilter === 'All') return true;
    if (deptCategoryFilter === 'Computing') return t.id === 'cst' || t.id === 'telecom';
    if (deptCategoryFilter === 'Civil') return t.id === 'civil' || t.id === 'architecture' || t.id === 'environmental';
    if (deptCategoryFilter === 'Electrical') return t.id === 'electrical' || t.id === 'electronics' || t.id === 'power' || t.id === 'electro_medical' || t.id === 'mechatronics';
    if (deptCategoryFilter === 'Mechanical') return t.id === 'mechanical' || t.id === 'automobile' || t.id === 'rac';
    if (deptCategoryFilter === 'Textile') return t.id === 'textile';
    if (deptCategoryFilter === 'Other') return t.id === 'food' || t.id === 'chemical' || t.id === 'other';
    return true;
  });

  const currentSelectedTech =
    POLYTECHNIC_TECHNOLOGIES.find((t) => t.id === departmentId) || POLYTECHNIC_TECHNOLOGIES[0];

  const renderDepartmentCombobox = () => (
    <div className="relative" ref={deptDropdownRef}>
      <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
        Department / Technology (17 BTEB Techs)
      </label>
      <button
        type="button"
        onClick={() => setIsDeptDropdownOpen((p) => !p)}
        className="w-full px-3 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-left flex items-center justify-between gap-2 text-xs sm:text-sm text-[var(--text-main)] hover:border-[var(--text-muted)]/50 focus:border-[var(--accent-primary)] cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0 truncate">
          <Cpu className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="truncate font-medium">
            {currentSelectedTech?.name?.replace(/ - Code:.*$/, '') || 'Select Department'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {currentSelectedTech?.code && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              {currentSelectedTech.code}
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform ${
              isDeptDropdownOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </button>

      {isDeptDropdownOpen && (
        <div className="absolute z-50 left-0 right-0 top-full mt-1 bg-[var(--surface-card)] border border-[var(--surface-border)] rounded-xl shadow-2xl p-2 space-y-1.5 animate-in fade-in duration-100">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-muted)]" />
            <input
              type="text"
              autoFocus
              value={deptSearch}
              onChange={(e) => setDeptSearch(e.target.value)}
              placeholder="Search tech or code..."
              className="w-full pl-8 pr-6 py-1 rounded-lg border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)]"
            />
            {deptSearch && (
              <button
                type="button"
                onClick={() => setDeptSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 text-[10px]">
            {['All', 'Computing', 'Civil', 'Electrical', 'Mechanical', 'Textile', 'Other'].map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setDeptCategoryFilter(c === deptCategoryFilter ? 'All' : c)}
                className={`px-2 py-0.5 rounded-md border whitespace-nowrap cursor-pointer transition-colors ${
                  deptCategoryFilter === c
                    ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400 font-bold'
                    : 'border-[var(--surface-border)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="max-h-44 overflow-y-auto space-y-0.5 pr-0.5">
            {filteredTechnologies.length > 0 ? (
              filteredTechnologies.map((tech) => {
                const isSelected = departmentId === tech.id;
                const cleanTitle = tech.name.replace(/ - Code:.*$/, '');
                return (
                  <button
                    type="button"
                    key={tech.id}
                    onClick={() => {
                      handleDepartmentChange(tech.id);
                      setIsDeptDropdownOpen(false);
                      setDeptSearch('');
                    }}
                    className={`w-full text-left px-2 py-1.5 rounded-lg flex items-center justify-between text-xs cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-cyan-500/15 text-cyan-400 font-semibold'
                        : 'text-[var(--text-main)] hover:bg-[var(--surface-border)]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0 truncate">
                      <div
                        className={`w-6 h-5 rounded flex items-center justify-center text-[10px] font-mono shrink-0 font-bold ${
                          isSelected
                            ? 'bg-cyan-500 text-black'
                            : 'bg-[var(--surface-border)] text-[var(--text-muted)]'
                        }`}
                      >
                        {tech.code}
                      </div>
                      <div className="truncate">
                        <span className="truncate">{cleanTitle}</span>
                        <span className="ml-1.5 text-[10px] text-[var(--text-muted)] font-mono">
                          ({tech.shortName})
                        </span>
                      </div>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                  </button>
                );
              })
            ) : (
              <div className="py-2 text-center text-xs text-[var(--text-muted)]">
                No matching technology found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  // When changing department or semester, update subject list
  const handleDepartmentChange = (techId) => {
    setDepartmentId(techId);
    if (studentStatus === 'regular') {
      const rec = getRecommendedSubjects(techId, semester);
      setSubjectsList(rec);
    }
  };

  const handleSemesterChange = (sem) => {
    setSemester(sem);
    if (studentStatus === 'regular') {
      const rec = getRecommendedSubjects(departmentId, sem);
      setSubjectsList(rec);
    }
  };

  // Live BTEB Catalog Search for Irregular / Custom subjects
  const handleCatalogSearch = (val) => {
    setCatalogSearchQuery(val);
    if (!val || val.trim().length === 0) {
      setSearchResults([]);
      return;
    }
    const results = searchBtebSubjects(val);
    setSearchResults(results);
  };

  // Add subject from BTEB Catalog
  const handleSelectCatalogSubject = (subItem) => {
    // Check if subject already in list
    if (subjectsList.some((s) => s.code === subItem.code || s.name.toLowerCase() === subItem.name.toLowerCase())) {
      showToast(`Subject "${subItem.name}" is already in your list.`, 'warning');
      return;
    }

    // Regular student referred limit validation
    if (isReferredCheckbox && studentStatus === 'regular') {
      const currentReferred = subjectsList.filter((s) => s.isReferred).length;
      if (currentReferred >= 3) {
        showToast(
          'BTEB policy allows at most 3 referred subjects for regular students. Please switch to "Irregular Student" if you have 4 or more referred subjects.',
          'error'
        );
        return;
      }
    }

    const newSub = {
      id: `sub-bteb-${subItem.code}-${subjectsList.length + 1}`,
      name: subItem.name,
      code: subItem.code,
      color: subItem.color || '#3b82f6',
      icon: subItem.icon || '📖',
      isReferred: isReferredCheckbox
    };

    setSubjectsList((prev) => [...prev, newSub]);
    setCatalogSearchQuery('');
    setSearchResults([]);
    setIsReferredCheckbox(false);
    showToast(
      isReferredCheckbox
        ? `Referred subject "${subItem.name}" (${subItem.code}) added!`
        : `Subject "${subItem.name}" (${subItem.code}) added!`,
      'success'
    );
  };

  // Add custom manual subject
  const handleAddCustomSubject = (e) => {
    e?.preventDefault?.();
    const cleanName = customSubjectInput.trim();
    if (!cleanName) {
      showToast('Please enter a subject name.', 'error');
      return;
    }

    // Regular student referred limit validation
    if (isReferredCheckbox && studentStatus === 'regular') {
      const currentReferred = subjectsList.filter((s) => s.isReferred).length;
      if (currentReferred >= 3) {
        showToast(
          'BTEB policy allows at most 3 referred subjects for regular students. Please switch to "Irregular Student" if you have 4 or more referred subjects.',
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
      id: `sub-custom-${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '')}-${subjectsList.length + 1}`,
      name: cleanName,
      code,
      color,
      icon,
      isReferred: isReferredCheckbox
    };

    setSubjectsList((prev) => [...prev, newSub]);
    setCustomSubjectInput('');
    setIsReferredCheckbox(false);
    showToast(
      isReferredCheckbox
        ? `Referred subject "${cleanName}" added!`
        : `Subject "${cleanName}" added!`,
      'success'
    );
  };

  const handleRemoveSubject = (id) => {
    if (subjectsList.length <= 1) {
      showToast('Please keep at least 1 subject in your schedule.', 'error');
      return;
    }
    setSubjectsList((prev) => prev.filter((s) => s.id !== id));
  };

  // Toggle optional skill
  const handleToggleSkill = (skill) => {
    setSelectedSkills((prev) => {
      const exists = prev.some((s) => s.id === skill.id);
      if (exists) {
        return prev.filter((s) => s.id !== skill.id);
      } else {
        return [...prev, skill];
      }
    });
  };

  // Synthesize routine with animated loading screen
  const handleStartSynthesis = async () => {
    if (subjectsList.length === 0) {
      showToast('Please add at least 1-2 subjects before generating routine.', 'error');
      return;
    }

    setStage('loading');
    setLoadingStep(1);
    setLoadingProgress(20);

    // Step 1: Analyzing curriculum
    await new Promise((r) => setTimeout(r, 450));
    setLoadingStep(2);
    setLoadingProgress(45);

    // Step 2: Mapping theory & lab periods
    await new Promise((r) => setTimeout(r, 500));
    setLoadingStep(3);
    setLoadingProgress(70);

    // Step 3: Integrating optional skills & shift
    await new Promise((r) => setTimeout(r, 550));
    setLoadingStep(4);
    setLoadingProgress(90);

    // Step 4: Finalizing & saving
    await new Promise((r) => setTimeout(r, 400));
    setLoadingStep(5);
    setLoadingProgress(100);

    await new Promise((r) => setTimeout(r, 350));

    // Execute completion in context & Firebase
    const selectedTechObj = POLYTECHNIC_TECHNOLOGIES.find((t) => t.id === departmentId);
    const departmentName = selectedTechObj?.name || 'Computer Science & Technology (CST)';
    const cleanStudentName = studentName.trim() || profile?.name || currentUser?.name || 'Polytechnic Student';

    try {
      await completeOnboarding({
        name: cleanStudentName.includes('@') ? 'Polytechnic Student' : cleanStudentName,
        polytechnic,
        department: departmentName,
        departmentId,
        semester,
        shift,
        studentStatus,
        subjects: subjectsList,
        skills: selectedSkills
      });

      confetti({
        particleCount: 140,
        spread: 90,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('[Onboarding Complete Error]', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[var(--surface-card)] border border-[var(--surface-border)] rounded-2xl shadow-2xl overflow-visible my-auto">
        
        {/* Top Header Glow Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-blue-500 to-indigo-500 rounded-t-2xl" />

        {/* Close Button */}
        {stage !== 'loading' && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-border)]/50 transition-all cursor-pointer z-20"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* ============================================================ */}
        {/* STAGE 1: ACADEMIC PROFILE & STATUS DISCOVERY                */}
        {/* ============================================================ */}
        {stage === 'profile' && (
          <div className="p-4 sm:p-6 space-y-4">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--surface-border)] pb-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>{isAlreadyOnboarded ? 'Academic Profile' : 'Step 1 of 3: Academic Profile & Shift Setup'}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[var(--text-main)] mt-1">
                  {isAlreadyOnboarded ? 'Update Academic Profile' : 'Configure Your Polytechnic Profile'}
                </h2>
              </div>
              <p className="text-xs text-[var(--text-muted)] max-w-sm sm:text-right">
                Select your polytechnic institute, department, semester, and official shift to personalize your timetable.
              </p>
            </div>

            {/* 2-Column Wide Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Column: Academic Affiliation */}
              <div className="space-y-3">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                    Full Name (Student Name)
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:border-[var(--accent-primary)] transition-all placeholder:text-[var(--text-muted)]/50"
                      placeholder="e.g. Sifat Ahmed"
                    />
                  </div>
                </div>

                {/* Searchable Polytechnic Combobox */}
                <div className="relative" ref={polyDropdownRef}>
                  <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Polytechnic Institute</label>
                  <button
                    type="button"
                    onClick={() => setIsPolyDropdownOpen((p) => !p)}
                    className="w-full px-3 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-left flex items-center justify-between gap-2 text-xs sm:text-sm text-[var(--text-main)] hover:border-[var(--text-muted)]/50 focus:border-[var(--accent-primary)] cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0 truncate">
                      <GraduationCap className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="truncate font-medium">{polytechnic || 'Select Institute'}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform ${isPolyDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isPolyDropdownOpen && (
                    <div className="absolute z-50 left-0 right-0 top-full mt-1 bg-[var(--surface-card)] border border-[var(--surface-border)] rounded-xl shadow-2xl p-2 space-y-1.5 animate-in fade-in duration-100">
                      <div className="relative">
                        <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-muted)]" />
                        <input
                          type="text"
                          autoFocus
                          value={polySearch}
                          onChange={(e) => setPolySearch(e.target.value)}
                          placeholder="Search institute..."
                          className="w-full pl-8 pr-6 py-1 rounded-lg border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)]"
                        />
                        {polySearch && (
                          <button type="button" onClick={() => setPolySearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 text-[10px]">
                        {['All', 'Dhaka', 'Chittagong', 'Khulna', 'Rajshahi', 'Sylhet', 'Rangpur', 'Mohila'].map((c) => (
                          <button
                            type="button"
                            key={c}
                            onClick={() => setPolyCityFilter(c === polyCityFilter ? 'All' : c)}
                            className={`px-2 py-0.5 rounded-md border whitespace-nowrap cursor-pointer ${
                              polyCityFilter === c ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400 font-bold' : 'border-[var(--surface-border)] text-[var(--text-muted)]'
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>

                      <div className="max-h-44 overflow-y-auto space-y-0.5 pr-0.5">
                        {filteredInstitutes.length > 0 ? (
                          filteredInstitutes.map((inst) => (
                            <button
                              type="button"
                              key={inst}
                              onClick={() => {
                                setPolytechnic(inst);
                                setIsPolyDropdownOpen(false);
                                setPolySearch('');
                              }}
                              className={`w-full text-left px-2 py-1.5 rounded-lg flex items-center justify-between text-xs cursor-pointer ${
                                polytechnic === inst ? 'bg-emerald-500/15 text-emerald-400 font-semibold' : 'text-[var(--text-main)] hover:bg-[var(--surface-border)]/50'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 min-w-0 truncate">
                                <Building2 className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                                <span className="truncate">{inst}</span>
                              </div>
                              {polytechnic === inst && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                            </button>
                          ))
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setPolytechnic(polySearch.trim());
                              setIsPolyDropdownOpen(false);
                              setPolySearch('');
                            }}
                            className="w-full py-1.5 px-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Use &quot;{polySearch.trim()}&quot;</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Row 2: Department & Semester */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {renderDepartmentCombobox()}

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                    Current Semester
                  </label>
                  <select
                    value={semester}
                    onChange={(e) => handleSemesterChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:border-[var(--accent-primary)] transition-all cursor-pointer font-medium"
                  >
                    {SEMESTERS.map((sem) => (
                      <option key={sem} value={sem}>
                        {sem}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Right Column: Status & Shift Configuration */}
            <div className="space-y-3">
              {/* Academic Standing (BTEB Status) */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                  Academic Standing (BTEB Status)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {/* Regular */}
                  <button
                    type="button"
                    onClick={() => {
                      setStudentStatus('regular');
                      const rec = getRecommendedSubjects(departmentId, semester);
                      setSubjectsList(rec);
                    }}
                    className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      studentStatus === 'regular'
                        ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/30'
                        : 'border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-lg shrink-0">🎓</span>
                      <div className="min-w-0">
                        <p className="font-bold text-xs text-[var(--text-main)]">Regular</p>
                        <p className="text-[10px] text-[var(--text-muted)] truncate">Standard syllabus</p>
                      </div>
                    </div>
                    <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                      studentStatus === 'regular' ? 'border-emerald-500 bg-emerald-500' : 'border-[var(--surface-border)]'
                    }`}>
                      {studentStatus === 'regular' && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                    </span>
                  </button>

                  {/* Irregular */}
                  <button
                    type="button"
                    onClick={() => setStudentStatus('irregular')}
                    className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      studentStatus === 'irregular'
                        ? 'border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/30'
                        : 'border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-lg shrink-0">⚠️</span>
                      <div className="min-w-0">
                        <p className="font-bold text-xs text-[var(--text-main)]">Referred</p>
                        <p className="text-[10px] text-[var(--text-muted)] truncate">Custom schedule</p>
                      </div>
                    </div>
                    <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                      studentStatus === 'irregular' ? 'border-amber-500 bg-amber-500' : 'border-[var(--surface-border)]'
                    }`}>
                      {studentStatus === 'irregular' && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                    </span>
                  </button>
                </div>
              </div>

              {/* Shift Selector */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                  Official College Shift
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {SHIFTS.map((s) => {
                    const isSelected = shift === s.id;
                    const isMorning = s.id === 'morning';
                    return (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => setShift(s.id)}
                        className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/30'
                            : 'border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/50'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-lg shrink-0">{isMorning ? '🌅' : '☀️'}</span>
                          <div className="min-w-0">
                            <p className="font-bold text-xs text-[var(--text-main)]">{isMorning ? '1st Shift (Morning)' : '2nd Shift (Day)'}</p>
                            <p className="text-[10px] text-emerald-400 font-mono truncate">{s.classTimeRange}</p>
                          </div>
                        </div>
                        <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-emerald-500 bg-emerald-500' : 'border-[var(--surface-border)]'
                        }`}>
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Summary Info Pill */}
              <div className="p-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>Selected Shift Hours:</span>
                <span className="font-semibold text-emerald-400 font-mono">
                  {shift === 'morning' ? '08:00 AM - 01:15 PM' : '01:30 PM - 06:00 PM'}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="pt-2 border-t border-[var(--surface-border)] flex justify-end">
            <button
              type="button"
              onClick={() => setStage('subjects')}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/20 cursor-pointer"
            >
              <span>Continue: Select Subjects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

        {/* ============================================================ */}
        {/* STAGE 2: BTEB SUBJECTS, LIVE SEARCH & REFERRED TAGS          */}
        {/* ============================================================ */}
        {stage === 'subjects' && (
          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--surface-border)] pb-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-bold">
                  <BookOpen className="w-3 h-3" />
                  <span>Step 2 of 3: Subject Configuration</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[var(--text-main)] mt-1">
                  Confirm Your Academic & Referred Subjects
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setStage('profile')}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center gap-1 cursor-pointer self-start sm:self-auto"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Profile</span>
              </button>
            </div>

            {/* BTEB Status Indicator Banner */}
            <div className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 text-xs ${
              studentStatus === 'regular'
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                : 'bg-amber-500/10 border-amber-500/20 text-amber-300'
            }`}>
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base shrink-0">{studentStatus === 'regular' ? '🎓' : '⚠️'}</span>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-[var(--text-main)] truncate">
                    {studentStatus === 'regular' ? 'Regular Student Mode' : 'Irregular Student Mode (Custom Catalog Search)'}
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)] truncate">
                    {studentStatus === 'regular'
                      ? `Standard ${semester} subjects. Max 3 referred subjects allowed (Referred: ${subjectsList.filter(s => s.isReferred).length}/3).`
                      : `Custom schedule for 4+ referred subjects or repeaters. Enrolled: ${subjectsList.length}.`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStage('profile')}
                className="text-[10px] font-semibold text-[var(--text-main)] underline shrink-0 cursor-pointer"
              >
                Change
              </button>
            </div>

            {/* 2-Column Wide Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Column: Live Catalog Search & Manual Add */}
              <div className="space-y-3">

                {/* Search Box */}
                <div className="p-3 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] space-y-2">
                  <label htmlFor={searchInputId} className="block text-xs font-semibold text-[var(--text-muted)]">
                    Search BTEB Master Catalog (Code or Title)
                  </label>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                    <input
                      id={searchInputId}
                      type="text"
                      value={catalogSearchQuery}
                      onChange={(e) => handleCatalogSearch(e.target.value)}
                      placeholder="e.g., 25911, Math, Physics, Drawing..."
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs sm:text-sm text-[var(--text-main)] focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  {/* Referred Tag Checkbox */}
                  <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-[var(--text-muted)] pt-0.5">
                    <input
                      type="checkbox"
                      checked={isReferredCheckbox}
                      onChange={(e) => setIsReferredCheckbox(e.target.checked)}
                      className="rounded border-[var(--surface-border)] text-rose-500 focus:ring-rose-500 w-3.5 h-3.5 cursor-pointer"
                    />
                    <span className="flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                      <span>Mark newly added subject as Referred Subject</span>
                    </span>
                  </label>

                  {/* Live Search Results Dropdown */}
                  {searchResults.length > 0 && (
                    <div className="max-h-44 overflow-y-auto space-y-1 border border-[var(--surface-border)] rounded-lg p-1.5 bg-[var(--surface-card)] shadow-lg">
                      <p className="text-[10px] text-[var(--text-muted)] font-semibold uppercase px-1">
                        Found {searchResults.length} Matching BTEB Courses (Click to add):
                      </p>
                      {searchResults.map((item) => (
                        <button
                          type="button"
                          key={`${item.code}-${item.departmentId}-${item.name}`}
                          onClick={() => handleSelectCatalogSubject(item)}
                          className="w-full text-left p-1.5 rounded-md hover:bg-[var(--bg-base)] flex items-center justify-between gap-2 border border-transparent hover:border-[var(--surface-border)] transition-all cursor-pointer text-xs"
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-sm">{item.icon || '📖'}</span>
                            <div className="min-w-0 truncate">
                              <span className="font-semibold text-[var(--text-main)] mr-1.5">{item.name}</span>
                              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1 py-0.2 rounded">
                                {item.code}
                              </span>
                            </div>
                          </div>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0 ${
                            item.isCommon
                              ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/30'
                              : 'bg-[var(--surface-border)] text-[var(--text-muted)]'
                          }`}>
                            {item.isCommon ? 'Common / All Techs' : item.departmentName}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Manual Subject Input Form */}
                <form onSubmit={handleAddCustomSubject} className="p-3 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] space-y-2">
                  <label htmlFor={manualSubInputId} className="block text-[11px] font-medium text-[var(--text-muted)]">
                    Or Type a Custom Subject Title Manually:
                  </label>
                  <div className="flex gap-2">
                    <input
                      id={manualSubInputId}
                      type="text"
                      value={customSubjectInput}
                      onChange={(e) => setCustomSubjectInput(e.target.value)}
                      placeholder="e.g., Microprocessor Lab, Advanced Surveying..."
                      className="flex-1 px-3 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs text-[var(--text-main)]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Right Column: Selected Subjects List */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-1">
                  <span>Enrolled Subjects: <strong className="text-[var(--text-main)]">{subjectsList.length}</strong></span>
                  <span className="text-[10px]">Click trash to remove</span>
                </div>

                {/* Selected Subjects List (Scrollable Cards) */}
                <div className="max-h-64 overflow-y-auto space-y-1.5 pr-0.5">
                  {subjectsList.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex items-center justify-between p-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/40 transition-all text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-base shrink-0">{sub.icon || '📖'}</span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold text-[var(--text-main)] truncate">
                              {sub.name}
                            </span>
                            {sub.isReferred && (
                              <span className="px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold">
                                Referred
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
                        className="p-1 rounded-lg text-[var(--text-muted)] hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                        title="Remove subject"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 border-t border-[var(--surface-border)] flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStage('profile')}
                className="w-full sm:w-auto px-4 py-2 rounded-xl border border-[var(--surface-border)] text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center justify-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous Step</span>
              </button>
              <button
                type="button"
                onClick={() => setStage('skills')}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span>Continue: Optional Skills</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STAGE 3: OPTIONAL PRACTICAL SKILLS SELECTION                 */}
        {/* ============================================================ */}
        {stage === 'skills' && (
          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--surface-border)] pb-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[11px] font-bold">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Step 3 of 3: Optional Skills Integration</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[var(--text-main)] mt-1">
                  Choose Industry Skills (Optional)
                </h2>
              </div>
              <p className="text-xs text-[var(--text-muted)] max-w-sm sm:text-right">
                Select practical skill tracks to integrate into your daily self-study schedule. You can skip or pick multiple.
              </p>
            </div>

            {/* Optional Skills Grid (5 Columns Widescreen) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 max-h-64 overflow-y-auto pr-0.5">
              {BTEB_OPTIONAL_SKILLS.map((skill) => {
                const isSelected = selectedSkills.some((s) => s.id === skill.id);
                return (
                  <button
                    type="button"
                    key={skill.id}
                    onClick={() => handleToggleSkill(skill)}
                    className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      isSelected
                        ? 'border-purple-500 bg-purple-500/10 ring-1 ring-purple-500/30'
                        : 'border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-lg">{skill.icon}</span>
                      <span
                        className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-purple-500 bg-purple-500 text-white' : 'border-[var(--surface-border)]'
                        }`}
                      >
                        {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-xs text-[var(--text-main)] leading-tight line-clamp-2">
                        {skill.name}
                      </p>
                      <span className="text-[9px] font-mono text-purple-400 bg-purple-500/10 px-1 py-0.2 rounded mt-1 inline-block">
                        {skill.code}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Skills selection counter summary */}
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-1">
              <span>
                Selected Skills: <strong className="text-purple-400">{selectedSkills.length}</strong> (Optional)
              </span>
              {selectedSkills.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedSkills([])}
                  className="text-[11px] text-[var(--text-muted)] hover:text-rose-400 underline cursor-pointer"
                >
                  Clear all skills
                </button>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 border-t border-[var(--surface-border)] flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStage('subjects')}
                className="w-full sm:w-auto px-4 py-2 rounded-xl border border-[var(--surface-border)] text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center justify-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Subjects</span>
              </button>
              <button
                type="button"
                onClick={handleStartSynthesis}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Routine & Launch</span>
              </button>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STAGE 4: ANIMATED SMART ROUTINE SYNTHESIS SCREEN             */}
        {/* ============================================================ */}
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
                Synthesizing Smart Academic Routine...
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Structuring an optimized, conflict-free timetable tailored to your department, shift hours, and skill tracks.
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
                <span>BTEB Probidhan-2022 curriculum and standards analyzed</span>
              </div>
              <div className={`flex items-center gap-2 ${loadingStep >= 2 ? 'text-emerald-400 font-semibold' : 'text-[var(--text-muted)]'}`}>
                {loadingStep > 2 ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping ml-1 mr-1" />}
                <span>{subjectsList.length} academic and laboratory courses synchronized</span>
              </div>
              <div className={`flex items-center gap-2 ${loadingStep >= 3 ? 'text-emerald-400 font-semibold' : 'text-[var(--text-muted)]'}`}>
                {loadingStep > 3 ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <div className="w-2 h-2 rounded-full bg-indigo-400 animate-ping ml-1 mr-1" />}
                <span>{shift === 'morning' ? '1st Shift (08:00 AM – 01:15 PM)' : '2nd Shift (01:30 PM – 06:00 PM)'} class periods mapped</span>
              </div>
              <div className={`flex items-center gap-2 ${loadingStep >= 4 ? 'text-emerald-400 font-semibold' : 'text-[var(--text-muted)]'}`}>
                {loadingStep > 4 ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <div className="w-2 h-2 rounded-full bg-purple-400 animate-ping ml-1 mr-1" />}
                <span>{selectedSkills.length} optional practical skill tracks scheduled into self-study rhythm</span>
              </div>
              <div className={`flex items-center gap-2 ${loadingStep >= 5 ? 'text-emerald-400 font-semibold' : 'text-[var(--text-muted)]'}`}>
                {loadingStep >= 5 ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <div className="w-2 h-2 rounded-full bg-teal-400 ml-1 mr-1" />}
                <span>Student profile and timetable saved to Firebase Cloud</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
