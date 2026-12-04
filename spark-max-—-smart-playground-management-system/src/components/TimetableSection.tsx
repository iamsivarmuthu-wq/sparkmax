import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  Plus,
  Printer,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { ALL_PERIODS, DAYS, FREE_TIME_PERIODS, SPARK_SPORTS } from '../data/initialData';
import {
  AllocationEntry,
  ClassSportBatch,
  ConflictItem,
  DayOfWeek,
  PeriodId,
  SparkEquipmentItem,
} from '../types/timetable';
import {
  generateCodePenBundle,
  generatePythonScript,
  generateTimetableCsv,
  parseSportNotesText,
} from '../utils/scheduler';

interface TimetableSectionProps {
  allocations: AllocationEntry[];
  batches: ClassSportBatch[];
  equipment: SparkEquipmentItem[];
  activePeriods: PeriodId[];
  conflicts: ConflictItem[];
  pendingBatchesCount: number;
  showPeriod3: boolean;
  totalStudentsCalc: number;
  numSportsCalc: number;
  onTogglePeriod3: () => void;
  onAutoSchedule: () => void;
  onPrintTimetable: () => void;
  onOpenAddSlot: (day: DayOfWeek, period: PeriodId) => void;
  onOpenEditSlot: (entry: AllocationEntry) => void;
  onDeleteSlot: (id: string) => void;
  onAddManyBatches: (batches: ClassSportBatch[]) => void;
}

const SAMPLE_NOTES = `6 std
Boys
Football - 49
Basketball - 8
Volleyball - 8

6 girls
Basketball - 7
Tennikoit - 10
Kho kho - 25
Throwball - 4`;

