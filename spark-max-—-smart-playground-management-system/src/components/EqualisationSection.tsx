import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { SPARK_SPORTS } from '../data/initialData';

interface EqualisationSectionProps {
  totalStudents: number;
  numSports: number;
  activeLabel: string | null;
  onChangeStudents: (val: number) => void;
  onChangeNumSports: (val: number) => void;
}

const PRESETS = [
  { label: '60 Students · 6 Sports', students: 60, sports: 6 },
  { label: '8A / 9B / 9C (31)', students: 31, sports: 6 },
  { label: '8C / 9A (32)', students: 32, sports: 6 },
  { label: '8B (33)', students: 33, sports: 6 },
  { label: '6 Std Boys (65)', students: 65, sports: 3 },
  { label: '6 Std Girls (46)', students: 46, sports: 4 },
  { label: 'Remainder Demo (103 ÷ 6)', students: 103, sports: 6 },
];

export function EqualisationSection({
  totalStudents,
  numSports,
  activeLabel,
  onChangeStudents,
  onChangeNumSports,
}: EqualisationSectionProps) {
  const safeStudents = Math.max(1, totalStudents || 1);
  const safeSports = Math.min(7, Math.max(1, numSports || 1));

  const base = Math.floor(safeStudents / safeSports);
  const rem = safeStudents % safeSports;

  const selectedSports = SPARK_SPORTS.slice(0, safeSports).map((sport, index) => {
    const extra = index < rem ? 1 : 0;
    const assigned = base + extra;
    const overCap = assigned > sport.capacity;
    return {
      ...sport,
      extra,
      assigned,
      overCap,
    };
  });

  return (
    <section id="distribution" className="no-print max-w-6xl mx-auto px-4 sm:px-6 py-4">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0F2747]">
              Smart Playground Equalisation &amp; Separation
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {activeLabel
                ? `Showing equal distribution for ${activeLabel}`
                : 'Distribute students equally across sports using division and remainder rotation'}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  onChangeStudents(preset.students);
                  onChangeNumSports(preset.sports);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                  safeStudents === preset.students && safeSports === preset.sports
                    ? 'bg-[#1E3A6D] border-[#1E3A6D] text-white font-semibold'
                    : 'bg-[#F8FAFC] border-slate-200 text-slate-700 hover:border-slate-400'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="totalStudentsInput"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Total Number of Students
            </label>
            <input
              id="totalStudentsInput"
              type="number"
              min={1}
              max={1000}
              value={totalStudents}
              onChange={(e) => onChangeStudents(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-base font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A6D]"
            />
          </div>
          <div>
            <label
              htmlFor="numSportsInput"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Number of Sports (1 to 7)
            </label>
            <input
              id="numSportsInput"
              type="number"
              min={1}
              max={7}
              value={numSports}
              onChange={(e) =>
                onChangeNumSports(Math.min(7, Math.max(1, parseInt(e.target.value, 10) || 1)))
              }
              className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-base font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A6D]"
            />
          </div>
        </div>

        {/* Calculator Result Summary */}
        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-4">
          <div className="rounded-lg bg-white border border-slate-200 p-4 space-y-1.5 text-sm">
            <div className="font-bold text-[#0F2747]">Calculator Result</div>
            <div className="font-mono text-slate-800 tabular-nums">
              Formula: {safeStudents} ÷ {safeSports} ={' '}
              <span className="text-[#0284C7] font-bold">{base}</span> students per sport
              (Remainder: <span className="text-[#0284C7] font-bold">{rem}</span>)
            </div>
            <div className="text-xs text-slate-600 tabular-nums">
              Equal Share: <strong className="text-slate-900">{base} students</strong> · Extra for
              Rotation: <strong className="text-slate-900">{rem} student(s)</strong>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-[#0F2747] mb-3">
              Sport-by-Sport Separation
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              {selectedSports.map((sport) => (
                <div
                  key={sport.id}
                  className={`rounded-xl bg-white border p-3.5 text-center ${
                    sport.overCap ? 'border-amber-400' : 'border-slate-200'
                  }`}
                >
                  <h3 className="text-xs font-bold text-[#0F2747] truncate">{sport.name}</h3>
                  <div className="mt-1.5 font-mono text-3xl font-bold text-[#1E3A6D] tabular-nums">
                    {sport.assigned}
                  </div>
                  <div className="text-[11px] text-slate-500">Students</div>
                  <div className="mt-2 pt-2 border-t border-slate-200 text-[11px] font-medium text-slate-700">
                    {sport.extra ? `${base} + 1 Extra` : 'Equal Share'}
                  </div>
                  <div className="mt-1 flex items-center justify-center gap-1 text-[10px] tabular-nums font-medium">
                    {sport.overCap ? (
                      <span className="inline-flex items-center gap-1 text-amber-700">
                        <AlertTriangle className="w-3 h-3 shrink-0" />
                        <span>Over Cap {sport.capacity}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="w-3 h-3 shrink-0" />
                        <span>Cap {sport.capacity}</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
