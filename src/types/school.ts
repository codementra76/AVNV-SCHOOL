export type Language = 'en' | 'te';
export type ThemeMode = 'light' | 'dark';

export interface BilingualText {
  en: string;
  te: string;
}

export interface ClassStrength {
  id: string;
  className: string;
  label: BilingualText;
  students: number;
}

export type StaffCategory =
  | 'School Leadership'
  | 'Teaching Faculty'
  | 'Deputation Teachers'
  | 'Physical Education, Vocational and Special Instructors';

export type FacultyDepartment =
  | 'All Staff'
  | 'Leadership'
  | 'Mathematics'
  | 'Physical Science'
  | 'Biological Science'
  | 'English'
  | 'Telugu'
  | 'Hindi'
  | 'Social Studies'
  | 'Physical Education'
  | 'Vocational Education'
  | 'Special Instructors'
  | 'Deputation Teachers';

export type StaffVerificationStatus =
  | 'board-transcribed'
  | 'expanded-abbreviation'
  | 'verify-spelling'
  | 'verified';

export interface StaffMember {
  id: string;
  serialNo: number;
  name: string;
  designation: string;
  department: Exclude<FacultyDepartment, 'All Staff'>;
  filterDepartments: Exclude<FacultyDepartment, 'All Staff'>[];
  staffCategory: StaffCategory;
  photoUrl: string | null;
  displayOrder: number;
  verificationStatus: StaffVerificationStatus;
  reviewNote?: BilingualText;
}

export interface AcademicSubject {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  details: BilingualText;
  topics: BilingualText[];
  iconName: string;
  status: 'confirmed-highlight' | 'subject-to-confirmation';
}

export interface VocationalArea {
  id: string;
  title: BilingualText;
  description: BilingualText;
  instructorName?: string;
  status: 'Confirmed Stream' | 'Proposed / Lab Activity';
  iconName: string;
}

export interface RoadmapStep {
  step: number;
  phase: BilingualText;
  title: BilingualText;
  description: BilingualText;
  curriculumStatus: 'Suggested Learning Activity' | 'Subject to School Curriculum';
  skills: string[];
}

export type ProjectCategory =
  | 'All'
  | 'IT Vocational Student Project'
  | 'Web Development'
  | 'Digital Education';

export interface StudentProject {
  id: string;
  title: BilingualText;
  category: Exclude<ProjectCategory, 'All'>;
  status: 'Completed';
  featured?: boolean;
  isITVocationalProject: boolean;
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

export interface AchievementCategoryInfo {
  id: string;
  category: BilingualText;
  description: BilingualText;
  iconName: string;
}

export interface AchievementRecord {
  id: string;
  category: string;
  title: BilingualText;
  dateOrYear: string;
  description: BilingualText;
  verified: boolean;
}

export type GalleryCategory =
  | 'All'
  | 'School Campus'
  | 'Classrooms'
  | 'Faculty'
  | 'Computer Laboratory'
  | 'Robotics Laboratory'
  | 'Canva Laboratory'
  | 'Electronics Laboratory'
  | 'Healthcare Laboratory'
  | 'Vocational Education'
  | 'Skill Competitions'
  | 'Student Activities'
  | 'Sports'
  | 'Cultural Events'
  | 'School Celebrations';

export interface GalleryItem {
  id: string;
  title: BilingualText;
  caption: BilingualText;
  categories: Exclude<GalleryCategory, 'All'>[];
  image: string;
  isAuthentic: boolean;
}

export type NoticeCategory =
  | 'All'
  | 'Announcements'
  | 'Examinations'
  | 'Holidays'
  | 'Circulars'
  | 'Events'
  | 'Student Projects';

export interface NoticeItem {
  id: string;
  title: BilingualText;
  category: Exclude<NoticeCategory, 'All'>;
  date: string;
  summary: BilingualText;
  verified: boolean;
  circularContent?: BilingualText;
}
