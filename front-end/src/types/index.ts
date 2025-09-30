export type UserRole = 'student' | 'recruiter' | null;

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  college?: string;
  company?: string;
  resumeUrl?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  description: string;
  requirements: string[];
  postedDate: string;
  applicationDeadline: string;
}

export interface TrainingProgram {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  progress?: number;
  modules: number;
  imageUrl: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  industry: string;
  website: string;
  jobOpenings: number;
}

export type ApplicationStatus = 'Applied' | 'Under Review' | 'Interview Scheduled' | 'Rejected' | 'Accepted' | 'Completed';

export interface Application {
  id: string; // unique id for the application
  jobTitle: string;
  company: string;
  location?: string;
  salaryRange?: string;
  appliedAt: string; // ISO date string
  status: ApplicationStatus;
  isDone: boolean; // tick after application done
}