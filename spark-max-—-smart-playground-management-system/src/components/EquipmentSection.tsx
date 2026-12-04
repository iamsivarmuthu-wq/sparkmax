import { useMemo } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { SparkEquipmentItem } from '../types/timetable';

interface EquipmentSectionProps {
  equipment: SparkEquipmentItem[];
  onUpdateField: (
    id: string,
    field: 'total' | 'damaged' | 'inUse',
    nextValue: number
  ) => void;
  onResetEquipment: () => void;
}

export function EquipmentSection({
  equipment,
  onUpdateField,
  onResetEquipment,
}: EquipmentSectionProps) {
  const totals = useMemo(() => {
    return equipment.reduce(
      (acc, item) => {
        const avail = Math.max(0, item.total - item.damaged - item.inUse);
        return {
          total: acc.total + item.total,
          damaged: acc.damaged + item.damaged,
          inUse: acc.inUse + item.inUse,
          available: acc.available + avail,
        };
      },
      { total: 0, damaged: 0, inUse: 0, available: 0 }
    );
  }, [equipment]);

  return (
    <section id="equipment" className="no-print max-w-6xl mx-auto px-4 sm:px-6 py-4">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0F2747]">
              Smart Sports Equipment Management
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Live tracking of total inventory, damaged items, equipment currently in use, and available stock
            </p>
          </div>
          <button
            type="button"
            onClick={onResetEquipment}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Stock</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {equipment.map((item) => {
            const rawAvailable = item.total - item.damaged - item.inUse;
            const available = Math.max(0, rawAvailable);
            const isDeficit = rawAvailable < 0;
            const isLow = rawAvailable >= 0 && rawAvailable <= 2;

            return (
              <div
                key={item.id}
                className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#0F2747]">{item.sport}</h3>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-mono font-semibold tabular-nums ${
                      isDeficit
                        ? 'text-red-700'
                        : isLow
                        ? 'text-amber-700'
                        : 'text-emerald-700'
                    }`}
                  >
                    {isDeficit || isLow ? (
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>
                      {isDeficit ? `Short ${Math.abs(rawAvailable)}` : `Available: ${available}`}
                    </span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  {(['total', 'damaged', 'inUse'] as const).map((field) => {
                    const label =
                      field === 'total' ? 'Total' : field === 'damaged' ? 'Damaged' : 'In Use';
                    return (
                      <div
                        key={field}
                        className="rounded-lg bg-white border border-slate-200 p-2 text-center"
                      >
                        <div className="text-[11px] text-slate-500 mb-1">{label}</div>
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateField(item.id, field, Math.max(0, item[field] - 1))
                            }
                            aria-label={`Decrease ${item.sport} ${label}`}
                            className="w-5 h-5 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold"
                          >
                            -
                          </button>
                          <span className="font-mono font-bold text-slate-900 tabular-nums w-5">
                            {item[field]}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateField(item.id, field, item[field] + 1)}
                            aria-label={`Increase ${item.sport} ${label}`}
                            className="w-5 h-5 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="text-xs font-mono text-slate-600 tabular-nums pt-1 border-t border-slate-200">
                  {item.total} − {item.damaged} − {item.inUse} ={' '}
                  <span className="text-[#0F2747] font-bold">{rawAvailable}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary & Formula Bar */}
        <div className="rounded-xl bg-[#0F2747] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-xs sm:text-sm font-semibold text-sky-200">
            Available Equipment = Total Equipment − Damaged Equipment − Equipment Currently in Use
          </div>
          <div className="font-mono text-xs text-slate-200 tabular-nums">
            Campus Totals: {totals.total} Total · {totals.damaged} Damaged · {totals.inUse} In Use ·{' '}
            <span className="text-sky-300 font-bold">{totals.available} Available</span>
          </div>
        </div>
      </div>
    </section>
  );
}