export function TimetableSection({
  allocations,
  batches,
  equipment,
  activePeriods,
  conflicts,
  pendingBatchesCount,
  showPeriod3,
  totalStudentsCalc,
  numSportsCalc,
  onTogglePeriod3,
  onAutoSchedule,
  onPrintTimetable,
  onOpenAddSlot,
  onOpenEditSlot,
  onDeleteSlot,
  onAddManyBatches,
}: TimetableSectionProps) {
  const [playgroundFilter, setPlaygroundFilter] = useState<string>('ALL');
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [codeTarget, setCodeTarget] = useState<'codepen' | 'python'>('codepen');
  const [codepenPane, setCodepenPane] = useState<'html' | 'css' | 'js'>('html');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [showPasteModal, setShowPasteModal] = useState(false);
  const [rawNotes, setRawNotes] = useState(SAMPLE_NOTES);

  const conflictIds = useMemo(() => {
    const ids = new Set<string>();
    for (const c of conflicts) {
      for (const id of c.entryIds) ids.add(id);
    }
    return ids;
  }, [conflicts]);

  const filteredAllocations = useMemo(() => {
    if (playgroundFilter === 'ALL') return allocations;
    return allocations.filter((a) => a.playground === playgroundFilter);
  }, [allocations, playgroundFilter]);

  const codepenBundle = useMemo(
    () =>
      generateCodePenBundle(
        allocations,
        ALL_PERIODS,
        equipment,
        totalStudentsCalc,
        numSportsCalc
      ),
    [allocations, equipment, totalStudentsCalc, numSportsCalc]
  );

  const pythonScript = useMemo(
    () =>
      generatePythonScript(
        allocations,
        batches,
        activePeriods,
        equipment,
        totalStudentsCalc,
        numSportsCalc
      ),
    [allocations, batches, activePeriods, equipment, totalStudentsCalc, numSportsCalc]
  );

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  const downloadFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="timetable" className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
      <div className="print-container rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        {/* Header & Actions */}
        <div className="no-print flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-semibold text-[#0284C7]">
              Sri Ramana Academy · Physical Education Schedule
            </div>
            <h2 className="text-2xl font-bold text-[#0F2747] mt-0.5">
              SPAS · Weekly Playground Timetable
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Monday–Friday schedule across Periods 1–9 · Periods 3 &amp; 9 kept for free time (just like Period 6)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter timetable by sport"
              value={playgroundFilter}
              onChange={(e) => setPlaygroundFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1E3A6D]"
            >
              <option value="ALL">All Playgrounds</option>
              {SPARK_SPORTS.map((s) => (
                <option key={s.id} value={s.playground}>
                  {s.name}
                </option>
              ))}
            </select>

            <label className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-300 bg-[#F8FAFC] text-xs text-slate-800 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={showPeriod3}
                onChange={onTogglePeriod3}
                className="rounded border-slate-400 text-[#1E3A6D]"
              />
              <span>Auto-fill P3 &amp; P9</span>
            </label>

            <button
              type="button"
              onClick={() => setShowPasteModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Paste Tallies</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCodeModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>CodePen / Python</span>
            </button>

            <button
              type="button"
              onClick={onPrintTimetable}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print PDF</span>
            </button>

            {pendingBatchesCount > 0 && (
              <button
                type="button"
                onClick={onAutoSchedule}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1E3A6D] text-white text-xs font-semibold hover:bg-[#0F2747] whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Auto-Schedule ({pendingBatchesCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* Conflict Warning */}
        {conflicts.length > 0 && (
          <div className="no-print rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">
                {conflicts.length} conflict(s) detected:
              </span>{' '}
              {conflicts[0].message}
            </div>
          </div>
        )}

        {/* Print Header (visible on print) */}
        <div className="hidden print:block text-center mb-3">
          <div className="text-xs font-semibold text-slate-600">
            sra.playground · SRI RAMANA ACADEMY CBSE SECONDARY SCHOOL · RAJAPALAYAM
          </div>
          <h2 className="text-lg font-bold text-[#1E3A6D]">
            SPAS · WEEKLY PLAYGROUND TIMETABLE
          </h2>
          <p className="text-xs text-slate-600">
            Weekly allocation by day and period · Periods 3 &amp; 9 kept for free time
          </p>
        </div>

        {/* Timetable Matrix */}
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full border-collapse print-table text-left text-xs">
            <thead>
              <tr className="bg-[#1E3A6D] text-white">
                <th className="py-3 px-3.5 font-semibold border-r border-[#2B4C86] w-28">
                  PERIOD
                </th>
                {DAYS.map((day) => (
                  <th
                    key={day}
                    className="py-3 px-3.5 font-semibold text-center border-r border-[#2B4C86] last:border-r-0 min-w-[165px]"
                  >
                    {day.toUpperCase()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {ALL_PERIODS.map((period) => {
                const isFreeTime = FREE_TIME_PERIODS.includes(period);
                return (
                  <tr key={period} className="align-top">
                    <td className="bg-[#F8FAFC] py-3.5 px-3.5 font-bold text-[#0F2747] border-r border-slate-200 whitespace-nowrap">
                      <div>{period}</div>
                      {isFreeTime && (
                        <div className="text-[10px] font-medium text-slate-500 mt-0.5">
                          Free time
                        </div>
                      )}
                    </td>
                    {DAYS.map((day) => {
                      const cellEntries = filteredAllocations.filter(
                        (a) => a.day === day && a.period === period
                      );
                      return (
                        <td
                          key={day}
                          className="group/cell p-2.5 border-r border-slate-200 last:border-r-0 hover:bg-slate-50 transition-colors"
                        >
                          {cellEntries.length === 0 ? (
                            <div className="flex items-center justify-between min-h-[38px]">
                              <span className="text-slate-400">—</span>
                              <button
                                type="button"
                                onClick={() => onOpenAddSlot(day, period)}
                                aria-label={`Assign ${day} ${period}`}
                                className="no-print opacity-0 group-hover/cell:opacity-100 focus:opacity-100 inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium text-[#0284C7] hover:bg-sky-50"
                              >
                                <Plus className="w-3 h-3" />
                                <span>Add</span>
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-2.5">
                              {cellEntries.map((entry) => {
                                const isConflict = conflictIds.has(entry.id);
                                return (
                                  <div
                                    key={entry.id}
                                    className={`group/entry rounded p-1.5 -m-1.5 transition-colors ${
                                      isConflict
                                        ? 'bg-red-50 ring-1 ring-red-300'
                                        : 'hover:bg-slate-100/80'
                                    }`}
                                  >
                                    <div className="flex items-start justify-between gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => onOpenEditSlot(entry)}
                                        className="text-left flex-1 min-w-0"
                                      >
                                        <div className="text-xs text-slate-900 leading-snug">
                                          <span className="font-bold text-[#0F2747]">
                                            {entry.className}
                                          </span>
                                          {entry.group !== 'Combined' && (
                                            <span className="text-[#0284C7] font-medium">
                                              {' '}
                                              · {entry.group}
                                            </span>
                                          )}
                                          <span className="text-slate-400"> · </span>
                                          <span className="tabular-nums text-slate-700">
                                            {entry.studentCount} students
                                          </span>
                                        </div>
                                        <div className="text-[11px] text-slate-500 mt-0.5">
                                          {entry.playground} | {entry.game}
                                        </div>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => onDeleteSlot(entry.id)}
                                        aria-label={`Remove ${entry.className}`}
                                        className="no-print opacity-0 group-hover/entry:opacity-100 focus:opacity-100 p-1 rounded text-slate-400 hover:text-red-600 shrink-0"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                              <div className="no-print flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => onOpenAddSlot(day, period)}
                                  className="opacity-0 group-hover/cell:opacity-100 focus:opacity-100 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] text-[#0284C7] hover:bg-sky-50"
                                >
                                  <Plus className="w-3 h-3" />
                                  <span>Add</span>
                                </button>
                              </div>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="text-center text-xs text-slate-500 tabular-nums">
          Total allocations: {filteredAllocations.length} · Days: Monday–Friday · Periods: 1–9 (Periods 3 &amp; 9 free time)
        </div>
      </div>

      {/* Paste Tallies Modal */}
      {showPasteModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden text-slate-900">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <h3 className="text-base font-bold text-[#0F2747]">
                Import Class Sport Tallies
              </h3>
              <button
                type="button"
                onClick={() => setShowPasteModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const parsed = parseSportNotesText(rawNotes);
                if (parsed.length > 0) {
                  onAddManyBatches(parsed);
                  setShowPasteModal(false);
                }
              }}
              className="p-5 space-y-4"
            >
              <p className="text-xs text-slate-600">
                Paste class headers, Boys/Girls lines, and counts like{' '}
                <span className="font-mono text-[#0284C7] font-semibold">Football - 49</span>.
              </p>
              <textarea
                rows={9}
                value={rawNotes}
                onChange={(e) => setRawNotes(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] p-3 font-mono text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A6D]"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPasteModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#1E3A6D] text-white text-xs font-semibold hover:bg-[#0F2747]"
                >
                  Import &amp; Queue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CodePen / Python Export Modal */}
      {showCodeModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-4xl rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden flex flex-col max-h-[88vh]">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCodeTarget('codepen')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                    codeTarget === 'codepen'
                      ? 'bg-[#1E3A6D] text-white font-semibold'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  CodePen (HTML / CSS / JS)
                </button>
                <button
                  type="button"
                  onClick={() => setCodeTarget('python')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                    codeTarget === 'python'
                      ? 'bg-[#1E3A6D] text-white font-semibold'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  Python 3 Script
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    downloadFile(
                      'spas_timetable.csv',
                      generateTimetableCsv(allocations),
                      'text/csv'
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-300 text-xs text-slate-700 hover:bg-slate-100"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    codeTarget === 'codepen'
                      ? downloadFile(
                          'spark_max.html',
                          codepenBundle.standaloneHtml,
                          'text/html'
                        )
                      : downloadFile('spark_max.py', pythonScript, 'text/x-python')
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#1E3A6D] text-white text-xs font-semibold hover:bg-[#0F2747]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{codeTarget === 'codepen' ? 'Download HTML' : 'Download .py'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCodeModal(false)}
                  aria-label="Close code export"
                  className="p-1.5 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {codeTarget === 'codepen' && (
              <div className="px-5 py-2.5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-1.5">
                  {(['html', 'css', 'js'] as const).map((pane) => (
                    <button
                      key={pane}
                      type="button"
                      onClick={() => setCodepenPane(pane)}
                      className={`px-3 py-1 rounded text-xs font-mono uppercase ${
                        codepenPane === pane
                          ? 'bg-[#1E3A6D] text-white font-semibold'
                          : 'text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {pane}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(codepenBundle[codepenPane], codepenPane)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-slate-300 bg-white text-xs text-slate-700 hover:bg-slate-100"
                >
                  {copiedKey === codepenPane ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy {codepenPane.toUpperCase()}</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {codeTarget === 'python' && (
              <div className="px-5 py-2.5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <span className="text-xs text-slate-700 font-mono">spark_max.py</span>
                <button
                  type="button"
                  onClick={() => handleCopy(pythonScript, 'py')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-slate-300 bg-white text-xs text-slate-700 hover:bg-slate-100"
                >
                  {copiedKey === 'py' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Python</span>
                    </>
                  )}
                </button>
              </div>
            )}

            <pre className="p-5 bg-[#0B1324] text-slate-100 font-mono text-xs overflow-auto flex-1 leading-relaxed">
              <code>
                {codeTarget === 'codepen' ? codepenBundle[codepenPane] : pythonScript}
              </code>
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}
