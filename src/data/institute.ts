export type ProgramClass = 'Class 10' | '1st PU' | '2nd PU' | 'NEET';
export type StreamOption = 'PCMB' | 'PCMC';

export const INSTITUTE = {
  name: 'APEX Tutorials',
  tagline: 'Strong science foundations for Class 10, PU & NEET',
  trustLine: '4.5★ on Google · 120 reviews · Near Bull Temple, Basavanagudi',
  address:
    'No. 38, 3rd Cross, N.R. Colony, Near Bull Temple, Basavanagudi, Bengaluru, Karnataka 560019',
  mobileDisplay: '+91 98866 41325',
  mobileTel: 'tel:+919886641325',
  whatsappNumber: '919886641325',
  landlineDisplay: '080 2242 5853',
  landlineTel: 'tel:08022425853',
  rating: '4.5',
  reviewCount: '120',
  timingsNote: 'Call or WhatsApp for batch timings',
  programsNote: 'Courses & batches to be confirmed',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=APEX+Tutorials+Bull+Temple+Basavanagudi',
  googleDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=No.+38,+3rd+Cross,+N.R.+Colony,+Near+Bull+Temple,+Basavanagudi,+Bengaluru,+Karnataka+560019',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=No.+38,+3rd+Cross,+N.R.+Colony,+Near+Bull+Temple,+Basavanagudi,+Bengaluru,+Karnataka+560019&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${INSTITUTE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello APEX Tutorials, I would like to enquire about courses and batch timings.'
);

export interface ProgramItem {
  index: string;
  title: string;
  classValue: ProgramClass;
  description: string;
  defaultStream: StreamOption;
}

export const PROGRAMS: ProgramItem[] = [
  {
    index: '01',
    title: 'Class 10 Science & Maths',
    classValue: 'Class 10',
    description:
      'Builds clear conceptual grounding in Science and Mathematics ahead of board examinations.',
    defaultStream: 'PCMB',
  },
  {
    index: '02',
    title: '1st PU (PCMB / PCMC)',
    classValue: '1st PU',
    description:
      'Structured coverage of the 1st PU syllabus across Physics, Chemistry, Maths, Biology, or Computer Science.',
    defaultStream: 'PCMB',
  },
  {
    index: '03',
    title: '2nd PU (PCMB / PCMC)',
    classValue: '2nd PU',
    description:
      'Focused preparation for 2nd PU board examinations with methodical revision and problem-solving.',
    defaultStream: 'PCMB',
  },
  {
    index: '04',
    title: 'NEET Preparation',
    classValue: 'NEET',
    description:
      'Medical entrance preparation built on strong fundamentals in Physics, Chemistry, and Biology.',
    defaultStream: 'PCMB',
  },
];

export const SUBJECTS = [
  {name: 'Physics', key: 'physics'},
  {name: 'Chemistry', key: 'chemistry'},
  {name: 'Maths', key: 'maths'},
  {name: 'Biology', key: 'biology'},
  {name: 'Computer Science', key: 'cs'},
] as const;

export interface TeachingPillar {
  index: string;
  title: string;
  description: string;
}

export const TEACHING_PILLARS: TeachingPillar[] = [
  {
    index: '01',
    title: 'Concept-first explanations',
    description:
      'Every chapter begins with core principles and logical reasoning so students understand the fundamentals before tackling exam problems.',
  },
  {
    index: '02',
    title: 'Regular tests and revision',
    description:
      'Scheduled practice tests and systematic revision help students strengthen retention and identify weak areas early.',
  },
  {
    index: '03',
    title: 'Doubt-clearing sessions',
    description:
      'Dedicated time is set aside to revisit challenging topics and address student questions clearly and patiently.',
  },
  {
    index: '04',
    title: 'Board + entrance exam balance',
    description:
      'Classroom teaching connects structured board-exam writing with the analytical depth needed for medical entrance preparation.',
  },
];

export const CLASS_OPTIONS: ProgramClass[] = ['Class 10', '1st PU', '2nd PU', 'NEET'];
export const STREAM_OPTIONS: StreamOption[] = ['PCMB', 'PCMC'];
