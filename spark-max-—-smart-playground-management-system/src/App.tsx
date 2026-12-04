import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { ConclusionSection } from './components/ConclusionSection';
import { EqualisationSection } from './components/EqualisationSection';
import { EquipmentSection } from './components/EquipmentSection';
import { MathsSection } from './components/MathsSection';
import { SchoolHeader } from './components/SchoolHeader';
import { SlotModal } from './components/SlotModal';
import { SportsSection } from './components/SportsSection';
import { TimetableSection } from './components/TimetableSection';
import {
  ALL_PERIODS,
  DEFAULT_ACTIVE_PERIODS,
  INITIAL_ALLOCATIONS,
  INITIAL_SPARK_EQUIPMENT,
  INITIAL_SPORT_BATCHES,
} from './data/initialData';
import {
  AllocationEntry,
  ClassSportBatch,
  DayOfWeek,
  PeriodId,
  SparkEquipmentItem,
} from './types/timetable';
import {
  autoScheduleBatches,
  detectConflicts,
  getBatchScheduledCount,
} from './utils/scheduler';

const STORAGE_KEY = 'spark-max-spas-v3';

interface PersistedState {
  allocations: AllocationEntry[];
  batches: ClassSportBatch[];
  equipment: SparkEquipmentItem[];
  showPeriod3: boolean;
  totalStudentsCalc: number;
  numSportsCalc: number;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (
        Array.isArray(parsed.allocations) &&
        Array.isArray(parsed.batches) &&
        Array.isArray(parsed.equipment)
      ) {
        const existingIds = new Set(parsed.batches.map((b) => b.id));
        const missingDefaults = INITIAL_SPORT_BATCHES.filter(
          (b) => !existingIds.has(b.id)
        );
        return {
          allocations: parsed.allocations,
          batches: [...parsed.batches, ...missingDefaults],
          equipment: parsed.equipment,
          showPeriod3: Boolean(parsed.showPeriod3),
          totalStudentsCalc: parsed.totalStudentsCalc ?? 60,
          numSportsCalc: parsed.numSportsCalc ?? 6,
        };
      }
    }
  } catch {
    // Fallback to defaults
  }

  return {
    allocations: INITIAL_ALLOCATIONS,
    batches: INITIAL_SPORT_BATCHES,
    equipment: INITIAL_SPARK_EQUIPMENT,
    showPeriod3: false,
    totalStudentsCalc: 60,
    numSportsCalc: 6,
  };
}

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);

  const [allocations, setAllocations] = useState<AllocationEntry[]>(initial.allocations);
  const [batches, setBatches] = useState<ClassSportBatch[]>(initial.batches);
  const [equipment, setEquipment] = useState<SparkEquipmentItem[]>(initial.equipment);
  const [showPeriod3, setShowPeriod3] = useState<boolean>(initial.showPeriod3);
  const [totalStudentsCalc, setTotalStudentsCalc] = useState<number>(initial.totalStudentsCalc);
  const [numSportsCalc, setNumSportsCalc] = useState<number>(initial.numSportsCalc);
  const [calcLabel, setCalcLabel] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalDay, setModalDay] = useState<DayOfWeek>('Monday');
  const [modalPeriod, setModalPeriod] = useState<PeriodId>('Period 1');
  const [editingEntry, setEditingEntry] = useState<AllocationEntry | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        allocations,
        batches,
        equipment,
        showPeriod3,
        totalStudentsCalc,
        numSportsCalc,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }, [allocations, batches, equipment, showPeriod3, totalStudentsCalc, numSportsCalc]);

  const activePeriods = useMemo(
    () => (showPeriod3 ? ALL_PERIODS : DEFAULT_ACTIVE_PERIODS),
    [showPeriod3]
  );

  const conflicts = useMemo(() => detectConflicts(allocations), [allocations]);

  const pendingBatchesCount = useMemo(
    () =>
      batches.filter((b) => getBatchScheduledCount(b, allocations) < b.periodsPerWeek).length,
    [batches, allocations]
  );

  const handleUpdateEquipmentField = (
    id: string,
    field: 'total' | 'damaged' | 'inUse',
    nextValue: number
  ) => {
    setEquipment((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: nextValue } : item))
    );
  };

  const handleLoadCohortIntoCalculator = (
    totalStudents: number,
    sportCount: number,
    label: string
  ) => {
    setTotalStudentsCalc(totalStudents);
    setNumSportsCalc(sportCount);
    setCalcLabel(label);
    const el = document.getElementById('distribution');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAutoSchedule = () => {
    const result = autoScheduleBatches(batches, allocations, activePeriods);
    setAllocations(result.nextAllocations);
    if (result.addedCount === 0 && result.unplacedBatches.length === 0) {
      setNotice('All class sport batches are already placed on the timetable.');
    } else if (result.unplacedBatches.length > 0) {
      setNotice(
        `Scheduled ${result.addedCount} slot(s). Enable "Auto-fill P3 & P9" if you want to schedule into free-time Periods 3 and 9 for the remaining ${result.unplacedBatches.length} batch(es).`
      );
    } else {
      setNotice(`Scheduled ${result.addedCount} conflict-free slot(s) onto the weekly timetable.`);
    }
  };

  const handleSaveSlot = (entryData: Omit<AllocationEntry, 'id'>, existingId?: string) => {
    if (existingId) {
      setAllocations((prev) =>
        prev.map((item) => (item.id === existingId ? { ...entryData, id: existingId } : item))
      );
    } else {
      setAllocations((prev) => [
        ...prev,
        {
          ...entryData,
          id: `slot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        },
      ]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <SchoolHeader onPrintTimetable={() => window.print()} />

      {notice && (
        <div className="no-print max-w-6xl mx-auto px-4 sm:px-6 pt-3">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs text-[#0F2747]">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss notice"
              className="p-1 text-slate-500 hover:text-slate-900"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <main>
        <section id="home" className="no-print max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-4">
          <div className="rounded-2xl bg-white border border-slate-200 px-6 py-8 sm:px-10 sm:py-10 text-center">
            <div className="text-xs font-semibold text-[#0284C7]">
              Sri Ramana Academy CBSE Secondary School · Ramana Nagar, Rajapalayam
            </div>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2747] [text-wrap:balance]">
              sra.playground
            </h1>
            <p className="mt-2 text-sm sm:text-base font-medium text-slate-600">
              SPARK MAX Smart Playground Management System — Where Mathematics Meets Sports and Technology
            </p>
          </div>
        </section>

        <SportsSection
          batches={batches}
          onLoadCohortIntoCalculator={handleLoadCohortIntoCalculator}
        />

        <EquipmentSection
          equipment={equipment}
          onUpdateField={handleUpdateEquipmentField}
          onResetEquipment={() => setEquipment(INITIAL_SPARK_EQUIPMENT)}
        />

        <EqualisationSection
          totalStudents={totalStudentsCalc}
          numSports={numSportsCalc}
          activeLabel={calcLabel}
          onChangeStudents={(val) => {
            setCalcLabel(null);
            setTotalStudentsCalc(val);
          }}
          onChangeNumSports={(val) => {
            setCalcLabel(null);
            setNumSportsCalc(val);
          }}
        />

        <MathsSection
          totalStudents={totalStudentsCalc}
          numSports={numSportsCalc}
          equipment={equipment}
        />

        <TimetableSection
          allocations={allocations}
          batches={batches}
          equipment={equipment}
          activePeriods={activePeriods}
          conflicts={conflicts}
          pendingBatchesCount={pendingBatchesCount}
          showPeriod3={showPeriod3}
          totalStudentsCalc={totalStudentsCalc}
          numSportsCalc={numSportsCalc}
          onTogglePeriod3={() => setShowPeriod3((v) => !v)}
          onAutoSchedule={handleAutoSchedule}
          onPrintTimetable={() => window.print()}
          onOpenAddSlot={(day, period) => {
            setEditingEntry(null);
            setModalDay(day);
            setModalPeriod(period);
            setModalOpen(true);
          }}
          onOpenEditSlot={(entry) => {
            setEditingEntry(entry);
            setModalDay(entry.day);
            setModalPeriod(entry.period);
            setModalOpen(true);
          }}
          onDeleteSlot={(id) =>
            setAllocations((prev) => prev.filter((item) => item.id !== id))
          }
          onAddManyBatches={(newBatches) => {
            setBatches((prev) => [...newBatches, ...prev]);
            setNotice(`Imported ${newBatches.length} sport batches from notes.`);
          }}
        />

        <ConclusionSection />
      </main>

      <SlotModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveSlot}
        onDelete={(id) =>
          setAllocations((prev) => prev.filter((item) => item.id !== id))
        }
        initialDay={modalDay}
        initialPeriod={modalPeriod}
        editingEntry={editingEntry}
        allAllocations={allocations}
      />
    </div>
  );
}
