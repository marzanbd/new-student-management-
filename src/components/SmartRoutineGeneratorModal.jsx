import { useState } from 'react';
import { useRoutine } from '../context/useRoutine';
import confetti from 'canvas-confetti';
import {
  X,
  Sparkles,
  Sun,
  Moon,
  Upload,
  ArrowRight,
  ArrowLeft,
  Check,
  Plus,
  Trash2,
  Building,
  GraduationCap,
  Clock,
  BookOpen
} from 'lucide-react';
import {
  POLYTECHNIC_INSTITUTES,
  POLYTECHNIC_TECHNOLOGIES,
  SEMESTERS,
  SHIFTS,
  POPULAR_SKILLS
} from '../data/polytechnicData';
import { parseHandwrittenOrRawNotes, generateSmartRoutine } from '../utils/routineGenerator';

export default function SmartRoutineGeneratorModal({ isOpen, onClose }) {
  const { profile, applyGeneratedRoutine, showToast } = useRoutine();

  // 6 Step Questionnaire Flow
  // 1: Institute, 2: Department, 3: Semester, 4: Shift, 5: Subjects/Notes, 6: Routine Preview
  const [step, setStep] = useState(1);

  // Form States (pre-filled with student profile)
  const [polytechnic, setPolytechnic] = useState(profile?.polytechnic || 'Dhaka Polytechnic Institute');
  const [department, setDepartment] = useState(profile?.department || 'Computer Science & Technology (CST)');
  const [semester, setSemester] = useState(profile?.semester || '4th Semester');
  const [shift, setShift] = useState(profile?.shift || 'morning');
  const [targetStudyHours, setTargetStudyHours] = useState(5);

  // Subject Input States
  const [inputMode, setInputMode] = useState('raw_notes');
  const [rawNotesText, setRawNotesText] = useState('');
  const [imagePreview, setImagePreview] = useState(null);

  // Active Subject List
  const [subjectsList, setSubjectsList] = useState([
    { id: 'sub-init-1', name: 'Mathematics / Core Theory', code: 'MATH', color: '#f43f5e', icon: '📘' },
    { id: 'sub-init-2', name: 'Departmental Major Subject I', code: 'DEPT-1', color: '#8b5cf6', icon: '💻' },
    { id: 'sub-init-3', name: 'Departmental Lab & Practical', code: 'LAB-1', color: '#06b6d4', icon: '🔬' },
    { id: 'sub-init-4', name: 'Engineering Workshop / Application', code: 'ENG-APP', color: '#f97316', icon: '⚙️' }
  ]);

  // Selected Extra Skills
  const [selectedSkills, setSelectedSkills] = useState([
    POPULAR_SKILLS[0], // Java
    POPULAR_SKILLS[1]  // Python
  ]);

  // Generated Result
  const [generatedData, setGeneratedData] = useState(null);
  const [previewDay, setPreviewDay] = useState('sun');

  if (!isOpen) return null;

  // Handle parsing handwritten/raw notes
  const handleParseNotes = () => {
    if (!rawNotesText.trim()) {
      showToast('Please type or paste your subject notes first', 'error');
      return;
    }
    const parsed = parseHandwrittenOrRawNotes(rawNotesText);
    if (parsed.length === 0) {
      showToast('Could not find subjects in the text. Try separating with commas.', 'error');
      return;
    }
    setSubjectsList(parsed);
    showToast(`Identified ${parsed.length} subjects from your notes!`, 'success');
  };

  // Quick sample notes
  const handleLoadSampleNotes = () => {
    const sample = `1. Math 2 (65921)\n2. Java Programming (66641)\n3. Data Structures & Algorithms (66642)\n4. Operating Systems & IT Support\n5. Web Design & Development (66643)\n6. Digital Electronics II (66842)`;
    setRawNotesText(sample);
    const parsed = parseHandwrittenOrRawNotes(sample);
    setSubjectsList(parsed);
    showToast('Loaded sample curriculum notes', 'info');
  };

  // Photo Upload Simulation
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
      showToast('Handwritten routine photo attached! Verify or paste text notes.', 'info');
    }
  };

  // Toggle skill selection
  const handleToggleSkill = (skill) => {
    const exists = selectedSkills.some((s) => s.id === skill.id);
    if (exists) {
      setSelectedSkills(selectedSkills.filter((s) => s.id !== skill.id));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  // Manual subject add
  const handleAddManualSubject = () => {
    const name = prompt('Enter Subject Name:');
    if (!name || !name.trim()) return;
    const code = prompt('Enter Short Code (e.g. 66641 or JAVA):') || name.slice(0, 4).toUpperCase();
    const newSub = {
      id: `sub-man-${Date.now()}`,
      name: name.trim(),
      code: code.trim().toUpperCase(),
      color: '#3b82f6',
      icon: '📖'
    };
    setSubjectsList([...subjectsList, newSub]);
  };

  const handleRemoveSubject = (id) => {
    setSubjectsList(subjectsList.filter((s) => s.id !== id));
  };

  // Generate Timetable
  const handleGenerate = () => {
    if (subjectsList.length === 0) {
      showToast('Please add at least 1 or 2 subjects first', 'error');
      return;
    }

    const result = generateSmartRoutine({
      shift,
      subjects: subjectsList,
      extraSkills: selectedSkills,
      collegeDays: ['sat', 'sun', 'mon', 'tue', 'wed', 'thu']
    });

    setGeneratedData(result);
    setStep(6);
  };

  // Apply to workstation schedule
  const handleApplyToRoutine = () => {
    if (!generatedData) return;

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    applyGeneratedRoutine({
      subjects: generatedData.subjects,
      weeklyRoutine: generatedData.weeklyRoutine,
      profile: {
        polytechnic,
        department,
        semester,
        shift,
        dailyGoalMinutes: targetStudyHours * 60
      }
    });

    showToast('🎉 Your personalized routine is set up and active!', 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fade-in-scale">
      <div className="clean-card w-full max-w-2xl p-5 sm:p-7 space-y-5 relative bg-[var(--surface-card)] border-[var(--surface-border-strong)] shadow-2xl my-6 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[var(--surface-border)] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-text)] flex items-center justify-center font-bold text-xs shadow-sm">
              <Sparkles size={16} />
            </div>
            <div>
              <h2 className="text-base font-bold text-[var(--text-main)] flex items-center gap-2">
                <span>Personal Routine Setup</span>
                <span className="badge-minimal text-[10px] font-mono">Step {step} of 6</span>
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Answer a few quick questions to generate your tailored timetable
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card-hover)] transition-colors cursor-pointer"
            aria-label="Close Setup"
          >
            <X size={16} />
          </button>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="w-full bg-[var(--surface-border)] h-1.5 rounded-full overflow-hidden shrink-0">
          <div
            className="bg-[var(--accent-primary)] h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${(step / 6) * 100}%` }}
          />
        </div>

        {/* Modal Body with Animated Step Transitions */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 py-1">
          {/* QUESTION 1: Where do you study? */}
          {step === 1 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                  <Building size={14} className="text-[var(--text-main)]" />
                  <span>Question 1 of 5</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-main)]">
                  Where do you study? (পলিটেকনিক ইনস্টিটিউট)
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Select your government or private polytechnic institute in Bangladesh
                </p>
              </div>

              <div className="pt-2">
                <input
                  type="text"
                  list="setup-institutes"
                  value={polytechnic}
                  onChange={(e) => setPolytechnic(e.target.value)}
                  placeholder="Type to search e.g. Dhaka Polytechnic Institute"
                  className="input-minimal w-full text-sm py-3"
                  autoFocus
                />
                <datalist id="setup-institutes">
                  {POLYTECHNIC_INSTITUTES.map((inst, idx) => (
                    <option key={idx} value={inst} />
                  ))}
                </datalist>
              </div>

              <div className="flex items-center gap-2 flex-wrap pt-2">
                <span className="text-xs text-[var(--text-muted)]">Popular:</span>
                {['Dhaka Polytechnic', 'Chittagong Polytechnic', 'Rajshahi Polytechnic', 'Khulna Polytechnic'].map((name, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPolytechnic(name + ' Institute')}
                    className="px-2.5 py-1 rounded-lg border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] cursor-pointer transition-all active:scale-95"
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* QUESTION 2: Technology / Department */}
          {step === 2 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                  <GraduationCap size={14} className="text-[var(--text-main)]" />
                  <span>Question 2 of 5</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-main)]">
                  What is your Engineering Department? (টেকনোলজি)
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Choose your engineering curriculum technology
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1 pt-1">
                {POLYTECHNIC_TECHNOLOGIES.map((tech) => {
                  const isSelected = department === tech.name;
                  return (
                    <div
                      key={tech.id}
                      onClick={() => setDepartment(tech.name)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold shadow-sm'
                          : 'border-[var(--surface-border)] bg-[var(--bg-base)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
                      }`}
                    >
                      <span className="text-xs font-semibold truncate">{tech.name}</span>
                      {isSelected && <Check size={14} className="shrink-0" />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* QUESTION 3: Semester & Study Goal */}
          {step === 3 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                  <BookOpen size={14} className="text-[var(--text-main)]" />
                  <span>Question 3 of 5</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-main)]">
                  Which Semester are you in? (বর্তমান সেমিস্টার)
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Select your academic semester from 1st to 8th
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {SEMESTERS.map((sem, idx) => {
                  const isSelected = semester === sem;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSemester(sem)}
                      className={`py-3 px-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer text-center ${
                        isSelected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                          : 'border-[var(--surface-border)] bg-[var(--bg-base)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
                      }`}
                    >
                      {sem.replace(' (Industrial Attachment)', '')}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[var(--surface-border)] space-y-2">
                <label className="block text-xs font-semibold text-[var(--text-main)]">
                  Daily Study Goal (প্রতিদিন পড়াশোনার টার্গেট):{' '}
                  <span className="font-mono text-[var(--text-main)] font-bold">{targetStudyHours} Hours / Day</span>
                </label>
                <div className="flex items-center gap-2">
                  {[3, 4, 5, 6, 7].map((hrs) => (
                    <button
                      key={hrs}
                      type="button"
                      onClick={() => setTargetStudyHours(hrs)}
                      className={`flex-1 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                        targetStudyHours === hrs
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold shadow-sm'
                          : 'border-[var(--surface-border)] bg-[var(--bg-base)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
                      }`}
                    >
                      {hrs}h
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* QUESTION 4: College Shift */}
          {step === 4 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                  <Clock size={14} className="text-[var(--text-main)]" />
                  <span>Question 4 of 5</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-main)]">
                  What is your College Shift? (তোমার শিফট কোনটি?)
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Your daily timetable will accurately map around your shift hours
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {SHIFTS.map((s) => {
                  const isSelected = shift === s.id;
                  const Icon = s.id === 'morning' ? Sun : Moon;
                  return (
                    <div
                      key={s.id}
                      onClick={() => setShift(s.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                        isSelected
                          ? 'border-[var(--accent-primary)] bg-[var(--surface-card-hover)] ring-1 ring-[var(--accent-primary)] shadow-sm'
                          : 'border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--surface-border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className={`p-2 rounded-lg ${isSelected ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)]' : 'bg-[var(--surface-card)] text-[var(--text-muted)]'}`}>
                            <Icon size={18} />
                          </div>
                          <div>
                            <span className="text-sm font-bold text-[var(--text-main)] block">
                              {s.name}
                            </span>
                            <span className="text-[11px] font-mono text-[var(--text-muted)]">
                              {s.classTimeRange}
                            </span>
                          </div>
                        </div>
                        {isSelected && <Check size={16} className="text-[var(--accent-primary)] shrink-0" />}
                      </div>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* QUESTION 5: Class Subjects & Skills */}
          {step === 5 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                  <Sparkles size={14} className="text-[var(--text-main)]" />
                  <span>Question 5 of 5</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-main)]">
                  Enter Your Class Subjects & Skills
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Paste rough handwritten notes from blackboard/notebook, or customize manually
                </p>
              </div>

              {/* Mode Selector */}
              <div className="flex items-center gap-2 border-b border-[var(--surface-border)] pb-2">
                <button
                  type="button"
                  onClick={() => setInputMode('raw_notes')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    inputMode === 'raw_notes'
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  📝 Paste Notes / Blackboard Text
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('manual')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    inputMode === 'manual'
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  ✏️ Subject List ({subjectsList.length})
                </button>
                {inputMode === 'raw_notes' && (
                  <button
                    type="button"
                    onClick={handleLoadSampleNotes}
                    className="ml-auto text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)] underline cursor-pointer"
                  >
                    Sample Notes
                  </button>
                )}
              </div>

              {/* Raw Notes Mode */}
              {inputMode === 'raw_notes' && (
                <div className="space-y-3">
                  <textarea
                    rows={4}
                    value={rawNotesText}
                    onChange={(e) => setRawNotesText(e.target.value)}
                    placeholder="Type or paste subject names... e.g.:&#10;Math 2 (65921), Java Programming, Data Structures, Web Design, Microprocessor"
                    className="input-minimal w-full font-mono text-xs leading-relaxed"
                  />
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] cursor-pointer">
                      <Upload size={13} />
                      <span>Upload Routine Photo</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>

                    <button
                      type="button"
                      onClick={handleParseNotes}
                      className="btn-primary text-xs py-1.5 px-3"
                    >
                      <Sparkles size={13} />
                      <span>Parse Subjects</span>
                    </button>
                  </div>

                  {imagePreview && (
                    <div className="p-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <img src={imagePreview} alt="Routine Note" className="w-10 h-10 object-cover rounded-lg border border-[var(--surface-border)]" />
                        <span className="text-xs text-[var(--text-muted)]">Routine photo attached</span>
                      </div>
                      <button onClick={() => setImagePreview(null)} className="text-xs text-rose-500 hover:underline">Remove</button>
                    </div>
                  )}
                </div>
              )}

              {/* Active Subject Chips */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-main)]">Active Subjects ({subjectsList.length})</span>
                  <button onClick={handleAddManualSubject} className="text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center gap-1 cursor-pointer">
                    <Plus size={12} /> Add Subject
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto pr-1">
                  {subjectsList.map((sub) => (
                    <div key={sub.id} className="p-2 rounded-lg border border-[var(--surface-border)] bg-[var(--bg-base)] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="pill-code text-[10px] shrink-0">{sub.code}</span>
                        <span className="text-xs text-[var(--text-main)] truncate font-medium">{sub.name}</span>
                      </div>
                      <button onClick={() => handleRemoveSubject(sub.id)} className="p-1 text-[var(--text-muted)] hover:text-rose-500 cursor-pointer">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extra Skills Badges */}
              <div className="space-y-2 pt-2 border-t border-[var(--surface-border)]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-main)]">Embed Extra Skills (ঐচ্ছিক স্কিলসমূহ)</span>
                  <span className="text-[11px] text-[var(--text-muted)] font-mono">Selected: {selectedSkills.length}</span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {POPULAR_SKILLS.map((skill) => {
                    const isSelected = selectedSkills.some((s) => s.id === skill.id);
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => handleToggleSkill(skill)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold shadow-sm'
                            : 'bg-[var(--bg-base)] text-[var(--text-muted)] border border-[var(--surface-border)] hover:border-[var(--surface-border-strong)]'
                        }`}
                      >
                        <span>{skill.icon}</span>
                        <span>{skill.name}</span>
                        {isSelected && <Check size={11} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: Routine Preview & Confirmation */}
          {step === 6 && generatedData && (
            <div className="space-y-4 animate-slide-up">
              <div className="p-3.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs space-y-1 shadow-xs">
                <div className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                  <Sparkles size={14} className="text-amber-500" />
                  <span>Routine Generated for {shift === 'morning' ? '1st Shift (Morning: 8:00 AM – 1:15 PM)' : '2nd Shift (Day: 1:30 PM – 6:00 PM)'}</span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {polytechnic} • {department} • {semester}
                </p>
              </div>

              {/* Day Tab Selector */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setPreviewDay(d)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
                      previewDay === d
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)] bg-[var(--bg-base)] border border-[var(--surface-border)]'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>

              {/* Slots Preview */}
              <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                {(generatedData.weeklyRoutine[previewDay] || []).map((slot) => {
                  const isClass = slot.category === 'college';
                  const isStudy = slot.category === 'study';
                  const isSkill = slot.category === 'skill';

                  return (
                    <div
                      key={slot.id}
                      className={`p-2.5 rounded-lg border text-xs flex items-center justify-between gap-3 ${
                        isClass
                          ? 'border-indigo-500/30 bg-indigo-500/5'
                          : isSkill
                          ? 'border-emerald-500/30 bg-emerald-500/5'
                          : isStudy
                          ? 'border-amber-500/30 bg-amber-500/5'
                          : 'border-[var(--surface-border)] bg-[var(--bg-base)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-[11px] text-[var(--text-muted)] w-28 shrink-0">
                          {slot.start} – {slot.end}
                        </span>
                        <span className="font-semibold text-[var(--text-main)] truncate">
                          {slot.title}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded uppercase font-semibold text-[var(--text-subtle)] shrink-0">
                        {slot.category}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Modal Navigation Buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-[var(--surface-border)] shrink-0">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="btn-secondary text-xs"
            >
              <ArrowLeft size={13} />
              <span>Previous</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            {step < 5 && (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="btn-primary text-xs"
              >
                <span>Continue</span>
                <ArrowRight size={13} />
              </button>
            )}

            {step === 5 && (
              <button
                type="button"
                onClick={handleGenerate}
                className="btn-primary text-xs font-bold"
              >
                <Sparkles size={13} />
                <span>Generate Routine</span>
              </button>
            )}

            {step === 6 && (
              <button
                type="button"
                onClick={handleApplyToRoutine}
                className="btn-primary text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
              >
                <Check size={14} />
                <span>Apply & Open My Timetable</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
