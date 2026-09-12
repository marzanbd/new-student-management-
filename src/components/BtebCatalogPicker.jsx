import { useState, useMemo } from 'react';
import { Search, Plus, Check, X } from 'lucide-react';
import {
  BTEB_CURRICULUM,
  ALL_BTEB_SUBJECTS_CATALOG,
  searchBtebSubjects
} from '../data/btebCurriculumData';
import { POLYTECHNIC_TECHNOLOGIES, SEMESTERS } from '../data/polytechnicData';

export default function BtebCatalogPicker({
  subjects = [],
  onSelectSubject,
  currentDeptId = 'cst',
  currentSemester = '4th Semester',
  onSwitchToCustom
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDept, setFilterDept] = useState(currentDeptId);
  const [filterSemester, setFilterSemester] = useState('all');

  const getSemesterNum = (semStr) => {
    if (!semStr) return 4;
    const m = String(semStr).match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 4;
  };
  const currentSemesterNum = getSemesterNum(currentSemester);

  const filteredSubjects = useMemo(() => {
    const cleanQuery = searchQuery.trim();

    if (cleanQuery.length > 0) {
      let results = searchBtebSubjects(cleanQuery);
      if (filterDept !== 'all') {
        results = results.filter((s) => s.departmentId === filterDept || s.isCommon);
      }
      if (filterSemester !== 'all') {
        results = results.filter((s) => s.semester && s.semester.includes(filterSemester));
      }
      return results;
    }

    if (filterDept !== 'all') {
      const deptData = BTEB_CURRICULUM[filterDept] || {};
      const deptEntry = POLYTECHNIC_TECHNOLOGIES.find((t) => t.id === filterDept) || { shortName: filterDept };

      if (filterSemester !== 'all') {
        const semList = deptData[filterSemester] || [];
        return semList.map((s) => ({
          code: s.code,
          name: s.name,
          color: s.color,
          icon: s.icon,
          departmentName: deptEntry.shortName,
          departmentId: filterDept,
          semester: filterSemester
        }));
      }

      const allSemList = [];
      Object.entries(deptData).forEach(([sem, list]) => {
        list.forEach((s) => {
          allSemList.push({
            code: s.code,
            name: s.name,
            color: s.color,
            icon: s.icon,
            departmentName: deptEntry.shortName,
            departmentId: filterDept,
            semester: sem
          });
        });
      });
      return allSemList;
    }

    if (filterSemester !== 'all') {
      return ALL_BTEB_SUBJECTS_CATALOG.filter(
        (s) => s.semester && s.semester.includes(filterSemester)
      );
    }

    return ALL_BTEB_SUBJECTS_CATALOG.slice(0, 30);
  }, [searchQuery, filterDept, filterSemester]);

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search code (e.g. 28541, 66641, 25911) or title (Java, Python, Database, Math)..."
          className="w-full pl-10 pr-9 py-2.5 bg-[var(--surface-sunken)] border border-[var(--surface-border)] rounded-xl text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-cyan-400 transition-colors"
          autoFocus
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filter Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block text-[11px] font-medium text-[var(--text-muted)] mb-1">
            Technology / Department:
          </label>
          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            className="w-full py-1.5 px-2.5 bg-[var(--surface-sunken)] border border-[var(--surface-border)] rounded-lg text-xs text-[var(--text-main)] focus:outline-none focus:border-cyan-400"
          >
            <option value="all">🌐 All Technologies / Catalog</option>
            {POLYTECHNIC_TECHNOLOGIES.map((tech) => (
              <option key={tech.id} value={tech.id}>
                {tech.shortName} (Code: {tech.code})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-medium text-[var(--text-muted)] mb-1">
            Semester:
          </label>
          <select
            value={filterSemester}
            onChange={(e) => setFilterSemester(e.target.value)}
            className="w-full py-1.5 px-2.5 bg-[var(--surface-sunken)] border border-[var(--surface-border)] rounded-lg text-xs text-[var(--text-main)] focus:outline-none focus:border-cyan-400"
          >
            <option value="all">All Semesters (1st to 8th)</option>
            {SEMESTERS.map((sem) => (
              <option key={sem} value={sem}>
                {sem} {sem === currentSemester ? '⭐ (Current)' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] border-t border-[var(--surface-border)] pt-2.5">
        <span>Showing {filteredSubjects.length} courses</span>
        <span className="text-[10px] text-cyan-400 font-mono">
          💡 Click any course to add it immediately
        </span>
      </div>

      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
        {filteredSubjects.length === 0 ? (
          <div className="py-8 text-center text-xs text-[var(--text-muted)] clean-card border-dashed">
            No BTEB subjects found matching your search.
            <div className="mt-2">
              <button
                onClick={onSwitchToCustom}
                className="text-cyan-400 underline font-medium cursor-pointer"
              >
                Create a custom manual subject instead &rarr;
              </button>
            </div>
          </div>
        ) : (
          filteredSubjects.map((item, idx) => {
            const isAlreadyAdded = subjects.some(
              (s) =>
                s.code.toLowerCase() === item.code.toLowerCase() ||
                s.name.toLowerCase() === item.name.toLowerCase()
            );

            const itemSemNum = getSemesterNum(item.semester);
            const isPriorSemester = itemSemNum < currentSemesterNum;

            return (
              <div
                key={`cat-${item.code}-${idx}`}
                className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                  isAlreadyAdded
                    ? 'bg-[var(--surface-sunken)]/40 border-[var(--surface-border)] opacity-60'
                    : 'bg-[var(--surface-sunken)] border-[var(--surface-border)] hover:border-cyan-500/50 hover:bg-[var(--surface-card)]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0 border"
                    style={{
                      backgroundColor: `${item.color || '#3b82f6'}15`,
                      borderColor: `${item.color || '#3b82f6'}40`
                    }}
                  >
                    {item.icon || '📖'}
                  </div>

                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-mono text-xs font-bold text-[var(--text-main)]">
                        {item.code}
                      </span>
                      {item.semester && (
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                            isPriorSemester
                              ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                              : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                          }`}
                        >
                          {item.semester.split(' ')[0]}
                          {isPriorSemester ? ' (Referred)' : ''}
                        </span>
                      )}
                      {item.departmentName && (
                        <span className="text-[10px] text-[var(--text-subtle)] truncate max-w-[120px]">
                          {item.departmentName}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-[var(--text-main)] truncate">
                      {item.name}
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  {isAlreadyAdded ? (
                    <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      <Check size={12} />
                      <span>In Routine</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => onSelectSubject(item, isPriorSemester)}
                      className={`text-xs font-semibold py-1.5 px-3 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-xs ${
                        isPriorSemester
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                          : 'btn-primary'
                      }`}
                    >
                      <Plus size={13} />
                      <span>{isPriorSemester ? 'Add as Referred' : 'Add Subject'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}