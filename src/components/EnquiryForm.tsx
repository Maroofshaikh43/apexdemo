import {useState, useEffect, type FormEvent} from 'react';
import {AlertCircle, CheckCircle2, RotateCcw} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLASS_OPTIONS,
  STREAM_OPTIONS,
  type ProgramClass,
  type StreamOption,
} from '../data/institute';
import {WhatsAppIcon} from './WhatsAppIcon';

interface EnquiryFormProps {
  selectedClass: ProgramClass;
  onClassChange: (value: ProgramClass) => void;
  selectedStream: StreamOption;
  onStreamChange: (value: StreamOption) => void;
}

interface FormErrors {
  studentName?: string;
  parentPhone?: string;
}

export function EnquiryForm({
  selectedClass,
  onClassChange,
  selectedStream,
  onStreamChange,
}: EnquiryFormProps) {
  const [studentName, setStudentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    className: ProgramClass;
    stream: StreamOption;
    phone: string;
  } | null>(null);

  useEffect(() => {
    setSubmittedUrl(null);
    setSubmittedSummary(null);
  }, [selectedClass, selectedStream]);

  function normalizeDigits(raw: string): string {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith('0')) {
      return digits.slice(1);
    }
    return digits;
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    const trimmedName = studentName.trim();
    if (trimmedName.length < 2) {
      next.studentName = 'Please enter the student name.';
    }
    const digits = normalizeDigits(parentPhone);
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.parentPhone = 'Please enter a valid 10-digit mobile number.';
    }
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const cleanName = studentName.trim();
    const cleanPhone = normalizeDigits(parentPhone);
    const formattedPhone = `+91 ${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`;

    const message = [
      'Hello APEX Tutorials, I would like to enquire about courses and batch timings.',
      '',
      `Student Name: ${cleanName}`,
      `Class: ${selectedClass}`,
      `Stream: ${selectedStream}`,
      `Parent Phone: ${formattedPhone}`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    setSubmittedSummary({
      name: cleanName,
      className: selectedClass,
      stream: selectedStream,
      phone: formattedPhone,
    });

    // Open WhatsApp via a temporary anchor element instead of window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleReset() {
    setSubmittedUrl(null);
    setSubmittedSummary(null);
  }

  if (submittedUrl && submittedSummary) {
    return (
      <div className="rounded-lg border border-[#DCE4DF] bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1E8E4E]" />
          <div>
            <h3 className="font-display text-xl font-bold text-[#0F3D2E]">
              Enquiry ready for WhatsApp
            </h3>
            <p className="mt-1.5 text-base leading-relaxed text-[#465750]">
              If WhatsApp did not open automatically, tap the button below to send
              your pre-filled enquiry to APEX Tutorials.
            </p>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-[#DCE4DF] border-y border-[#DCE4DF] text-sm sm:text-base">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#465750]">Student Name</dt>
            <dd className="font-semibold text-[#14201B] text-right">
              {submittedSummary.name}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#465750]">Class</dt>
            <dd className="font-semibold text-[#14201B]">
              {submittedSummary.className}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#465750]">Stream</dt>
            <dd className="font-semibold text-[#14201B]">
              {submittedSummary.stream}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#465750]">Parent Phone</dt>
            <dd className="font-semibold text-[#14201B] tabular-nums">
              {submittedSummary.phone}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md bg-[#1E8E4E] px-5 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#17733F]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Open WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#DCE4DF] bg-white px-5 py-3 text-base font-medium text-[#14201B] transition-colors duration-150 hover:bg-[#F4F7F5]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Edit Details</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-[#DCE4DF] bg-white p-6 sm:p-8"
    >
      <div className="space-y-5">
        {/* Student Name */}
        <div>
          <label
            htmlFor="student-name"
            className="block text-sm font-semibold text-[#14201B]"
          >
            Student Name
          </label>
          <input
            id="student-name"
            name="studentName"
            type="text"
            autoComplete="name"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              if (errors.studentName) {
                setErrors((prev) => ({...prev, studentName: undefined}));
              }
            }}
            placeholder="Enter student full name"
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={errors.studentName ? 'student-name-error' : undefined}
            className={`mt-2 block min-h-[48px] w-full rounded-md border bg-white px-4 text-base text-[#14201B] placeholder:text-[#76857E] transition-colors duration-150 focus:outline-none ${
              errors.studentName
                ? 'border-red-700 focus:border-red-700'
                : 'border-[#C5D0CA] focus:border-[#0F3D2E]'
            }`}
          />
          {errors.studentName && (
            <p
              id="student-name-error"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errors.studentName}</span>
            </p>
          )}
        </div>

        {/* Class */}
        <fieldset>
          <legend className="block text-sm font-semibold text-[#14201B]">
            Class
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {CLASS_OPTIONS.map((option) => {
              const active = selectedClass === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onClassChange(option)}
                  aria-pressed={active}
                  className={`min-h-[46px] rounded-md border px-3 text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                    active
                      ? 'border-[#0F3D2E] bg-[#0F3D2E] text-white'
                      : 'border-[#C5D0CA] bg-white text-[#14201B] hover:border-[#0F3D2E] hover:bg-[#F4F7F5]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Stream */}
        <fieldset>
          <legend className="block text-sm font-semibold text-[#14201B]">
            Stream{' '}
            {selectedClass === 'Class 10' && (
              <span className="font-normal text-[#465750]">
                (preferred for PU)
              </span>
            )}
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-2.5">
            {STREAM_OPTIONS.map((option) => {
              const active = selectedStream === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onStreamChange(option)}
                  aria-pressed={active}
                  className={`min-h-[46px] rounded-md border px-4 text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? 'border-[#0F3D2E] bg-[#0F3D2E] text-white'
                      : 'border-[#C5D0CA] bg-white text-[#14201B] hover:border-[#0F3D2E] hover:bg-[#F4F7F5]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Parent Phone */}
        <div>
          <label
            htmlFor="parent-phone"
            className="block text-sm font-semibold text-[#14201B]"
          >
            Parent Phone Number
          </label>
          <div className="relative mt-2 flex">
            <span className="inline-flex min-h-[48px] items-center rounded-l-md border border-r-0 border-[#C5D0CA] bg-[#F4F7F5] px-3.5 text-base font-medium text-[#465750] tabular-nums">
              +91
            </span>
            <input
              id="parent-phone"
              name="parentPhone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              value={parentPhone}
              onChange={(e) => {
                setParentPhone(e.target.value);
                if (errors.parentPhone) {
                  setErrors((prev) => ({...prev, parentPhone: undefined}));
                }
              }}
              placeholder="98866 41325"
              aria-invalid={Boolean(errors.parentPhone)}
              aria-describedby={errors.parentPhone ? 'parent-phone-error' : undefined}
              className={`block min-h-[48px] w-full rounded-r-md border bg-white px-4 text-base text-[#14201B] tabular-nums placeholder:text-[#76857E] transition-colors duration-150 focus:outline-none ${
                errors.parentPhone
                  ? 'border-red-700 focus:border-red-700'
                  : 'border-[#C5D0CA] focus:border-[#0F3D2E]'
              }`}
            />
          </div>
          {errors.parentPhone && (
            <p
              id="parent-phone-error"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errors.parentPhone}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-md bg-[#0F3D2E] px-6 py-3.5 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#164E3C]"
        >
          <WhatsAppIcon className="h-5 w-5 text-[#D4A94B]" />
          <span>Send Enquiry on WhatsApp</span>
        </button>

        <p className="text-center text-sm text-[#465750]">
          Opens WhatsApp with your details pre-filled. No spam or automated calls.
        </p>
      </div>
    </form>
  );
}
