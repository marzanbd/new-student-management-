import TaskCard from './TaskCard';
import { useRoutine } from '../context/useRoutine';

export default function Timeline({
  slots = [],
  activeSlotId = null,
  completedSlots = [],
  onToggleDone,
  onEditSlot,
  onDeleteSlot,
  canEdit = false
}) {
  const { subjects } = useRoutine();

  if (!slots || slots.length === 0) {
    return (
      <div className="p-8 text-center rounded-3xl glass-panel">
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          No routine slots scheduled for this day yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {slots.map((slot) => {
        const subject = subjects.find(s => s.id === slot.subjectId);
        const isActive = slot.id === activeSlotId;
        const isDone = completedSlots.includes(slot.id);

        return (
          <TaskCard
            key={slot.id}
            slot={slot}
            subject={subject}
            isActive={isActive}
            isDone={isDone}
            onToggleDone={onToggleDone}
            onEdit={onEditSlot}
            onDelete={onDeleteSlot}
            canEdit={canEdit}
          />
        );
      })}
    </div>
  );
}
