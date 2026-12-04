export function ConclusionSection() {
  return (
    <>
      <section id="conclusion" className="no-print max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-[#0F2747] border-b border-slate-200 pb-3">
            Mathematical Conclusion
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Mathematics plays an important role in playground management at Sri Ramana Academy.
            Division distributes students equally across sports, multiplication verifies total
            allocations, addition sums ground capacities, and subtraction tracks available sports
            equipment every period.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            By applying mathematical concepts, our physical education department tracks damaged
            equipment, avoids schedule clashes across Classes 4 to 11, and gives every student fair
            participation on campus.
          </p>
          <div className="rounded-xl bg-[#0F2747] px-5 py-3.5 text-center font-display text-sm sm:text-base font-bold tracking-wide text-sky-200">
            THINK SMART. PLAY FAIR. CALCULATE SUCCESS!
          </div>
        </div>
      </section>

      <footer className="no-print mt-10 bg-[#0F2747] text-slate-200 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-2">
            <h3 className="font-display text-lg font-extrabold text-white">
              sra.playground
            </h3>
            <p className="text-xs font-semibold text-sky-300">
              Sri Ramana Academy CBSE Secondary School · Rajapalayam (RJPM)
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Ramana Nagar, K.R. Nagar Post, Rajapalayam, Virudhunagar District, Tamil Nadu –
              626108.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs">
            <div className="font-semibold text-white">Portal Sections</div>
            <ul className="space-y-1.5 text-slate-300">
              <li>
                <a href="#sports" className="hover:text-sky-300 transition-colors">
                  Campus Sports &amp; Tallies
                </a>
              </li>
              <li>
                <a href="#equipment" className="hover:text-sky-300 transition-colors">
                  Equipment Stock
                </a>
              </li>
              <li>
                <a href="#distribution" className="hover:text-sky-300 transition-colors">
                  Equal Distribution
                </a>
              </li>
              <li>
                <a href="#maths" className="hover:text-sky-300 transition-colors">
                  Mathematical Formulas
                </a>
              </li>
              <li>
                <a href="#timetable" className="hover:text-sky-300 transition-colors">
                  Weekly Playground Timetable
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2 text-xs">
            <div className="font-semibold text-white">SPARK MAX</div>
            <p className="text-slate-300 leading-relaxed">
              Smart Playground Management System — Where Mathematics Meets Sports and Technology
              across Periods 1–9 (Periods 3 &amp; 9 free time).
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800/80 py-4 px-4 sm:px-6 text-center text-[11px] text-slate-400">
          © 2026 sra.playground · Sri Ramana Academy CBSE Secondary School, Rajapalayam.
        </div>
      </footer>
    </>
  );
}
