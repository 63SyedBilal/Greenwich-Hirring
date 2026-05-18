import { Job, Department, User, StatsCardData, Field, Course, JobResponse } from '@/types';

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
    jobType: 'Full Time (Onsite)',
    location: 'Pakistan Karachi Campus',
    budget: '130,000 - to - 180,000/PKR',
    subjectToTeach: 'JavaScript or Node.JS',
    qualifications: ['Master in Computer Science', 'Diploma in Associate Engineering with Computer Engineering', 'Last Qualification Degree, CNIC, Residential Certificate, Picture, Witness, Family Registration Certificate or all necessary documents as per Management Needs.'],
    hiringMode: 'Urgent',
    fullDescription: 'Greenwich is an innovative provider of commercial software for IT Service Providers. Specifically mentioned Services and Cloud Computing providers. We are strong proponents of leveraging Artificial Intelligence to drive innovation, aligning with our core value of continuous improvement. By integrating AI into our workflows, we enhance productivity streamline processes, and elevate our solutions to new heights.',
    skillsRequired: 'The successful candidates will have around 7-8 years\'s experience in: - JavaScript - General .NET development (Linq, OO programming and design patterns) - ASP.NET (and supporting web technologies including CSS, AJAX, JavaScript) - jQuery - HTML 5 / JavaScript / CSS - Knowledge of NoSQL databases specifically Raven DB - Angular - AngularJS - Kendo UI HTML 5 / JavaScript Controls - Experience of Test-driven development (TDD) - Strong knowledge of ASP and .NET web framework - Proficient in C#, SQL, and AngularJS, with a good knowledge of their ecosystems'
  },
  {
    id: '2',
    title: 'Senior Developer',
    department: 'Software Engineering',
    field: 'Web Development',
    description:
      'We are looking for a senior developer with expertise in JavaScript frameworks and backend systems and emerging technologies.',
    initials: 'SD',
    count: 3,
    jobType: 'Full Time (Onsite)',
    location: 'Pakistan Karachi Campus',
    budget: '150,000 - to - 200,000/PKR',
    subjectToTeach: 'React or Vue.JS',
    qualifications: ['Master in Computer Science', 'Bachelor in Computer Engineering'],
    hiringMode: 'Normal',
    fullDescription: 'Seeking an experienced Senior Developer to lead development initiatives.',
    skillsRequired: 'React, Node.js, TypeScript, MongoDB'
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
    jobType: 'Part Time (Onsite)',
    location: 'Pakistan Lahore Campus',
    budget: '80,000 - to - 120,000/PKR',
    subjectToTeach: 'Data Analytics',
    qualifications: ['Bachelor in Data Science', 'Experience with Python and ML'],
    hiringMode: 'Normal',
    fullDescription: 'Support research initiatives in data mining and machine learning.',
    skillsRequired: 'Python, Machine Learning, Data Visualization'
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

export const JOB_RESPONSES_DATA: JobResponse[] = [
  {
    id: '01',
    applicantName: 'Romail Ahmed Khan',
    applicantImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Romail',
    appliedFor: 'Cyber Security Essential',
    vacant: 'Asst. Professor',
    department: 'Computer Science',
    email: 'romail@example.com',
    phone: '+92-300-1234567',
    cvUrl: '/cv/romail-ahmed-khan.pdf',
  },
  {
    id: '02',
    applicantName: 'Sofia Chen',
    applicantImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia',
    appliedFor: 'Data Science Fundamentals',
    vacant: 'Lecturer',
    department: 'Data Analytics',
    email: 'sofia@example.com',
    phone: '+92-300-2234567',
    cvUrl: '/cv/sofia-chen.pdf',
  },
  {
    id: '03',
    applicantName: 'Liam Johnson',
    applicantImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Liam',
    appliedFor: 'Web Development Basics',
    vacant: 'Asst. Support',
    department: 'Software Engineering',
    email: 'liam@example.com',
    phone: '+92-300-3234567',
    cvUrl: '/cv/liam-johnson.pdf',
  },
  {
    id: '04',
    applicantName: 'Aisha Patel',
    applicantImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha',
    appliedFor: 'Machine Learning Introduction',
    vacant: 'Mentor',
    department: 'Artificial Intelligence',
    email: 'aisha@example.com',
    phone: '+92-300-4234567',
    cvUrl: '/cv/aisha-patel.pdf',
  },
  {
    id: '05',
    applicantName: 'Liam Chen',
    applicantImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LiamChen',
    appliedFor: 'Web Development Basics',
    vacant: 'Instructor',
    department: 'Web Technology',
    email: 'liamchen@example.com',
    phone: '+92-300-5234567',
    cvUrl: '/cv/liam-chen.pdf',
  },
  {
    id: '06',
    applicantName: 'Fatima Ali',
    applicantImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima',
    appliedFor: 'Data Visualization Techniques',
    vacant: 'Trainer',
    department: 'Data Science',
    email: 'fatima@example.com',
    phone: '+92-300-6234567',
    cvUrl: '/cv/fatima-ali.pdf',
  },
  {
    id: '07',
    applicantName: 'Rajesh Kumar',
    applicantImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
    appliedFor: 'Cybersecurity Essentials',
    vacant: 'Facilitator',
    department: 'Information Security',
    email: 'rajesh@example.com',
    phone: '+92-300-7234567',
    cvUrl: '/cv/rajesh-kumar.pdf',
  },
];
