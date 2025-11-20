export type ClientStatus = 'Active Client' | 'New Lead' | 'Potential' | 'Not Qualified' | 'Blacklist';
export type LeadSource = 'Facebook' | 'Google' | 'Referral' | 'Website' | 'Other';
export type Service = 'SEO' | 'Social Media' | 'Web Development' | 'PPC' | 'Content Marketing';

export interface Note {
  date: Date;
  text: string;
}

export interface Task {
  id: number;
  description: string;
  completed: boolean;
}

export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  facebook: string | null;
  website: string | null;
  status: ClientStatus;
  joinedDate: Date;
  leadSource: LeadSource;
  serviceOfInterest: Service | null;
  nextFollowUp: Date | null;
  notes: Note[];
  tasks: Task[];
  tags: string[];
  problemDetails?: string;
  conversationSummary?: string;
}