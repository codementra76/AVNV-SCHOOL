export type Language = 'en' | 'te';
export type ThemeMode = 'light' | 'dark';

export interface BilingualText {
  en: string;
  te: string;
}

export interface StatItem {
  id: string;
  label: BilingualText;
  verifiedValue: number | null;
  suffix?: string;
  note: BilingualText;
  iconName: string;
}

export interface AnnouncementItem {
  id: string;
  category: BilingualText;
  text: BilingualText;
  date: string;
  isDemo: boolean;
}

export interface AcademicProgram {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  details: BilingualText;
  topics: BilingualText[];
  mediumNote: BilingualText;
  iconName: string;
  verifiedStatus: 'confirmed' | 'subject-to-confirmation';
}

export interface ITTopic {
  id: string;
  title: BilingualText;
  description: BilingualText;
  level: BilingualText;
  iconName: string;
}

export interface RoadmapStep {
  step: number;
  phase: BilingualText;
  title: BilingualText;
  description: BilingualText;
  skills: string[];
}

export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'Artificial Intelligence'
  | 'Digital Education'
  | 'Science and Technology'
  | 'Social Awareness'
  | 'Innovative Solutions';

export interface StudentProject {
  id: string;
  title: BilingualText;
  category: Exclude<ProjectCategory, 'All'>;
  status: 'Completed' | 'Proposed / Demonstration';
  featured?: boolean;
  teamName: BilingualText;
  thumbnail: string;
  isRepresentativeImage: boolean;
  shortDescription: BilingualText;
  fullDescription: BilingualText;
  problemAddressed: BilingualText;
  proposedSolution: BilingualText;
  technologies: string[];
  liveDemoAvailable: boolean;
  liveDemoUrl?: string;
}

export interface FacultyMember {
  id: string;
  name: BilingualText;
  designation: BilingualText;
  subject: BilingualText;
  qualifications: BilingualText;
  bio: BilingualText;
  isPlaceholder: boolean;
  isITVocational?: boolean;
}

export interface FacilityItem {
  id: string;
  name: BilingualText;
  description: BilingualText;
  image: string;
  isRepresentativeImage: boolean;
  confirmationStatus: 'highlight' | 'subject-to-confirmation';
  iconName: string;
}

export interface AchievementItem {
  id: string;
  category: BilingualText;
  title: BilingualText;
  yearOrPeriod: BilingualText;
  description: BilingualText;
  status: 'Active Exhibition' | 'Awaiting Verified Records';
  iconName: string;
}

export type GalleryCategory =
  | 'All'
  | 'School Campus'
  | 'Classrooms'
  | 'Computer Laboratory'
  | 'Student Activities'
  | 'Sports'
  | 'Cultural Events'
  | 'Independence Day'
  | 'Republic Day'
  | 'Project Exhibitions';

export interface GalleryItem {
  id: string;
  title: BilingualText;
  caption: BilingualText;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  isRepresentative: boolean;
}

export interface TourStop {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  highlights: BilingualText[];
  image: string;
  isRepresentative: boolean;
  is360Available: boolean;
}

export type NoticeCategory =
  | 'All'
  | 'Latest'
  | 'Examinations'
  | 'Events'
  | 'Holidays'
  | 'Project Submissions';

export interface NoticeItem {
  id: string;
  title: BilingualText;
  category: Exclude<NoticeCategory, 'All'>;
  date: string;
  summary: BilingualText;
  isDemo: boolean;
  circularContent?: BilingualText;
}

export interface PresentationSlide {
  id: number;
  tag: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  points: BilingualText[];
  highlightMetric?: BilingualText;
}
