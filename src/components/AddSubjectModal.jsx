import { useState } from 'react';
import { BookOpen, Search, PlusCircle, X } from 'lucide-react';
import BtebCatalogPicker from './BtebCatalogPicker';
import CustomSubjectForm from './CustomSubjectForm';

export default function AddSubjectModal({
  isOpen,
  onClose,
  subjects = [],
  onAddSubject,
  currentDeptId = 'cst',
  currentSemester = '4th Semester',
  showToast
}) {
  const [activeTab, setActiveTab] = useState('catalog');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="clean-card w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl bg-[var(--surface-card)] border border-[var(--surface-border-strong)] overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[var(--surface-border)] flex items-center justify-between gap-3 bg-[var(--surface-sunken)]/50">
          <div className="space-y-0.5">
            <h3 className="text-base font-bold text-[var(--text-main)] flex items-center gap-2">
              <BookOpen size={18} className="text-cyan-400" />
              <span>Add Subject to Routine</span>
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Search BTEB Probidhan curriculum or add a custom polytechnic course
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card)] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center border-b border-[var(--surface-border)] bg-[var(--surface-card)] px-4 pt-2">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'catalog'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <Search size={14} />
            <span>BTEB Curriculum Catalog</span>
          </button>

          <button
            onClick={() => setActiveTab('custom')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'custom'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <PlusCircle size={14} />
            <span>Custom Manual Subject</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          {activeTab === 'catalog' ? (
            <BtebCatalogPicker
              subjects={subjects}
              onSelectSubject={onAddSubject}
              currentDeptId={currentDeptId}
              currentSemester={currentSemester}
              onSwitchToCustom={() => setActiveTab('custom')}
            />
          ) : (
            <CustomSubjectForm
              subjects={subjects}
              onSubmit={(sub) => {
                onAddSubject(sub);
                onClose();
              }}
              onCancel={onClose}
              showToast={showToast}
            />
          )}
        </div>
      </div>
    </div>
  );
}