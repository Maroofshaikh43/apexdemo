import {useState} from 'react';
import {
  Atom,
  FlaskConical,
  Sigma,
  Dna,
  Cpu,
  Phone,
  MapPin,
  ExternalLink,
  ArrowUpRight,
  Star,
  Clock,
  Navigation,
} from 'lucide-react';
import {
  DEFAULT_WHATSAPP_URL,
  INSTITUTE,
  PROGRAMS,
  SUBJECTS,
  TEACHING_PILLARS,
  type ProgramClass,
  type StreamOption,
} from './data/institute';
import {Header} from './components/Header';
import {ScienceMotif} from './components/ScienceMotif';
import {WhatsAppIcon} from './components/WhatsAppIcon';
import {EnquiryForm} from './components/EnquiryForm';

const SUBJECT_ICONS = {
  physics: Atom,
  chemistry: FlaskConical,
  maths: Sigma,
  biology: Dna,
  cs: Cpu,
} as const;

export default function App() {
  const [selectedClass, setSelectedClass] = useState<ProgramClass>('1st PU');
  const [selectedStream, setSelectedStream] = useState<StreamOption>('PCMB');

  function handleProgramSelect(classValue: ProgramClass, defaultStream: StreamOption) {
    setSelectedClass(classValue);
    setSelectedStream(defaultStream);
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }

  return (
    <div id="top" className="min-h-screen bg-white text-[#14201B]">
      <Header />

      <main>
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden bg-[#0F3D2E] text-white">
          <ScienceMotif />

          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="max-w-2xl">
              <div className="mb-5 h-0.5 w-12 bg-[#D4A94B]" aria-hidden="true" />

              <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.15rem)] font-extrabold leading-[1.08] tracking-tight text-white">
                {INSTITUTE.name}
              </h1>

              <p className="mt-4 max-w-xl text-xl leading-snug font-medium text-white/95 sm:text-2xl">
                {INSTITUTE.tagline}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#E4EDE8] tabular-nums">
                {INSTITUTE.rating}★ on Google{' '}
                <span className="mx-1.5 text-[#D4A94B]" aria-hidden="true">
                  ·
                </span>{' '}
                {INSTITUTE.reviewCount} reviews{' '}
                <span className="mx-1.5 text-[#D4A94B]" aria-hidden="true">
                  ·
                </span>{' '}
                Near Bull Temple, Basavanagudi
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-md bg-[#D4A94B] px-7 py-3 text-base font-bold text-[#0F3D2E] transition-colors duration-150 hover:bg-[#C29639] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={INSTITUTE.mobileTel}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-md border border-white/40 bg-transparent px-7 py-3 text-base font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/10 whitespace-nowrap"
                >
                  <Phone className="h-4.5 w-4.5" />
                  <span>Call Now</span>
                </a>
              </div>

              <p className="mt-6 flex items-center gap-2 text-sm text-white/80">
                <Clock className="h-4 w-4 shrink-0 text-[#D4A94B]" />
                <span>{INSTITUTE.timingsNote}</span>
              </p>
            </div>
          </div>
        </section>

        {/* 2. Programs Section */}
        <section id="programs" className="scroll-mt-14 bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#DCE4DF] pb-8 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F3D2E] sm:text-4xl">
                  Academic Programs
                </h2>
                <p className="mt-2 max-w-xl text-base leading-relaxed text-[#465750]">
                  Structured science tuition for school boards, Pre-University
                  streams, and medical entrance preparation.
                </p>
              </div>
              <p className="text-sm font-medium text-[#8A691B]">
                {INSTITUTE.programsNote}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
              {PROGRAMS.map((program) => (
                <article
                  key={program.index}
                  className="flex flex-col justify-between rounded-lg border border-[#DCE4DF] bg-white p-6 transition-colors duration-150 hover:border-[#0F3D2E]/40 sm:p-7"
                >
                  <div>
                    <span className="font-display text-sm font-bold text-[#8A691B] tabular-nums">
                      {program.index}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#0F3D2E] sm:text-2xl">
                      {program.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#465750]">
                      {program.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EDF1EE]">
                    <button
                      type="button"
                      onClick={() =>
                        handleProgramSelect(program.classValue, program.defaultStream)
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0F3D2E] transition-colors duration-150 hover:text-[#8A691B]"
                    >
                      <span>Enquire for {program.classValue}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Subjects Strip */}
        <section
          aria-label="Subjects taught"
          className="border-y border-[#DCE4DF] bg-[#F4F7F5] py-10 sm:py-12"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm font-semibold text-[#465750]">
              Core Subjects Covered
            </p>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {SUBJECTS.map((subject) => {
                const Icon = SUBJECT_ICONS[subject.key];
                return (
                  <li
                    key={subject.key}
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md border border-[#DCE4DF] bg-white px-4 py-2.5 text-base font-semibold text-[#0F3D2E]"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-[#8A691B]" />
                    <span className="whitespace-nowrap">{subject.name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 4. How We Teach Section */}
        <section id="approach" className="scroll-mt-14 bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="mb-4 h-0.5 w-10 bg-[#D4A94B]" aria-hidden="true" />
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F3D2E] sm:text-4xl">
                  How We Teach
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#465750] sm:text-lg">
                  A disciplined, academic approach focused on helping Class 10 and
                  PU students build lasting clarity in science and mathematics.
                </p>
                <p className="mt-6 text-sm font-medium text-[#0F3D2E]">
                  {INSTITUTE.timingsNote}
                </p>
              </div>

              <div className="divide-y divide-[#DCE4DF] border-t border-[#DCE4DF] lg:col-span-7 lg:border-t-0">
                {TEACHING_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="py-6 first:pt-6 lg:first:pt-0 sm:py-7"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
                      <span className="font-display text-sm font-bold text-[#8A691B] tabular-nums shrink-0">
                        {pillar.index}.
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#0F3D2E]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-base leading-relaxed text-[#465750]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Reviews Section */}
        <section id="reviews" className="scroll-mt-14 bg-[#0F3D2E] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div>
                <div
                  className="flex items-center gap-1 text-[#D4A94B]"
                  aria-label="4.5 out of 5 stars"
                >
                  <Star className="h-5 w-5 fill-[#D4A94B] text-[#D4A94B]" />
                  <Star className="h-5 w-5 fill-[#D4A94B] text-[#D4A94B]" />
                  <Star className="h-5 w-5 fill-[#D4A94B] text-[#D4A94B]" />
                  <Star className="h-5 w-5 fill-[#D4A94B] text-[#D4A94B]" />
                  <span className="relative inline-block h-5 w-5">
                    <Star className="h-5 w-5 text-[#D4A94B]" />
                    <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                      <Star className="h-5 w-5 fill-[#D4A94B] text-[#D4A94B]" />
                    </span>
                  </span>
                </div>

                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                  {INSTITUTE.rating}★ on Google from {INSTITUTE.reviewCount} reviews
                </h2>
                <p className="mt-2 text-base text-[#E4EDE8]">
                  Read verified parent and student feedback directly on Google Maps.
                </p>
              </div>

              <a
                href={INSTITUTE.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-base font-semibold text-[#0F3D2E] transition-colors duration-150 hover:bg-[#F4F7F5] whitespace-nowrap"
              >
                <span>Read reviews on Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 6. Enquiry Form Section */}
        <section
          id="enquiry"
          className="scroll-mt-14 border-b border-[#DCE4DF] bg-[#F4F7F5] py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="mb-4 h-0.5 w-10 bg-[#D4A94B]" aria-hidden="true" />
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F3D2E] sm:text-4xl">
                  Enquire About Batches
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#465750]">
                  Share the student&apos;s class and preferred stream to start a
                  direct WhatsApp conversation with APEX Tutorials.
                </p>

                <div className="mt-8 space-y-4 border-t border-[#DCE4DF] pt-6">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-1 h-5 w-5 shrink-0 text-[#8A691B]" />
                    <div>
                      <p className="text-sm font-semibold text-[#14201B]">
                        Batch Timings
                      </p>
                      <p className="text-base text-[#465750]">
                        {INSTITUTE.timingsNote}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#8A691B]" />
                    <div>
                      <p className="text-sm font-semibold text-[#14201B]">
                        Direct Phone Lines
                      </p>
                      <div className="mt-1 flex flex-col gap-1 text-base tabular-nums">
                        <a
                          href={INSTITUTE.mobileTel}
                          className="font-semibold text-[#0F3D2E] hover:underline"
                        >
                          {INSTITUTE.mobileDisplay}
                        </a>
                        <a
                          href={INSTITUTE.landlineTel}
                          className="font-medium text-[#465750] hover:text-[#0F3D2E] hover:underline"
                        >
                          {INSTITUTE.landlineDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <EnquiryForm
                  selectedClass={selectedClass}
                  onClassChange={setSelectedClass}
                  selectedStream={selectedStream}
                  onStreamChange={setSelectedStream}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 7. Location Section */}
        <section id="location" className="scroll-mt-14 bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="mb-4 h-0.5 w-10 bg-[#D4A94B]" aria-hidden="true" />
                  <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F3D2E] sm:text-4xl">
                    Visit APEX Tutorials
                  </h2>
                  <p className="mt-3 text-base text-[#465750]">
                    Located in N.R. Colony near Bull Temple, Basavanagudi.
                  </p>

                  <div className="mt-8 space-y-6">
                    <div className="flex items-start gap-3.5">
                      <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#8A691B]" />
                      <div>
                        <h3 className="text-sm font-semibold text-[#14201B]">
                          Address
                        </h3>
                        <p className="mt-1 text-base leading-relaxed text-[#465750]">
                          {INSTITUTE.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Clock className="mt-1 h-5 w-5 shrink-0 text-[#8A691B]" />
                      <div>
                        <h3 className="text-sm font-semibold text-[#14201B]">
                          Timings
                        </h3>
                        <p className="mt-1 text-base text-[#465750]">
                          {INSTITUTE.timingsNote}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Phone className="mt-1 h-5 w-5 shrink-0 text-[#8A691B]" />
                      <div className="w-full">
                        <h3 className="text-sm font-semibold text-[#14201B]">
                          Phone Numbers
                        </h3>
                        <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                          <a
                            href={INSTITUTE.mobileTel}
                            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#DCE4DF] bg-[#F4F7F5] px-4 text-base font-semibold text-[#0F3D2E] tabular-nums transition-colors duration-150 hover:border-[#0F3D2E]"
                          >
                            <Phone className="h-4 w-4 shrink-0" />
                            <span>{INSTITUTE.mobileDisplay}</span>
                          </a>
                          <a
                            href={INSTITUTE.landlineTel}
                            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#DCE4DF] bg-[#F4F7F5] px-4 text-base font-semibold text-[#0F3D2E] tabular-nums transition-colors duration-150 hover:border-[#0F3D2E]"
                          >
                            <Phone className="h-4 w-4 shrink-0" />
                            <span>{INSTITUTE.landlineDisplay}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={INSTITUTE.googleDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-md bg-[#0F3D2E] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#164E3C] sm:w-auto"
                  >
                    <Navigation className="h-4.5 w-4.5 text-[#D4A94B]" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="h-full min-h-[300px] overflow-hidden rounded-lg border border-[#DCE4DF] bg-[#F4F7F5] lg:min-h-[420px]">
                  <iframe
                    title="APEX Tutorials location map near Bull Temple, Basavanagudi"
                    src={INSTITUTE.googleMapsEmbedUrl}
                    className="h-full min-h-[300px] w-full border-0 lg:min-h-[420px]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="bg-[#0A2B20] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 pb-24 sm:px-6 sm:pb-12 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-md">
              <p className="font-display text-xl font-bold tracking-tight text-white">
                {INSTITUTE.name}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#D4E0DA] sm:text-base">
                {INSTITUTE.address}
              </p>
            </div>

            <div className="flex flex-col gap-2 text-base tabular-nums md:text-right">
              <a
                href={INSTITUTE.mobileTel}
                className="font-semibold text-white transition-colors duration-150 hover:text-[#D4A94B]"
              >
                Mobile / WhatsApp: {INSTITUTE.mobileDisplay}
              </a>
              <a
                href={INSTITUTE.landlineTel}
                className="font-medium text-[#D4E0DA] transition-colors duration-150 hover:text-[#D4A94B]"
              >
                Landline: {INSTITUTE.landlineDisplay}
              </a>
              <p className="mt-1 text-sm text-[#A9BEB4]">{INSTITUTE.timingsNote}</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp Button (bottom-right) */}
      <a
        href={DEFAULT_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with APEX Tutorials on WhatsApp"
        className="fixed right-4 bottom-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1E8E4E] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#17733F] sm:right-6 sm:bottom-6 sm:w-auto sm:gap-2 sm:rounded-full sm:px-5"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        <span className="hidden text-sm font-semibold whitespace-nowrap sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
