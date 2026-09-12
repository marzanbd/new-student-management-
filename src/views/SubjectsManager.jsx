import { useState, useMemo } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  Plus,
  Sparkles,
  AlertTriangle,
  FolderOpen
} from 'lucide-react';
import { getRecommendedSubjects } from '../data/btebCurriculumData';
import { POLYTECHNIC_TECHNOLOGIES } from '../data/polytechnicData';
import AddSubjectModal from '../components/AddSubjectModal';
import CurriculumSyncModal from '../components/CurriculumSyncModal';
import EditSubjectModal from '../components/EditSubjectModal';
import SubjectCardGrid from '../components/SubjectCardGrid';

export default function SubjectsManager() {
  const {
    subjects,
    addSubject,
    replaceSubjects,
    updateSubject,
    deleteSubject,
    moveSubject,
    regenerateRoutineFromSubjects,
    weeklyRoutine,
    profile,
    showToast
  } = useRoutine();

  const deptObj = useMemo(() => {
    return (
      POLYTECHNIC_TECHNOLOGIES.find(
        (t) =>
          t.id === profile?.departmentId ||
          t.name === profile?.department ||
          t.shortName === profile?.department
      ) || POLYTECHNIC_TECHNOLOGIES[0]
    );
  }, [profile?.departmentId, profile?.department]);

  const currentDeptId = profile?.departmentId || deptObj?.id || 'cst';
  const currentSemester = profile?.semester || '4th Semester';

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);

  const handleOpenEdit = (sub) => {
    setEditingSubject(sub);
  };

  const officialSemesterSubjects = useMemo(() => {
    return getRecommendedSubjects(currentDeptId, currentSemester);
  }, [currentDeptId, currentSemester]);

  const handleAddMissingCurriculumSubjects = () => {
    let addedCount = 0;
    const newSubjectsList = [...subjects];

    officialSemesterSubjects.forEach((rec) => {
      const exists = newSubjectsList.some(
        (s) =>
          s.code.toLowerCase() === rec.code.toLowerCase() ||
          s.name.toLowerCase() === rec.name.toLowerCase()
      );
      if (!exists) {
        newSubjectsList.push({
          id: `sub-curriculum-${rec.code}-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
          name: rec.name,
          code: rec.code,
          color: rec.color || '#3b82f6',
          icon: rec.icon || '📖',
          isReferred: false,
          semester: currentSemester
        });
        addedCount++;
      }
    });

    if (addedCount === 0) {
      showToast(`All ${officialSemesterSubjects.length} subjects for ${currentSemester} are already in your list!`, 'info');
    } else {
      replaceSubjects(newSubjectsList);
      showToast(`Added ${addedCount} missing subjects for ${currentSemester}!`, 'success');
    }
    setIsSyncModalOpen(false);
  };

  const handleResetToOfficialCurriculum = () => {
    const brandNew = officialSemesterSubjects.map((s, idx) => ({
      id: `sub-rec-${s.code}-${idx}`,
      name: s.name,
      code: s.code,
      color: s.color,
      icon: s.icon,
      isReferred: false,
      semester: currentSemester
    }));

    replaceSubjects(brandNew);
    regenerateRoutineFromSubjects(brandNew, profile?.shift);
    showToast(`Reset to ${brandNew.length} official subjects for ${currentSemester}!`, 'success');
    setIsSyncModalOpen(false);
  };

  const referredCount = subjects.filter((s) => s.isReferred).length;

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="clean-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              {deptObj?.shortName || profile?.department || 'Polytechnic'}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {currentSemester}
            </span>
            {referredCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
                <AlertTriangle size={11} />
                <span>{referredCount} Referred</span>
              </span>
            )}
          </div>
          <h2 className="text-xl font-bold tracking-tight text-[var(--text-main)]">
            Active Subject Management ({subjects.length} Subjects)
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Search official BTEB curriculum courses, manage referred subjects, and sync your weekly class schedule
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setIsSyncModalOpen(true)}
            className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 cursor-pointer"
            title="Load or restore standard curriculum subjects for your semester"
          >
            <FolderOpen size={14} className="text-cyan-400" />
            <span>Curriculum Helper</span>
          </button>

          <button
            onClick={() => regenerateRoutineFromSubjects(subjects, profile?.shift)}
            className="btn-primary text-xs py-2 px-3.5 flex items-center gap-2 shadow-xs cursor-pointer"
            title="Auto-generate complete weekly timetable using all active subjects"
          >
            <Sparkles size={14} />
            <span>Auto-Generate Routine</span>
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs py-2 px-3.5 rounded-lg flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <Plus size={15} />
            <span>Add Subject</span>
          </button>
        </div>
      </div>

      {/* Referred Guidance Alert */}
      {referredCount > 0 && (
        <div className="p-3.5 rounded-xl border border-amber-500/30 bg-amber-500/5 flex items-center justify-between gap-3 text-xs text-amber-300">
          <div className="flex items-center gap-2">
            <AlertTriangle size={16} className="text-amber-400 shrink-0" />
            <span>
              <strong>BTEB Guidance:</strong> You have <strong>{referredCount}</strong> referred subject(s). Regular students can carry a maximum of 3 referred subjects.
            </span>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="text-[11px] underline text-amber-400 hover:text-amber-300 font-mono shrink-0 cursor-pointer"
          >
            + Add Another Referred
          </button>
        </div>
      )}

      {/* Grid of Subject Cards */}
      <SubjectCardGrid
        subjects={subjects}
        weeklyRoutine={weeklyRoutine}
        currentSemester={currentSemester}
        onMoveSubject={moveSubject}
        onEditSubject={handleOpenEdit}
        onDeleteSubject={deleteSubject}
      />

      {/* Add Subject Modal */}
      <AddSubjectModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        subjects={subjects}
        onAddSubject={addSubject}
        currentDeptId={currentDeptId}
        currentSemester={currentSemester}
        showToast={showToast}
      />

      {/* Curriculum Sync Modal */}
      <CurriculumSyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        deptName={deptObj?.shortName || profile?.department}
        deptCode={deptObj?.code}
        semester={currentSemester}
        officialSubjects={officialSemesterSubjects}
        currentSubjects={subjects}
        onAddMissing={handleAddMissingCurriculumSubjects}
        onResetToBaseline={handleResetToOfficialCurriculum}
      />

      {/* Edit Subject Modal */}
      <EditSubjectModal
        isOpen={Boolean(editingSubject)}
        onClose={() => setEditingSubject(null)}
        subject={editingSubject}
        onSave={(id, updated) => updateSubject(id, updated)}
        showToast={showToast}
      />
    </div>
  );
}