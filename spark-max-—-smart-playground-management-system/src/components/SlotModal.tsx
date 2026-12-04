import { useEffect, useState } from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { ALL_PERIODS, DAYS, SPARK_SPORTS } from '../data/initialData';
import {
  AllocationEntry,
  DayOfWeek,
  GroupCategory,
  PeriodId,
  PlaygroundName,
} from '../types/timetable';

interface SlotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entry: Omit<AllocationEntry, 'id'>, existingId?: string) => void;
  onDelete?: (id: string) => void;
  initialDay: DayOfWeek;
  initialPeriod: PeriodId;
  editingEntry: AllocationEntry | null;
  allAllocations: AllocationEntry[];
}

export function SlotModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialDay,
  initialPeriod,
  editingEntry,
  allAllocations,
}: SlotModalProps) {
  const [day, setDay] = useState<DayOfWeek>(initialDay);
  const [period, setPeriod] = useState<PeriodId>(initialPeriod);
  const [className, setClassName] = useState('');
  const [group, setGroup] = useState<GroupCategory>('Combined');
  const [studentCount, setStudentCount] = useState(30);
  const [playground, setPlayground] = useState<PlaygroundName>('Football');
  const [game, setGame] = useState('Football');

  useEffect(() => {
    if (!isOpen) return;
    if (editingEntry) {
      setDay(editingEntry.day);
      setPeriod(editingEntry.period);
      setClassName(editingEntry.className);
      setGroup(editingEntry.group);
      setStudentCount(editingEntry.studentCount);
      setPlayground(editingEntry.playground);
      setGame(editingEntry.game);
    } else {
      setDay(initialDay);
      setPeriod(initialPeriod);
      setClassName('');
      setGroup('Combined');
      setStudentCount(30);
      setPlayground('Football');
      setGame('Football');
    }
  }, [isOpen, editingEntry, initialDay, initialPeriod]);

  if (!isOpen) return null;

  const slotEntries = allAllocations.filter(
    (a) => a.day === day && a.period === period && a.id !== editingEntry?.id
  );

  const playgroundBusy = slotEntries.find((a) => a.playground === playground);
  const classBusy = className.trim()
    ? slotEntries.find(
        (a) =>
          a.className.toLowerCase() === className.trim().toLowerCase() &&
          (a.group === 'Combined' || group === 'Combined' || a.group === group)
      )
    : undefined;

  const handlePlaygroundChange = (nextPg: PlaygroundName) => {
    setPlayground(nextPg);
    const meta = SPARK_SPORTS.find((p) => p.playground === nextPg);
    if (meta) setGame(meta.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!className.trim()) return;
    onSave(
      {
        day,
        period,
        className: className.trim(),
        group,
        studentCount: Math.max(1, Number(studentCount) || 1),
        playground,
        game: game.trim() || playground,
        sourceRosterId: editingEntry?.sourceRosterId,
      },
      editingEntry?.id
    );
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="slot-modal-title"
    >
      <div className="w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden text-slate-900">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <h2 id="slot-modal-title" className="text-base font-bold text-[#0F2747]">
            {editingEntry ? 'Edit Playground Allocation' : 'Assign Playground Slot'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Day</label>
              <select
                value={day}
                onChange={(e) => setDay(e.target.value as DayOfWeek)}
                className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A6D]"
              >
                {DAYS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Period</label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value as PeriodId)}
                className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A6D]"
              >
                {ALL_PERIODS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Class / Section
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 6A, 9B, 10A"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A6D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Student Count
              </label>
              <input
                type="number"
                min={1}
                max={200}
                required
                value={studentCount}
                onChange={(e) => setStudentCount(parseInt(e.target.value, 10) || 0)}
                className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A6D]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Group</label>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-slate-100 border border-slate-200">
              {(['Combined', 'Boys', 'Girls'] as GroupCategory[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroup(g)}
                  className={`py-1.5 text-xs font-medium rounded-md transition-colors ${
                    group === g
                      ? 'bg-[#1E3A6D] text-white font-semibold'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Playground</label>
              <select
                value={playground}
                onChange={(e) => handlePlaygroundChange(e.target.value as PlaygroundName)}
                className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A6D]"
              >
                {SPARK_SPORTS.map((s) => (
                  <option key={s.id} value={s.playground}>
                    {s.playground}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Game Label</label>
              <input
                type="text"
                value={game}
                onChange={(e) => setGame(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A6D]"
              />
            </div>
          </div>

          {(playgroundBusy || classBusy) && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                {playgroundBusy && (
                  <p>
                    {playground} is already assigned to {playgroundBusy.className} in {day}{' '}
                    {period}.
                  </p>
                )}
                {classBusy && (
                  <p>
                    {classBusy.className} ({classBusy.group}) already has {classBusy.game} in{' '}
                    {day} {period}.
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-slate-200">
            {editingEntry && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(editingEntry.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-medium text-slate-700 border border-slate-300 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#1E3A6D] hover:bg-[#0F2747]"
              >
                {editingEntry ? 'Save Changes' : 'Add Slot'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
