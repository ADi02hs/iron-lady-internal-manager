export type ProgramInterest = 'Leadership' | 'Entrepreneurship' | 'Career Growth';

export type ExperienceLevel = 'Student' | 'Early Career' | 'Mid Career' | 'Senior';

export type ApplicationStatus = 'New' | 'Contacted' | 'Enrolled' | 'Rejected';

export type PriorityTag = 'High Potential' | 'Medium' | 'Low';

export interface Application {
  id: string;
  name: string;
  email: string;
  programInterest: ProgramInterest;
  experienceLevel: ExperienceLevel;
  primaryGoal: string;
  status: ApplicationStatus;
  leadScore: number;
  priorityTag: PriorityTag;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationFormData {
  name: string;
  email: string;
  programInterest: ProgramInterest;
  experienceLevel: ExperienceLevel;
  primaryGoal: string;
  status: ApplicationStatus;
}
