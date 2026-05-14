import { Job, Department, User, StatsCardData, Field, Course } from '@/types';

export const JOBS_DATA: Job[] = [
  {
    id: '1',
    title: 'Assistant Lecturer',
    department: 'Computer Science',
    field: 'Software Engineer',
    description:
      'The department seeks a qualified lecturer to teach programming, data structures, and emerging technologies.',
    initials: 'AL',
    count: 5,
  },
  {
    id: '2',
    title: 'Senior Developer',
    department: 'Software Engineering',
    field: 'Web Development',
    description:
      'We are looking for a senior developer with expertise in JavaScript frameworks and backend systems.',
    initials: 'SD',
    count: 3,
  },
  {
    id: '3',
    title: 'Research Assistant',
    department: 'Information Technology',
    field: 'Data Analytics',
    description:
      'The department invites applications for a research assistant focused on data mining and machine learning applications.',
    initials: 'RA',
    count: 2,
  },
];

export const DEPARTMENTS_DATA: Department[] = [
  {
    id: '1',
    name: 'Computer Science',
    description:
      'The department seeks a qualified lecturer to teach programming, data structures, and emerging technologies.',
    count: 5,
  },
  {
    id: '2',
    name: 'Media & Communication',
    description:
      'The faculty requires an experienced academic to deliver courses in digital media, journalism, and content production.',
    count: 18,
  },
  {
    id: '3',
    name: 'Biological Sciences',
    description:
      'We are looking for a dedicated science educator capable of teaching cell biology, genetics, and laboratory techniques.',
    count: 5,
  },
  {
    id: '4',
    name: 'Mathematics',
    description:
      'The school is in search of an enthusiastic mathematician to instruct on calculus, statistics, and algebra.',
    count: 27,
  },
  {
    id: '5',
    name: 'History',
    description:
      'We are eager to find a passionate historian who can engage students in topics like ancient civilizations, modern history..',
    count: 12,
  },
  {
    id: '6',
    name: 'Physics',
    description:
      'We are seeking a knowledgeable physicist to guide learners through classical mechanics, electromagnetism, and quantum theory.',
    count: 24,
  },
];

export const USERS_DATA: User[] = [
  {
    id: 1,
    name: 'Romail Ahmed Khan',
    department: 'Media Science',
    role: 'HOD',
    userId: 'MS10HOD-22',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Computer Science',
    department: 'Senior Lecturer',
    role: 'Supervisor',
    userId: 'CS12SL-21',
    status: 'Active',
  },
];

export const FIELDS_DATA: Field[] = [
  {
    id: '1',
    name: 'Software Engineering',
    description: 'Focuses on programming, software development, and system design for software engineering careers.',
    count: 12,
    departmentId: '1',
  },
  {
    id: '2',
    name: 'Data Science',
    description: 'The faculty requires an experienced academic to deliver courses in digital media, journalism, and content production.',
    count: 18,
    departmentId: '1',
  },
  {
    id: '3',
    name: 'Cybersecurity',
    description: 'We are looking for a dedicated science educator capable of teaching cell biology, genetics, and laboratory techniques.',
    count: 5,
    departmentId: '1',
  },
  {
    id: '4',
    name: 'Artificial Intelligence',
    description: 'The school is in search of an enthusiastic mathematician to instruct on calculus, statistics, and algebra.',
    count: 27,
    departmentId: '1',
  },
  {
    id: '5',
    name: 'Web & Mobile Development',
    description: 'We are eager to find a passionate historian who can engage students in topics like ancient civilizations, modern history..',
    count: 12,
    departmentId: '1',
  },
];

export const COURSES_DATA: Course[] = [
  {
    id: '1',
    name: 'Programming Fundamentals',
    fieldId: '1',
  },
  {
    id: '2',
    name: 'Database Management Systems',
    fieldId: '1',
  },
  {
    id: '3',
    name: 'Data Structures and Algorithms',
    fieldId: '1',
  },
  {
    id: '4',
    name: 'User Experience Design',
    fieldId: '1',
  },
  {
    id: '5',
    name: 'Web Development Basics',
    fieldId: '1',
  },
  {
    id: '6',
    name: 'Mobile App Development',
    fieldId: '1',
  },
];

export const STATS_DATA: StatsCardData[] = [
  {
    title: 'Applicant',
    subtitle: 'Total Numbers of Applicant',
    count: 48,
  },
  {
    title: 'Users',
    subtitle: 'Total Numbers of Platform Users',
    count: 60,
  },
  {
    title: 'Jobs',
    subtitle: 'Total Number of Job Posts',
    count: 7,
  },
  {
    title: 'Subjects',
    subtitle: 'Total Number of Subjects',
    count: 28,
  },
];
