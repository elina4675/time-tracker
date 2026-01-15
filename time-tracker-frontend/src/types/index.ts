export interface Project {
    id: number;
    name: string;
    createdAt: string;
  }
  
  export interface TimeEntry {
    id: number;
    date: string;
    hours: number;
    description: string;
    projectId: number;
    project: Project;
    createdAt: string;
  }
  
  export interface CreateTimeEntryDto {
    date: string;
    projectId: number;
    hours: number;
    description: string;
  }
  
  export interface GroupedEntries {
    [date: string]: TimeEntry[];
  }