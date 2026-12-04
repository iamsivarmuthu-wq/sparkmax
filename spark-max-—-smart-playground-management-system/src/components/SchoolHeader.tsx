import { useState } from 'react';
import { Menu, Printer, X } from 'lucide-react';

interface SchoolHeaderProps {
  onPrintTimetable: () => void;
}

const NAV_LINKS = [
  { href: '#sports', label: 'Sports' },
  { href: '#equipment', label: 'Equipment' },
  { href: '#distribution', label: 'Distribution' },
  { href: '#maths', label: 'Maths' },
  { href: '#timetable', label: 'Timetable' },
];

export function SchoolHeader({ onPrintTimetable }: SchoolHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#home"
          className="font-display text-lg font-extrabold tracking-tight text-[#0F2747] whitespace-nowrap shrink-0"
        >
          sra.playground
        </a>

        {/* Zone 2: 5 Single-line Nav Links */}
        <nav
          aria-label="Primary school navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0F2747] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrintTimetable}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E3A6D] text-white text-xs font-semibold hover:bg-[#0F2747] transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Timetable</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile school navigation"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0F2747]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
