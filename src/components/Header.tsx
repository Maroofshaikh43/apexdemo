import {INSTITUTE} from '../data/institute';

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-14 border-b border-white/10 bg-[#0F3D2E]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          {INSTITUTE.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-white/85 md:flex"
        >
          <a
            href="#programs"
            className="transition-colors duration-150 hover:text-[#D4A94B] whitespace-nowrap shrink-0"
          >
            Programs
          </a>
          <a
            href="#approach"
            className="transition-colors duration-150 hover:text-[#D4A94B] whitespace-nowrap shrink-0"
          >
            Approach
          </a>
          <a
            href="#reviews"
            className="transition-colors duration-150 hover:text-[#D4A94B] whitespace-nowrap shrink-0"
          >
            Reviews
          </a>
          <a
            href="#location"
            className="transition-colors duration-150 hover:text-[#D4A94B] whitespace-nowrap shrink-0"
          >
            Location
          </a>
        </nav>

        <a
          href="#enquiry"
          className="inline-flex h-9 items-center justify-center rounded-md bg-[#D4A94B] px-4 text-sm font-semibold text-[#0F3D2E] transition-colors duration-150 hover:bg-[#C29639] whitespace-nowrap shrink-0"
        >
          Enquire
        </a>
      </div>
    </header>
  );
}
