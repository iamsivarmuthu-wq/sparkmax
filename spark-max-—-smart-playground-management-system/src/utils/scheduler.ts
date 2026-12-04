import { DAYS, SPARK_SPORTS } from '../data/initialData';
import {
  AllocationEntry,
  ClassSportBatch,
  ConflictItem,
  DayOfWeek,
  GroupCategory,
  PeriodId,
  PlaygroundName,
  SparkEquipmentItem,
} from '../types/timetable';

export function normalizeSport(raw: string): { sport: string; playground: PlaygroundName } {
  const cleaned = raw.trim().toLowerCase().replace(/[^a-z]/g, '');

  if (cleaned.includes('foot')) return { sport: 'Football', playground: 'Football' };
  if (cleaned.includes('basket')) return { sport: 'Basketball', playground: 'Basketball' };
  if (cleaned.includes('volley') || cleaned.includes('volly')) {
    return { sport: 'Volleyball', playground: 'Volleyball' };
  }
  if (cleaned.includes('hand')) return { sport: 'Handball', playground: 'Hand ball' };
  if (cleaned.includes('kho')) return { sport: 'Kho-Kho', playground: 'Kho kho' };
  if (cleaned.includes('tenni')) return { sport: 'Tennikoit', playground: 'Tennikoit' };
  if (cleaned.includes('throw')) return { sport: 'Throwball', playground: 'Throwball' };

  return {
    sport: raw.trim() || 'Football',
    playground: 'Football',
  };
}

export function detectConflicts(allocations: AllocationEntry[]): ConflictItem[] {
  const conflicts: ConflictItem[] = [];

  const bySlot = new Map<string, AllocationEntry[]>();
  for (const entry of allocations) {
    const key = `${entry.day}::${entry.period}`;
    const list = bySlot.get(key) ?? [];
    list.push(entry);
    bySlot.set(key, list);
  }

  for (const [slotKey, entries] of bySlot.entries()) {
    const [day, period] = slotKey.split('::') as [DayOfWeek, PeriodId];

    const byPlayground = new Map<PlaygroundName, AllocationEntry[]>();
    for (const entry of entries) {
      const list = byPlayground.get(entry.playground) ?? [];
      list.push(entry);
      byPlayground.set(entry.playground, list);
    }

    for (const [playground, group] of byPlayground.entries()) {
      if (group.length > 1) {
        const classes = group.map((g) => g.className).join(', ');
        conflicts.push({
          id: `pg-${day}-${period}-${playground}`,
          day,
          period,
          type: 'playground',
          resourceName: playground,
          entryIds: group.map((g) => g.id),
          message: `${playground} playground booked ${group.length} times (${classes})`,
        });
      }
    }

    const byClass = new Map<string, AllocationEntry[]>();
    for (const entry of entries) {
      const normClass = entry.className.trim().toUpperCase();
      const list = byClass.get(normClass) ?? [];
      list.push(entry);
      byClass.set(normClass, list);
    }

    for (const [, list] of byClass.entries()) {
      if (list.length > 1) {
        const hasCombined = list.some((i) => i.group === 'Combined');
        const boysCount = list.filter((i) => i.group === 'Boys').length;
        const girlsCount = list.filter((i) => i.group === 'Girls').length;

        if (hasCombined || boysCount > 1 || girlsCount > 1) {
          conflicts.push({
            id: `cls-${day}-${period}-${list[0].className}`,
            day,
            period,
            type: 'class',
            resourceName: list[0].className,
            entryIds: list.map((g) => g.id),
            message: `${list[0].className} has overlapping allocations in ${day} ${period}`,
          });
        }
      }
    }
  }

  return conflicts;
}

export function getBatchScheduledCount(
  batch: ClassSportBatch,
  allocations: AllocationEntry[]
): number {
  return allocations.filter(
    (a) =>
      a.sourceRosterId === batch.id ||
      (a.className.toLowerCase() === batch.className.toLowerCase() &&
        a.group === batch.group &&
        a.playground === batch.playground)
  ).length;
}

