import { useMemo, useState } from 'react';
import { ArrowDownRight, Trophy } from 'lucide-react';
import { SPARK_SPORTS } from '../data/initialData';
import { ClassSportBatch } from '../types/timetable';

interface SportsSectionProps {
  batches: ClassSportBatch[];
  onLoadCohortIntoCalculator: (totalStudents: number, sportCount: number, label: string) => void;
}

const GRADE_FILTERS = ['ALL', '6', '7', '8', '9', '10', '11'] as const;

function extractGradeNumber(className: string): number {
  const m = className.match(/\d+/);
  if (m) return parseInt(m[0], 10);
  if (/class\s*x/i.test(className)) return 10;
  return 99;
}

export function SportsSection({
  batches,
  onLoadCohortIntoCalculator,
}: SportsSectionProps) {
  const [selectedGrade, setSelectedGrade] = useState<(typeof GRADE_FILTERS)[number]>('ALL');
  const [pgImgError, setPgImgError] = useState(false);

  const baseSixTotal = useMemo(
    () =>
      SPARK_SPORTS.filter((s) => s.includedInBaseSix).reduce(
        (sum, s) => sum + s.capacity,
        0
      ),
    []
  );

  const allSevenTotal = useMemo(
    () => SPARK_SPORTS.reduce((sum, s) => sum + s.capacity, 0),
    []
  );

  // Group strictly per section and sort numerically from Grade 6 to Grade 11
  const sectionSummaries = useMemo(() => {
    const map = new Map<
      string,
      {
        className: string;
        gradeNum: number;
        boys: ClassSportBatch[];
        girls: ClassSportBatch[];
        combined: ClassSportBatch[];
      }
    >();

    for (const batch of batches) {
      const existing = map.get(batch.className);
      if (existing) {
        if (batch.group === 'Boys') existing.boys.push(batch);
        else if (batch.group === 'Girls') existing.girls.push(batch);
        else existing.combined.push(batch);
      } else {
        map.set(batch.className, {
          className: batch.className,
          gradeNum: extractGradeNumber(batch.className),
          boys: batch.group === 'Boys' ? [batch] : [],
          girls: batch.group === 'Girls' ? [batch] : [],
          combined: batch.group === 'Combined' ? [batch] : [],
        });
      }
    }

    return Array.from(map.values())
      .map((sec) => {
        const boysTotal = sec.boys.reduce((s, b) => s + b.studentCount, 0);
        const girlsTotal = sec.girls.reduce((s, b) => s + b.studentCount, 0);
        const combinedTotal = sec.combined.reduce((s, b) => s + b.studentCount, 0);
        const total = boysTotal + girlsTotal + combinedTotal;
        const distinctSports = Math.min(
          7,
          Math.max(
            2,
            new Set([...sec.boys, ...sec.girls, ...sec.combined].map((i) => i.sport)).size
          )
        );
        return {
          ...sec,
          boysTotal,
          girlsTotal,
          total,
          distinctSports,
        };
      })
      .sort((a, b) => {
        if (a.gradeNum !== b.gradeNum) return a.gradeNum - b.gradeNum;
        return a.className.localeCompare(b.className, undefined, { numeric: true });
      });
  }, [batches]);

  const visibleSections = useMemo(() => {
    if (selectedGrade === 'ALL') return sectionSummaries;
    const target = parseInt(selectedGrade, 10);
    return sectionSummaries.filter((s) => s.gradeNum === target);
  }, [sectionSummaries, selectedGrade]);

  return (
    <section id="sports" className="no-print max-w-6xl mx-auto px-4 sm:px-6 py-4">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-semibold text-[#0284C7]">
              SPARK MAX · Physical Education &amp; Sports Portal
            </div>
            <h2 className="text-2xl font-bold text-[#0F2747] mt-0.5">
              Campus Sports Grounds &amp; Student Tallies
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Active sports courts and player slot capacities across Sri Ramana Academy, Rajapalayam
            </p>
          </div>
          <div className="font-mono text-xs text-slate-600 tabular-nums">
            6 Core Sports Capacity:{' '}
            <span className="text-[#0F2747] font-bold">{baseSixTotal}</span> · With Kho-Kho:{' '}
            <span className="text-[#0F2747] font-bold">{allSevenTotal}</span>
          </div>
        </div>

        {/* Multi-Sport Field Banner (aspect 3:1 crops cleanly to playing fields & equipment) */}
        <div className="relative w-full aspect-[3/1] min-h-[150px] rounded-xl overflow-hidden border border-slate-200 bg-[#0F2747]">
          {!pgImgError ? (
            <img
              src="/src/assets/images/school_sports_playground_1796372194762.jpg"
              alt="Multi-sport school playground turf, basketball court, volleyball court, and training cones"
              referrerPolicy="no-referrer"
              onError={() => setPgImgError(true)}
              className="w-full h-full object-cover object-bottom"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center gap-3 text-white bg-gradient-to-r from-[#0F2747] to-[#1E3A6D]">
              <Trophy className="w-6 h-6 text-sky-300" />
              <span className="font-display text-sm font-bold">
                Sri Ramana Academy · 7-Ground Sports Complex
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent px-5 py-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-white">
              Campus Athletics Complex · Football, Basketball, Handball, Throwball, Volleyball,
              Tennikoit &amp; Kho-Kho
            </span>
            <span className="font-mono text-[11px] text-sky-200 tabular-nums">
              77 Simultaneous Player Slots
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SPARK_SPORTS.map((sport) => (
            <div
              key={sport.id}
              className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 flex items-center justify-between gap-3"
            >
              <div>
                <h3 className="text-base font-bold text-[#0F2747]">{sport.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">Capacity per session</p>
              </div>
              <div className="text-right">
                <div className="font-mono text-2xl font-bold text-[#1E3A6D] tabular-nums">
                  {sport.capacity}
                </div>
                <div className="text-[11px] text-slate-500">Players</div>
              </div>
            </div>
          ))}
        </div>

        {/* Ordered Grade 6 to 11 Section Tallies */}
        {sectionSummaries.length > 0 && (
          <div className="pt-4 border-t border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#0F2747]">
                  Class Sport Tallies (Grade 6 to 11 · {visibleSections.length} Sections)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Grade 6 split across 6A–6D alongside Grades 7–11 · Select any section to equalise
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200">
                {GRADE_FILTERS.map((grade) => (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => setSelectedGrade(grade)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selectedGrade === grade
                        ? 'bg-[#1E3A6D] text-white font-semibold'
                        : 'text-slate-700 hover:text-[#0F2747]'
                    }`}
                  >
                    {grade === 'ALL' ? 'All (6–11)' : `Std ${grade}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {visibleSections.map((sec) => (
                <div
                  key={sec.className}
                  className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                      <h4 className="text-sm font-bold text-[#0F2747]">
                        Class {sec.className}
                      </h4>
                      <span className="font-mono text-xs text-slate-600 tabular-nums">
                        Total <strong className="text-slate-950">{sec.total}</strong> · Boys{' '}
                        {sec.boysTotal} · Girls {sec.girlsTotal}
                      </span>
                    </div>

                    {sec.boys.length > 0 && (
                      <div className="text-xs text-slate-700 leading-relaxed tabular-nums">
                        <span className="font-semibold text-[#1E3A6D]">Boys ({sec.boysTotal}): </span>
                        {sec.boys.map((b, idx) => (
                          <span key={b.id}>
                            {idx > 0 ? ' · ' : ''}
                            {b.sport} <strong className="text-slate-950">{b.studentCount}</strong>
                          </span>
                        ))}
                      </div>
                    )}

                    {sec.girls.length > 0 && (
                      <div className="text-xs text-slate-700 leading-relaxed tabular-nums">
                        <span className="font-semibold text-[#1E3A6D]">Girls ({sec.girlsTotal}): </span>
                        {sec.girls.map((g, idx) => (
                          <span key={g.id}>
                            {idx > 0 ? ' · ' : ''}
                            {g.sport} <strong className="text-slate-950">{g.studentCount}</strong>
                          </span>
                        ))}
                      </div>
                    )}

                    {sec.combined.length > 0 && (
                      <div className="text-xs text-slate-700 leading-relaxed tabular-nums">
                        <span className="font-semibold text-[#1E3A6D]">Combined: </span>
                        {sec.combined.map((c, idx) => (
                          <span key={c.id}>
                            {idx > 0 ? ' · ' : ''}
                            {c.sport} <strong className="text-slate-950">{c.studentCount}</strong>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onLoadCohortIntoCalculator(
                          sec.total,
                          sec.distinctSports,
                          `Class ${sec.className}`
                        )
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:text-[#1E3A6D]"
                    >
                      <span>Equalise {sec.total} students</span>
                      <ArrowDownRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
