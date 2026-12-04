import { SPARK_SPORTS } from '../data/initialData';
import { SparkEquipmentItem } from '../types/timetable';

interface MathsSectionProps {
  totalStudents: number;
  numSports: number;
  equipment: SparkEquipmentItem[];
}

export function MathsSection({
  totalStudents,
  numSports,
  equipment,
}: MathsSectionProps) {
  const baseSixCapacity = SPARK_SPORTS.filter((s) => s.includedInBaseSix).reduce(
    (sum, s) => sum + s.capacity,
    0
  );
  const safeStudents = Math.max(1, totalStudents || 1);
  const safeSports = Math.min(7, Math.max(1, numSports || 1));
  const baseShare = Math.floor(safeStudents / safeSports);
  const remainder = safeStudents % safeSports;

  const footballEq = equipment[0];
  const footballAvail = footballEq
    ? footballEq.total - footballEq.damaged - footballEq.inUse
    : 4;

  return (
    <section id="maths" className="no-print max-w-6xl mx-auto px-4 sm:px-6 py-4">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-2xl font-bold text-[#0F2747]">
            Mathematics Behind the Playground
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Core arithmetic formulas powering playground capacity, student equalisation, and equipment tracking
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
            <h3 className="text-base font-bold text-[#0F2747]">1. Total Capacity</h3>
            <p className="text-sm text-slate-600">Total Capacity = Sum of All Sport Slots</p>
            <p className="font-mono text-xs text-slate-700 tabular-nums pt-1">
              Example: 13 + 13 + 16 + 8 + 7 + 14 ={' '}
              <strong className="text-[#0284C7]">{baseSixCapacity}</strong>
            </p>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
            <h3 className="text-base font-bold text-[#0F2747]">2. Equal Distribution</h3>
            <p className="text-sm text-slate-600">
              Students per Sport = Total Students ÷ Number of Sports
            </p>
            <p className="font-mono text-xs text-slate-700 tabular-nums pt-1">
              Example: 120 ÷ 6 = 20 · Live: {safeStudents} ÷ {safeSports} ={' '}
              <strong className="text-[#0284C7]">{baseShare}</strong>
            </p>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
            <h3 className="text-base font-bold text-[#0F2747]">3. Equipment Availability</h3>
            <p className="text-sm text-slate-600">
              Available = Total − Damaged − Currently in Use
            </p>
            <p className="font-mono text-xs text-slate-700 tabular-nums pt-1">
              {footballEq ? footballEq.sport : 'Football'}: {footballEq?.total ?? 13} −{' '}
              {footballEq?.damaged ?? 6} − {footballEq?.inUse ?? 3} ={' '}
              <strong className="text-[#0284C7]">{footballAvail}</strong>
            </p>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
            <h3 className="text-base font-bold text-[#0F2747]">4. Remainder Calculation</h3>
            <p className="text-sm text-slate-600">
              Remainder = Total Students % Number of Sports
            </p>
            <p className="font-mono text-xs text-slate-700 tabular-nums pt-1">
              Example: 103 ÷ 6 = 17 remainder 1 · Live: {safeStudents} % {safeSports} ={' '}
              <strong className="text-[#0284C7]">{remainder}</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
