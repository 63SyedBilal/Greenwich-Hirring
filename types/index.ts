export interface Job {
  id: string;
  title: string;
  department: string;
  field: string;
  description: string;
  initials: string;
  count: number;
  jobType?: string;
  location?: string;
  budget?: string;
  subjectToTeach?: string;
  qualifications?: string[];
  hiringMode?: string;
  fullDescription?: string;
  skillsRequired?: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  count: number;
}

export interface User {
  id: number;
  name: string;
  department: string;
  role: string;
  userId: string;
  status: 'Active' | 'Inactive';
}

export interface StatsCardData {
  title: string;
  subtitle: string;
  count: number;
}

export interface Field {
  id: string;
  name: string;
  description: string;
  count: number;
  departmentId: string;
}

export interface Course {
  id: string;
  name: string;
  fieldId: string;
}

export interface SidebarItem {
  icon: string;
  label: string;
  href: string;
}

export interface JobResponse {
  id: string;
  applicantName: string;
  applicantImage: string;
  appliedFor: string;
  vacant: string;
  department: string;
  email: string;
  phone: string;
  cvUrl: string;
}