export interface AutoScheduleResult {
  nextAllocations: AllocationEntry[];
  addedCount: number;
  unplacedBatches: { batch: ClassSportBatch; remaining: number }[];
}

export function autoScheduleBatches(
  batches: ClassSportBatch[],
  existingAllocations: AllocationEntry[],
  activePeriods: PeriodId[]
): AutoScheduleResult {
  const working = [...existingAllocations];
  let addedCount = 0;
  const unplacedBatches: { batch: ClassSportBatch; remaining: number }[] = [];

  const ordered = [...batches].sort((a, b) => b.studentCount - a.studentCount);

  for (const batch of ordered) {
    const alreadyScheduled = getBatchScheduledCount(batch, working);
    let needed = Math.max(0, batch.periodsPerWeek - alreadyScheduled);

    if (needed === 0) continue;

    while (needed > 0) {
      const dayCounts = DAYS.map((day) => ({
        day,
        count: working.filter((a) => a.day === day).length,
      })).sort((a, b) => a.count - b.count);

      let placed = false;

      for (const { day } of dayCounts) {
        if (placed) break;

        for (const period of activePeriods) {
          const slotEntries = working.filter((a) => a.day === day && a.period === period);

          const playgroundBusy = slotEntries.some((a) => a.playground === batch.playground);
          if (playgroundBusy) continue;

          const classConflict = slotEntries.some((a) => {
            if (a.className.toLowerCase() !== batch.className.toLowerCase()) return false;
            if (batch.group === 'Combined' || a.group === 'Combined') return true;
            return a.group === batch.group;
          });
          if (classConflict) continue;

          const alreadyThatDay = working.some(
            (a) =>
              a.day === day &&
              a.className.toLowerCase() === batch.className.toLowerCase() &&
              a.group === batch.group &&
              a.playground === batch.playground
          );
          if (alreadyThatDay) continue;

          working.push({
            id: `auto-${batch.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            day,
            period,
            className: batch.className,
            group: batch.group,
            studentCount: batch.studentCount,
            playground: batch.playground,
            game: batch.sport,
            sourceRosterId: batch.id,
          });
          addedCount += 1;
          needed -= 1;
          placed = true;
          break;
        }
      }

      if (!placed) {
        unplacedBatches.push({ batch, remaining: needed });
        break;
      }
    }
  }

  return {
    nextAllocations: working,
    addedCount,
    unplacedBatches,
  };
}

export function parseSportNotesText(rawText: string): ClassSportBatch[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const parsed: ClassSportBatch[] = [];
  let currentClass = '6 Std';
  let currentGroup: GroupCategory = 'Combined';

  for (const line of lines) {
    const lower = line.toLowerCase();

    // Ignore summary lines like "Total strength: 31"
    if (/^total\s*strength\s*[-:]/i.test(lower)) {
      continue;
    }

    // Handle group headers like "Boys:", "Boys: 16", "Girls:", "Girls: 15", "6girls"
    const hasBoys = /\bboys?\b|boys\s*[:]?$/i.test(lower);
    const hasGirls = /\bgirls?\b|girls\s*[:]?$/i.test(lower);

    if (hasBoys && !hasGirls) {
      currentGroup = 'Boys';
      const classPart = line.replace(/boys?\s*[:\-]?\s*\d*/gi, '').trim();
      if (classPart.length > 0) {
        currentClass = formatClassLabel(classPart);
      }
      continue;
    }

    if (hasGirls && !hasBoys) {
      currentGroup = 'Girls';
      const classPart = line.replace(/girls?\s*[:\-]?\s*\d*/gi, '').trim();
      if (classPart.length > 0) {
        currentClass = formatClassLabel(classPart);
      }
      continue;
    }

    const sportMatch = line.match(/^([A-Za-z\s-]+?)\s*[-:]\s*(\d+)$/);
    if (sportMatch) {
      const sportName = sportMatch[1].trim();
      const count = parseInt(sportMatch[2], 10);
      if (sportName && !Number.isNaN(count)) {
        const { sport, playground } = normalizeSport(sportName);
        parsed.push({
          id: `imp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          className: currentClass,
          group: currentGroup,
          sport,
          playground,
          studentCount: count,
          periodsPerWeek: 1,
          sourceNote: 'Imported notes',
        });
        continue;
      }
    }

    const cleanedClass = line.replace(/\bcounting\b/gi, '').trim();
    if (cleanedClass) {
      currentClass = formatClassLabel(cleanedClass);
      currentGroup = 'Combined';
    }
  }

  return parsed;
}

function formatClassLabel(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  if (/^\d+$/.test(cleaned)) {
    return `${cleaned} Std`;
  }
  return cleaned;
}

export function generateTimetableCsv(allocations: AllocationEntry[]): string {
  const header = ['Day', 'Period', 'Class', 'Group', 'Student Count', 'Playground', 'Game'];
  const rows = allocations.map((a) => [
    a.day,
    a.period,
    a.className,
    a.group,
    String(a.studentCount),
    a.playground,
    a.game,
  ]);

  return [header, ...rows]
    .map((cols) => cols.map((c) => `"${c.replace(/"/g, '""')}"`).join(','))
    .join('\n');
}

export function generateCodePenBundle(
  allocations: AllocationEntry[],
  activePeriods: PeriodId[],
  equipment: SparkEquipmentItem[],
  totalStudents: number,
  numSports: number
): { html: string; css: string; js: string; standaloneHtml: string } {
  const serializedAlloc = JSON.stringify(
    allocations.map(({ day, period, className, group, studentCount, playground, game }) => ({
      day,
      period,
      className,
      group,
      studentCount,
      playground,
      game,
    })),
    null,
    2
  );

  const eqHtml = equipment
    .slice(0, 6)
    .map((item) => {
      const avail = Math.max(0, item.total - item.damaged - item.inUse);
      return `<div class="card"><h3>${item.sport}</h3><p>Total: ${item.total} | Damaged: ${item.damaged} | In Use: ${item.inUse}</p><p><b>Available: ${avail}</b></p></div>`;
    })
    .join('\n      ');

  const html = `<header id="home">
  <h1>SPARK MAX</h1>
  <h2>SMART PLAYGROUND MANAGEMENT SYSTEM</h2>
  <p>Where Mathematics Meets Sports and Technology</p>
</header>

<nav>
  <a href="#home">Home</a>
  <a href="#sports">Sports</a>
  <a href="#equipment">Equipment</a>
  <a href="#distribution">Equal Distribution</a>
  <a href="#maths">Maths</a>
  <a href="#timetable">Timetable</a>
  <a href="#conclusion">Conclusion</a>
</nav>

<div class="container">
  <section id="sports">
    <h2>Explore Our Sports</h2>
    <div class="grid-3">
      ${SPARK_SPORTS.map((s) => `<div class="card"><h3>${s.name}</h3><p><b>Capacity:</b> ${s.capacity} Players</p></div>`).join('\n      ')}
    </div>
  </section>

  <section id="equipment">
    <h2>Smart Sports Equipment Management</h2>
    <div class="grid-3">
      ${eqHtml}
    </div>
    <div class="formula">Available Equipment = Total Equipment - Damaged Equipment - Equipment Currently in Use</div>
  </section>

  <section id="distribution">
    <h2>Smart Playground Equalisation &amp; Separation</h2>
    <div class="calc-form">
      <div><label for="totalStudents">Total Number of Students</label><input type="number" id="totalStudents" value="${totalStudents}" min="1" /></div>
      <div><label for="numSports">Number of Sports (Max 7)</label><input type="number" id="numSports" value="${numSports}" min="1" max="7" /></div>
      <div><button type="button" id="calcBtn">CALCULATE &amp; SEPARATE</button></div>
    </div>
    <div class="res-box" id="distributionResult"></div>
  </section>

  <section id="timetable">
    <h2>SPAS · Weekly Playground Timetable</h2>
    <div class="table-wrap"><table id="timetableGrid"></table></div>
  </section>

  <section id="conclusion">
    <h2>Mathematical Conclusion</h2>
    <p>Mathematics plays an important role in playground management. Division helps distribute students equally, multiplication calculates total allocations, addition calculates capacity requirements, and subtraction helps track available sports equipment.</p>
    <div class="formula">THINK SMART. PLAY FAIR. CALCULATE SUCCESS!</div>
  </section>
</div>`;

  const css = `* { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, sans-serif; }
body { background: #0b1324; color: #f8fafc; line-height: 1.5; }
header { background: #0f172a; text-align: center; padding: 2rem 1rem; border-bottom: 2px solid #38bdf8; }
header h1 { font-size: 2.2rem; color: #38bdf8; letter-spacing: 1px; }
nav { background: #0f172a; display: flex; justify-content: center; flex-wrap: wrap; gap: 0.8rem; padding: 0.8rem; border-bottom: 1px solid #1e293b; }
nav a { color: #cbd5e1; text-decoration: none; font-weight: 600; font-size: 0.9rem; }
nav a:hover { color: #38bdf8; }
.container { max-width: 1150px; margin: 1.5rem auto; padding: 0 1rem; }
section { background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 1.5rem; margin-bottom: 1.5rem; }
section h2 { color: #38bdf8; margin-bottom: 0.8rem; }
.grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-top: 1rem; }
.card { background: #1e293b; padding: 1rem; border-radius: 10px; border: 1px solid #334155; }
.card h3 { color: #7dd3fc; margin-bottom: 0.3rem; }
.formula { background: #0284c7; color: #fff; padding: 0.9rem; border-radius: 8px; text-align: center; font-weight: 700; margin-top: 1rem; }
.calc-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 1rem; align-items: end; }
label { display: block; margin-bottom: 0.3rem; font-weight: 600; color: #bae6fd; }
input { width: 100%; padding: 0.65rem; border-radius: 8px; border: 1px solid #38bdf8; background: #0b1324; color: #fff; }
button { background: #38bdf8; color: #0f172a; border: none; padding: 0.7rem 1.2rem; font-weight: 700; border-radius: 8px; cursor: pointer; width: 100%; }
.res-box { margin-top: 1rem; background: #1e293b; padding: 1rem; border-radius: 10px; border: 1px solid #334155; }
.sep-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 0.8rem; margin-top: 0.8rem; }
.sep-card { background: #0f172a; border: 1px solid #334155; border-radius: 8px; padding: 0.8rem; text-align: center; }
.sep-num { font-size: 1.5rem; font-weight: 700; color: #fff; }
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 12px; }
th, td { border: 1px solid #334155; padding: 8px; text-align: left; vertical-align: top; }
th { background: #1e3a6d; color: #fff; }`;

  const js = `const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const PERIODS = ${JSON.stringify(activePeriods)};
const ALLOCATIONS = ${serializedAlloc};
const SPORTS = ["Football", "Basketball", "Handball", "Throwball", "Volleyball", "Tennikoit", "Kho-Kho"];

function runCalc() {
  const s = parseInt(document.getElementById("totalStudents").value, 10);
  const n = parseInt(document.getElementById("numSports").value, 10);
  const b = document.getElementById("distributionResult");
  if (!s || !n || s <= 0 || n <= 0 || n > 7) {
    b.innerHTML = "Enter positive students and 1 to 7 sports.";
    return;
  }
  const base = Math.floor(s / n);
  const rem = s % n;
  let html = \`<p><b>Formula:</b> \${s} ÷ \${n} = <b>\${base}</b> per sport (Remainder: <b>\${rem}</b>)</p><div class="sep-grid">\`;
  for (let i = 0; i < n; i++) {
    const extra = i < rem ? 1 : 0;
    html += \`<div class="sep-card"><h4>\${SPORTS[i]}</h4><div class="sep-num">\${base + extra}</div><div>\${extra ? base + " + 1 Extra" : "Equal Share"}</div></div>\`;
  }
  b.innerHTML = html + "</div>";
}

function renderTimetable() {
  const table = document.getElementById("timetableGrid");
  let html = "<thead><tr><th>PERIOD</th>" + DAYS.map((d) => \`<th>\${d.toUpperCase()}</th>\`).join("") + "</tr></thead><tbody>";
  PERIODS.forEach((p) => {
    html += \`<tr><td><b>\${p}</b></td>\`;
    DAYS.forEach((d) => {
      const items = ALLOCATIONS.filter((a) => a.day === d && a.period === p);
      html += items.length
        ? "<td>" + items.map((i) => \`<div><b>\${i.className}</b> · \${i.studentCount}<br><small>\${i.playground} | \${i.game}</small></div>\`).join("<hr>") + "</td>"
        : "<td>—</td>";
    });
    html += "</tr>";
  });
  table.innerHTML = html + "</tbody>";
}

document.getElementById("calcBtn").addEventListener("click", runCalc);
runCalc();
renderTimetable();`;

  const standaloneHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SPARK MAX — Smart Playground Management System</title>
  <style>${css}</style>
</head>
<body>
${html}
<script>${js}</script>
</body>
</html>`;

  return { html, css, js, standaloneHtml };
}

export function generatePythonScript(
  allocations: AllocationEntry[],
  batches: ClassSportBatch[],
  activePeriods: PeriodId[],
  equipment: SparkEquipmentItem[],
  totalStudents: number,
  numSports: number
): string {
  const eqJson = JSON.stringify(
    equipment.map(({ sport, total, damaged, inUse }) => ({
      sport,
      total,
      damaged,
      in_use: inUse,
      available: Math.max(0, total - damaged - inUse),
    })),
    null,
    4
  );

  const allocJson = JSON.stringify(
    allocations.map(({ day, period, className, group, studentCount, playground, game }) => ({
      day,
      period,
      className,
      group,
      studentCount,
      playground,
      game,
    })),
    null,
    4
  );

  const batchJson = JSON.stringify(
    batches.map(({ className, group, sport, playground, studentCount, periodsPerWeek }) => ({
      className,
      group,
      sport,
      playground,
      studentCount,
      periodsPerWeek,
    })),
    null,
    4
  );

  return `"""
SPARK MAX — SMART PLAYGROUND MANAGEMENT SYSTEM (Python 3)
Where Mathematics Meets Sports and Technology
Run: python spark_max.py
"""

import csv

SPORTS = ${JSON.stringify(SPARK_SPORTS.map((s) => ({ name: s.name, capacity: s.capacity })), null, 4)}
EQUIPMENT = ${eqJson}
DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
PERIODS = ${JSON.stringify(activePeriods)}
ALLOCATIONS = ${allocJson}
CLASS_BATCHES = ${batchJson}


def equal_distribution(total_students=${totalStudents}, num_sports=${numSports}):
    base = total_students // num_sports
    rem = total_students % num_sports
    print(f"\\n=== EQUAL DISTRIBUTION: {total_students} ÷ {num_sports} = {base} (Remainder {rem}) ===")
    for i in range(num_sports):
        extra = 1 if i < rem else 0
        label = f"{base} + 1 Extra" if extra else "Equal Share"
        print(f"  {SPORTS[i]['name']:<12} -> {base + extra:>3} students ({label})")


def equipment_report():
    print("\\n=== SMART SPORTS EQUIPMENT MANAGEMENT ===")
    print("Formula: Available = Total - Damaged - In Use")
    for eq in EQUIPMENT:
        avail = eq["total"] - eq["damaged"] - eq["in_use"]
        print(f"  {eq['sport']:<12} | Total: {eq['total']:>2} | Damaged: {eq['damaged']:>2} | In Use: {eq['in_use']:>2} | Available: {avail:>2}")


def export_csv(filename="spark_max_timetable.csv"):
    with open(filename, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=["day", "period", "className", "group", "studentCount", "playground", "game"]
        )
        writer.writeheader()
        writer.writerows(ALLOCATIONS)
    print(f"\\nSaved {filename} ({len(ALLOCATIONS)} slots)")


if __name__ == "__main__":
    base_capacity = sum(s["capacity"] for s in SPORTS[:6])
    print(f"SPARK MAX Total Capacity (6 core sports): {base_capacity} players")
    equipment_report()
    equal_distribution()
    export_csv()
`;
}
